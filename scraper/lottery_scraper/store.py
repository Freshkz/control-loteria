"""Lectura/escritura del archivo de resultados que consume la web (public/data/results.json)."""

import json
from datetime import datetime, timezone
from pathlib import Path

MAX_DRAWS_PER_GAME = 120


def load(path: Path) -> dict:
    if path.exists():
        return json.loads(path.read_text(encoding="utf-8"))
    return {"updatedAt": None, "games": {}}


def merge(data: dict, game_id: str, draws: list[dict]) -> bool:
    """Agrega o actualiza sorteos (por número). Devuelve True si algo cambió."""
    game = data["games"].setdefault(game_id, {"draws": []})
    by_sorteo = {d["sorteo"]: d for d in game["draws"]}
    changed = False
    for draw in draws:
        if by_sorteo.get(draw["sorteo"]) != draw:
            by_sorteo[draw["sorteo"]] = draw
            changed = True
    game["draws"] = sorted(by_sorteo.values(), key=lambda d: -d["sorteo"])[:MAX_DRAWS_PER_GAME]
    return changed


def save(path: Path, data: dict) -> None:
    data["updatedAt"] = datetime.now(timezone.utc).isoformat(timespec="seconds")
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
