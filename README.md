# Picnic HA (unofficial)

An unofficial Home Assistant integration for [Picnic](https://picnic.app), the
grocery delivery service. It goes further than the built-in `picnic`
integration: choose the right product when searching, fill the cart from a
usual shopping list, follow purchase history, and see delivery slots.

> **Status: early development.** The integration signs in, with two-step
> verification, and offers a product search action; no entity yet. The API was
> checked on a real French account first (`docs/probe.md`).

## Installation

1. In HACS, add `https://github.com/Kami-fr/picnic_ha` as a custom repository
   of type *Integration*, then download *Picnic HA (unofficial)*.
2. Restart Home Assistant.
3. *Settings › Devices & services › Add integration › Picnic HA (unofficial)*:
   your Picnic email, password and country, then the code Picnic sends by SMS
   or email. Only a session token is stored, never the password.

> **Unofficial.** Picnic publishes no API. This integration uses the endpoints
> of the Picnic mobile app, which can change at any time. It is not affiliated
> with or endorsed by Picnic.

## Searching products

`picnic_ha.search` returns the products matching a term, best match first, as
the app would show them:

```yaml
action: picnic_ha.search
data:
  term: lait demi-écrémé
  limit: 3 # optional, 10 by default, 100 at most
response_variable: found
```

```yaml
products:
  - id: s1000001
    name: Lait demi-écrémé
    price: 1.09 # in euros
    unit_quantity: 1 L
    max_count: 30 # how many the cart accepts
    image_url: https://…/medium.png
```

A field Picnic does not give is `null`. With several accounts, add
`config_entry_id` to say which one searches.

## Planned features

1. A usual shopping list (name → product) and an action that adds it to the cart.
2. Purchase history: last purchase and purchase frequency sensors.
3. Delivery slots as a calendar, and a select to choose one if the API allows it.
4. An event entity for the steps of a delivery.

Placing the order and paying stay in the Picnic app.

## Living alongside the built-in integration

Picnic HA uses its own domain (`picnic_ha`) and its own device name, so both
integrations can be set up on the same account without their entity ids
clashing.

## License

MIT
