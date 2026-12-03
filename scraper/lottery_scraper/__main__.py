"""Actualiza public/data/results.json con los últimos sorteos.

Uso:  python -m lottery_scraper [ruta_results.json]
Cada fuente es independiente: si una falla, las otras se guardan igual y el proceso
termina con código 1 para que GitHub Actions avise del error.
"""

import logging
import sys
from pathlib import Path

from . import store
from .sources import loto5plus, telekino

# Para sumar un juego: crear su módulo en sources/ con fetch_draws(known) y agregarlo acá.
SOURCES = {"loto5plus": loto5plus, "telekino": telekino}
DEFAULT_PATH = Path(__file__).resolve().parents[2] / "public" / "data" / "results.json"


def main() -> int:
    logging.basicConfig(level=logging.INFO, format="%(levelname)s %(name)s: %(message)s")
    log = logging.getLogger("lottery_scraper")
    path = Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_PATH

    data = store.load(path)
    changed, failed = False, []
    for game_id, source in SOURCES.items():
        try:
            known = {d["sorteo"] for d in data["games"].get(game_id, {}).get("draws", [])}
            draws = source.fetch_draws(known)
            if store.merge(data, game_id, draws):
                changed = True
                log.info("%s: actualizado (%s)", game_id, ", ".join(str(d["sorteo"]) for d in draws))
            else:
                log.info("%s: sin novedades", game_id)
        except Exception:  # noqa: BLE001 - se registra y se sigue con las demás fuentes
            log.exception("%s: falló la actualización", game_id)
            failed.append(game_id)

    if changed:
        store.save(path, data)
        log.info("Guardado %s", path)
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
