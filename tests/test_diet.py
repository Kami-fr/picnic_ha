"""Tests for telling what is not vegetarian."""

from __future__ import annotations

import pytest

from custom_components.picnic_ha.diet import (
    ANIMAL,
    FISH,
    MEAT,
    is_doubtful,
    kind_of,
    kind_of_name,
)

PIZZA = (
    "Pâte (farine de BLÉ, eau), purée de tomates, jambon cuit standard 9 % [jambon de "
    "porc, eau, sel], mozzarella. Peut contenir : moutarde, œufs, poissons"
)
CHEESE_PIZZA = (
    "Farine de BLÉ, purée de tomate, MOZZARELLA, EDAM, huile de colza, sel. "
    "Peut contenir : SOJA, POISSONS, CRUSTACÉS"
)


@pytest.mark.parametrize(
    ("name", "kind"),
    [
        ("Paleron de bœuf cuit", MEAT),
        ("Pâté de campagne", MEAT),
        ("Steaks hachés 5%", MEAT),
        ("Quiches lorraine", MEAT),
        ("Maison des Saveurs jambon sec", MEAT),
        ("Nouilles au bœuf sauce soja", MEAT),
        ("Filets de sardines à l'huile végétale", FISH),
        ("Mélange fruits de mer", FISH),
        ("Noix de Saint-Jacques", FISH),
        ("Saindoux", ANIMAL),
    ],
)
def test_names_that_say_it(name: str, kind: str) -> None:
    """Nothing to read for these."""

    assert kind_of_name(name) == kind
    assert not is_doubtful(name)


@pytest.mark.parametrize(
    "name",
    [
        "Lait demi-écrémé",
        "Œufs de poules élevées en plein air",
        "Emmental râpé",
        "Pâte à tartiner noisettes",
        "Tomates cœur de bœuf",
        "Mouton Cadet bordeaux rouge",
        "Jambon végétal",
        "Fleury Michon jambon végé",
        "Lardons végés fumés",
        "Saucisses végétariennes",
        "Bloc de tofu fumé",
        "Croquettes pour chat au poulet",
    ],
)
def test_names_that_are_left_alone(name: str) -> None:
    """Neither hidden nor worth a request."""

    assert kind_of_name(name) is None
    assert not is_doubtful(name)


@pytest.mark.parametrize(
    "name",
    [
        "Pizza royale",
        "Salade caesar",
        "Haribo banan's",
        "Chips saveur poulet rôti",
        "Épices pour poisson",
        "Lapin en chocolat",
    ],
)
def test_names_that_leave_a_doubt(name: str) -> None:
    """Their ingredients have to be read."""

    assert kind_of_name(name) is None
    assert is_doubtful(name)


def test_a_silent_name_among_hams() -> None:
    """The family says what the name does not."""

    assert not is_doubtful("Le bon paris")
    assert is_doubtful("Le bon paris", among_meat=True)
    assert not is_doubtful("Jambon végétal", among_meat=True)


@pytest.mark.parametrize(
    ("name", "ingredients", "kind"),
    [
        ("Pizza royale", None, None),
        ("Pizza royale", PIZZA, MEAT),
        # What the factory also handles is not inside.
        ("Pizza 3 fromages", CHEESE_PIZZA, None),
        ("Salade", "Salade, sauce (peut contenir du lait), ANCHOIS en poudre", FISH),
        ("Haribo banan's", "sucre; sirop de glucose; gélatine; arôme", ANIMAL),
        ("Bonbons", "sucre, gélatine végétale", None),
        ("Soupe de légumes", "Eau, carottes, bouillon de poule", MEAT),
        ("Chips saveur poulet rôti", "Pommes de terre, sel, oignon", None),
        # A page that says nothing: back to the name.
        ("Pizza royale", "", None),
        ("Bœuf marinade citron", "", MEAT),
        ("Épices pour poisson", "", None),
        ("Knacki végétales", "Eau, blanc d'œuf, arôme naturel de porc", None),
        # A note after the list is not an ingredient; a star in the list is.
        (
            "Fleury Michon lentilles corail curry cumin",
            "Eau *, lentilles corail 20%, blanc d'OEUF poudre, bouillon (eau, CÉLERI)."
            " * Nous avons besoin de beaucoup d'eau : au final, moins d'eau qu'une"
            " tranche de jambon",
            None,
        ),
        ("Rillettes", "Viande de porc* 80%, sel. *Origine France", MEAT),
        (
            "Quiche",
            "Farine*, lardons* (porc), œufs. *Issu de l'agriculture biologique",
            MEAT,
        ),
    ],
)
def test_ingredients(name: str, ingredients: str | None, kind: str | None) -> None:
    """What was read settles the doubt."""

    assert kind_of(name, ingredients) == kind
