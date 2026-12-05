# Roadmap

## What the built-in integration does

The `picnic` integration shipped with Home Assistant offers delivery and cart
sensors, a to-do list for the cart (adding an item takes the first search
result) and an `add_product` action. It cannot choose a product, show slots or
read the purchase history.

## Principles

- **Our own API client**, inside the integration (`api.py`), without depending
  on `python-picnic-api2`. Endpoints come from the maintained libraries.
- **The API is the app's, not a public one**: it changes without notice. The
  client stays isolated behind one module, and every model ignores unknown
  fields.
- **No checkout**: confirming the order and paying stay in the Picnic app.
- **Side by side with the built-in integration**: the `picnic_ha` domain and a
  device name of its own, so neither gets entity ids ending in `_2`.

## Steps

0. **Probe** (`scripts/probe.py`): login with two-factor authentication,
   search, product page and barcode, cart (read, add, remove), deliveries,
   slots, history, on a French account.
1. Config flow with two-factor authentication (SMS or email).
2. `picnic_ha.search` action, with a response (`supports_response`).
3. Panel: usual list by aisle, promotions, cheaper equivalents, cart, slot and
   search; `picnic_ha.fill_cart` for automations.
4. The chosen slot and the last hour to order as calendar events.
5. Purchase history: the date each usual product was last delivered, in its
   window in the panel; next and last delivery sensors.
6. An event entity for the steps of a delivery, and the delivery ordered at the
   top of the panel and in the calendar.
