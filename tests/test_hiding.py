"""Tests of what the household hides."""

from __future__ import annotations

from custom_components.picnic_ha.hiding import Hiding, Section, has_words
from custom_components.picnic_ha.models import Aisle


def test_words_are_whole_words_accents_and_case_aside() -> None:
    assert has_words("Tic tac menthe", "Tic Tac")
    assert has_words("Tic-Tac orange", "tic tac")
    assert has_words("L'Or dosettes Tassimo x16", "tassimo")
    assert has_words("Crème brûlée", "creme brulee")
    assert not has_words("Tictac menthe", "Tic Tac")
    assert not has_words("Tic tac menthe", "ta")
    assert not has_words("Tic tac menthe", " ")


def test_the_reason_of_a_hidden_product() -> None:
    hiding = Hiding(
        aisles=("590",),
        sections=(Section("6100", "Capsules", "582"),),
        words=("Tic Tac",),
    )
    aisles = [Aisle("590", "Vins, bières & apéritif")]

    assert hiding.reason("Tic tac menthe", None, aisles) == "Tic Tac"
    assert (
        hiding.reason("Bière blonde", ("590", "6000"), aisles)
        == "Vins, bières & apéritif"
    )
    assert hiding.reason("Capsules lungo", ("582", "6100"), aisles) == "Capsules"
    assert hiding.reason("Café moulu", ("582", "6101"), aisles) is None
    assert hiding.reason("Bière blonde", None, aisles) is None
    assert hiding.hides_places
    assert not Hiding(words=("Tic Tac",)).hides_places


def test_read_back_once_each() -> None:
    hiding = Hiding.from_dict(
        {
            "aisles": ["590", "590"],
            "sections": [{"id": "6100", "name": "Capsules", "aisle_id": "582"}],
            "words": ["Tic Tac", "tic tac ", "  ", "Tassimo"],
        }
    )

    assert hiding.aisles == ("590",)
    assert hiding.words == ("Tic Tac", "Tassimo")
    assert Hiding.from_dict(hiding.as_dict()) == hiding
    assert Hiding.from_dict({}) == Hiding()
