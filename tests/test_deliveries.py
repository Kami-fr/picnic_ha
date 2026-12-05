"""The deliveries: their steps, what they brought, and the entities showing them."""

from __future__ import annotations

from collections.abc import AsyncIterator
from datetime import datetime, timedelta
from pathlib import Path
from typing import Any

from homeassistant.core import HomeAssistant
import pytest

from custom_components.picnic_ha.api import PicnicConnectionError, PicnicResponseError
from custom_components.picnic_ha.calendar import DeliveryCalendar
from custom_components.picnic_ha.calendar import (
    async_setup_entry as setup_calendar,
)
from custom_components.picnic_ha.deliveries import (
    DETAILS_PER_READING,
    Deliveries,
    Step,
)
from custom_components.picnic_ha.event import DeliveryStepEvent
from custom_components.picnic_ha.models import Cart, DeliverySummary
from custom_components.picnic_ha.sensor import SENSORS, DeliverySensor

from .conftest import (
    FakeCartClient,
    article,
    cart_answer,
    delivery_answer,
    delivery_detail,
    make_account,
    make_entry,
)

# Two hours before the slot of the 10th: close enough to be followed.
ON_THE_DAY = datetime.fromisoformat("2026-12-10T18:00:00+01:00")


@pytest.fixture
async def hass(tmp_path: Path) -> AsyncIterator[HomeAssistant]:
    """Return a Home Assistant that saves in a temporary folder."""

    hass = HomeAssistant(str(tmp_path))
    yield hass
    await hass.async_stop(force=True)


def at(monkeypatch: pytest.MonkeyPatch, moment: datetime) -> None:
    for module in ("deliveries", "calendar"):
        monkeypatch.setattr(
            f"custom_components.picnic_ha.{module}.dt_util.utcnow", lambda: moment
        )


async def new_deliveries(
    hass: HomeAssistant, client: FakeCartClient
) -> tuple[Deliveries, list[str]]:
    """Return the deliveries of an account, loaded, and the steps they tell."""

    deliveries = Deliveries(hass, "one", client, lambda: None)
    await deliveries.async_load()
    steps: list[str] = []

    def heard(step: Step) -> None:
        steps.append(step.kind)

    deliveries.async_listen_steps(heard)
    return deliveries, steps


# What Picnic answers


def test_a_delivery_of_the_list() -> None:
    raw = delivery_answer(
        "d1", "COMPLETED", 10, arrival=("20:10", "20:30"), delivered=("20:21", "20:24")
    )
    raw["orders"].append(dict(raw["orders"][0], total_price=750))

    delivery = DeliverySummary.from_api(raw)

    assert delivery.slot_id == "slot-d1"
    assert delivery.window_start == datetime.fromisoformat("2026-12-10T19:50:00+01:00")
    assert delivery.eta_start == datetime.fromisoformat("2026-12-10T20:10:00+01:00")
    assert delivery.delivered_at == datetime.fromisoformat("2026-12-10T20:21:00+01:00")
    # Every order of the delivery: a second one can join the slot.
    assert delivery.total_price == 5000


def test_what_picnic_may_leave_out() -> None:
    assert DeliverySummary.from_api({"status": "CURRENT"}) is None
    assert DeliverySummary.from_api("nonsense") is None
    bare = DeliverySummary.from_api({"delivery_id": "d1", "eta2": {"start": "x"}})
    assert bare.status is None
    assert bare.eta_start is None
    assert bare.total_price is None
    assert bare.delivered_at is None


# Steps


async def test_the_steps_of_a_delivery(
    hass: HomeAssistant, monkeypatch: pytest.MonkeyPatch
) -> None:
    client = FakeCartClient()
    deliveries, steps = await new_deliveries(hass, client)
    at(monkeypatch, ON_THE_DAY - timedelta(days=5))
    await deliveries.async_read()
    assert steps == []

    client.deliveries = [delivery_answer("d1", "CURRENT", 10)]
    await deliveries.async_read()
    assert steps == ["ordered"]
    # Days before: nobody asks Picnic where it stands.
    assert client.asked == []

    at(monkeypatch, ON_THE_DAY)
    client.deliveries = [
        delivery_answer("d1", "CURRENT", 10, arrival=("20:10", "20:30"))
    ]
    await deliveries.async_read()
    assert steps == ["ordered", "arrival_window"]
    assert client.asked == ["position d1"]

    # Read again, nothing new: nothing told.
    await deliveries.async_read()
    assert steps == ["ordered", "arrival_window"]

    client.positions["d1"] = {
        "eta_window": {
            "start": "2026-12-10T20:20:00.000+01:00",
            "end": "2026-12-10T20:40:00.000+01:00",
        },
        "scenario_in_progress": True,
    }
    await deliveries.async_read()
    assert steps == ["ordered", "arrival_window", "arrival_window", "on_the_way"]
    # The position knows better than the list.
    assert deliveries.next.eta_start == datetime.fromisoformat(
        "2026-12-10T20:20:00+01:00"
    )

    client.deliveries = [
        delivery_answer("d1", "COMPLETED", 10, delivered=("20:31", "20:35"))
    ]
    await deliveries.async_read()
    assert steps[-1] == "delivered"
    assert deliveries.next is None
    assert deliveries.last.delivered_at == datetime.fromisoformat(
        "2026-12-10T20:31:00+01:00"
    )


async def test_cancelled(hass: HomeAssistant, monkeypatch: pytest.MonkeyPatch) -> None:
    client = FakeCartClient()
    deliveries, steps = await new_deliveries(hass, client)
    at(monkeypatch, ON_THE_DAY - timedelta(days=5))
    await deliveries.async_read()
    client.deliveries = [delivery_answer("d1", "CURRENT", 10)]
    await deliveries.async_read()

    client.deliveries = [delivery_answer("d1", "CANCELLED", 10)]
    await deliveries.async_read()

    assert steps == ["ordered", "cancelled"]
    assert deliveries.next is None
    assert deliveries.last is None


async def test_the_first_reading_only_takes_note(
    hass: HomeAssistant, monkeypatch: pytest.MonkeyPatch
) -> None:
    client = FakeCartClient()
    client.deliveries = [
        delivery_answer("d2", "CURRENT", 10),
        delivery_answer("d1", "COMPLETED", 3),
    ]
    deliveries, steps = await new_deliveries(hass, client)
    at(monkeypatch, ON_THE_DAY - timedelta(days=5))

    await deliveries.async_read()

    assert steps == []
    assert deliveries.next.delivery_id == "d2"


async def test_a_restart_tells_nothing_twice(
    hass: HomeAssistant, monkeypatch: pytest.MonkeyPatch
) -> None:
    client = FakeCartClient()
    deliveries, steps = await new_deliveries(hass, client)
    at(monkeypatch, ON_THE_DAY - timedelta(days=5))
    await deliveries.async_read()
    client.deliveries = [delivery_answer("d1", "CURRENT", 10)]
    await deliveries.async_read()
    await deliveries.async_save()

    again, steps = await new_deliveries(hass, client)
    await again.async_read()
    assert steps == []

    # Delivered while Home Assistant was off: still news.
    client.deliveries = [delivery_answer("d1", "COMPLETED", 10)]
    again, steps = await new_deliveries(hass, client)
    await again.async_read()
    assert steps == ["delivered"]


async def test_a_position_not_ready_yet(
    hass: HomeAssistant, monkeypatch: pytest.MonkeyPatch
) -> None:
    client = FakeCartClient()
    client.deliveries = [delivery_answer("d1", "CURRENT", 10)]
    client.positions["d1"] = PicnicResponseError(404, "NOT_FOUND", "no position")
    deliveries, _ = await new_deliveries(hass, client)
    at(monkeypatch, ON_THE_DAY)

    await deliveries.async_read()

    assert deliveries.next.delivery_id == "d1"
    assert deliveries.next.eta_start is None


async def test_close_to_a_delivery(
    hass: HomeAssistant, monkeypatch: pytest.MonkeyPatch
) -> None:
    client = FakeCartClient()
    client.deliveries = [delivery_answer("d1", "CURRENT", 10)]
    deliveries, _ = await new_deliveries(hass, client)
    assert deliveries.is_close(ON_THE_DAY) is False
    at(monkeypatch, ON_THE_DAY - timedelta(days=5))
    await deliveries.async_read()

    start = datetime.fromisoformat("2026-12-10T19:50:00+01:00")
    end = datetime.fromisoformat("2026-12-10T21:40:00+01:00")
    assert deliveries.is_close(start - timedelta(hours=3, minutes=1)) is False
    assert deliveries.is_close(start - timedelta(hours=3)) is True
    assert deliveries.is_close(end + timedelta(hours=1)) is True
    assert deliveries.is_close(end + timedelta(hours=1, minutes=1)) is False


# What the deliveries brought


async def test_how_often_a_product_comes(
    hass: HomeAssistant, monkeypatch: pytest.MonkeyPatch
) -> None:
    client = FakeCartClient()
    client.deliveries = [
        delivery_answer("d3", "COMPLETED", 24),
        delivery_answer("d2", "COMPLETED", 10),
        delivery_answer("d1", "COMPLETED", 3),
        delivery_answer("d0", "CANCELLED", 2),
    ]
    milk = article("s1000001", "Lait", 109, 2)
    pasta = article("s1000002", "Farfalle", 225, 1)
    client.details = {
        "d3": delivery_detail([milk]),
        # The second order of this one was cancelled.
        "d2": delivery_detail([milk], [pasta], cancelled=1),
        "d1": delivery_detail([milk, pasta]),
    }
    deliveries, _ = await new_deliveries(hass, client)
    now = datetime.fromisoformat("2026-12-30T12:00:00+01:00")
    at(monkeypatch, now)

    await deliveries.async_read()

    milk_bought = deliveries.purchases("s1000001")
    assert milk_bought.times == 3
    assert milk_bought.last == datetime.fromisoformat("2026-12-24T19:50:00+01:00")
    assert milk_bought.every_days == 10.5
    assert milk_bought.due(now) is False
    assert milk_bought.due(now + timedelta(days=5)) is True
    pasta_bought = deliveries.purchases("s1000002")
    assert (pasta_bought.times, pasta_bought.every_days) == (1, None)
    assert pasta_bought.due(now) is False
    assert deliveries.purchases("s9999999") is None
    assert sorted(client.asked) == ["detail d1", "detail d2", "detail d3"]

    # Read once each.
    await deliveries.async_read()
    assert len(client.asked) == 3


async def test_a_few_details_at_a_time(
    hass: HomeAssistant, monkeypatch: pytest.MonkeyPatch
) -> None:
    client = FakeCartClient()
    client.deliveries = [
        delivery_answer(f"d{day}", "COMPLETED", day) for day in range(28, 1, -1)
    ]
    client.details = {
        f"d{day}": delivery_detail([article("s1", "Lait", 109, 1)])
        for day in range(2, 29)
    }
    # A delivery of over a year ago is not history any more.
    client.deliveries.append(delivery_answer("old", "COMPLETED", 3, month=11))
    deliveries, _ = await new_deliveries(hass, client)
    at(monkeypatch, datetime.fromisoformat("2027-11-20T12:00:00+01:00"))

    await deliveries.async_read()

    # The newest first.
    assert client.asked == [f"detail d{day}" for day in range(28, 23, -1)]
    assert len(client.asked) == DETAILS_PER_READING


async def test_a_detail_refused_or_cut_short(
    hass: HomeAssistant, monkeypatch: pytest.MonkeyPatch
) -> None:
    client = FakeCartClient()
    client.deliveries = [
        delivery_answer("d2", "COMPLETED", 10),
        delivery_answer("d1", "COMPLETED", 3),
    ]
    client.details = {
        "d2": PicnicResponseError(404, None, "gone"),
        "d1": PicnicConnectionError("down"),
    }
    deliveries, _ = await new_deliveries(hass, client)
    at(monkeypatch, ON_THE_DAY)

    with pytest.raises(PicnicConnectionError):
        await deliveries.async_read()
    client.details["d1"] = delivery_detail([article("s1", "Lait", 109, 1)])
    await deliveries.async_read()

    # The refused one is not asked again; the other one is, once.
    assert client.asked == ["detail d2", "detail d1", "detail d1"]
    assert deliveries.purchases("s1").times == 1


# Entities


async def entities(
    hass: HomeAssistant, monkeypatch: pytest.MonkeyPatch
) -> tuple[Any, list[DeliverySensor], DeliveryStepEvent, DeliveryCalendar]:
    entry = make_entry()
    account = make_account(hass, entry)
    sensors = [DeliverySensor(entry, description) for description in SENSORS]
    event = DeliveryStepEvent(entry)
    prefix = "component.picnic_ha.entity.calendar.delivery.state_attributes.message"

    async def translations(*_: Any) -> dict[str, str]:
        return {
            f"{prefix}.state.delivery": "Delivery",
            f"{prefix}.state.last_call": "Last hour",
            f"{prefix}.state.ordered": "Ordered",
        }

    monkeypatch.setattr(
        "custom_components.picnic_ha.calendar.async_get_translations", translations
    )
    added: list[DeliveryCalendar] = []
    await setup_calendar(hass, entry, added.extend)
    return account, sensors, event, added[0]


async def test_the_sensors(
    hass: HomeAssistant, monkeypatch: pytest.MonkeyPatch
) -> None:
    account, (coming, came), _, _ = await entities(hass, monkeypatch)
    assert coming.available is False

    account.client.deliveries = [
        delivery_answer("d2", "CURRENT", 10, arrival=("20:10", "20:30")),
        delivery_answer("d1", "COMPLETED", 3, delivered=("20:01", "20:05")),
    ]
    at(monkeypatch, ON_THE_DAY - timedelta(days=5))
    await account.deliveries.async_read()

    assert coming.available is True
    assert coming.native_value == datetime.fromisoformat("2026-12-10T20:10:00+01:00")
    assert coming.extra_state_attributes == {
        "slot_start": "2026-12-10T19:50:00+01:00",
        "slot_end": "2026-12-10T21:40:00+01:00",
        "arrival_start": "2026-12-10T20:10:00+01:00",
        "arrival_end": "2026-12-10T20:30:00+01:00",
        "total": 42.5,
    }
    assert came.native_value == datetime.fromisoformat("2026-12-03T20:01:00+01:00")

    account.client.deliveries = []
    await account.deliveries.async_read()
    assert coming.native_value is None
    assert coming.extra_state_attributes is None


async def test_the_event(hass: HomeAssistant, monkeypatch: pytest.MonkeyPatch) -> None:
    account, _, event, _ = await entities(hass, monkeypatch)
    triggered: list[tuple[str, dict[str, Any]]] = []
    monkeypatch.setattr(
        event,
        "_trigger_event",
        lambda kind, attributes: triggered.append((kind, attributes)),
    )
    monkeypatch.setattr(event, "async_write_ha_state", lambda: None)
    account.deliveries.async_listen_steps(event._step)
    at(monkeypatch, ON_THE_DAY - timedelta(days=5))
    await account.deliveries.async_read()

    account.client.deliveries = [delivery_answer("d1", "CURRENT", 10)]
    await account.deliveries.async_read()

    assert [kind for kind, _ in triggered] == ["ordered"]
    assert triggered[0][1]["slot_start"] == "2026-12-10T19:50:00+01:00"
    assert "ordered" in event.event_types


async def test_the_calendar_shows_what_was_ordered(
    hass: HomeAssistant, monkeypatch: pytest.MonkeyPatch
) -> None:
    account, _, _, calendar = await entities(hass, monkeypatch)
    assert calendar.available is False
    account.client.deliveries = [
        delivery_answer("d1", "CURRENT", 4, arrival=("20:10", "20:30"))
    ]
    at(monkeypatch, datetime.fromisoformat("2026-12-02T12:00:00+01:00"))
    await account.deliveries.async_read()
    assert calendar.available is True

    # The cart chose another slot, the one of the 4th as well: the order speaks
    # for it, the last hour to order more still shows.
    answer = cart_answer()
    answer["delivery_slots"][0]["slot_id"] = "slot-d1"
    answer["selected_slot"] = {"slot_id": "slot-d1", "state": "EXPLICIT"}
    account.cart = Cart.from_api(answer)

    found = await calendar.async_get_events(
        hass,
        datetime.fromisoformat("2026-12-01T00:00:00+01:00"),
        datetime.fromisoformat("2026-12-08T00:00:00+01:00"),
    )
    assert [(event.summary, event.start.isoformat()) for event in found] == [
        ("Last hour", "2026-12-03T22:00:00+01:00"),
        ("Ordered", "2026-12-04T20:10:00+01:00"),
    ]
