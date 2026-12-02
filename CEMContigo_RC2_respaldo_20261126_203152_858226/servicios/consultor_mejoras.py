import json
import re
from datetime import date
import unicodedata


OPS_MEJORAS = ("comparar_observados", "ranking_criterio", "aclarar_criterio", "simular_capacidad")
GUIA_MEJORAS = (
    "Si preguntan si aumentaron casos observados, usa comparar_observados con desde/hasta para el periodo principal, "
    "anio_ref para el año observado de referencia o 0 para el anterior. "
    "Para 'más crítico' sin métrica, usa aclarar_criterio. Para mayor aumento, volumen o tasa, usa ranking_criterio "
    "y territorio_ref igual a aumento, volumen o tasa. Indica el año como desde y hasta en AAAA. "
    "Para simular capacidad mensual, usa simular_capacidad, capacidad en atenciones por mes (entero), "
    "territorio, año como desde/hasta en AAAA y territorio_ref para modelo si lo nombran. "
    "Usa capacidad=0 en las demás operaciones. "
)


def numero(value):
    return f"{value:,}".replace(",", " ")


def nombres(text, keys):
    return [k for k in keys if k != "peru" and re.search(r"(?<!\w)" + re.escape(k) + r"(?!\w)", text)]


def plan_comparacion_mapa(q, keys):
    places = "|".join(re.escape(k) for k in sorted(keys, key=len, reverse=True))
    short = re.fullmatch(
        rf"(?:(?:mapa(?: de)?|compara(?:r|me)?|comparacion(?: de)?) +)?"
        rf"(?:({places}) +)?(20\d{{2}})(?: +(?:vs\.?|contra|al|a|y|frente a) +| *[-–—] *)(20\d{{2}})"
        rf"(?: en ({places}))?(?: (?:en |con )?mapa)?[.?! ]*", q)
    parsed = short or re.fullmatch(
        r"(?:por favor[ ,]+)?(?:compara(?:me)?|muestra la comparacion de) "
        r"(?:los |las )?(?:datos|atenciones|casos(?: atendidos)?)(?: del ano| de los anos)?"
        rf"(?: en ({places}))? (?:entre |de |del )?(20\d{{2}}) (?:al|a|y|con|frente a) (20\d{{2}})"
        rf"(?: en ({places}))?(?:[ ,]+(?:y )?(?:muestrame|muestra|dame|haz|quiero|en|con)"
        r"(?: el| un)? mapa(?: con la comparacion| comparativo)?)?[.?! ]*", q)
    if parsed and (not parsed[1] or not parsed[4] or parsed[1] == parsed[4]):
        first, last = sorted(map(int, (parsed[2], parsed[3])))
        return dict(operacion="comparar_observados", territorio=parsed[1] or parsed[4] or "peru",
                    desde=str(last), hasta=str(last), anio_ref=first)
    return None


def plan_local(q, keys):
    comparison = plan_comparacion_mapa(q, keys)
    if comparison is not None:
        return comparison
    """Recognize only supported templates with a clear scope."""
    found = nombres(q, keys)
    year = re.findall(r"\b20\d{2}\b", q)
    month = r"\b(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|setiembre|octubre|noviembre|diciembre|trimestre|semestre)\b"
    if re.search(r"\b(sidpol|denuncias|pnp|violencia|riesgo|feminicidio|violacion)\b", q):
        return None
    if re.fullmatch(r"(?:(?:cual es el|cual es la|que|el|la) )?(?:departamento|region) (?:es (?:el |la )?)?(?:mas )?critic[oa](?: (?:en )?20\d{2})?", q):
        return dict(operacion="aclarar_criterio", **({"desde": year[0], "hasta": year[0]} if year else {}))
    m = re.fullmatch(r"(?:departamento con )?mayor (volumen|aumento|tasa)(?: (?:en )?(20\d{2}))?", q)
    if m:
        return dict(operacion="ranking_criterio", territorio_ref=m[1],
                    **({"desde": m[2], "hasta": m[2]} if m[2] else {}))
    m = re.fullmatch(r"capacidad (?:mensual )?([1-9]\d{0,5}) (?:en )?(.+?) (?:en |para )?(20\d{2})", q)
    if m and m[2] in keys:
        return dict(operacion="simular_capacidad", capacidad=int(m[1]), territorio=m[2], desde=m[3], hasta=m[3])
    locale = "|".join(re.escape(k) for k in sorted(keys, key=len, reverse=True))
    scope = rf"(?: en ({locale}))?"
    m = re.fullmatch(
        r"(?:subieron|bajaron|aumentaron|disminuyeron|cambiaron|compara) (?:los casos|las atenciones)"
        r"(?: observad[oa]s)?" + scope + r" (?:de |en )?(20\d{2})" + scope
        + r"(?: (?:frente a|con|y) (20\d{2}))?", q)
    if m and len(found) <= 1 and not re.search(month, q):
        return dict(operacion="comparar_observados", territorio=m[1] or m[3] or "peru",
                    desde=m[2], hasta=m[2], **({"anio_ref": int(m[4])} if m[4] else {}))
    return None


def date_year(value):
    text = value.strip()
    if not re.fullmatch(r"20\d{2}(?:-\d{2}(?:-\d{2})?)?", text):
        raise ValueError("Indica un año o una fecha válida.")
    try:
        return date.fromisoformat(text + {4:"-01-01", 7:"-01", 10:""}[len(text)]).year
    except ValueError:
        raise ValueError("La consulta contiene una fecha inválida.") from None


def norm(value):
    return "".join(c for c in unicodedata.normalize("NFD", value.lower()) if not unicodedata.combining(c)).strip()


def matched(rows, year, ref, lo=1, hi=12):
    return [m for m in range(lo, hi + 1) if f"{year}-{m:02}" in rows and f"{ref}-{m:02}" in rows]


def month_span(months):
    labels = "enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre".split()
    selected = [labels[m - 1] for m in months]
    if len(selected) > 1 and months == list(range(months[0], months[-1] + 1)):
        return selected[0] + " a " + selected[-1]
    return ", ".join(selected)


def one_year(plan, available, date_year):
    a = plan.get("desde")
    b = plan.get("hasta")
    start = date_year(a) if a else None
    end = date_year(b) if b else None
    if start and end and start != end:
        raise ValueError("Elige un año para este indicador.")
    year = start or end or max(available)
    if year not in available:
        raise ValueError(f"El indicador tiene cobertura entre {min(available)} y {max(available)}.")
    return year


def ejecutar(plan, app, names, series, scopes, csv_rows):
    op = plan["operacion"]
    keys = scopes(plan, names)
    if op == "aclarar_criterio":
        choices = [["volumen", "Mayor volumen observado"], ["aumento", "Mayor aumento observado"]]
        if all(date_year(plan[k]) == 2026 for k in ("desde", "hasta") if k in plan):
            choices.append(["tasa", "Mayor tasa proyectada por población"])
        return dict(aclaracion="¿Qué quieres decir con «más crítico»?", opciones=choices,
                    filtros={k: v for k, v in plan.items() if k in ("desde", "hasta", "anio_ref")})
    if op == "comparar_observados":
        if len(keys) != 1:
            raise ValueError("Selecciona Perú o un departamento para comparar periodos observados.")
        key = keys[0]
        rows = series[key]
        dates = [plan.get(k, "") for k in ("desde", "hasta")]
        earlier, later = (date_year(d) if d else None for d in dates)
        if earlier and later and earlier != later:
            if (earlier >= later or (len(dates[0]) >= 7 and dates[0][5:7] != "01")
                    or (len(dates[1]) >= 7 and dates[1][5:7] != "12")
                    or plan.get("anio_ref", earlier) != earlier):
                raise ValueError("Para comparar ambos años, indica meses equivalentes, por ejemplo enero a octubre.")
            dates = [str(later), str(later)]
            plan = {**plan, "desde": str(later), "hasta": str(later), "anio_ref": earlier}
        year = one_year(plan, {int(d[:4]) for d in rows}, date_year)
        ref = plan.get("anio_ref", year - 1)
        if ref == year or not 2000 <= ref < 2100:
            raise ValueError("El año de referencia debe ser distinto y válido.")
        sel_months = [int(d[5:7]) if len(d) >= 7 else default for d, default in zip(dates, (1, 12))]
        months = matched(rows, year, ref, *sel_months)
        if not months:
            raise ValueError("No hay meses observados comunes en esos años.")
        a, b = (sum(rows[f"{y}-{m:02}"][1] for m in months) for y in (year, ref))
        points = [dict(nombre=f"{m:02}", valor=rows[f"{y}-{m:02}"][1], serie=str(y),
                       estado=rows[f"{y}-{m:02}"][2], nota=f"Mes observado {y}-{m:02}")
                  for m in months for y in (ref, year)]
        areas = ([dep for dep in series if dep != "peru"] if key == "peru" else [key])
        mapped = []
        for dep in areas:
            part = series[dep]
            if not all(f"{y}-{m:02}" in part for m in months for y in (year, ref)):
                continue
            now, before = (sum(part[f"{y}-{m:02}"][1] for m in months) for y in (year, ref))
            change = now - before
            pct = f" ({change / before:+.1%})" if before else " (sin base para porcentaje)"
            mapped.append(dict(nombre=names[dep], casos=now, delta=change,
                               nota=f"{ref}: {numero(before)} · {year}: {numero(now)} · Diferencia: {change:+,} casos{pct}"))
        scale = max([1] + [abs(r["delta"]) for r in mapped])
        return dict(
            mapa=mapped, diferencia_mapa=scale, referencia_mapa=str(ref),
            periodo_mapa=f"{month_span(months).capitalize()} · {year} frente a {ref}",
            titulo="Comparación de atenciones observadas · " + names[key],
            resumen=f"{year}: {numero(a)} · {ref}: {numero(b)} · cambio: {a-b:+,} casos"
                    + (f" ({(a-b)/b:+.1%})" if b else ""),
            lectura=f"Se comparan los mismos meses de ambos años: {month_span(months)}. "
                    "Se incluyen los estados publicados, incluidos los datos preliminares cuando corresponda.",
            fuente="Warmi Ñan / MIMP · serie observada CEMContigo",
            grafico=dict(tipo="agrupadas", unidad="casos", puntos=points),
        )

    folder = app / "escenarios_2030"
    if op == "simular_capacidad":
        monthly = plan.get("capacidad")
        if type(monthly) is not int or not 1 <= monthly <= 999999 or len(keys) != 1:
            raise ValueError("Indica un territorio y una capacidad mensual de 1 a 999 999 atenciones.")
        key = keys[0]
        model = plan.get("territorio_ref", "")
        if model and model.lower() not in ("central", "escenario central"):
            source = folder / "comparativa_modelos.json"
            if not source.is_file():
                raise ValueError("Genera antes la comparativa de modelos o usa el escenario central.")
            models = json.loads(source.read_text(encoding="utf-8-sig"))["anios"]
            year = one_year(plan, {int(y) for y in models}, date_year)
            variants = models[str(year)]
            name = next((m for m in variants if norm(m) == norm(model)), None)
            if not name:
                raise ValueError("Elige un modelo disponible: " + ", ".join(variants))
            scoped = [r["casos"] for r in variants[name] if key == "peru" or norm(r["nombre"]) == norm(names[key])]
        else:
            rows = csv_rows(folder / ("nacional.csv" if key == "peru" else "departamentos.csv"))
            year = one_year(plan, {int(r["anio"]) for r in rows}, date_year)
            name = "Escenario central"
            scoped = [int(r["central"]) for r in rows if int(r["anio"]) == year and
                      (key == "peru" or norm(r["departamento"]) == key)]
        if not scoped:
            raise ValueError("No se encontró la demanda del territorio seleccionado.")
        demand = sum(scoped)
        return dict(titulo=f"Simulación de capacidad · {names[key]} · {year}",
                    resumen=f"{name} · demanda anual: {numero(demand)} atenciones.",
                    lectura="Se supone la misma capacidad cada mes. El cálculo compara los doce meses de capacidad "
                            "con la demanda anual del escenario. Los picos mensuales requieren un análisis separado.",
                    fuente="Escenarios CEMContigo y capacidad ingresada por el usuario",
                    grafico=dict(tipo="barras", unidad="atenciones", puntos=[
                        dict(nombre="Demanda", valor=demand),
                        dict(nombre="Capacidad anual supuesta", valor=monthly * 12),
                    ]), simulador=dict(demanda=demand, mensual=monthly))

    if keys != ["peru"]:
        raise ValueError("Para este ranking, elige el conjunto nacional de departamentos.")
    criterion = plan.get("territorio_ref")
    if criterion == "tasa":
        year = one_year(plan, {2026}, date_year)
        return None, {**plan, "operacion": "tasas", "desde": str(year), "hasta": str(year)}
    if criterion not in ("volumen", "aumento"):
        return ejecutar({**plan, "operacion": "aclarar_criterio"}, app, names, series, scopes, csv_rows)
    territories = [key for key in series if key != "peru"]
    last = max(max(series[key]) for key in territories)
    year = one_year(plan, set(range(int(min(series[territories[0]])[:4]), int(last[:4]) + 1)), date_year)
    ref = plan.get("anio_ref", year - 1)
    if criterion == "aumento" and ref >= year:
        raise ValueError("El año de referencia debe ser anterior al año principal.")
    months = set(range(1, 13))
    for key in territories:
        rows = series[key]
        months &= (set(matched(rows, year, ref)) if criterion == "aumento"
                   else {i for i in range(1, 13) if f"{year}-{i:02}" in rows})
    if not months:
        raise ValueError("Los departamentos no tienen meses comunes para ese periodo.")
    span = month_span(sorted(months))
    values = []
    for key in territories:
        rows = series[key]
        actual = sum(rows[f"{year}-{m:02}"][1] for m in months)
        prev = sum(rows[f"{ref}-{m:02}"][1] for m in months) if criterion == "aumento" else 0
        values.append((names[key], actual - prev, actual, prev))
    values.sort(key=lambda row: (-row[1], row[0]))
    if criterion == "aumento":
        points = [dict(nombre=n, serie=str(y), valor=v, nota=f"Variación: {delta:+,} casos")
                  for n, delta, a, b in values[:8] for y, v in ((ref, b), (year, a))]
        title = "Ranking por aumento de atenciones"
        n, delta, _, _ = values[0]
        summary = f"{n}: mayor cambio ({delta:+,} casos)." if delta > 0 else "Ningún departamento presentó un aumento."
        reading = f"Se muestran los ocho mayores cambios. Periodo: {span}, comparados entre {ref} y {year}."
        kind = "agrupadas"
    else:
        points = [dict(nombre=n, valor=a, dep=n) for n, _, a, _ in values]
        title = "Ranking por volumen de atenciones"
        summary = f"{values[0][0]} · {numero(values[0][2])} casos."
        reading = f"Casos observados: {span} de {year}, con los mismos meses para todos los departamentos."
        kind = "barras"
    return dict(titulo=title, resumen=summary, lectura=reading,
                fuente="Warmi Ñan / MIMP · series observadas CEMContigo",
                grafico=dict(tipo=kind, unidad="casos", puntos=points))