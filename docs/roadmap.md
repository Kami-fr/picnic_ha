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
3. Usual shopping list (name → product id) and an action that fills the cart.
4. Purchase history: last purchase and frequency sensors.
5. Slots as a calendar entity; a select to choose one if the API allows it.
6. An event entity for the steps of a delivery.
