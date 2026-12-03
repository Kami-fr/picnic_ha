"""The delivery in a calendar."""

from __future__ import annotations

from collections.abc import AsyncIterator
from datetime import datetime, timedelta
from pathlib import Path
from typing import Any

from homeassistant.core import HomeAssistant
import pytest

from custom_components.picnic_ha.calendar import DeliveryCalendar, async_setup_entry
from custom_components.picnic_ha.models import Cart

from .conftest import cart_answer, make_account, make_entry

CUT_OFF = datetime.fromisoformat("2026-12-03T23:00:00+01:00")
START = datetime.fromisoformat("2026-12-04T19:50:00+01:00")
END = datetime.fromisoformat("2026-12-04T21:40:00+01:00")


@pytest.fixture
async def calendar(
    tmp_path: Path, monkeypatch: pytest.MonkeyPatch
) -> AsyncIterator[DeliveryCalendar]:
    """Return the calendar of an account whose cart was not read yet."""

    hass = HomeAssistant(str(tmp_path))
    entry = make_entry()
    make_account(hass, entry)
    prefix = "component.picnic_ha.entity.calendar.delivery.state_attributes.message"

    async def translations(*_: Any) -> dict[str, str]:
        return {
            f"{prefix}.state.delivery": "Delivery",
            f"{prefix}.state.last_call": "Last hour",
        }

    monkeypatch.setattr(
        "custom_components.picnic_ha.calendar.async_get_translations", translations
    )
    added: list[DeliveryCalendar] = []
    await async_setup_entry(hass, entry, added.extend)
    yield added[0]
    await hass.async_stop(force=True)


def choose(calendar: DeliveryCalendar, state: str = "EXPLICIT") -> None:
    answer = cart_answer()
    answer["selected_slot"] = {"slot_id": "slot-a", "state": state}
    calendar._account.cart = Cart.from_api(answer)


def at(monkeypatch: pytest.MonkeyPatch, moment: datetime) -> None:
    monkeypatch.setattr(
        "custom_components.picnic_ha.calendar.dt_util.utcnow", lambda: moment
    )


async def test_the_last_hour_to_order_then_the_delivery(
    calendar: DeliveryCalendar, monkeypatch: pytest.MonkeyPatch
) -> None:
    choose(calendar)

    at(monkeypatch, CUT_OFF - timedelta(days=1))
    assert calendar.event.summary == "Last hour"
    assert (calendar.event.start, calendar.event.end) == (
        CUT_OFF - timedelta(hours=1),
        CUT_OFF,
    )

    at(monkeypatch, CUT_OFF)
    assert calendar.event.summary == "Delivery"
    assert (calendar.event.start, calendar.event.end) == (START, END)

    at(monkeypatch, END)
    assert calendar.event is None


async def test_only_the_days_asked_for(calendar: DeliveryCalendar) -> None:
    choose(calendar)

    async def between(start: datetime, end: datetime) -> list[str]:
        found = await calendar.async_get_events(None, start, end)
        return [event.summary for event in found]

    assert await between(CUT_OFF - timedelta(days=7), END) == ["Last hour", "Delivery"]
    assert await between(CUT_OFF, END) == ["Delivery"]
    assert await between(END, END + timedelta(days=7)) == []


async def test_nothing_before_a_slot_is_chosen(calendar: DeliveryCalendar) -> None:
    assert calendar.available is False
    assert calendar.event is None

    # Picnic puts a slot forward on its own: nobody chose that one.
    choose(calendar, state="IMPLICIT")
    assert calendar.available is True
    assert calendar.event is None
