# Probing the Picnic API

`scripts/probe.py` checks the Picnic API on a real account, outside Home
Assistant, before any integration code relies on it. It uses the standard
library only.

## Credentials

Set `PICNIC_USERNAME`, `PICNIC_PASSWORD` and `PICNIC_COUNTRY` (default `FR`) in
the environment, or write them as `KEY=value` lines in
`_exchanges/credentials/picnic.env`. The environment wins. The `_exchanges/`
folder must stay out of git: check with
`git check-ignore -v _exchanges/credentials/picnic.env` before filling it.

The auth token and a random device id are kept in
`_exchanges/credentials/picnic_state.json`.

## Logging in

```sh
python scripts/probe.py login            # sends a code by SMS (--channel EMAIL)
python scripts/probe.py verify 123456    # completes the login
```

## Reading

```sh
python scripts/probe.py read-all --term lait [--gtin 3017620422003]
```

`read-all` changes nothing in the account: user, cart, slots, deliveries (all,
current, then the newest in detail), a search and the product page of its first
result, the purchases page, and a barcode if one is given.

Single calls: `user`, `search TERM`, `article ID`, `gtin GTIN`, `cart`, `slots`,
`deliveries [CURRENT|COMPLETED|CANCELLED]`, `delivery ID`, `purchases`.

## Writing (changes the real cart)

```sh
python scripts/probe.py cart-add s1001234 1
python scripts/probe.py cart-remove s1001234 1
python scripts/probe.py slot-set SLOT_ID
```

Add then remove the same product to leave the cart as it was. Checkout and
payment endpoints are deliberately absent.

## Output

Every answer is saved, untouched, as
`_exchanges/probe/<date>/<time>-<name>.json`: request, status, headers (without
the token or cookies) and body. These files hold personal data (address,
orders): they never leave `_exchanges/`. Test fixtures will be anonymised copies.

## Manners

One request at a time, at least 1.5 s apart, also between two runs (the time of
the last request is kept in the state file). A `429` stops the run and prints
`Retry-After`; nothing is retried automatically.

Exit codes: `0` done, `1` a request failed, `2` usage or missing credentials,
`3` rate limited, `4` login needed.

## What France answers (2026-12-02)

First run on a French account with two-factor authentication, no delivery yet.

| Call | Answer |
| --- | --- |
| `login` | 200, JSON with `second_factor_authentication_required: true`, a token in `x-picnic-auth` |
| `2fa/generate` (SMS) | 204, empty; the SMS arrives |
| `2fa/verify` | 204, empty, a new token in `x-picnic-auth` |
| `user` | 200, JSON; keys `address`, `completed_deliveries`, `customer_type`, `feature_toggles`, `household_details`… |
| `cart` | 200, JSON (`type: ORDER`): `items` (lines of `ORDER_ARTICLE`), `total_count`, `total_price` and `checkout_total_price` in cents (after discounts), `total_savings`, `delivery_slots`, `selected_slot` (`state`: `IMPLICIT` when Picnic puts it forward, `EXPLICIT` once chosen), `basket_sections`, `state_token` |
| slots in the cart | 44 slots over two weeks: `slot_id`, `window_start`, `window_end`, `cut_off_time` (ISO 8601 with offset), `is_available`, `minimum_order_value` (cents) |
| `/cart/delivery_slots` | 200, JSON: still answers |
| `deliveries/summary` | 200, `[]` with or without `CURRENT`: the account has no delivery yet, history still to check |
| `search` | 200, JSON PML tree (not React Server Components), about 1.2 MB for « lait »; 97 `SELLING_UNIT_TILE` with `id`, `name`, `display_price`, `unit_quantity` |
| `article` | 200, JSON PML; texts carry colour codes `#(#333333)…#(#333333)` |
| `purchases` | 200, JSON PML but no product: aisles (`HOUSEHOLD`, `PETS`…) load later through `SUSPENSE` nodes; to dig once the account has orders |

Writing calls, checked the same evening; the cart and its slot were left as they were:

| Call | Answer |
| --- | --- |
| `cart-add`, `cart-remove` | 200, the whole cart in the same shape as `GET /cart`; `total_count` and `total_price` follow |
| `slot-set` | 200, the whole cart with the new `selected_slot`; choosing the previous slot again works the same way |
| `gtin` | `picnic.app/fr/qr/gtin/<gtin>` answers 301 to `gtin-resolver-prod.fr.picnicinternational.com`, which answers 302 to `picnic.app/link/store/storefront/product-detail;id=<product id>`; no login needed |

Product pictures (2026-12-03): `/static/images/<image_id>/medium.png` on the storefront host, without `/api/15`,
answers 200 `image/png` without logging in.

Not checked yet: delivery detail and history (the account has no delivery yet), the aisles of the purchases page.

## The shop's pages (2026-12-03)

Pages are trees of widgets made for the app. What the integration reads in them:

| Page | What it gives |
| --- | --- |
| `promo-page-root` | Every product on promotion: the label ("2+1 offert") and, for half of them, the price before. No end date. |
| `search-page-root` | The aisles, in the order of the shop. |
| `L1-category-page-root?category_id=…` | The sections of an aisle, in the same shape as the aisles (2026-12-05). |
| `L2-category-page-root?category_id=…` | Every product of a section, with its family and its price per unit. |
| `product-details-page-root?id=…&show_category_action=true` | A link to the aisle, the section and the family of the product. Its ingredients, as the text right after the title `**Ingrédients**`; "Contient" and "Peut contenir" are followed by allergens (2026-12-04). A quarter of a megabyte to one. |

- The promotion is in `analytics.contexts[].data` of the widget around a tile;
  the price per unit is only in its displayed text ("€1.18/l").
- Products whose price drops with the number have `price_ranges` and no
  displayed price per unit: it is worked out from `unit_quantity`.
- **Out of stock**: only the search page tells, in its state:
  `sellingUnitIdsByFacetIds` holds the ids under `availability.AVAILABLE` and
  `availability.SHORT_TERM_UNAVAILABLE`. The tiles, the sections, the promotions
  and the product page say nothing. Searching a product's exact name answers a
  few tiles only (about 160 KB).
- **New products**: a text of the widget around the tile is exactly "Nouveau",
  wrapped in a colour. No page of all the new products was found.
- **Gifts in the cart**: the line has a `PRICE` decorator whose `display_price` is
  0, and the article is `IMMUTABLE`.

Nothing says that a product is vegetarian (2026-12-04): neither the tiles, nor the
product pages read, nor the filters of a search. Those filters
(`sellingUnitIdsByFacetIds`) also hold `category_level_3.<family>`, with the same
ids as the families of a section page, for every product found.

## Endpoints

Taken from the two maintained libraries,
[python-picnic-api2](https://github.com/codesalatdev/python-picnic-api) and
[picnic-api](https://github.com/MRVDH/picnic-api).
Base: `https://storefront-prod.<country>.picnicinternational.com/api/15`.

| Command | Request | Notes |
| --- | --- | --- |
| `login` | `POST /user/login` | `{key, secret: md5(password), client_id: 30100}`; token in the `x-picnic-auth` answer header |
| | `POST /user/2fa/generate` | `{channel: "SMS" \| "EMAIL"}` |
| `verify` | `POST /user/2fa/verify` | `{otp}`; 204, a new token in the header |
| `user` | `GET /user` | |
| `search` | `GET /pages/search-page-results?search_term=` | a page tree (PML) or React Server Components text |
| `article` | `GET /pages/product-details-page-root?id=` | same |
| `gtin` | `GET https://picnic.app/<country>/qr/gtin/<gtin>` | redirects until a `;id=` names the product |
| `cart` | `GET /cart` | also carries `delivery_slots` and `selected_slot` |
| `cart-add`, `cart-remove` | `POST /cart/add_product`, `/cart/remove_product` | `{product_id, count}`; answers with the cart |
| `slots` | `GET /cart`, `GET /cart/delivery_slots` | the second one is older |
| `slot-set` | `POST /cart/set_delivery_slot` | `{slot_id}`; answers with the cart |
| `deliveries` | `POST /deliveries/summary` | body: a list of statuses, `[]` for all |
| `delivery` | `GET /deliveries/<id>` | |
| `purchases` | `GET /pages/purchases-page-root` | the app's purchases page |
