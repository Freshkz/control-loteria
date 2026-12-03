"""Loto 5 Plus — fuente oficial: Lotería de la Ciudad (LOTBA).

El sitio carga los datos de `includes/resultados-data.php?sorteo=N`, que devuelve JS con
`window.PREMIOS_DATA = [...]` (números, ganadores y premio por ganador).
"""

import json
import logging
import re

from ..http import fetch_text
from ..text import validate_numbers

log = logging.getLogger(__name__)

BASE_URL = "https://loto5.loteriadelaciudad.gob.ar/"
DATA_URL = BASE_URL + "includes/resultados-data.php?sorteo={sorteo}"
BACKFILL = 6  # sorteos anteriores a buscar si faltan


def latest_sorteo() -> int:
    match = re.search(r"resultados-data\.php\?sorteo=(\d+)", fetch_text(BASE_URL))
    if not match:
        raise ValueError("Loto 5: no se encontró el último sorteo en la portada")
    return int(match.group(1))


def _js_array(js: str, name: str) -> list:
    match = re.search(rf"window\.{name}\s*=\s*(\[.*?\]);\s*window", js, re.S)
    return json.loads(match.group(1)) if match else []


def parse_draw(js: str) -> dict | None:
    """Convierte la respuesta de resultados-data.php al formato común. None si aún no hay datos."""
    premios = _js_array(js, "PREMIOS_DATA")
    resultados = _js_array(js, "RESULTADOS_DATA")
    base = premios[0] if premios else (resultados[0] if resultados else None)
    if not base:
        return None

    numbers = validate_numbers(
        [int(n) for n in base["numeros_juegos"]["Tradicional"]], 5, 0, 36, f"Loto 5 {base['sorteo']}"
    )
    prizes = []
    for juego in base.get("juegos", []):
        if juego.get("juego") != "Tradicional":
            continue
        for nivel in juego["niveles"]:
            winners = 0 if str(nivel["ganadores"]).upper() == "VACANTE" else int(nivel["ganadores"])
            prizes.append({
                "hits": int(nivel["label"].split()[0]),
                "winners": winners,
                "perWinner": round(nivel.get("premio_unid") or 0),
                "pool": round(nivel.get("pozo") or 0),
            })

    day, month, year = base["fecha"].split("/")
    sorteo = int(base["sorteo"])
    files = base.get("archivos") or {}
    return {
        "sorteo": sorteo,
        "date": f"{year}-{month}-{day}",
        "parts": {"loto5plus": {"numbers": numbers, "prizes": sorted(prizes, key=lambda p: -p["hits"])}},
        "source": {
            "name": "Lotería de la Ciudad",
            "url": BASE_URL,
            "pdf": BASE_URL + files["extracto"] if files.get("extracto") else None,
        },
    }


def fetch_draws(known: set[int]) -> list[dict]:
    """Último sorteo + los anteriores que falten. Siempre refresca el último (premios tardíos)."""
    latest = latest_sorteo()
    wanted = [latest] + [s for s in range(latest - 1, latest - 1 - BACKFILL, -1) if s not in known]
    draws = []
    for sorteo in wanted:
        draw = parse_draw(fetch_text(DATA_URL.format(sorteo=sorteo)))
        if draw:
            draws.append(draw)
        else:
            log.info("Loto 5: sorteo %s todavía sin datos", sorteo)
    return draws
