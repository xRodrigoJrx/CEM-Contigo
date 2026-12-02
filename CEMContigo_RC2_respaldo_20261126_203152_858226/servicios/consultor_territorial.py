import csv
import json
import re
import unicodedata
from collections import defaultdict
from functools import lru_cache


def normalizar(value):
    text = unicodedata.normalize("NFD", value.lower())
    return " ".join("".join(c for c in text if not unicodedata.combining(c)).split())


def detectar(question, names):
    """Reconoce una consulta anual de demanda territorial, incluso con pedidos adicionales."""
    q = normalizar(question)
    years = set(re.findall(r"\b20\d{2}\b", q))
    if len(years) != 1:
        return None
    if re.search(
        r"\b(?:tasa|per capita|habitantes|capacidad|riesgos?|sidpol|pnp|denuncias?|feminicid\w*|"
        r"violacion|violencia (?:sexual|fisica|psicologica|economica|patrimonial)|modelos?|aumento|"
        r"incremento|diferencia|crecimiento|mapa de calor|estacionalidad|"
        r"distritos?|provincias?|edad|sexo|mensual|semestre|trimestre|"
        r"enero|febrero|marzo|abril|mayo|junio|julio|agosto|setiembre|septiembre|octubre|noviembre|diciembre)\b"
        r"|\b20\d{2}-\d{2}\b", q
    ):
        return None
    if any(re.search(r"(?<!\w)" + re.escape(dep) + r"(?!\w)", q) for dep in names if dep != "peru"):
        return None
    year = int(next(iter(years)))
    demand = re.search(r"\b(?:demanda|casos|atenciones|volumen)\b", q)
    leading = re.search(r"\b(?:mayor(?:es)?|mas|lider\w*|ranking|encabeza\w*|primer lugar)\b", q)
    territories = re.search(r"\b(?:departamentos?|departamental(?:es)?|regiones?|territorios?)\b", q)
    wants_map = re.search(r"\bmapa\b", q)
    short = re.fullmatch(r"(?:mapa|ranking|departamentos) 20\d{2}[.!? ]*", q)
    map_dashboard = re.search(r"\bmapa (?:del? )?peru\b.*\b(?:datos|indicadores)\b", q)
    if not (short or map_dashboard or (demand and (wants_map or (leading and territories)))):
        return None
    model = next((name for pattern, name in (
        (r"\bbarras agrupadas\b", "comparar"),
        (r"\b(?:apiladas|observados y estimados)\b", "composicion"),
        (r"\b(?:dona|participacion|participaciones|porcion)\b", "participacion"),
        (r"\b(?:barras|grafico de ranking)\b", "ranking"),
    ) if re.search(pattern, q)), None)
    observed = bool(re.search(r"\b(?:observad[oa]s?|registrad[oa]s?|atendio|atendieron)\b", q))
    projected = bool(re.search(r"\b(?:pronostic\w*|proyecc\w*|estimad[oa]s?|tendra[n]?|tendria[n]?)\b", q))
    if re.search(r"\bobservados y estimados\b", q):
        observed = False
    return year, observed, projected, model


@lru_cache(maxsize=2)
def historico(app):
    js = (app / "datos.js").read_text(encoding="utf-8-sig")
    rows = json.loads(js.split("=", 1)[1].strip().rstrip(";"))["department_annual"]
    annual = defaultdict(dict)
    for row in rows:
        annual[row["year"]][normalizar(row["department"])] = row["cases"]
    return annual


def mensual(series, year):
    months = set.intersection(*[
        {date[5:] for date in rows if date.startswith(f"{year}-")}
        for dep, rows in series.items() if dep != "peru"
    ])
    return months


def valores_mensuales(series, year, months):
    return {dep: sum(rows[f"{year}-{month}"][1] for month in months)
            for dep, rows in series.items() if dep != "peru"}


def fuentes(app, names, series, year, observed_only, forecast_requested):
    annual = historico(app)
    folder = app / "escenarios_2030" / "departamentos.csv"
    if folder.is_file():
        with folder.open(encoding="utf-8-sig", newline="") as f:
            scenarios = list(csv.DictReader(f))
    else:
        scenarios = []
    projected = [row for row in scenarios if int(row["anio"]) == year]
    monthly_years = {int(date[:4]) for dep, rows in series.items() if dep != "peru" for date in rows}
    # La serie nacional comienza antes que la cobertura territorial.
    observed_years = set(annual) | {y for y in monthly_years if mensual(series, y)}
    if projected and not observed_only:
        rows = {normalizar(r["departamento"]): (int(r["central"]), int(r["observados"]), int(r["estimados"]))
                for r in projected}
        reference = {normalizar(r["departamento"]): int(r["casos_2025"]) for r in projected}
        mixed = any(row[1] for row in rows.values())
        state = "Cierre estimado" if mixed else "Escenario exploratorio"
        year_label = f"{year} · cierre estimado" if mixed else f"{year} estimado"
        return rows, reference, "2025 observado", state, year_label
    if year in observed_years and not forecast_requested:
        if year in annual:
            values = annual[year]
            reference = annual.get(year - 1, {})
            reference_label = f"{year-1} observado"
            state = "Año observado"
        else:
            months = mensual(series, year)
            values = valores_mensuales(series, year, months)
            common = mensual(series, year - 1)
            reference = valores_mensuales(series, year - 1, months) if months <= common else {}
            reference_label = f"{year-1} · mismos meses"
            period = "enero–octubre" if months == {f"{m:02d}" for m in range(1, 11)} else f"{len(months)} meses comunes"
            state = f"Observado · {period}"
        return {dep: (count, count, 0) for dep, count in values.items()}, reference, reference_label, state, f"{year} observado"
    found = observed_years if observed_only else {int(r["anio"]) for r in scenarios} if forecast_requested else (
        observed_years | {int(r["anio"]) for r in scenarios})
    years = ", ".join(map(str, sorted(found)))
    raise ValueError(f"No hay datos territoriales de ese tipo para {year}. Años disponibles: {years or 'ninguno'}.")


def numero(value):
    return f"{value:,}".replace(",", " ")


def ficha(rows, reference, reference_label, current_label, state, year, names):
    area = set(names) - {"peru"}
    if set(rows) != area:
        raise ValueError("La fuente de ese año no contiene los 25 ámbitos territoriales.")
    order = sorted(rows, key=lambda dep: (-rows[dep][0], names[dep]))
    total = sum(row[0] for row in rows.values())
    observed = sum(row[1] for row in rows.values())
    estimated = sum(row[2] for row in rows.values())
    leader = order[0]
    top = order[:5]
    top_total = sum(rows[dep][0] for dep in top)

    def point(dep):
        value, obs, est = rows[dep]
        share = 100 * value / total if total else 0
        breakdown = (f"Observadas: {numero(obs)} · Estimadas: {numero(est)}" if observed and estimated
                     else "Estimación exploratoria" if estimated else "Atenciones observadas")
        return dict(nombre=names[dep], valor=value, dep=names[dep], observado=obs, estimado=est,
                    participacion_pct=round(share, 4), estado=state,
                    nota=f"{share:.1f} % del total territorial · {breakdown}")

    points = [point(dep) for dep in order]

    def view(id, label, graph, values, reading):
        return dict(id=id, etiqueta=label, lectura=reading,
                    grafico=dict(tipo=graph, unidad="casos", puntos=values))

    views = [
        view("ranking", "Ranking territorial", "barras", points,
             "Compara el volumen de los 25 ámbitos en el año seleccionado."),
        view("participacion", "Participación territorial", "dona",
             [point(dep) for dep in top] + [
                 dict(nombre="Otros 20 ámbitos", valor=total - top_total,
                      nota="Suma de los ámbitos restantes")],
             "La dona compara la participación de los cinco mayores volúmenes y agrupa el resto."),
    ]
    if all(dep in reference for dep in top):
        views.append(view("comparar", "Comparación con referencia", "agrupadas", [
            dict(nombre=names[dep], dep=names[dep], valor=value, serie=label)
            for dep in top for label, value in (
                (reference_label, reference[dep]), (current_label, rows[dep][0]))
        ], f"Compara los cinco mayores volúmenes de {year} con {reference_label}."))
    if observed and estimated:
        views.append(view("composicion", "Observadas y estimadas", "apiladas", [point(dep) for dep in top],
                          "Separa la parte observada del cierre anual y la parte estimada para los cinco mayores volúmenes."))

    top_share = top_total / total if total else 0
    summary = f"{names[leader]} encabeza el resultado con {numero(rows[leader][0])} atenciones"
    summary += f" ({rows[leader][0]/total:.1%} del total)." if total else "."
    if estimated and not observed:
        base_reading = "El año se muestra como escenario exploratorio. El reparto territorial usa participaciones históricas."
    elif estimated:
        base_reading = f"El cierre combina {numero(observed)} atenciones observadas y {numero(estimated)} estimadas."
    else:
        base_reading = state + "."
    base_reading += f" Los cinco ámbitos con mayor volumen concentran {top_share:.1%} del total."
    return dict(
        titulo=f"Demanda {'estimada' if estimated else 'observada'} por departamento en {year}",
        resumen=summary,
        fuente=("Warmi Ñan / MIMP · escenarios calculados por CEMContigo" if estimated
                else "Warmi Ñan / MIMP · registros agregados de CEMContigo"),
        periodo_mapa=f"{year} · {state}",
        mapa=[dict(nombre=p["nombre"], casos=p["valor"], observado=p["observado"],
                   estimado=p["estimado"], participacion_pct=p["participacion_pct"], nota=p["nota"]) for p in points],
        indicadores=[dict(etiqueta=label, valor=value) for label, value in (
            ("Total territorial", numero(total)), ("Mayor volumen", names[leader]),
            ("Participación de los cinco primeros", f"{top_share:.1%}"), ("Periodo", f"{year} · {state}"))],
        vistas_grafico=views, lectura_general=base_reading,
    )


@lru_cache(maxsize=32)
def analizar(key, model, evidence, reserve):
    from groq import Groq

    if not reserve():
        return {}
    options = json.loads(evidence)["vistas"]
    schema = {
        "type": "object", "properties": {
            "vista": {"type": "string", "enum": options}, "lectura": {"type": "string"},
        }, "required": ["vista", "lectura"], "additionalProperties": False,
    }
    with Groq(api_key=key, timeout=8, max_retries=0) as client:
        reply = client.chat.completions.create(
            model=model, reasoning_effort="low", max_completion_tokens=380,
            messages=[{"role": "system", "content":
                       "Elige la vista según la consulta y los datos: ranking para una clasificación completa, "
                       "participacion para concentración, comparar para contraste con la referencia, "
                       "composicion para observado frente a estimado. Si la pregunta pide el líder y una lectura de "
                       "sus indicadores, prioriza participacion o comparar cuando estén disponibles. Respeta la vista solicitada. "
                       "Da dos frases breves interpretando la evidencia. Si es una estimación, trátala como escenario. "
                       "No infieras causas, prevalencia ni riesgo. Escribe texto plano sin cifras nuevas."},
                      {"role": "user", "content": evidence}],
            response_format={"type": "json_schema", "json_schema": {
                "name": "vista_territorial_cem", "strict": True, "schema": schema}},
        )
    choice = reply.choices[0]
    if choice.finish_reason == "length":
        return {}
    result = json.loads(choice.message.content)
    if not isinstance(result, dict):
        return {}
    note = result.get("lectura")
    note = " ".join(note.split()) if isinstance(note, str) else ""
    return {"vista": result.get("vista"),
            "lectura": note if 20 <= len(note) <= 450 and not re.search(r"[\d<>]|https?://", note) else ""}


def responder(question, request, app, names, series, key, model, reserve):
    year, obs, proj, explicit = request
    rows, reference, reference_label, state, current_label = fuentes(app, names, series, year, obs, proj)
    result = ficha(rows, reference, reference_label, current_label, state, year, names)
    views = {view["id"]: view for view in result["vistas_grafico"]}
    suggestion = {}
    if key:
        try:
            from groq import APIError
        except ImportError:
            pass
        else:
            evidence = json.dumps(dict(
                consulta=question, periodo=result["periodo_mapa"], resumen=result["resumen"],
                lectura=result["lectura_general"], vistas=list(views), vista_solicitada=explicit,
                mayores=[{k:r[k] for k in ("nombre", "casos", "participacion_pct")} for r in result["mapa"][:5]],
            ), ensure_ascii=False, sort_keys=True)
            try:
                suggestion = analizar(key, model, evidence, reserve)
            except (APIError, ValueError, AttributeError, IndexError, KeyError, TypeError):
                pass
    remote_view = suggestion.get("vista")
    preferred = (views.get(explicit)
                 or (views.get(remote_view) if isinstance(remote_view, str) else None)
                 or views.get("composicion") or views.get("comparar") or views["participacion"])
    if suggestion.get("lectura"):
        result["lectura_general"] += " " + suggestion["lectura"]
    return {**result, "vista_grafico": preferred["id"], "grafico": preferred["grafico"],
            "lectura": result["lectura_general"] + " " + preferred["lectura"]}