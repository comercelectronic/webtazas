"""Inversor automàtic per anàlisi fonamental.

  python inversor.py                     mostra què faria, sense enviar res
  python inversor.py --executa           envia les ordres al compte de proves
  python inversor.py --executa --real    diners reals (cal INVERSOR_REAL=SI)
"""
import argparse
import json
import os
import sys
from datetime import datetime, timezone
from decimal import ROUND_DOWN, Decimal
from pathlib import Path

import cartera
import fonamentals
from serveis import Alpaca, ErrorServei, Sec

# Si falla més d'aquesta part de l'univers, la comparació no és fiable.
MAXIM_ERRORS = 0.3


def analitza(tickers, sec, alpaca, avui):
    """(mètriques per empresa, motius de les que no s'han pogut analitzar)."""
    preus = alpaca.preus(tickers)
    resultat, errors = {}, {}
    for t in tickers:
        try:
            if t not in preus:
                raise ErrorServei("sense preu")
            c = fonamentals.comptes(sec.comptes(t), avui)
            resultat[t] = fonamentals.metriques(c, preus[t], alpaca.factor_split(t, c["accions_data"]))
        except (ErrorServei, fonamentals.DadesInsuficients) as e:
            errors[t] = str(e)
    return resultat, errors


def mostra(classificacio, metriques, errors, objectiu):
    print(f"\n{'':2}{'':6}{'Nota':>5}{'Benef/preu':>12}{'Caixa/preu':>12}{'ROA':>8}{'Creix.':>8}{'Deute':>8}")
    for t, nota in classificacio:
        m = metriques[t]
        print(f"{'*' if t in objectiu else ' ':2}{t:6}{nota:5.0f}{m['rendiment_beneficis']:12.1%}"
              f"{m['rendiment_caixa']:12.1%}{m['roa']:8.1%}{m['creixement']:8.1%}{m['deute']:8.1%}")
    descartades = sorted(set(metriques) - {t for t, _ in classificacio})
    print("\n* = empresa objectiu")
    if descartades:
        print("Descartades (pèrdues o caixa negativa):", ", ".join(descartades))
    for t, motiu in errors.items():
        print(f"Sense analitzar {t}: {motiu}")


def envia_totes(alpaca, costat, ordres, dia):
    """Envia, espera i informa. Retorna True si s'han executat totes."""
    ids, be = {}, True
    for t, mida in ordres.items():
        try:
            ids[alpaca.envia(t, costat, f"inversor-{dia}-{costat}-{t}", **mida)] = t
        except ErrorServei as e:
            be = False
            print(f"  ERROR {costat} {t}: {e}")
    for i, estat in alpaca.espera(ids).items() if ids else ():
        be &= estat == "filled"
        print(f"  {costat} {ids[i]}: {estat}")
    return be


def executa(cfg, sec, alpaca, enviar, avui):
    univers = cfg["univers"]

    def meves():
        return {t: p for t, p in alpaca.posicions().items() if t in univers}

    if enviar:
        if not alpaca.mercat_obert():
            print("El mercat és tancat: no s'envia res.")
            return 0
        if pendents := sorted(set(alpaca.ordres_obertes()) & set(univers)):
            print("Hi ha ordres pendents, no s'envia res:", ", ".join(pendents))
            return 1

    metriques, errors = analitza(univers, sec, alpaca, avui)
    if len(errors) > MAXIM_ERRORS * len(univers):
        print(f"Falten dades de {len(errors)} de {len(univers)} empreses: no s'inverteix.")
        for t, motiu in errors.items():
            print(f"  {t}: {motiu}")
        return 1

    classificacio = fonamentals.puntua(metriques, cfg["pesos"])
    posicions = meves()
    if curtes := [t for t, (_, v) in posicions.items() if v <= 0]:
        print("Hi ha posicions curtes, no s'inverteix:", ", ".join(curtes))
        return 1
    valors = {t: v for t, (_, v) in posicions.items()}
    objectiu = cartera.tria(classificacio, set(valors), set(errors), cfg)
    mostra(classificacio, metriques, errors, objectiu)

    efectiu = alpaca.efectiu()
    vendes, compres = cartera.pla(objectiu, valors, efectiu, set(errors), cfg)
    print(f"\nInvertit: {sum(valors.values()):.2f} $ · Efectiu: {efectiu:.2f} $ · Límit: {cfg['capital_maxim']} $")
    for t, f in vendes.items():
        print(f"  VENDRE  {t:6}{valors[t] * f:10.2f} $ {'(tota la posició)' if f == 1 else ''}")
    for t, v in compres.items():
        print(f"  COMPRAR {t:6}{v:10.2f} $")
    if not vendes and not compres:
        print("  Cap canvi: la cartera ja està bé.")
        return 0
    if not enviar:
        print("\nSimulació: no s'ha enviat cap ordre. Afegeix --executa per enviar-les.")
        return 0

    dia = avui.strftime("%Y%m%d")
    be = True
    if vendes:
        print("\nVendes:")
        ordres = {}
        for t, f in vendes.items():
            quantitat = Decimal(posicions[t][0])
            if f < 1:
                quantitat = (quantitat * Decimal(str(f))).quantize(Decimal("1e-6"), ROUND_DOWN)
            ordres[t] = {"qty": str(quantitat)}
        if not envia_totes(alpaca, "sell", ordres, dia):
            print("No s'han completat totes les vendes: no es compra res.")
            return 1
    # Es torna a llegir el compte: es compra amb l'efectiu que hi ha de debò.
    valors = {t: v for t, (_, v) in meves().items()}
    compres = cartera.ajusta_compres(compres, valors, alpaca.efectiu(), cfg)
    if compres:
        print("\nCompres:")
        be = envia_totes(alpaca, "buy", {t: {"notional": f"{v:.2f}"} for t, v in compres.items()}, dia)
    return 0 if be else 1


def valida(cfg):
    if not 0 < cfg["nombre_empreses"] <= len(cfg["univers"]):
        sys.exit("config.json: nombre_empreses no és vàlid.")
    if cfg["capital_maxim"] <= 0 or not 0 <= cfg["reserva_efectiu"] < 1:
        sys.exit("config.json: capital_maxim o reserva_efectiu no són vàlids.")
    if min(cfg["pesos"].values()) < 0 or sum(cfg["pesos"].values()) <= 0:
        sys.exit("config.json: els pesos no són vàlids.")


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("--executa", action="store_true", help="envia les ordres")
    p.add_argument("--real", action="store_true", help="compte amb diners reals")
    args = p.parse_args()

    if args.real and os.environ.get("INVERSOR_REAL") != "SI":
        sys.exit("Per fer servir diners reals cal també la variable INVERSOR_REAL=SI.")
    necessaries = ("ALPACA_KEY_ID", "ALPACA_SECRET_KEY", "SEC_USER_AGENT")
    if falten := [v for v in necessaries if not os.environ.get(v)]:
        sys.exit("Falten variables d'entorn: " + ", ".join(falten) + " (vegeu README.md).")

    cfg = json.loads(Path(__file__).with_name("config.json").read_text(encoding="utf-8"))
    valida(cfg)
    alpaca = Alpaca(os.environ["ALPACA_KEY_ID"], os.environ["ALPACA_SECRET_KEY"], args.real)
    print("Compte:", "DINERS REALS" if args.real else "proves (diners ficticis)")
    try:
        avui = datetime.now(timezone.utc).date()
        return executa(cfg, Sec(os.environ["SEC_USER_AGENT"]), alpaca, args.executa, avui)
    except ErrorServei as e:
        print(f"ERROR: {e}")
        return 1


if __name__ == "__main__":
    sys.exit(main())
