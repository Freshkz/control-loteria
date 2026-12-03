"""Telekino + Rekino — fuente oficial: telekino.com.ar/Resultados.

La página (Blazor, prerenderizada) trae en texto el último sorteo: números del Telekino,
tabla de premios, números del Rekino, su tabla, premios por número de cartón y caducidad.
Los sorteos anteriores solo se ven con interacción, así que el historial se va acumulando
corrida a corrida.
"""

import re

from ..http import fetch_text
from ..text import html_to_text, parse_money, to_iso, validate_numbers

URL = "https://www.telekino.com.ar/Resultados"

FIFTEEN = r"((?:\b\d{2}\b ){14}\b\d{2}\b)"
PRIZE_ROW = re.compile(r"\b(\d{1,2}) ACIERTOS\s+(VACANTE|[\d.]+)\s*(?:\$\s*([\d.,]+))?")


def _prizes(segment: str) -> list[dict]:
    prizes = []
    for hits, winners, amount in PRIZE_ROW.findall(segment):
        vacant = winners == "VACANTE"
        prizes.append({
            "hits": int(hits),
            "winners": 0 if vacant else int(winners.replace(".", "")),
            "perWinner": 0 if vacant or not amount else parse_money(amount),
            "pool": None,
        })
    return prizes


def _numbers(group: str, label: str) -> list[int]:
    return validate_numbers([int(n) for n in group.split()], 15, 1, 25, label)


def parse_results(page: str) -> dict:
    text = html_to_text(page)

    head = re.search(rf"\b(\d{{4}}) (\d{{2}})/(\d{{2}})/(\d{{4}}) {FIFTEEN}", text)
    if not head:
        raise ValueError("Telekino: no se encontró el encabezado del sorteo")
    sorteo = int(head.group(1))
    telekino_numbers = _numbers(head.group(5), f"Telekino {sorteo}")

    rekino = re.search(rf"{FIFTEEN}(?= CATEGOR)", text[head.end():])
    if not rekino:
        raise ValueError("Telekino: no se encontraron los números del Rekino")
    rekino_start, rekino_end = head.end() + rekino.start(), head.end() + rekino.end()
    rekino_numbers = _numbers(rekino.group(1), f"Rekino {sorteo}")

    tail = text[rekino_end:]
    cut = re.search(r"PREMIOS CON EL N|CADUCIDAD|TOTAL DE GANADORES", tail)
    rekino_segment = tail[: cut.start()] if cut else tail

    telekino_prizes = _prizes(text[head.end():rekino_start])
    if not telekino_prizes:
        raise ValueError("Telekino: tabla de premios vacía")

    carton_prizes = None
    amount = re.search(r"UN PREMIO DE \$\s*([\d.,]+) PARA C/U", tail)
    cartones_zone = re.search(r"VENDIDO EN(.*?)(?:CADUCIDAD|TOTAL DE GANADORES)", tail)
    if amount and cartones_zone:
        cartones = [int(c.replace(".", "")) for c in re.findall(r"\b\d{1,3}(?:\.\d{3})+\b", cartones_zone.group(1))]
        carton_prizes = {"amount": parse_money(amount.group(1)), "cartones": cartones}

    expires = re.search(r"CADUCIDAD (\d{2}) (\d{2}) (\d{4})", tail)
    next_draw = re.search(r"PR.XIMO SORTEO N.MERO (\d+) FECHA (\d{2}) (\d{2}) (\d{4})", tail)

    return {
        "sorteo": sorteo,
        "date": to_iso(head.group(2), head.group(3), head.group(4)),
        "expires": to_iso(*expires.groups()) if expires else None,
        "parts": {
            "telekino": {"numbers": telekino_numbers, "prizes": telekino_prizes},
            "rekino": {"numbers": rekino_numbers, "prizes": _prizes(rekino_segment)},
        },
        "cartonPrizes": carton_prizes,
        "next": {"sorteo": int(next_draw.group(1)), "date": to_iso(*next_draw.groups()[1:])} if next_draw else None,
        "source": {"name": "Telekino (oficial)", "url": URL, "pdf": None},
    }


def fetch_draws(known: set[int]) -> list[dict]:  # noqa: ARG001 - misma firma que el resto de las fuentes
    return [parse_results(fetch_text(URL))]
