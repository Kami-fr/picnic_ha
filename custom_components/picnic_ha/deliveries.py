"""The deliveries of an account: the next one, the last one, what they brought.

The list of deliveries is read with the cart, every hour, and every ten minutes
around a delivery, when Picnic also says where it stands. Each step of a
delivery is told once to whoever listens: ordered, its arrival window, the
driver on the way, delivered, cancelled. What was told is saved, so that a
restart tells nothing twice; the very first reading only takes note.

What each delivery brought is read once, from its detail, for the history of
the usual products: when they were last bought, and how often.
"""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass, replace
from datetime import datetime, timedelta
import logging
from typing import Any

from homeassistant.core import CALLBACK_TYPE, HomeAssistant, callback
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .api import PicnicClient, PicnicError, PicnicResponseError
from .const import DOMAIN
from .models import DeliveryPosition, DeliverySummary

_LOGGER = logging.getLogger(__name__)

STORAGE_VERSION = 1
SAVE_DELAY = 10

CURRENT = "CURRENT"
COMPLETED = "COMPLETED"
CANCELLED = "CANCELLED"

STEP_ORDERED = "ordered"
STEP_ARRIVAL = "arrival_window"
STEP_ON_THE_WAY = "on_the_way"
STEP_DELIVERED = "delivered"
STEP_CANCELLED = "cancelled"
STEPS = [STEP_ORDERED, STEP_ARRIVAL, STEP_ON_THE_WAY, STEP_DELIVERED, STEP_CANCELLED]

#: From how long before its slot a delivery is followed closely, and until how
#: long after it.
CLOSE_BEFORE = timedelta(hours=3)
CLOSE_AFTER = timedelta(hours=1)
#: How often, then.
CLOSE_EVERY = timedelta(minutes=10)

#: Details of past deliveries read at each reading: a long-time customer has
#: dozens, and they wait for the next hour.
DETAILS_PER_READING = 5
#: How far back the history goes.
HISTORY = timedelta(days=365)


@dataclass(frozen=True)
class Step:
    """A step of a delivery, as it stood when it happened."""

    kind: str
    delivery: DeliverySummary


@dataclass(frozen=True)
class Purchases:
    """When a product came, according to the deliveries of the last year."""

    last: datetime
    #: How many deliveries brought it.
    times: int
    #: Days between two of them, on average; unknown with a single one.
    every_days: float | None

    def due(self, now: datetime) -> bool:
        """Return whether the usual time between two purchases has gone by."""

        return self.every_days is not None and now - self.last >= timedelta(
            days=self.every_days
        )


class Deliveries:
    """What the integration knows of the deliveries of one account."""

    def __init__(
        self,
        hass: HomeAssistant,
        entry_id: str,
        client: PicnicClient,
        changed: CALLBACK_TYPE,
    ) -> None:
        """Prepare; nothing is read before `async_load`."""

        self.client = client
        #: Newest first, as Picnic lists them; `None` until read once.
        self.all: list[DeliverySummary] | None = None
        self._changed = changed
        self._store: Store[dict[str, Any]] = Store(
            hass, STORAGE_VERSION, f"{DOMAIN}.{entry_id}.deliveries"
        )
        # What was told of each delivery: status, arrival window, on the way.
        self._told: dict[str, dict[str, Any]] = {}
        # What each past delivery brought: when, and how many of each product.
        self._brought: dict[str, dict[str, Any]] = {}
        self._positions: dict[str, DeliveryPosition] = {}
        self._never_read = True
        self._reading = False
        self._step_listeners: set[Callable[[Step], None]] = set()

    # Life

    async def async_load(self) -> None:
        """Read what the last run left."""

        if data := await self._store.async_load():
            self._told = data["told"]
            self._brought = data["brought"]
            self._never_read = False

    async def async_save(self) -> None:
        """Write what still waits to be."""

        if not self._never_read:
            await self._store.async_save(self._data())

    async def async_remove(self) -> None:
        """Forget everything, when the account is removed."""

        await self._store.async_remove()

    def _data(self) -> dict[str, Any]:
        return {"told": self._told, "brought": self._brought}

    @callback
    def async_listen_steps(self, listener: Callable[[Step], None]) -> CALLBACK_TYPE:
        """Call `listener` at every step of a delivery."""

        self._step_listeners.add(listener)

        @callback
        def stop() -> None:
            self._step_listeners.discard(listener)

        return stop

    def diagnostics(self) -> dict[str, Any]:
        """Return how many deliveries of each kind, never when."""

        statuses: dict[str, int] = {}
        for delivery in self.all or ():
            key = delivery.status or "unknown"
            statuses[key] = statuses.get(key, 0) + 1
        return {
            "read": self.all is not None,
            "statuses": statuses,
            "followed": len(self._told),
            "details_read": len(self._brought),
            "tracked": len(self._positions),
        }

    # What is known

    @property
    def upcoming(self) -> list[DeliverySummary]:
        """Return the deliveries still to come, the soonest first."""

        far = datetime.max.replace(tzinfo=dt_util.UTC)
        return sorted(
            (
                self._as_it_stands(delivery)
                for delivery in self.all or ()
                if delivery.status == CURRENT
            ),
            key=lambda delivery: delivery.window_start or far,
        )

    @property
    def next(self) -> DeliverySummary | None:
        """Return the next delivery."""

        return next(iter(self.upcoming), None)

    @property
    def last(self) -> DeliverySummary | None:
        """Return the last delivery that came."""

        done = [
            delivery
            for delivery in self.all or ()
            if delivery.status == COMPLETED and delivery.delivered_at is not None
        ]
        return max(done, key=lambda delivery: delivery.delivered_at, default=None)

    def purchases(self, product_id: str) -> Purchases | None:
        """Return when a product came, over the last year."""

        dates = sorted(
            at
            for brought in self._brought.values()
            if brought["products"].get(product_id)
            and (at := dt_util.parse_datetime(brought["at"])) is not None
        )
        if not dates:
            return None
        every = None
        if len(dates) > 1:
            every = (dates[-1] - dates[0]).total_seconds() / 86400 / (len(dates) - 1)
        return Purchases(dates[-1], len(dates), every)

    def is_close(self, now: datetime) -> bool:
        """Return whether a delivery is near enough to be followed closely."""

        return any(self.is_close_one(delivery, now) for delivery in self.upcoming)

    def _as_it_stands(self, delivery: DeliverySummary) -> DeliverySummary:
        """Return a delivery with the arrival window of its position, if known."""

        position = self._positions.get(delivery.delivery_id)
        if position is None or position.eta_start is None:
            return delivery
        return replace(delivery, eta_start=position.eta_start, eta_end=position.eta_end)

    # Reading

    async def async_read(self) -> None:
        """Read the deliveries, where the near ones stand, and some details."""

        if self._reading:
            return
        self._reading = True
        try:
            self.all = await self.client.get_deliveries()
            now = dt_util.utcnow()
            coming = {delivery.delivery_id for delivery in self.upcoming}
            self._positions = {
                key: value for key, value in self._positions.items() if key in coming
            }
            for delivery in self.upcoming:
                if self.is_close_one(delivery, now):
                    await self._async_read_position(delivery.delivery_id)
            self._tell(now)
            self._changed()
            await self._async_read_details(now)
        finally:
            self._reading = False
            if not self._never_read:
                self._store.async_delay_save(self._data, SAVE_DELAY)

    @staticmethod
    def is_close_one(delivery: DeliverySummary, now: datetime) -> bool:
        """Return whether Picnic may track this delivery now."""

        start = delivery.window_start
        if start is None:
            return False
        return (
            start - CLOSE_BEFORE <= now <= (delivery.window_end or start) + CLOSE_AFTER
        )

    async def _async_read_position(self, delivery_id: str) -> None:
        try:
            self._positions[delivery_id] = await self.client.get_delivery_position(
                delivery_id
            )
        except PicnicResponseError as err:
            # Not tracked yet: Picnic says so with a refusal.
            _LOGGER.debug("No position for a delivery yet: %s", err)

    def _tell(self, now: datetime) -> None:
        """Tell the steps since the last reading, and remember them."""

        steps: list[Step] = []
        told: dict[str, dict[str, Any]] = {}
        for raw in self.all or ():
            delivery = self._as_it_stands(raw)
            at = delivery.delivered_at
            if delivery.status != CURRENT and (at is None or now - at > HISTORY):
                continue
            before = self._told.get(delivery.delivery_id)
            arrival = (
                [delivery.eta_start.isoformat(), delivery.eta_end.isoformat()]
                if delivery.eta_start and delivery.eta_end
                else None
            )
            on_the_way = self._on_the_way(delivery.delivery_id) or bool(
                before and before["on_the_way"]
            )
            told[delivery.delivery_id] = {
                "status": delivery.status,
                "arrival": arrival,
                "on_the_way": on_the_way,
            }
            if self._never_read:
                continue
            if before is None:
                # One that came while nobody listened is not news any more.
                if delivery.status == CURRENT:
                    steps.append(Step(STEP_ORDERED, delivery))
                    if arrival:
                        steps.append(Step(STEP_ARRIVAL, delivery))
                    if on_the_way:
                        steps.append(Step(STEP_ON_THE_WAY, delivery))
                continue
            if before["status"] == CURRENT and delivery.status == COMPLETED:
                steps.append(Step(STEP_DELIVERED, delivery))
            elif before["status"] == CURRENT and delivery.status == CANCELLED:
                steps.append(Step(STEP_CANCELLED, delivery))
            elif delivery.status == CURRENT:
                if arrival and arrival != before["arrival"]:
                    steps.append(Step(STEP_ARRIVAL, delivery))
                if on_the_way and not before["on_the_way"]:
                    steps.append(Step(STEP_ON_THE_WAY, delivery))
        self._told = told
        self._never_read = False
        for step in steps:
            for listener in list(self._step_listeners):
                listener(step)

    def _on_the_way(self, delivery_id: str) -> bool:
        position = self._positions.get(delivery_id)
        return position is not None and position.on_the_way

    async def _async_read_details(self, now: datetime) -> None:
        """Read what the newest past deliveries brought, a few at a time."""

        recent = {
            delivery.delivery_id: delivery.delivered_at
            for delivery in self.all or ()
            if delivery.status == COMPLETED
            and delivery.delivered_at is not None
            and now - delivery.delivered_at <= HISTORY
        }
        self._brought = {
            key: value for key, value in self._brought.items() if key in recent
        }
        unread = sorted(
            (key for key in recent if key not in self._brought),
            key=lambda key: recent[key],
            reverse=True,
        )
        for delivery_id in unread[:DETAILS_PER_READING]:
            try:
                products = await self.client.get_delivered_products(delivery_id)
            except PicnicResponseError as err:
                # Refused for good, most likely: not asked again every hour.
                _LOGGER.debug("Skipped the detail of a delivery: %s", err)
                products = {}
            except PicnicError:
                self._changed()
                raise
            self._brought[delivery_id] = {
                "at": recent[delivery_id].isoformat(),
                "products": products,
            }
        if unread:
            self._changed()
