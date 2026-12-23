# Inversor automàtic per anàlisi fonamental

Projecte independent de la botiga. Llegeix els comptes anuals oficials de 48
grans empreses dels EUA (SEC), les puntua, i manté una cartera amb les 10
millors a través d'[Alpaca](https://alpaca.markets).

**Per defecte no envia res, i amb `--executa` fa servir diners ficticis.**

> No és assessorament financer. L'estratègia no s'ha provat amb dades
> històriques: pot perdre diners i fer-ho pitjor que un fons indexat.

## Com decideix

| Criteri | Pes | Què mesura |
| --- | --- | --- |
| Caixa lliure / valor en borsa | 25 % | Si és barata |
| Benefici / valor en borsa | 20 % | Si és barata |
| Benefici / actius (ROA) | 20 % | Si és rendible |
| Creixement dels ingressos | 15 % | Si creix |
| Caixa lliure / ingressos | 10 % | Qualitat del negoci |
| Deute / actius | 10 % | Solidesa (com menys, millor) |

- Descarta les empreses amb pèrdues o caixa lliure negativa.
- Reparteix el capital a parts iguals i guarda un 5 % en efectiu.
- Ven una empresa quan surt de les 15 primeres, no només de les 10.
- Bancs i asseguradores no hi són: aquests criteris no els mesuren bé.

## Proteccions

- `capital_maxim` (1.000 $) limita el que pot invertir. No compra mai a crèdit.
- Si falten dades de més del 30 % de les empreses, no fa res. Si en falten
  d'una que ja tens, la manté.
- Si falla una venda, no compra. Repetir-lo el mateix dia no duplica ordres.
- No toca accions de fora de la llista. **Les de la llista sí, encara que les
  hagis comprat tu:** fes servir un compte dedicat.
- No hi ha límit de pèrdues: si la borsa cau, la cartera cau.

## Posar-lo en marxa

1. Obre un compte a Alpaca i crea les claus de **Paper Trading**.
2. Defineix les variables (no les escriguis mai en cap fitxer del repositori):

   ```bash
   export ALPACA_KEY_ID=...
   export ALPACA_SECRET_KEY=...
   export SEC_USER_AGENT="Nom correu@exemple.com"   # la SEC demana un contacte
   ```

3. Executa'l:

   ```bash
   cd inversor
   pip install -r requirements.txt
   python inversor.py              # només mostra què faria
   python inversor.py --executa    # opera amb diners ficticis
   ```

**Automàtic:** amb `programacio-github.yml` en un repositori privat, o amb cron
en un ordinador sempre encès (hora UTC, amb les variables definides):
`37 15 * * 1 cd /ruta/inversor && python3 inversor.py --executa`

**Diners reals:** claus del compte real, `INVERSOR_REAL=SI` i
`--executa --real`. Abans, deixa'l uns mesos en proves i compara'l amb un fons
indexat. Tingues en compte impostos i canvi euro/dòlar.

La llista d'empreses, els pesos i els límits es canvien a `config.json`.
Proves: `python -m unittest`.
