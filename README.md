# Picnic HA (unofficial)

An unofficial Home Assistant integration for [Picnic](https://picnic.app), the
grocery delivery service. It goes further than the built-in `picnic`
integration: choose the right product when searching, fill the cart from a
usual shopping list, follow purchase history, and see delivery slots.

> **Status: early development.** The panel, the usual list, the calendar, the
> delivery entities and the two actions work. The API was checked on a real French account first
> (`docs/probe.md`).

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

## The panel

*Picnic HA* in the sidebar holds the list of what the house usually buys:

- **My list**, aisle by aisle in the order of the shop. Tick what to take this
  time, set how many, then *Put in the cart*. Nothing reaches Picnic before.
- **Cheaper equivalents** on promotion, in *Promos* under *Cheaper than my
  list*: take one this time only, for good, or never see it again. The list
  itself shows only the choices you added.
- **Substitutes**: in the window of a product, the ones that will do when it is
  out of stock, in order. The first available is then shown under it: *Take it*
  puts it in its place until the usual product is back. Without a substitute,
  the closest product is proposed. A product out of stock stays out of the cart.
- **Variants**: other sizes, brands or flavours of a product of the list, each
  on its own line under it, the cheapest per kilo first, named by what tells it
  apart, with its price per kilo and how much dearer per kilo it is. Each line
  has its own number, 0 when it is not taken: take 2 × 160 g and 1 × 750 g, or
  1 coco and 2 fraise, at once; the product's line shows the mix and its total.
  You add them yourself: the other sizes, Picnic's similar products and the same
  family are proposed, or search. When the product is out of stock, a variant
  comes before the substitutes; a variant out of stock stays out of the cart.
- **Price per kilo** under the price of every product.
- **Sizes together**: in a search, the promos and the new products, the sizes
  of a product share one row, a pill for each.
- **Promos**: those on the list first, then those cheaper than the list,
  then all of them.
- **New**: the new products of the list's aisles, then all of Picnic's other
  new products, as its *Nouveautés* page lists them.
- **Cart**: what Picnic holds, with its total and what is left to the minimum.
- The delivery slot at the top, to see it and to change it. A delivery already
  ordered shows above it until it comes: its slot, then the arrival window,
  then *On the way*.
- **Product sheets**: touch a product's picture or name, in a search, the
  promotions, the new products or the cart, to see its highlights and
  allergens; ingredients, nutrition facts and the rest unfold one by one, and
  Picnic's alternatives come below. The window of a product of the list shows
  its sheet too, folded under *About the product* and without the
  alternatives, with the date it was last delivered and how many days ago;
  its name at home changes behind *…*. Touch the picture in a sheet to see it
  large, with Picnic's other pictures of the product.
- A search over the whole catalogue: the star keeps a product in the list, the
  plus puts it straight in the cart.
- **Vegetarian mode**, in the menu, for the whole house (French shop only): see
  below.
- **Hidden aisles**, in the menu, for the whole house: whole aisles, sections of
  an aisle, and words or brands of a name (« Tic Tac »), never seen in the
  search, the promotions, the new products or what is proposed. The *…* of a
  product's sheet hides its section, its aisle or a word of its name. The
  products of the list are never hidden.

A product is an equivalent when Picnic files it in the same family, it holds
between half and twice as much, and it costs at least 5 % less per kilo, litre
or piece. An organic product is only replaced by an organic one. Offers on
several units ("2+1 free") are shown, but not counted in the comparison.

Prices, promotions, aisles and the stock of the list are read once a day, one
page at a time, with one small search per product of the list for its stock, and
whenever *Update prices and stock* is pressed in the menu.

### The vegetarian mode

It hides the products with meat, fish, seafood, gelatine or animal fat from the
search, the promotions, the new products and what is proposed instead of a
product. A line says how many are hidden, and shows them on demand at the bottom
of the page, in their own sections: *Not vegetarian*, then *Hidden aisles*, each
product with its reason. Those of the list stay there, with a label, and still go in the cart. The two actions below
are not filtered.

Picnic labels nothing as vegetarian, so it is worked out: from the name first,
then, for prepared dishes, sauces and sweets, from the ingredients on the
product's page. Those are read in the background, one product at a time, and
remembered: the first time, a "pizza royale" is shown for a moment, then goes.
**It can be wrong**: rennet in cheese is not looked for, and some pages list no
ingredients. Read the label of what matters to you.

Where a product stands is read the same way, from its page, while an aisle or a
section is hidden: one page tells the place of its whole family. The first time,
the promotions and new products take a few minutes; until then, a product shows.

## The calendar

`calendar.picnic_ha_delivery` (its name follows the language of the house)
holds two events once a slot is chosen: the delivery, and the last hour to
order for it, to be reminded by an automation. The cart is read every hour, so
a slot chosen in the Picnic app shows up too.

Once ordered, a delivery stays in the calendar as *Picnic delivery (ordered)*,
on its slot, then on the arrival window Picnic announces on the day.

## Deliveries

Their ids follow the language of the house, like the calendar's.

- `sensor.picnic_ha_next_delivery`: when the next delivery arrives, the
  announced arrival window once known, the slot before that.
- `sensor.picnic_ha_last_delivery`: when the last one came.
- `event.picnic_ha_delivery_step`: an event at each step of a delivery,
  `ordered`, `arrival_window`, `on_the_way`, `delivered` or `cancelled`, to
  start an automation from.

Each carries `slot_start`, `slot_end`, `arrival_start`, `arrival_end` and the
`total` in euros. The deliveries are read with the cart, every hour, and every
ten minutes from three hours before a slot until an hour after it. A step is
told once, even across a restart; what happened before the integration was set
up is not.

```yaml
triggers:
  - trigger: state
    entity_id: event.picnic_ha_delivery_step
    not_from: unavailable
conditions:
  - condition: state
    entity_id: event.picnic_ha_delivery_step
    attribute: event_type
    state: on_the_way
actions:
  - action: notify.notify
    data:
      message: >-
        Picnic is on the way, arrival from
        {{ as_timestamp(trigger.to_state.attributes.arrival_start) | timestamp_custom('%H:%M') }}.
```

What each delivery of the last year brought is read once, a few deliveries an
hour, for the date each usual product was last bought.

## Actions

### Searching products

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
    available: true # false when out of stock
    image_url: https://…/medium.png
```

A field Picnic does not give is `null`. With several accounts, add
`config_entry_id` to say which one searches.

### Filling the cart

`picnic_ha.fill_cart` brings the cart up to the quantities of the list:

```yaml
action: picnic_ha.fill_cart
data:
  items: # optional, every ticked product if left out
    - Milk
    - s1000001 # a product id, as the search returns it
  quantity: 2 # optional, instead of the usual quantity (1 for an id)
response_variable: filled # optional
```

It tops the cart up: what is already there is not added again, so running it
twice changes nothing. The response lists what was `added`, `already_in_cart`,
`not_added` (Picnic refused it) and `out_of_stock` (not even tried), with the
cart's `total_count` and `total_price`. Without `response_variable`, the action fails if a product is missing at the end.

## Reporting a problem

On the integration's page, *Download diagnostics* in the menu of the account
gives a file to attach to an issue: what is known of the prices and the stock,
the products of the list and of the cart, and how the last requests to Picnic
went, searched words included. The login, the session, the address and the
delivery slots are not in it. Read it before posting it all the same.

## What it does not do

Placing the order and paying stay in the Picnic app.

## Living alongside the built-in integration

Picnic HA uses its own domain (`picnic_ha`) and its own device name, so both
integrations can be set up on the same account without their entity ids
clashing.

## License

MIT
