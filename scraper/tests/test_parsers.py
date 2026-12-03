"""Tests de los conectores contra páginas oficiales reales guardadas (fixtures/)."""

import unittest
from pathlib import Path

from lottery_scraper.sources import loto5plus, telekino

FIXTURES = Path(__file__).parent / "fixtures"


def fixture(name: str) -> str:
    return (FIXTURES / name).read_text(encoding="utf-8", errors="replace")


class TelekinoTest(unittest.TestCase):
    def setUp(self):
        self.draw = telekino.parse_results(fixture("telekino_resultados.html"))

    def test_sorteo_y_numeros(self):
        self.assertEqual(self.draw["sorteo"], 2456)
        self.assertEqual(self.draw["date"], "2026-11-29")
        self.assertEqual(self.draw["parts"]["telekino"]["numbers"],
                         [1, 4, 6, 7, 8, 9, 12, 13, 14, 15, 19, 21, 23, 24, 25])
        self.assertEqual(self.draw["parts"]["rekino"]["numbers"],
                         [1, 2, 4, 6, 7, 10, 12, 13, 14, 15, 16, 19, 20, 21, 22])

    def test_premios(self):
        tk = {p["hits"]: p for p in self.draw["parts"]["telekino"]["prizes"]}
        self.assertEqual(sorted(tk), [12, 13, 14, 15])
        self.assertEqual(tk[15]["perWinner"], 1_838_447_559)
        self.assertEqual(tk[12]["winners"], 7907)
        rk = self.draw["parts"]["rekino"]["prizes"]
        self.assertEqual(rk, [{"hits": 14, "winners": 24, "perWinner": 222_740, "pool": None}])

    def test_carton_caducidad_proximo(self):
        self.assertEqual(self.draw["cartonPrizes"]["amount"], 3_000_000)
        self.assertEqual(self.draw["cartonPrizes"]["cartones"], [112788, 362017, 621552, 705137, 825643])
        self.assertEqual(self.draw["expires"], "2026-12-22")
        self.assertEqual(self.draw["next"], {"sorteo": 2457, "date": "2026-12-06"})


class Loto5Test(unittest.TestCase):
    def test_parse(self):
        draw = loto5plus.parse_draw(fixture("loto5_resultados_data.js"))
        self.assertEqual(draw["sorteo"], 1472)
        self.assertEqual(draw["date"], "2026-11-28")
        self.assertEqual(draw["parts"]["loto5plus"]["numbers"], [20, 24, 29, 34, 36])
        prizes = {p["hits"]: p for p in draw["parts"]["loto5plus"]["prizes"]}
        self.assertEqual(prizes[5]["winners"], 0)
        self.assertEqual(prizes[4]["perWinner"], 828_846)
        self.assertEqual(prizes[3]["perWinner"], 15_875)

    def test_sin_datos(self):
        self.assertIsNone(loto5plus.parse_draw("window.RESULTADOS_DATA = [];window.PREMIOS_DATA = [];window.X=0;"))


if __name__ == "__main__":
    unittest.main()
