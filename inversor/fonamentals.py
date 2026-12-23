"""Comptes anuals oficials (SEC EDGAR) i puntuació fonamental de les empreses."""
from datetime import date, timedelta

# Cada empresa etiqueta els comptes a la seva manera: es fa servir, de les
# etiquetes possibles, la que cobreixi l'últim exercici (per ordre de preferència).
ETIQUETES = {
    "ingressos": [
        "RevenueFromContractWithCustomerExcludingAssessedTax",
        "Revenues",
        "SalesRevenueNet",
        "RevenueFromContractWithCustomerIncludingAssessedTax",
    ],
    "benefici": ["NetIncomeLoss", "ProfitLoss"],
    "caixa_operativa": [
        "NetCashProvidedByUsedInOperatingActivities",
        "NetCashProvidedByUsedInOperatingActivitiesContinuingOperations",
    ],
    "inversio": [
        "PaymentsToAcquirePropertyPlantAndEquipment",
        "PaymentsToAcquireProductiveAssets",
    ],
    "actius": ["Assets"],
    "patrimoni": [
        "StockholdersEquityIncludingPortionAttributableToNoncontrollingInterest",
        "StockholdersEquity",
    ],
}
# Un 10-K pot trigar uns 90 dies: més enllà d'això, els comptes són massa vells.
ANTIGUITAT_MAXIMA = timedelta(days=460)
# Mètriques en què un valor més baix és millor.
MILLOR_BAIX = {"deute"}


class DadesInsuficients(Exception):
    """Els comptes no permeten analitzar l'empresa."""


def _dia(text):
    return date.fromisoformat(text)


def _fets(facts, taxonomia, etiqueta, unitat):
    return facts.get("facts", {}).get(taxonomia, {}).get(etiqueta, {}).get("units", {}).get(unitat, [])


def _anuals(facts, etiqueta, unitat="USD"):
    """{fi d'exercici: fet} dels 10-K; si un any es va corregir, val l'última versió."""
    resultat = {}
    for fet in _fets(facts, "us-gaap", etiqueta, unitat):
        if not fet.get("form", "").startswith("10-K"):
            continue
        if "start" in fet and not 350 <= (_dia(fet["end"]) - _dia(fet["start"])).days <= 380:
            continue
        fi = _dia(fet["end"])
        if fi not in resultat or fet["filed"] >= resultat[fi]["filed"]:
            resultat[fi] = fet
    return resultat


def comptes(facts, avui):
    """Xifres de l'últim exercici complet, totes amb la mateixa data de tancament."""
    beneficis = {}
    for etiqueta in ETIQUETES["benefici"]:
        beneficis.update({k: v for k, v in _anuals(facts, etiqueta).items() if k not in beneficis})
    if not beneficis:
        raise DadesInsuficients("sense benefici anual")
    fi = max(beneficis)
    if avui - fi > ANTIGUITAT_MAXIMA:
        raise DadesInsuficients(f"últims comptes massa antics ({fi})")

    c = {"fi": fi, "benefici": beneficis[fi]["val"]}
    for nom, etiquetes in ETIQUETES.items():
        if nom == "benefici":
            continue
        for etiqueta in etiquetes:
            serie = _anuals(facts, etiqueta)
            if fi not in serie:
                continue
            if nom == "ingressos":
                # L'any anterior ha de sortir de la mateixa etiqueta per ser comparable.
                previs = [d for d in serie if 350 <= (fi - d).days <= 380]
                if not previs:
                    continue
                c["ingressos_previs"] = serie[max(previs)]["val"]
            c[nom] = serie[fi]["val"]
            break
        else:
            raise DadesInsuficients(f"falta «{nom}» de l'exercici {fi}")

    accions = _fets(facts, "dei", "EntityCommonStockSharesOutstanding", "shares")
    if accions:
        fet = max(accions, key=lambda f: (f["filed"], f["end"]))
        if avui - _dia(fet["filed"]) > ANTIGUITAT_MAXIMA:
            accions = []
    if not accions:
        # Empreses amb diverses classes d'accions (p. ex. Alphabet).
        fet = _anuals(facts, "WeightedAverageNumberOfDilutedSharesOutstanding", "shares").get(fi)
        if not fet:
            raise DadesInsuficients("falta el nombre d'accions")
    c["accions"], c["accions_data"] = fet["val"], _dia(fet["filed"])

    if min(c["ingressos"], c["ingressos_previs"], c["actius"], c["accions"]) <= 0:
        raise DadesInsuficients("ingressos, actius o accions no positius")
    return c


def metriques(c, preu, factor_split=1.0):
    """`factor_split`: accions actuals per cada acció declarada (splits posteriors)."""
    capitalitzacio = preu * c["accions"] * factor_split
    caixa_lliure = c["caixa_operativa"] - abs(c["inversio"])
    return {
        "rendiment_beneficis": c["benefici"] / capitalitzacio,
        "rendiment_caixa": caixa_lliure / capitalitzacio,
        "roa": c["benefici"] / c["actius"],
        "marge_caixa": caixa_lliure / c["ingressos"],
        "creixement": c["ingressos"] / c["ingressos_previs"] - 1,
        "deute": (c["actius"] - c["patrimoni"]) / c["actius"],
    }


def puntua(empreses, pesos):
    """[(ticker, 0-100)] de millor a pitjor. Fora les que perden diners o cremen caixa."""
    aptes = {t: m for t, m in empreses.items()
             if m["rendiment_beneficis"] > 0 and m["rendiment_caixa"] > 0}
    punts = dict.fromkeys(aptes, 0.0)
    for metrica, pes in pesos.items():
        valors = {t: -m[metrica] if metrica in MILLOR_BAIX else m[metrica] for t, m in aptes.items()}
        for t, v in valors.items():
            # Percentil: evita que un valor extrem domini la nota.
            pitjors = sum(x < v for x in valors.values())
            iguals = sum(x == v for x in valors.values()) - 1
            percentil = (pitjors + iguals / 2) / (len(valors) - 1) if len(valors) > 1 else 0.5
            punts[t] += 100 * pes / sum(pesos.values()) * percentil
    return sorted(punts.items(), key=lambda x: (-x[1], x[0]))
