"""What is not vegetarian: told by the name, then by the ingredients.

Picnic labels nothing as vegetarian. A name is enough for a steak, not for a
"pizza royale"; the ingredients are on the page of the product, one heavy request
each. Only the products whose name leaves a doubt are worth it.

The words are French: the mode only exists in the French shop.
"""

from __future__ import annotations

from functools import lru_cache
import re
import unicodedata

COUNTRIES = frozenset({"fr"})

MEAT = "meat"
FISH = "fish"
#: Gelatine or animal fat: neither meat nor fish, and not vegetarian.
ANIMAL = "animal"


def _words(text: str) -> str:
    """Join words into a pattern, the longest first."""

    return "|".join(sorted(text.split(), key=len, reverse=True)).replace("_", " ")


# Every pattern below is for a text without capitals or accents: see `_plain`.

_MEATS = _words(
    """
    viande boeuf bovin bovine veau agneau mouton porc porcine cochon porcelet
    sanglier chevreuil lapin poulet poularde dinde dindonneau canard volaille
    pintade chapon jambon jambonneau lardon lard bacon chorizo saucisse saucisson
    salami salame rosette coppa pancetta speck prosciutto serrano bresaola pepperoni
    mortadelle fuet andouille andouillette boudin rillettes merguez chipolata
    knacki cervelas foie_gras gesier magret bouillon_de_poule poule_au_pot coq_au_vin
    """
)
_FISHES = _words(
    """
    poisson saumon thon cabillaud colin merlu merlan morue eglefin limande truite
    dorade panga tilapia sardine sardinelle maquereau anchois hareng rollmops
    surimi tarama crustace mollusque crevette gambas crabe homard langouste
    langoustine ecrevisse huitre calamar encornet poulpe seiche bulot escargot
    saint-jacques st-jacques fruits_de_mer oeufs_de_lompe lieu_noir lieu_jaune
    nuoc_mam nuoc-mam
    """
)
_ANIMALS = (
    r"gelatines?(?! vegetale)|saindoux|suif|collagene|couennes?"
    r"|(?:graisses?|matieres? grasses?) (?:animales?|d'oie)"
)
_MEAT = re.compile(rf"\b(?:{_MEATS})s?\b")
_FISH = re.compile(rf"\b(?:{_FISHES})s?\b")
_ANIMAL = re.compile(rf"\b(?:{_ANIMALS})\b")

#: Cuts and recipes: enough in a name, too vague among ingredients.
_MEAT_NAME = re.compile(
    r"\b(?:steaks?|steack|bifteck|entrecotes?|faux-filets?|rumstecks?|gigot|jarrets?|escalopes?"
    r"|paupiettes?|quiches? lorraines?|cassoulet|sans nitrite)\b"
)
_FISH_NAME = re.compile(
    r"\b(?:moules (?:de bouchot|decortiquees|marinieres|cuites)|brandade"
    r"|(?:filets?|dos|paves?) (?:de |d')?"
    r"(?:bar|sole|lieu|raie|perche|carrelet|julienne))\b"
)
#: Without its accents, a "pâté" is the "pâte" of a pizza.
_MEAT_ACCENTED = re.compile(r"\b(?:pâtés?|cailles?)\b")

#: A meat by name only, or one it does without.
_NOT_IT = re.compile(
    r"\b(?:coeurs? de boeuf|mouton (?:cadet|rothschild)|sans (?:viande|poisson)s?)\b"
)
#: "Saveur poulet rôti", "pour viandes": a taste, or what it goes with.
_TASTE = re.compile(
    rf"\b(?:gout|saveur|facon) (?:\w+ ){{0,2}}?(?:{_MEATS}|{_FISHES})s?\b"
)
_GOES_WITH = re.compile(
    rf"\b(?:pour|special|specialement) (?:\w+ ){{0,2}}?(?:{_MEATS}|{_FISHES})s?\b"
)
#: Seldom the meat they are named after: the ingredients tell.
_SELDOM = re.compile(
    r"\b(?:epices?|assaisonnements?|marinades?|aromates|chips|crackers?|biscuits?|tuiles"
    r"|chocolats?|lindt|kinder|milka)\b"
)

#: Plants that a dish of meat can hold too.
_SIDE = re.compile(
    r"\b(?:(?:huiles?|graisses?|matieres? grasses?) vegetales?"
    r"|(?:sauce|pousses? de|germes? de|huile de) soja)\b"
)
#: Made to do without.
_PLANT = re.compile(
    r"\b(?:vegeta(?:l|le|ux|les|rien|rienne|riens|riennes)|veges?|vegan\w*|veggie|soja|tofu"
    r"|seitan|tempeh|sans (?:viande|poisson)|happyvore|steaks? de legumes)\b"
)
_NOT_FOOD = re.compile(
    r"\b(?:chats?|chiens?|chatons?|chiots?|litiere|wc|desodorisant|couteaux?|couverts?"
    r"|purina|cesar (?:terrines?|patee|mini-filets)|whiskas|sheba|friskies|pedigree"
    r"|ultima|felix|royal canin|sterilises?|shampo\w+|lessive|vaisselle)\b"
)

#: Dishes, sauces, sweets: what hides meat, fish or gelatine.
_DOUBT = re.compile(
    rf"\b(?:{
        _words(
            '''
            pizza quiche tarte tourte flamiche flammekueche salade sandwich wrap
            panini croque croque-monsieur burger cheeseburger hamburger kebab tacos
            fajitas burrito nuggets cordon_bleu cordons_bleus feuillete friand
            lasagne ravioli raviole tortellini cappelletti cannelloni tortelloni risotto
            gratin hachis parmentier poelee plat plateau soupe veloute bouillon fond
            fumet sauce bolognaise carbonara nem samoussa accras sushi maki ramen
            nouilles couscous taboule chili curry paella tartiflette aligot galette
            crepe croquette boulettes brochette farci farcie moussaka choucroute
            blanquette terrine mousseline tartinable aperitif allumettes caesar
            piemontaise oceane pecheur roulade
            bonbon haribo lutti carambar krema dragibus guimauve chamallow marshmallow
            reglisse gelifie sucette tagada mentos mousse bavarois panna_cotta liegeois
            entremets charlotte miroir
            '''
        )
    })s?\b"
)

#: "Peut contenir : poissons": what the factory handles, not what is inside.
_MAY = (
    r"(?:peu(?:t|vent) (?:egalement |aussi )?contenir|traces?\b"
    r"|presence (?:eventuelle|possible)|fabrique (?:dans|sur)|elabore dans un atelier)"
)
_TRACES = re.compile(rf"\({_MAY}[^)]*\)|{_MAY}[^.]*")
#: "Eau*, lentilles… * Moins d'eau qu'une tranche de jambon": a note after the
#: list, from an asterisk that opens a sentence to the next asterisk.
_NOTE = re.compile(r"(?:^|[.;])\s*\*+\s*[a-z][^*]*")


def _plain(text: str) -> str:
    """Return a text without capitals, accents, ligatures or odd spaces."""

    text = text.lower().replace("œ", "oe").replace("\u2019", "'")
    text = "".join(
        char
        for char in unicodedata.normalize("NFD", text)
        if not unicodedata.combining(char)
    )
    return " ".join(text.split())


def _find(text: str) -> str | None:
    if _MEAT.search(text):
        return MEAT
    if _FISH.search(text):
        return FISH
    return ANIMAL if _ANIMAL.search(text) else None


def _food(name: str) -> str | None:
    """Return a name ready to be searched; `None` if it does without meat."""

    plain = _plain(name)
    if _PLANT.search(_SIDE.sub(" ", plain)) or _NOT_FOOD.search(plain):
        return None
    return _NOT_IT.sub(" ", plain)


@lru_cache(maxsize=8192)
def kind_of_name(name: str) -> str | None:
    """Return what a name says is in a product, when it leaves no doubt."""

    if (food := _food(name)) is None or _SELDOM.search(food):
        return None
    food = _GOES_WITH.sub(" ", _TASTE.sub(" ", food))
    if _MEAT_NAME.search(food) or _MEAT_ACCENTED.search(name.lower()):
        return MEAT
    return FISH if _FISH_NAME.search(food) else _find(food)


@lru_cache(maxsize=8192)
def is_doubtful(name: str, *, among_meat: bool = False) -> bool:
    """Return whether only the ingredients can tell.

    `among_meat` for what is filed with meat or fish: there, a name that says
    nothing ("le bon paris") is one more ham.
    """

    if (food := _food(name)) is None or kind_of_name(name) is not None:
        return False
    return among_meat or bool(_DOUBT.search(food) or _find(food))


@lru_cache(maxsize=2048)
def kind_of(name: str, ingredients: str | None) -> str | None:
    """Return what is not vegetarian in a product, as far as it is known.

    `ingredients` is `None` before its page was read, empty if it gives none.
    """

    if (food := _food(name)) is None:
        return None
    if (kind := kind_of_name(name)) is not None or ingredients is None:
        return kind
    if not ingredients:
        return _find(_GOES_WITH.sub(" ", _TASTE.sub(" ", food)))
    text = _NOT_IT.sub(" ", _TRACES.sub(" ", _NOTE.sub(" ", _plain(ingredients))))
    return _find(_TASTE.sub(" ", text))
