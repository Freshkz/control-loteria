"""Descargas HTTP con reintentos. Solo librería estándar (sin dependencias)."""

import logging
import time
import urllib.request

log = logging.getLogger(__name__)

USER_AGENT = "Mozilla/5.0 (compatible; ControlLoteriaBot/1.0; consulta semanal de resultados)"
TIMEOUT_S = 30
RETRIES = 3


def fetch_text(url: str) -> str:
    """Devuelve el cuerpo como texto. Reintenta con espera creciente ante errores de red."""
    last_error: Exception | None = None
    for attempt in range(1, RETRIES + 1):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
            with urllib.request.urlopen(req, timeout=TIMEOUT_S) as resp:
                charset = resp.headers.get_content_charset() or "utf-8"
                return resp.read().decode(charset, errors="replace")
        except Exception as exc:  # noqa: BLE001 - se reintenta cualquier fallo de red
            last_error = exc
            log.warning("Fallo %s (intento %d/%d): %s", url, attempt, RETRIES, exc)
            time.sleep(2**attempt)
    raise RuntimeError(f"No se pudo descargar {url}") from last_error
