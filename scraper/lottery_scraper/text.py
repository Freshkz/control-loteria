"""Helpers de texto compartidos por los conectores."""

import html
import re


def html_to_text(page: str) -> str:
    """HTML -> texto plano en una sola línea (sin scripts ni estilos)."""
    page = re.sub(r"(?s)<script.*?</script>|<style.*?</style>", " ", page)
    text = html.unescape(re.sub(r"<[^>]+>", " ", page))
    return re.sub(r"\s+", " ", text).strip()


def parse_money(value: str) -> int:
    """'1.838.447.559' o '18.896,50' -> entero de pesos."""
    value = value.replace(".", "").replace(",", ".")
    return round(float(value))


def to_iso(day: str, month: str, year: str) -> str:
    return f"{int(year):04d}-{int(month):02d}-{int(day):02d}"


def validate_numbers(numbers: list[int], count: int, low: int, high: int, label: str) -> list[int]:
    """Falla fuerte si la extracción no tiene sentido (mejor no publicar que publicar mal)."""
    if len(numbers) != count or len(set(numbers)) != count or not all(low <= n <= high for n in numbers):
        raise ValueError(f"{label}: números inválidos {numbers}")
    return sorted(numbers)
