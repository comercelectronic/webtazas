"""Connexions: SEC EDGAR (comptes) i Alpaca (preus i ordres)."""
import time
from datetime import timedelta

import requests


class ErrorServei(Exception):
    pass


def _get(sessio, url, **params):
    """GET amb reintents (llegir es pot repetir; enviar ordres, no)."""
    for intent in range(4):
        try:
            r = sessio.get(url, params=params, timeout=30)
        except requests.RequestException as e:
            error = type(e).__name__
        else:
            if r.ok:
                return r.json()
            error = f"HTTP {r.status_code}: {r.text[:200]}"
            if r.status_code != 429 and r.status_code < 500:
                break
        if intent < 3:
            time.sleep(2 ** intent)
    raise ErrorServei(f"{url}: {error}")


class Sec:
    def __init__(self, user_agent):
        self.s = requests.Session()
        self.s.headers["User-Agent"] = user_agent
        try:
            dades = _get(self.s, "https://www.sec.gov/files/company_tickers.json")
        except ErrorServei as e:
            if "HTTP 403" in str(e):
                raise ErrorServei("la SEC rebutja l'accés: posa un nom i un correu de contacte "
                                  "vàlids a SEC_USER_AGENT") from e
            raise
        self._cik = {e["ticker"]: e["cik_str"] for e in dades.values()}

    def comptes(self, ticker):
        if ticker not in self._cik:
            raise ErrorServei("la SEC no coneix aquest ticker")
        time.sleep(0.15)  # La SEC permet un màxim de 10 peticions per segon.
        return _get(self.s, f"https://data.sec.gov/api/xbrl/companyfacts/CIK{self._cik[ticker]:010d}.json")


class Alpaca:
    DADES = "https://data.alpaca.markets/v2/stocks"

    def __init__(self, clau, secret, real=False):
        self.base = f"https://{'api' if real else 'paper-api'}.alpaca.markets/v2"
        self.s = requests.Session()
        self.s.headers.update({"APCA-API-KEY-ID": clau, "APCA-API-SECRET-KEY": secret})

    def mercat_obert(self):
        return _get(self.s, f"{self.base}/clock")["is_open"]

    def efectiu(self):
        c = _get(self.s, f"{self.base}/account")
        if c["trading_blocked"] or c["account_blocked"]:
            raise ErrorServei("el compte d'Alpaca està bloquejat")
        return min(float(c["cash"]), float(c["non_marginable_buying_power"]))

    def posicions(self):
        """{ticker: (quantitat, valor en $)}"""
        return {p["symbol"]: (p["qty"], float(p["market_value"]))
                for p in _get(self.s, f"{self.base}/positions")}

    def ordres_obertes(self):
        return [o["symbol"] for o in _get(self.s, f"{self.base}/orders", status="open", limit=500)]

    def preus(self, tickers):
        d = _get(self.s, f"{self.DADES}/trades/latest", symbols=",".join(tickers), feed="iex")
        return {t: float(x["p"]) for t, x in d["trades"].items()}

    def factor_split(self, ticker, des_de):
        """Accions d'avui per cada acció que hi havia a la data `des_de`."""
        tancaments = []
        for ajust in ("raw", "split"):
            d = _get(self.s, f"{self.DADES}/{ticker}/bars", timeframe="1Day", feed="iex", limit=1,
                     start=des_de.isoformat(), end=(des_de + timedelta(days=10)).isoformat(),
                     adjustment=ajust)
            if not d.get("bars"):
                return 1.0  # Comptes presentats fa molt poc: encara no hi ha cotitzacions.
            tancaments.append(d["bars"][0]["c"])
        factor = tancaments[0] / tancaments[1]
        return factor if abs(factor - 1) > 0.01 else 1.0

    def envia(self, ticker, costat, identificador, **mida):
        """Ordre a mercat vàlida per avui. Alpaca rebutja identificadors repetits,
        de manera que executar el programa dues vegades no duplica l'ordre."""
        cos = {"symbol": ticker, "side": costat, "type": "market", "time_in_force": "day",
               "client_order_id": identificador, **mida}
        try:
            r = self.s.post(f"{self.base}/orders", json=cos, timeout=30)
        except requests.RequestException as e:
            raise ErrorServei(f"{type(e).__name__}: no se sap si l'ordre ha arribat; mira-ho a Alpaca") from e
        if not r.ok:
            raise ErrorServei(f"HTTP {r.status_code}: {r.text[:200]}")
        return r.json()["id"]

    def espera(self, ids, segons=90):
        """Espera que s'executin i retorna {id: estat}."""
        finals = {"filled", "canceled", "expired", "rejected"}
        limit = time.monotonic() + segons
        while True:
            estats = {i: _get(self.s, f"{self.base}/orders/{i}")["status"] for i in ids}
            if set(estats.values()) <= finals or time.monotonic() > limit:
                return estats
            time.sleep(2)
