"""The config flow, driven step by step against a stand-in for `hass`."""

from __future__ import annotations

from types import SimpleNamespace
from typing import Any

from homeassistant.config_entries import SOURCE_REAUTH, SOURCE_USER
from homeassistant.data_entry_flow import AbortFlow, FlowResultType
import pytest

from custom_components.picnic_ha import config_flow
from custom_components.picnic_ha.api import (
    LoginResult,
    PicnicAuthError,
    PicnicRateLimitedError,
    PicnicTwoFactorError,
)
from custom_components.picnic_ha.config_flow import PicnicHaConfigFlow
from custom_components.picnic_ha.const import DOMAIN


class FakeClient:
    """Stands in for `PicnicClient`; each test says how Picnic behaves."""

    def __init__(self, session: Any, country: str, *, device_id: str | None) -> None:
        self.country = country
        self.device_id = device_id or "NEWDEVICE"
        self.token: str | None = None
        self.calls: list[tuple[str, Any]] = []
        FakeClient.last = self

    async def login(self, username: str, password: str) -> LoginResult:
        self.calls.append(("login", username))
        if password != "right":
            raise PicnicAuthError("Wrong")
        self.token = "token-login"
        return LoginResult(FakeClient.user_id, FakeClient.second_factor)

    async def request_code(self, channel: str) -> None:
        self.calls.append(("request_code", channel))
        if FakeClient.rate_limited:
            raise PicnicRateLimitedError("60")

    async def verify_code(self, code: str) -> None:
        self.calls.append(("verify_code", code))
        if code != "123456":
            raise PicnicTwoFactorError("Invalid")
        self.token = "token-2fa"


class FakeEntries:
    """The part of `hass.config_entries` a config flow touches."""

    def __init__(self, entries: list[Any]) -> None:
        self.entries = entries
        self.updated: list[dict[str, Any]] = []
        self.reloaded: list[str] = []
        self.flow = SimpleNamespace(
            async_progress_by_handler=lambda *a, **k: [],
            async_abort=lambda flow_id: None,
        )

    def async_entry_for_domain_unique_id(self, domain: str, unique_id: str) -> Any:
        return next((e for e in self.entries if e.unique_id == unique_id), None)

    def async_entries(self, *args: Any, **kwargs: Any) -> list[Any]:
        return self.entries

    def async_get_known_entry(self, entry_id: str) -> Any:
        return next(e for e in self.entries if e.entry_id == entry_id)

    def async_update_entry(self, entry: Any, **changes: Any) -> bool:
        self.updated.append(changes)
        if "data" in changes:
            entry.data = changes["data"]
        return True

    def async_schedule_reload(self, entry_id: str) -> None:
        self.reloaded.append(entry_id)


def entry(unique_id: str = "u1") -> SimpleNamespace:
    """Return an existing entry, as the config flow sees one."""

    return SimpleNamespace(
        entry_id="entry-1",
        domain=DOMAIN,
        title="me@example.com",
        unique_id=unique_id,
        source=SOURCE_USER,
        data={
            "username": "me@example.com",
            "country_code": "fr",
            "access_token": "old-token",
            "device_id": "OLDDEVICE",
        },
        update_listeners=[],
    )


@pytest.fixture(autouse=True)
def fake_client(monkeypatch: pytest.MonkeyPatch) -> None:
    FakeClient.user_id = "u1"
    FakeClient.second_factor = True
    FakeClient.rate_limited = False
    monkeypatch.setattr(config_flow, "PicnicClient", FakeClient)
    monkeypatch.setattr(config_flow, "async_get_clientsession", lambda hass: None)


def make_flow(source: str, entries: list[Any], **context: Any) -> PicnicHaConfigFlow:
    flow = PicnicHaConfigFlow()
    flow.hass = SimpleNamespace(config_entries=FakeEntries(entries))
    flow.handler = DOMAIN
    flow.flow_id = "flow-1"
    flow.context = {"source": source, **context}
    return flow


ACCOUNT = {"username": " me@example.com ", "password": "right", "country_code": "fr"}


async def test_full_setup_with_a_second_factor() -> None:
    flow = make_flow(SOURCE_USER, [])

    result = await flow.async_step_user()
    assert (result["type"], result["step_id"]) == (FlowResultType.FORM, "user")

    result = await flow.async_step_user(ACCOUNT)
    assert result["step_id"] == "channel"

    result = await flow.async_step_channel({"channel": "sms"})
    assert result["step_id"] == "code"

    result = await flow.async_step_code({"code": "123456"})
    assert result["type"] is FlowResultType.CREATE_ENTRY
    assert result["title"] == "me@example.com"
    # The token that came after the code, and never the password.
    assert result["data"] == {
        "username": "me@example.com",
        "country_code": "fr",
        "access_token": "token-2fa",
        "device_id": "NEWDEVICE",
    }
    assert flow.unique_id == "u1"
    assert FakeClient.last.calls == [
        ("login", "me@example.com"),
        ("request_code", "sms"),
        ("verify_code", "123456"),
    ]


async def test_setup_without_a_second_factor() -> None:
    FakeClient.second_factor = False
    flow = make_flow(SOURCE_USER, [])

    result = await flow.async_step_user(ACCOUNT)

    assert result["type"] is FlowResultType.CREATE_ENTRY
    assert result["data"]["access_token"] == "token-login"


async def test_wrong_password_shows_the_form_again() -> None:
    flow = make_flow(SOURCE_USER, [])

    result = await flow.async_step_user({**ACCOUNT, "password": "wrong"})

    assert result["step_id"] == "user"
    assert result["errors"] == {"base": "invalid_auth"}


async def test_wrong_code_and_rate_limit() -> None:
    flow = make_flow(SOURCE_USER, [])
    await flow.async_step_user(ACCOUNT)
    await flow.async_step_channel({"channel": "email"})

    result = await flow.async_step_code({"code": "000000"})
    assert (result["step_id"], result["errors"]) == ("code", {"base": "invalid_code"})

    FakeClient.rate_limited = True
    result = await flow.async_step_channel({"channel": "sms"})
    assert result["errors"] == {"base": "rate_limited"}


async def test_same_account_twice() -> None:
    flow = make_flow(SOURCE_USER, [entry()])

    with pytest.raises(AbortFlow) as caught:
        await flow.async_step_user(ACCOUNT)

    assert caught.value.reason == "already_configured"


async def test_reauth_keeps_the_device_and_updates_the_token() -> None:
    existing = entry()
    flow = make_flow(SOURCE_REAUTH, [existing], entry_id="entry-1")

    result = await flow.async_step_reauth(existing.data)
    assert result["step_id"] == "reauth_confirm"
    assert result["description_placeholders"]["username"] == "me@example.com"

    await flow.async_step_reauth_confirm({"password": "right"})
    await flow.async_step_channel({"channel": "sms"})
    result = await flow.async_step_code({"code": "123456"})

    assert (result["type"], result["reason"]) == (
        FlowResultType.ABORT,
        "reauth_successful",
    )
    assert existing.data["access_token"] == "token-2fa"
    assert existing.data["device_id"] == "OLDDEVICE"
    assert flow.hass.config_entries.reloaded == ["entry-1"]


async def test_reauth_with_another_account() -> None:
    existing = entry(unique_id="u1")
    FakeClient.user_id = "u2"
    flow = make_flow(SOURCE_REAUTH, [existing], entry_id="entry-1")
    await flow.async_step_reauth(existing.data)

    with pytest.raises(AbortFlow) as caught:
        await flow.async_step_reauth_confirm({"password": "right"})

    assert caught.value.reason == "wrong_account"
