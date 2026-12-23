"""Decideix què comprar i què vendre. No es connecta enlloc."""


def tria(classificacio, en_cartera, sense_dades, cfg):
    """Empreses objectiu. Les que ja tenim es mantenen mentre no caiguin gaire
    a la classificació, o si avui no n'hem pogut obtenir dades."""
    n = cfg["nombre_empreses"]
    ordre = [t for t, _ in classificacio]
    zona = set(ordre[: n + cfg["marge_permanencia"]])
    queden = [t for t in en_cartera if t in sense_dades]
    queden += [t for t in ordre if t in en_cartera and t in zona and t not in queden]
    noves = [t for t in ordre[:n] if t not in queden]
    return (queden + noves)[:max(n, sum(t in sense_dades for t in en_cartera))]


def pla(objectiu, posicions, efectiu, sense_dades, cfg):
    """(vendes, compres). Vendes: {ticker: fracció de la posició}; compres: {ticker: $}.

    `posicions` ({ticker: valor en $}) només ha d'incloure empreses de l'univers.
    """
    capital = min(sum(posicions.values()) + max(efectiu, 0), cfg["capital_maxim"])
    per_empresa = capital * (1 - cfg["reserva_efectiu"]) / cfg["nombre_empreses"]
    vendes, compres = {}, {}
    for t, valor in posicions.items():
        if t in sense_dades:
            continue
        if t not in objectiu:
            vendes[t] = 1.0
        elif valor - per_empresa > max(per_empresa * cfg["desviacio_minima"], cfg["ordre_minima"]):
            vendes[t] = (valor - per_empresa) / valor
    for t in objectiu:
        falta = per_empresa - posicions.get(t, 0)
        if t in sense_dades or falta < cfg["ordre_minima"]:
            continue
        if t not in posicions or falta > per_empresa * cfg["desviacio_minima"]:
            compres[t] = falta
    return vendes, compres


def ajusta_compres(compres, posicions, efectiu, cfg):
    """Retalla les compres a l'efectiu real i al capital màxim: mai a crèdit."""
    invertit = sum(posicions.values())
    limit = min(efectiu, cfg["capital_maxim"] - invertit)
    limit -= cfg["reserva_efectiu"] * min(invertit + max(efectiu, 0), cfg["capital_maxim"])
    total = sum(compres.values())
    escala = min(1, max(limit, 0) / total) if total else 0
    ajustades = {t: int(v * escala * 100) / 100 for t, v in compres.items()}
    return {t: v for t, v in ajustades.items() if v >= cfg["ordre_minima"]}
