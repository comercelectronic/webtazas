"""Proves sense connexió: python -m unittest (dins de la carpeta inversor/)."""
import contextlib
import io
import json
import unittest
from datetime import date
from pathlib import Path

import cartera
import fonamentals as f
import inversor
from serveis import Alpaca, ErrorServei

AVUI = date(2026, 5, 4)
CFG = json.loads(Path(__file__).with_name("config.json").read_text(encoding="utf-8"))


def fet(val, fi="2025-12-31", inici=None, filed="2026-02-10", form="10-K"):
    d = {"val": val, "end": fi, "filed": filed, "form": form}
    return d | ({"start": inici} if inici else {})


def facts(benefici=100, ingressos=1000, previs=900, accions=1000):
    def any_(v):
        return {"units": {"USD": [fet(v, inici="2025-01-01")]}}
    return {"facts": {
        "us-gaap": {
            "NetIncomeLoss": any_(benefici),
            "Revenues": {"units": {"USD": [
                fet(previs, "2024-12-31", "2024-01-01"), fet(ingressos, inici="2025-01-01"),
                fet(7, inici="2025-10-01")]}},  # trimestre: s'ha d'ignorar
            "NetCashProvidedByUsedInOperatingActivities": any_(150),
            "PaymentsToAcquirePropertyPlantAndEquipment": any_(50),
            "Assets": {"units": {"USD": [fet(2000)]}},
            "StockholdersEquity": {"units": {"USD": [fet(800)]}},
        },
        "dei": {"EntityCommonStockSharesOutstanding": {"units": {"shares": [fet(accions, "2026-01-31")]}}},
    }}


class Fonamentals(unittest.TestCase):
    def test_metriques(self):
        m = f.metriques(f.comptes(facts(), AVUI), 2)
        self.assertAlmostEqual(m["rendiment_beneficis"], 0.05)
        self.assertAlmostEqual(m["rendiment_caixa"], 0.05)
        self.assertAlmostEqual(m["creixement"], 1 / 9)
        self.assertAlmostEqual(m["deute"], 0.6)

    def test_split_no_fa_semblar_barata_l_empresa(self):
        c = f.comptes(facts(), AVUI)
        self.assertAlmostEqual(f.metriques(c, 20)["rendiment_beneficis"],
                               f.metriques(c, 2, factor_split=10)["rendiment_beneficis"])

    def test_val_la_correccio_mes_recent(self):
        d = facts()
        d["facts"]["us-gaap"]["NetIncomeLoss"]["units"]["USD"].append(
            fet(80, inici="2025-01-01", filed="2026-04-01", form="10-K/A"))
        self.assertEqual(f.comptes(d, AVUI)["benefici"], 80)

    def test_rebutja_comptes_vells_o_incomplets(self):
        with self.assertRaises(f.DadesInsuficients):
            f.comptes(facts(), date(2027, 6, 1))
        d = facts()
        del d["facts"]["us-gaap"]["Assets"]
        with self.assertRaises(f.DadesInsuficients):
            f.comptes(d, AVUI)

    def test_puntua_ordena_i_exclou_perdues(self):
        base = f.metriques(f.comptes(facts(), AVUI), 2)
        r = f.puntua({"CARA": base, "BONA": base | {"rendiment_caixa": 0.2, "deute": 0.1},
                      "PERD": base | {"rendiment_beneficis": -0.1}}, CFG["pesos"])
        self.assertEqual([t for t, _ in r], ["BONA", "CARA"])


class Cartera(unittest.TestCase):
    cfg = CFG | {"nombre_empreses": 2, "marge_permanencia": 1, "capital_maxim": 1000, "reserva_efectiu": 0}
    ordre = [("A", 9), ("B", 8), ("C", 7), ("D", 6)]

    def test_permanencia(self):
        self.assertEqual(set(cartera.tria(self.ordre, {"C"}, set(), self.cfg)), {"C", "A"})
        self.assertEqual(set(cartera.tria(self.ordre, {"D"}, set(), self.cfg)), {"A", "B"})

    def test_sense_dades_no_es_ven(self):
        objectiu = cartera.tria(self.ordre, {"X"}, {"X"}, self.cfg)
        vendes, _ = cartera.pla(objectiu, {"X": 500}, 500, {"X"}, self.cfg)
        self.assertEqual(vendes, {})

    def test_respecta_el_capital_maxim(self):
        _, compres = cartera.pla(["A", "B"], {}, 100000, set(), self.cfg)
        self.assertEqual(compres, {"A": 500, "B": 500})

    def test_mai_a_credit(self):
        self.assertLessEqual(sum(cartera.ajusta_compres({"A": 500, "B": 500}, {}, 300, self.cfg).values()), 300)
        self.assertEqual(cartera.ajusta_compres({"A": 500}, {}, -50, self.cfg), {})
        self.assertEqual(cartera.ajusta_compres({"A": 500}, {"B": 1000}, 9000, self.cfg), {})


class FalsSec:
    def __init__(self, dades):
        self.dades = dades

    def comptes(self, t):
        if t not in self.dades:
            raise ErrorServei("caigut")
        return self.dades[t]


class FalsAlpaca:
    """Compte en memòria que executa les ordres a l'instant (preu 1 $)."""
    def __init__(self, efectiu=1000, tinc=None, obert=True, falla=()):
        self.diners, self.tinc, self.obert, self.falla = efectiu, dict(tinc or {}), obert, falla
        self.enviades = []

    def mercat_obert(self): return self.obert
    def ordres_obertes(self): return []
    def efectiu(self): return self.diners
    def posicions(self): return {t: (str(v), float(v)) for t, v in self.tinc.items()}
    def preus(self, ts): return dict.fromkeys(ts, 1.0)
    def factor_split(self, t, d): return 1.0
    def espera(self, ids): return dict.fromkeys(ids, "filled")

    def envia(self, t, costat, ident, qty=None, notional=None):
        if t in self.falla:
            raise ErrorServei("rebutjada")
        v = float(qty or notional) * (1 if costat == "buy" else -1)
        self.tinc[t] = self.tinc.get(t, 0) + v
        if self.tinc[t] < 1e-6:
            del self.tinc[t]
        self.diners -= v
        self.enviades.append((costat, t))
        return ident


class Execucio(unittest.TestCase):
    cfg = CFG | {"univers": ["A", "B", "C", "D"], "nombre_empreses": 2, "marge_permanencia": 0}
    dades = {t: facts(benefici=b) for t, b in zip("ABCD", (400, 300, 200, 100))}

    def corre(self, alpaca, enviar=True, dades=None):
        with contextlib.redirect_stdout(io.StringIO()):
            return inversor.executa(self.cfg, FalsSec(dades or self.dades), alpaca, enviar, AVUI)

    def test_ven_abans_de_comprar_i_despres_queda_estable(self):
        a = FalsAlpaca(500, {"D": 500, "ALTRA": 300})
        self.assertEqual(self.corre(a), 0)
        self.assertEqual(a.enviades, [("sell", "D"), ("buy", "A"), ("buy", "B")])
        self.assertEqual(a.tinc, {"ALTRA": 300, "A": 475, "B": 475})
        self.corre(a)
        self.assertEqual(len(a.enviades), 3)

    def test_no_envia_res(self):
        for a, enviar, dades, codi in [
            (FalsAlpaca(), False, None, 0),
            (FalsAlpaca(obert=False), True, None, 0),
            (FalsAlpaca(), True, {"A": facts(), "B": facts()}, 1),
        ]:
            self.assertEqual(self.corre(a, enviar, dades), codi)
            self.assertEqual(a.enviades, [])

    def test_si_falla_una_venda_no_compra(self):
        a = FalsAlpaca(500, {"D": 500}, falla={"D"})
        self.assertEqual(self.corre(a), 1)
        self.assertEqual(a.enviades, [])


class Compte(unittest.TestCase):
    def test_per_defecte_es_el_de_proves(self):
        self.assertIn("//paper-api.", Alpaca("k", "s").base)
        self.assertIn("//api.", Alpaca("k", "s", real=True).base)


if __name__ == "__main__":
    unittest.main()
