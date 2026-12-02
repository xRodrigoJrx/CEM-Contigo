import re

from consultor_mejoras import date_year, norm

MONTHS = "enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre".split()
MONTHS_RE = r"\b(" + "|".join(MONTHS) + r")\b"
YEAR_RE = r"\b20\d{2}\b"
ISO_RE = r"\b20\d{2}-(?:0[1-9]|1[0-2])(?:-\d{2})?\b"
MONTHLY = {"total", "serie", "comparar", "ranking", "estacionalidad", "pronostico", "proyeccion_mensual"}
TOPICS = {
    "forecast": set("pronostico pronostica proyecta proyeccion proyecciones estimacion estimaciones estimados estima escenario escenarios futuro".split()),
    "compare": set("comparar compara comparame comparacion contraste vs versus diferencias diferencia cambio variacion contrastame cambiaron".split()),
    "chart": {"serie", "tendencia", "evolucion", "mensual", "linea", "curva", "grafico", "grafica"},
    "counts": {"atenciones", "atendidos", "casos", "total", "totales", "volumen", "mapa", "cuantos", "cuantas"},
    "ranking": {"ranking", "top", "orden", "mayores"},
}
FILLER = set("""quiero quisiera saber ver verlos veo haz hazme muestra muestrame mostrar muestre ponte pon dame dar
 puedes podria podrias me se como entre del desde hasta al a y con contra frente de para en por el la las los un una
 favor gracias que cual cuales mes meses ano anos anual nacional peru pais todo promedio dibuja dibujo
 departamentos departamento territorio territorios regiones region atencion atendidas los mismos mismos
 datos cifras observadas observado observados proyectadas estimado estimada comparativo capacidad
 calor calendario temperatura banda intervalos rango diagrama puntos comprueba haremos
 ponme quiero quisiera resulta durante saca graficame graficar grafique atencion atendido
 dicho respectivamente""".split())
LOCAL_WORDS = FILLER | set(MONTHS) | set().union(*TOPICS.values())


def facts(question, names):
    q = " ".join(norm(question).replace("setiembre", "septiembre").split())
    found = []
    stripped = q
    for key in sorted(names, key=len, reverse=True):
        if key == "peru":
            continue
        match = re.search(r"(?<!\w)" + re.escape(key) + r"(?!\w)", stripped)
        if match:
            found.append((match.start(), key))
    found = sorted(found)
    for _, key in found:
        stripped = re.sub(r"(?<!\w)" + re.escape(key) + r"(?!\w)", " " * len(key), stripped)
    vocabulary = set(re.findall(r"[a-z]+", stripped))
    return q, [key for _, key in found], list(dict.fromkeys(re.findall(YEAR_RE, q))), vocabulary


def local(question, names, series, cutoff):
    q, regions, years, words = facts(question, names)
    if words - LOCAL_WORDS or not years or len(years) > 2 or len(regions) > 5:
        return None
    topic = {kind for kind, terms in TOPICS.items() if words & terms}
    heat = "calor" in words and (words & {"mapa", "calendario"})
    if not topic and not heat or "promedio" in words or "capacidad" in words or "banda" in words:
        return None
    dep = regions[0] if regions else "peru"
    spans = re.findall(ISO_RE, q)
    written_months = re.findall(MONTHS_RE, q)
    if len(written_months) > 2 or len(spans) > 2 or written_months and spans:
        return None
    year = max(years)
    ref = min(years)
    forecast = "forecast" in topic
    if forecast and not written_months and not spans:
        if year < cutoff[:4] or len(years) == 1 and re.search(r"\bhasta\b", q):
            return None
        plan = dict(operacion="escenario_anual", desde=ref, hasta=year)
        if len(regions) > 1:
            if words & {"peru", "nacional", "pais"}:
                return None
            plan["territorios"] = regions
        else:
            plan["territorio"] = dep
        return plan
    if len(regions) > 1 or regions and words & {"peru", "nacional", "pais"}:
        return None
    if spans:
        for value in spans:
            date_year(value)
        first, last = spans[0][:7], spans[-1][:7]
    elif written_months:
        first, last = (f"{year}-{MONTHS.index(m) + 1:02}" for m in (written_months[0], written_months[-1]))
        if len(years) > 1:
            split_months = re.search(MONTHS_RE + r" (?:de )?20\d{2}.*" + MONTHS_RE, q)
            if "compare" not in topic or split_months:
                return None
    else:
        first = year + "-01"
        if not forecast:
            last = min(year + "-12", max(series[dep])) if year == max(series[dep])[:4] else year + "-12"
        else:
            last = year + "-12"

    if forecast:
        op = "proyeccion_mensual"
    elif heat:
        op = "estacionalidad"
        if len(years) == 2 and not spans and not written_months:
            first = ref + "-01"
    elif ("compare" in topic or len(years) == 2 and not spans and not written_months
          and ("mapa" in words or "counts" in topic and "chart" not in topic)):
        if len(years) != 2 or first[:4] != last[:4]:
            return None
        return dict(operacion="comparar_observados", territorio=dep, desde=first, hasta=last, anio_ref=int(ref))
    elif len(years) == 2:
        if "mensual" in words and not spans and not written_months:
            return dict(operacion="serie", territorio=dep, desde=ref + "-01", hasta=last)
        if not spans and not written_months and "chart" in topic:
            return dict(operacion="historico_anual", territorio=dep, desde=ref, hasta=year)
        return None
    elif "ranking" in topic:
        op = "ranking"
    else:
        op = "serie" if words & {"serie", "tendencia", "evolucion", "mensual", "linea", "curva"} else "total"
    return dict(operacion=op, territorio=dep, desde=first, hasta=last)


def adaptar(plan, names, series):
    result = dict(plan)
    op = result.get("operacion")
    if op == "aclarar":
        return {"operacion": op}
    raw = result.get("territorio")
    if isinstance(raw, str):
        key = norm(raw)
        if key in {"peru nacional", "nacional", "todo el peru"}:
            key = "peru"
        if key in names:
            result["territorio"] = key
    key = result.get("territorio", "peru")
    if not isinstance(key, str):
        return result
    start, end = result.get("desde"), result.get("hasta")
    if isinstance(start, str) and isinstance(end, str) and key in series:
        if op == "comparar" and not result.get("territorio_ref") and re.fullmatch(
                r"20\d{2}(?:-01(?:-01)?)?", start) and re.fullmatch(r"20\d{2}(?:-12(?:-31)?)?", end):
            first_year, last_year = date_year(start), date_year(end)
            if first_year < last_year and result.get("anio_ref", first_year) == first_year:
                op = "comparar_observados"
                result.update(operacion=op, desde=str(last_year), hasta=str(last_year), anio_ref=first_year)
        if op == "pronostico" and all(re.fullmatch(YEAR_RE, d) for d in (start, end)):
            op = "escenario_anual"
            result["operacion"] = op
    if op in MONTHLY | {"comparar_observados"} and key in series:
        result.setdefault("territorio", key)
        for field in ("desde", "hasta"):
            d = result.get(field)
            if not isinstance(d, str):
                continue
            d = d.strip()
            if re.fullmatch(ISO_RE, d):
                date_year(d)
                result[field] = d[:7]
            elif op != "comparar_observados" and re.fullmatch(YEAR_RE, d):
                observed = op in {"total", "serie", "comparar", "ranking", "estacionalidad", "comparar_observados"}
                last = max(series[key])
                result[field] = d + "-01" if field == "desde" else (
                    last if observed and last[:4] == d else d + "-12")
    return result


def orientar(question, names, cutoff, reason=""):
    _, keys, years, words = facts(question, names)
    place = names[keys[0]] if len(keys) == 1 else "Perú"
    primary = max(years) if years else cutoff[:4]
    previous = min(years) if len(years) == 2 else str(int(primary) - 1)
    valid_history = int(primary) <= int(cutoff[:4])
    if words & TOPICS["compare"] and len(years) < 2:
        message = "¿Qué dos años quieres comparar?"
    elif not years and words & (TOPICS["counts"] | TOPICS["chart"] | TOPICS["ranking"]):
        message = "¿De qué año o periodo quieres ver los datos?"
    else:
        message = "Puedo consultar atenciones observadas, escenarios y capacidad. Elige un ejemplo o indica lugar y periodo."
    if reason:
        message = reason
    examples = [f"{place} {previous} vs {primary}", f"Casos {place} {primary}"] if valid_history else []
    examples.append("Comparar modelos " + (primary if int(cutoff[:4]) <= int(primary) <= 2030 else "2028"))
    if not valid_history:
        examples.append(f"Casos {place} {cutoff[:4]}")
    return dict(aclaracion=message, sugerencias=examples)