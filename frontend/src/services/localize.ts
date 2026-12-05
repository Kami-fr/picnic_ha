/** Panel translations. English is the fallback. */

const EN = {
  my_list: "My list",
  promotions: "Promos",
  new_products: "New",
  cart: "Cart",
  search: "Search",
  search_hint: "Product, brand…",
  search_start: "Search the whole Picnic catalogue.",
  search_nothing: "Nothing found. Try another word.",
  back: "Back",
  more: "More",
  close: "Close",
  loading: "Loading…",
  refresh_prices: "Update prices and stock",
  refreshing: "Updating prices and stock…",
  refreshed: "Prices of {when}",
  never_refreshed: "Prices not read yet",

  vegetarian: "Vegetarian mode",
  vegetarian_for: "For the whole house",
  hidden_one: "{count} product hidden",
  hidden_other: "{count} products hidden",
  revealed_one: "{count} product that is not vegetarian",
  revealed_other: "{count} products that are not vegetarian",
  show: "Show",
  hide: "Hide",
  kind_meat: "Meat",
  kind_fish: "Fish",
  kind_animal: "Not vegetarian",

  no_slot: "Choose a delivery slot",
  order_placed: "Order placed",
  order_announced: "Order placed · arrival time announced",
  order_on_the_way: "On the way",
  last_purchase_today: "Last bought today",
  last_purchase_one: "Last bought on {date}, {count} day ago",
  last_purchase_other: "Last bought on {date}, {count} days ago",
  order_before: "Order before {when}",
  cut_off_passed: "Too late to order for this slot",
  slot_title: "Delivery slot",
  slot_none: "Picnic offers no slot at the moment.",
  slot_full: "Full",
  slot_app: "Choosing a slot does not place the order: that stays in the Picnic app.",

  empty_list: "Your list is empty. Search for a product and press the star to keep it here.",
  other_aisle: "Other",
  products_one: "{count} product",
  products_other: "{count} products",
  minimum: "Minimum {amount}",
  minimum_left: "{amount} to the minimum",
  fill: "Put in the cart",
  filling: "Adding…",
  fill_added_one: "{count} product added to the cart",
  fill_added_other: "{count} products added to the cart",
  fill_nothing: "Everything was in the cart already",
  fill_missing: "Picnic did not take: {names}",
  fill_out_of_stock: "Out of stock, not in the cart: {names}",

  this_time: "This time",
  instead_of: "Instead of {name}",
  take_back: "Back to my usual product",
  in_my_list: "In your list",
  cheaper: "Cheaper",
  usually: "usually {amount}",
  each_time: "Always",
  once: "This time",
  never: "Never propose this product again",
  instead_price: "Instead of {count} × {amount}",

  out_of_stock: "Out of stock",
  missing_one: "{count} product out of stock",
  missing_other: "{count} products out of stock",
  substitute: "Substitute",
  substitutes: "Substitutes, in order",
  substitute_add: "Add a substitute",
  substitute_remove: "Remove the substitute",
  substitute_for: "Substitute for {name}",
  substitute_search: "Search for another product…",
  substitute_none: "No other product known in this family. Search for one.",
  same_family: "Same family",
  closest: "The closest",
  take: "Take it",
  pick: "Choose",

  item_name: "Name at home",
  item_remove: "Take off my list",
  save: "Save",
  select: "Take {name}",
  less: "Less {name}",
  plus: "More {name}",

  promo_in_list: "In my list",
  promo_cheaper: "Cheaper than my list",
  promo_all: "All promotions",
  promo_none: "No promotion read yet.",
  new_product: "New",
  new_in_sections: "In my aisles",
  new_on_promotion: "On promotion",
  new_none: "Nothing new in your aisles or among the promotions.",
  add_to_list: "Keep in my list",
  remove_from_list: "Take off my list",
  add_to_cart: "Add to the cart",
  added_to_cart: "{name} is in the cart",
  added_to_list: "{name} is in your list",

  empty_cart: "The cart is empty.",
  cart_savings: "{amount} saved",
  cart_app: "The order is placed in the Picnic app.",

  error_auth_failed: "Picnic no longer accepts this session. Sign in again from the integration's page.",
  error_rate_limited: "Picnic asks to slow down. Wait a few minutes before trying again.",
  error_cannot_connect: "Picnic could not be reached. Try again in a moment.",
  error_not_loaded: "The Picnic account is not connected. Check the integration's page.",
  error_unknown_product: "This product is not known any more. Search for it again.",
  error_other: "Something unexpected happened. Try again in a moment.",
};

export type Key = keyof typeof EN;

const FR: Record<Key, string> = {
  my_list: "Ma liste",
  promotions: "Promos",
  new_products: "Nouveau",
  cart: "Panier",
  search: "Chercher",
  search_hint: "Produit, marque…",
  search_start: "Cherchez dans tout le catalogue Picnic.",
  search_nothing: "Rien trouvé. Essayez un autre mot.",
  back: "Retour",
  more: "Plus",
  close: "Fermer",
  loading: "Chargement…",
  refresh_prices: "Mettre à jour prix et stock",
  refreshing: "Mise à jour des prix et du stock…",
  refreshed: "Prix du {when}",
  never_refreshed: "Prix pas encore lus",

  vegetarian: "Mode végétarien",
  vegetarian_for: "Pour toute la maison",
  hidden_one: "{count} produit masqué",
  hidden_other: "{count} produits masqués",
  revealed_one: "{count} produit non végétarien",
  revealed_other: "{count} produits non végétariens",
  show: "Afficher",
  hide: "Masquer",
  kind_meat: "Viande",
  kind_fish: "Poisson",
  kind_animal: "Non végétarien",

  no_slot: "Choisir un créneau de livraison",
  order_placed: "Commande passée",
  order_announced: "Commande passée · heure d'arrivée annoncée",
  order_on_the_way: "En route",
  last_purchase_today: "Dernier achat aujourd'hui",
  last_purchase_one: "Dernier achat le {date}, il y a {count} jour",
  last_purchase_other: "Dernier achat le {date}, il y a {count} jours",
  order_before: "À commander avant {when}",
  cut_off_passed: "Trop tard pour commander sur ce créneau",
  slot_title: "Créneau de livraison",
  slot_none: "Picnic ne propose aucun créneau pour le moment.",
  slot_full: "Complet",
  slot_app: "Choisir un créneau ne passe pas la commande : elle se passe dans l'application Picnic.",

  empty_list: "Votre liste est vide. Cherchez un produit et touchez l'étoile pour le garder ici.",
  other_aisle: "Autres",
  products_one: "{count} produit",
  products_other: "{count} produits",
  minimum: "Minimum {amount}",
  minimum_left: "Encore {amount} avant le minimum",
  fill: "Mettre au panier",
  filling: "Ajout…",
  fill_added_one: "{count} produit ajouté au panier",
  fill_added_other: "{count} produits ajoutés au panier",
  fill_nothing: "Tout était déjà dans le panier",
  fill_missing: "Picnic n'a pas pris : {names}",
  fill_out_of_stock: "En rupture, pas dans le panier : {names}",

  this_time: "Cette fois",
  instead_of: "À la place de {name}",
  take_back: "Reprendre mon produit habituel",
  in_my_list: "Dans votre liste",
  cheaper: "Moins cher",
  usually: "{amount} d'habitude",
  each_time: "Toujours",
  once: "Cette fois",
  never: "Ne plus proposer ce produit",
  instead_price: "Au lieu de {count} × {amount}",

  out_of_stock: "En rupture",
  missing_one: "{count} produit en rupture",
  missing_other: "{count} produits en rupture",
  substitute: "Substitut",
  substitutes: "Substituts, dans l'ordre",
  substitute_add: "Ajouter un substitut",
  substitute_remove: "Retirer le substitut",
  substitute_for: "Substitut pour {name}",
  substitute_search: "Chercher un autre produit…",
  substitute_none: "Aucun autre produit connu dans cette famille. Cherchez-en un.",
  same_family: "Même famille",
  closest: "Le plus proche",
  take: "Prendre",
  pick: "Choisir",

  item_name: "Nom à la maison",
  item_remove: "Retirer de ma liste",
  save: "Enregistrer",
  select: "Prendre {name}",
  less: "Moins de {name}",
  plus: "Plus de {name}",

  promo_in_list: "Dans ma liste",
  promo_cheaper: "Moins cher que ma liste",
  promo_all: "Toutes les promos",
  promo_none: "Aucune promo lue pour le moment.",
  new_product: "Nouveau",
  new_in_sections: "Dans mes rayons",
  new_on_promotion: "En promo",
  new_none: "Rien de nouveau dans vos rayons ni dans les promos.",
  add_to_list: "Garder dans ma liste",
  remove_from_list: "Retirer de ma liste",
  add_to_cart: "Ajouter au panier",
  added_to_cart: "{name} est dans le panier",
  added_to_list: "{name} est dans votre liste",

  empty_cart: "Le panier est vide.",
  cart_savings: "{amount} économisés",
  cart_app: "La commande se passe dans l'application Picnic.",

  error_auth_failed: "Picnic n'accepte plus cette session. Reconnectez-vous depuis la page de l'intégration.",
  error_rate_limited: "Picnic demande de ralentir. Attendez quelques minutes avant de réessayer.",
  error_cannot_connect: "Picnic est injoignable. Réessayez dans un instant.",
  error_not_loaded: "Le compte Picnic n'est pas connecté. Voyez la page de l'intégration.",
  error_unknown_product: "Ce produit n'est plus connu. Cherchez-le de nouveau.",
  error_other: "Un imprévu est survenu. Réessayez dans un instant.",
};

export const LANGUAGES: Record<string, Record<Key, string>> = { en: EN, fr: FR };

export type Localizer = (key: Key, values?: Record<string, string | number>) => string;

export function localizer(language: string): Localizer {
  const texts = LANGUAGES[language.split("-")[0].toLowerCase()] ?? EN;

  return (key, values = {}) =>
    texts[key].replace(/\{(\w+)\}/g, (whole, name: string) => String(values[name] ?? whole));
}

/** Pick the singular or the plural of a counted text. */
export function counted(
  localize: Localizer,
  language: string,
  key: "products" | "fill_added" | "missing" | "hidden" | "revealed" | "last_purchase",
  count: number,
  values: Record<string, string | number> = {},
): string {
  const form = new Intl.PluralRules(language).select(count) === "one" ? "one" : "other";

  return localize(`${key}_${form}`, { ...values, count });
}

/** Name an error the integration sent, or anything else that went wrong. */
export function errorText(localize: Localizer, error: unknown): string {
  const key = `error_${(error as { code?: string } | null)?.code}`;

  return localize(key in EN ? (key as Key) : "error_other");
}
