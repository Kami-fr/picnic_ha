"""Config flow for the Picnic HA integration.

Three steps, as the built-in integration has them: the account, then where to
send the second-factor code, then the code. Only the token is kept, never the
password; when Picnic stops accepting the token, a reauthentication asks for
the password again and goes through the same steps.
"""

from __future__ import annotations

from collections.abc import Mapping
import logging
from typing import Any

from homeassistant.config_entries import SOURCE_REAUTH, ConfigFlow, ConfigFlowResult
from homeassistant.const import (
    CONF_ACCESS_TOKEN,
    CONF_COUNTRY_CODE,
    CONF_PASSWORD,
    CONF_USERNAME,
)
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.selector import (
    SelectSelector,
    SelectSelectorConfig,
    SelectSelectorMode,
)
import voluptuous as vol

from .api import (
    TWO_FACTOR_CHANNELS,
    LoginResult,
    PicnicAuthError,
    PicnicClient,
    PicnicError,
    PicnicRateLimitedError,
    PicnicTwoFactorError,
)
from .const import CONF_DEVICE_ID, CONFIG_VERSION, COUNTRY_CODES, DOMAIN

_LOGGER = logging.getLogger(__name__)

CONF_CHANNEL = "channel"
CONF_CODE = "code"

STEP_USER_SCHEMA = vol.Schema(
    {
        vol.Required(CONF_USERNAME): str,
        vol.Required(CONF_PASSWORD): str,
        vol.Required(CONF_COUNTRY_CODE, default=COUNTRY_CODES[0]): SelectSelector(
            SelectSelectorConfig(
                options=COUNTRY_CODES,
                mode=SelectSelectorMode.DROPDOWN,
                translation_key="country",
            )
        ),
    }
)
STEP_REAUTH_SCHEMA = vol.Schema({vol.Required(CONF_PASSWORD): str})
STEP_CHANNEL_SCHEMA = vol.Schema(
    {
        vol.Required(CONF_CHANNEL, default=TWO_FACTOR_CHANNELS[0]): SelectSelector(
            SelectSelectorConfig(
                options=list(TWO_FACTOR_CHANNELS),
                mode=SelectSelectorMode.LIST,
                translation_key="channel",
            )
        ),
    }
)
STEP_CODE_SCHEMA = vol.Schema({vol.Required(CONF_CODE): str})


def _error_key(err: PicnicError) -> str:
    """Name the error the form shows."""

    if isinstance(err, PicnicTwoFactorError):
        return "invalid_code"
    if isinstance(err, PicnicAuthError):
        return "invalid_auth"
    if isinstance(err, PicnicRateLimitedError):
        return "rate_limited"
    return "cannot_connect"


class PicnicHaConfigFlow(ConfigFlow, domain=DOMAIN):
    """Handle the Picnic HA config flow."""

    VERSION = CONFIG_VERSION

    def __init__(self) -> None:
        """Start with no account."""

        self._client: PicnicClient | None = None
        self._login: LoginResult | None = None
        self._username: str = ""
        self._country: str = COUNTRY_CODES[0]

    def _new_client(self, country: str, device_id: str | None) -> PicnicClient:
        return PicnicClient(
            async_get_clientsession(self.hass), country, device_id=device_id
        )

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Ask for the account."""

        errors: dict[str, str] = {}
        if user_input is not None:
            self._username = user_input[CONF_USERNAME].strip()
            self._country = user_input[CONF_COUNTRY_CODE]
            if (error := await self._async_login(user_input[CONF_PASSWORD])) is None:
                return await self._async_after_login()
            errors["base"] = error

        return self.async_show_form(
            step_id="user",
            data_schema=self.add_suggested_values_to_schema(
                STEP_USER_SCHEMA, user_input or {}
            ),
            errors=errors,
        )

    async def async_step_reauth(
        self, entry_data: Mapping[str, Any]
    ) -> ConfigFlowResult:
        """Start over when Picnic no longer accepts the token."""

        self._username = entry_data[CONF_USERNAME]
        self._country = entry_data[CONF_COUNTRY_CODE]
        return await self.async_step_reauth_confirm()

    async def async_step_reauth_confirm(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Ask for the password again."""

        errors: dict[str, str] = {}
        if user_input is not None:
            if (error := await self._async_login(user_input[CONF_PASSWORD])) is None:
                return await self._async_after_login()
            errors["base"] = error

        return self.async_show_form(
            step_id="reauth_confirm",
            data_schema=STEP_REAUTH_SCHEMA,
            description_placeholders={"username": self._username},
            errors=errors,
        )

    async def async_step_channel(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Ask where to send the second-factor code, then send it."""

        assert self._client is not None
        errors: dict[str, str] = {}
        if user_input is not None:
            try:
                await self._client.request_code(user_input[CONF_CHANNEL])
            except PicnicError as err:
                errors["base"] = _error_key(err)
            except Exception:
                _LOGGER.exception("Unexpected error while sending the code")
                errors["base"] = "unknown"
            else:
                return await self.async_step_code()

        return self.async_show_form(
            step_id="channel", data_schema=STEP_CHANNEL_SCHEMA, errors=errors
        )

    async def async_step_code(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Ask for the code received."""

        assert self._client is not None
        errors: dict[str, str] = {}
        if user_input is not None:
            try:
                await self._client.verify_code(user_input[CONF_CODE])
            except PicnicError as err:
                errors["base"] = _error_key(err)
            except Exception:
                _LOGGER.exception("Unexpected error while checking the code")
                errors["base"] = "unknown"
            else:
                return await self._async_finish()

        return self.async_show_form(
            step_id="code", data_schema=STEP_CODE_SCHEMA, errors=errors
        )

    async def _async_login(self, password: str) -> str | None:
        """Log in; return the error to show, or `None`."""

        device_id = None
        if self.source == SOURCE_REAUTH:
            device_id = self._get_reauth_entry().data.get(CONF_DEVICE_ID)
        self._client = self._new_client(self._country, device_id)
        try:
            self._login = await self._client.login(self._username, password)
        except PicnicError as err:
            return _error_key(err)
        except Exception:
            _LOGGER.exception("Unexpected error while logging in")
            return "unknown"
        return None

    async def _async_after_login(self) -> ConfigFlowResult:
        """Check the account is the right one, then ask for a code if needed."""

        assert self._login is not None
        await self.async_set_unique_id(self._login.user_id)
        if self.source == SOURCE_REAUTH:
            self._abort_if_unique_id_mismatch(reason="wrong_account")
        else:
            self._abort_if_unique_id_configured()
        if self._login.second_factor_required:
            return await self.async_step_channel()
        return await self._async_finish()

    async def _async_finish(self) -> ConfigFlowResult:
        """Keep the token, never the password."""

        assert self._client is not None
        data = {
            CONF_USERNAME: self._username,
            CONF_COUNTRY_CODE: self._country,
            CONF_ACCESS_TOKEN: self._client.token,
            CONF_DEVICE_ID: self._client.device_id,
        }
        if self.source == SOURCE_REAUTH:
            return self.async_update_reload_and_abort(
                self._get_reauth_entry(), data_updates=data
            )
        return self.async_create_entry(title=self._username, data=data)
