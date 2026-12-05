"""What the household chose never to see: aisles, sections, words of a name.

The panel matches the words the same way (`frontend/src/services/list.ts`): the
two must stay alike.
"""

from __future__ import annotations

from dataclasses import dataclass
import re
from typing import Any
import unicodedata

from .models import Aisle

#: A word of a name, once accents and case are put aside.
_WORD = re.compile(r"[^\W_]+")


def _words(text: str) -> str:
    """Return the words of a text, accents and case aside, between spaces."""

    plain = "".join(
        char
        for char in unicodedata.normalize("NFKD", text)
        if not unicodedata.combining(char)
    ).lower()
    return f" {' '.join(_WORD.findall(plain))} "


def has_words(name: str, words: str) -> bool:
    """Return whether a name holds these words, in this order, whole."""

    wanted = _words(words)
    return wanted.strip() != "" and wanted in _words(name)


@dataclass(frozen=True)
class Section:
    """A section of an aisle, with the aisle it belongs to."""

    id: str
    name: str
    aisle_id: str


@dataclass(frozen=True)
class Hiding:
    """The aisles, sections and words hidden, for the whole house."""

    aisles: tuple[str, ...] = ()
    sections: tuple[Section, ...] = ()
    words: tuple[str, ...] = ()

    @property
    def hides_places(self) -> bool:
        """Return whether where a product stands matters."""

        return bool(self.aisles or self.sections)

    def reason(
        self, name: str, place: tuple[str, str] | None, aisles: list[Aisle]
    ) -> str | None:
        """Return why a product is hidden: the word, the aisle or the section."""

        for word in self.words:
            if has_words(name, word):
                return word
        if place is None:
            return None
        aisle_id, section_id = place
        if aisle_id in self.aisles:
            return next((a.name for a in aisles if a.id == aisle_id), aisle_id)
        for section in self.sections:
            if section.id == section_id:
                return section.name
        return None

    def as_dict(self) -> dict[str, Any]:
        """Describe it, as the storage keeps it and the panel reads it."""

        return {
            "aisles": list(self.aisles),
            "sections": [
                {"id": s.id, "name": s.name, "aisle_id": s.aisle_id}
                for s in self.sections
            ],
            "words": list(self.words),
        }

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> Hiding:
        """Read back what `as_dict` gave; the words once each."""

        words: dict[str, str] = {}
        for word in data.get("words", ()):
            if (word := word.strip()) and (key := _words(word).strip()):
                words.setdefault(key, word)
        return cls(
            aisles=tuple(dict.fromkeys(data.get("aisles", ()))),
            sections=tuple(
                {
                    s["id"]: Section(s["id"], s["name"], s["aisle_id"])
                    for s in data.get("sections", ())
                }.values()
            ),
            words=tuple(words.values()),
        )
