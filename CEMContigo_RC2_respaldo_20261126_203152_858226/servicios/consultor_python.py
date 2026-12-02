import analisis_consultor as analisis
import consultor_territorial as territorial
from violacion_historica import consulta_historica
from violacion_anual import comparar_violacion
import base64
import csv
import io
import json
import os
import re
import threading
import unicodedata
from functools import lru_cache
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

from matplotlib.backends.backend_agg import FigureCanvasAgg
from matplotlib.figure import Figure

import interpretar_consulta as interprete
from consultor_mejoras import plan_local as plan_mejoras
from consultor_catalogo import OPS_EXTRA, GUIA, validate_extra, catalogo, plan_publicado

ROOT = Path(__file__).resolve().parents[1]
APP = ROOT / "aplicacion"
PORT = 8766
ORIGIN = f"http://127.0.0.1:{PORT}"
KEY = os.environ.get("GROQ_API_KEY", "").strip()
MODEL = "openai/gpt-oss-20b"
LOCK_GROQ = threading.Lock()
LOCK_PLOT = threading.Lock()
INTERPRETATIONS = {}
REMOTE_MAX = 20
remote_calls = 0
BLUE, PLUM, OCHRE = "#314b8c", "#54275e", "#9a5700"


def read_csv(name):
    with (ROOT / "datos" / name).open(encoding="utf-8-sig", newline="") as f:
        return list(csv.DictReader(f))


def normalize(value):
    return " ".join("".join(c for c in unicodedata.normalize("NFD", value.lower())
                            if not unicodedata.combining(c)).split())


def observed(month, cases, status, source):
    return (month, int(cases), status, source, None, None)


NAMES = {"peru": "Perú"}
SERIES = {"peru": {}}

for r in read_csv("cem_nacional_mensual_real.csv"):
    m = r["date"][:7]
    SERIES["peru"][m] = observed(m, r["cases"], r["status"], r["source"])

for r in read_csv("cem_departamento_mes_2023_2026.csv"):
    dep = normalize(r["department"])
    NAMES[dep] = r["department"].title()
    m = f'{int(r["year"]):04d}-{int(r["month"]):02d}'
    status = SERIES["peru"][m][2]
    SERIES.setdefault(dep, {})[m] = observed(m, r["cases"], status, r["source"])

CUTOFF = max(SERIES["peru"])
FUTURE = {}
for r in read_csv("cem_nacional_real_y_pronostico.csv"):
    m = r["date"][:7]
    if m > CUTOFF:
        bounds = tuple(float(r[k]) if r[k] else None for k in ("lower80", "upper80"))
        FUTURE[m] = (m, int(r["cases"]), r["status"], r["source"], *bounds)

OPS = ("total", "serie", "comparar", "ranking", "pronostico", "metodologia", "aclarar")
OPS += OPS_EXTRA
PARAMS = {
    "capacidad": {"type": "integer"},
    "territorios": {"type": "array", "items": {"type": "string"}},
    "operacion": {"type": "string", "enum": list(OPS)},
    "territorio": {"type": "string"},
    "desde": {"type": "string"},
    "hasta": {"type": "string"},
    "anio_ref": {"type": "integer"},
    "territorio_ref": {"type": "string"},
}

def local_plan_base(question):
    q = normalize(question.strip(" ¿?!.")).replace("setiembre", "septiembre")
    months = "enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre".split()

    m = re.fullmatch(r"(compara |casos en )(.+?) de ([a-z]+) a ([a-z]+) de (20\d{2})(?: con (20\d{2}))?", q)
    if m:
        command, dep, first_name, last_name, y, ref = m.groups()
        if first_name in months and last_name in months and (command == "compara ") == bool(ref):
            plan = dict(operacion="comparar" if ref else "total", territorio=dep,
                        desde=f"{y}-{months.index(first_name)+1:02d}",
                        hasta=f"{y}-{months.index(last_name)+1:02d}")
            if ref:
                plan["anio_ref"] = int(ref)
            return plan

    m = re.fullmatch(r"(?:serie de|evolucion mensual de) (.+?) en (20\d{2})", q)
    if m:
        dep, y = m.groups()
        return dict(operacion="serie", territorio=dep, desde=f"{y}-01", hasta=f"{y}-12")

    if q in ("pronostico nacional", "muestra el pronostico nacional",
             "muestrame el pronostico nacional"):
        return {"operacion": "pronostico"}

    m = re.fullmatch(r"(total|serie|ranking) (.+?) (\d{4}-\d{2})(?: a (\d{4}-\d{2}))?", q)
    if m:
        op, dep, first, last = m.groups()
        return dict(operacion=op, territorio=dep, desde=first, hasta=last or first)

    m = re.fullmatch(r"compara (.+?) (\d{4}-\d{2}) a (\d{4}-\d{2}) con (\d{4})", q)
    if m:
        dep, first, last, year = m.groups()
        return dict(operacion="comparar", territorio=dep, desde=first, hasta=last, anio_ref=int(year))

    m = re.fullmatch(r"(?:casos|cuantos casos hubo) en (.+?) en ([a-z]+) de (\d{4})", q)
    if m:
        dep, month_name, year = m.groups()
        if month_name in months:
            month = f"{year}-{months.index(month_name)+1:02d}"
            return dict(operacion="total", territorio=dep, desde=month, hasta=month)
    return None



# CEM: consultas naturales y JSON estricto
MONTHS = "enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre".split()
QUANTITIES = {
    "un": 1, "uno": 1, "dos": 2, "tres": 3, "cuatro": 4, "cinco": 5, "seis": 6,
    "siete": 7, "ocho": 8, "nueve": 9, "diez": 10, "once": 11, "doce": 12,
}


def local_plan(question):
    q = normalize(question.strip(" ¿?!.")).replace("setiembre", "septiembre")
    q = re.sub(r"^cuantos casos (?:se atendieron|se registraron|hubo) ", "casos ", q)

    m = re.fullmatch(
        r"(?:pon lado a lado|compara|comparame) (?:los )?primeros ([a-z]+|\d{1,2}) meses de "
        r"(20\d{2}) (?:y|con) (20\d{2}) (?:para|en|de) (.+)", q)
    if m:
        count, y1, y2, dep = m.groups()
        n = int(count) if count.isdigit() else QUANTITIES.get(count, 0)
        if 1 <= n <= 12:
            principal, referencia = sorted((int(y1), int(y2)), reverse=True)
            return dict(operacion="comparar", territorio=dep, desde=f"{principal}-01",
                        hasta=f"{principal}-{n:02d}", anio_ref=referencia)

    m = re.fullmatch(
        r"compara (.+?) (?:y|con) (.+?) en (" + "|".join(MONTHS) + r") de (20\d{2})", q)
    if m:
        dep, other, month, year = m.groups()
        date = f"{year}-{MONTHS.index(month)+1:02d}"
        return dict(operacion="comparar", territorio=dep, territorio_ref=other,
                    desde=date, hasta=date)

    m = re.fullmatch(r"(?:casos|total de casos)(?: en (.+?))? en (20\d{2})", q)
    if m:
        dep, year = m.groups()
        last = CUTOFF if year == CUTOFF[:4] else f"{year}-12"
        return dict(operacion="total", territorio=dep or "peru", desde=f"{year}-01", hasta=last)

    m = re.fullmatch(r"casos(?: en (.+?))? en (" + "|".join(MONTHS) + r") de (20\d{2})", q)
    if m:
        dep, month, year = m.groups()
        date = f"{year}-{MONTHS.index(month)+1:02d}"
        return dict(operacion="total", territorio=dep or "peru", desde=date, hasta=date)

    return local_plan_base(q)


def plan_comparador_nacional(question):
    q = normalize(question)
    years = set(re.findall(r"\b20\d{2}\b", q))
    if (len(years) != 1 or not re.search(r"\b(?:peru|nacional)\b", q)
            or not re.search(r"\bmodelos\b", q)
            or not re.search(r"\b(?:compar\w*|abanico)\b", q)
            or re.search(r"\b(?:mensual|capacidad|sidpol|riesgo|violacion|feminicidio)\b", q)):
        return None
    year = next(iter(years))
    plan = dict(operacion="comparar_modelos", territorio="peru", desde=year, hasta=year)
    ahead = re.search(r"\b([0-4]) anos? de adelanto\b", q)
    if ahead:
        plan["anio_ref"] = int(ahead[1])
    return plan


def remote_plan(question):
    global remote_calls
    if not KEY:
        raise ValueError("La clave de Groq falta en el servidor. Puedes consultar por lugar y año.")

    with LOCK_GROQ:
        if question in INTERPRETATIONS:
            return INTERPRETATIONS[question], "Local · interpretación en caché · 0 tokens"
        if remote_calls >= REMOTE_MAX:
            raise ValueError("Se alcanzó el límite de Groq de esta sesión. Puedes consultar por lugar y año.")
        remote_calls += 1

        instructions = (
            "Interpreta frases cortas, coloquiales o con erratas sobre casos CEMF. Devuelve filtros. "
            "Si piden casos sin lugar, usa Perú. Si dan un año sin meses, usa enero al cierre disponible. "
            "Usa desde/hasta AAAA-MM inclusivos. Para un mes repite la fecha. "
            "Para comparar dos años, usa el rango principal y anio_ref para el otro; "
            "para comparar dos lugares usa territorio_ref. Ranking por volumen y pronóstico: Perú. "
            "Pronóstico sin fechas significa próximos meses con intervalo. "
            "Para preguntas sobre entrenamiento, validacion o funcionamiento del modelo usa metodologia. "
            "Usa cadena vacía y anio_ref=0 en campos que no aplican. "
            "Si falta una fecha necesaria, hay ambigüedad o se piden causas o datos fuera del "
            f"alcance, usa aclarar. Último mes observado: {CUTOFF}. No inventes datos."
        )
        instructions += GUIA + (
            "Responde con un solo plan. Si faltan parámetros, no inventes un año, lugar ni categoría. "
            "Para variación observada entre dos años, usa comparar_observados con el año principal y anio_ref. "
            "Usa proyeccion_mensual si piden la extensión exploratoria mes a mes. "
            "Una pregunta ajena a las fuentes de CEMContigo debe quedar como aclarar."
        )
        instructions += (
            " Para demanda futura por departamento usa escenarios publicados, no ranking de casos observados. "
            "Elige grafico_preferido: linea para tendencias, barras para comparar valores, calor para estacionalidad "
            "o auto si el indicador tiene un gráfico especializado. Para comparar modelos usa comparar_modelos."
        )
        remote_params = {**PARAMS, "grafico_preferido": {
            "type": "string", "enum": ["auto", "linea", "barras", "calor"]
        }}
        schema = {"type": "object", "properties": remote_params, "required": list(remote_params),
                  "additionalProperties": False}
        payload = {
            "model": MODEL, "reasoning_effort": "low", "max_completion_tokens": 512,
            "messages": [{"role": "system", "content": instructions},
                         {"role": "user", "content": question}],
            "response_format": {"type": "json_schema", "json_schema": {
                "name": "plan_consulta_cem", "strict": True, "schema": schema}},
        }
        from groq import APIConnectionError, APIStatusError, Groq

        try:
            with Groq(api_key=KEY, timeout=14, max_retries=0) as client:
                try:
                    result = client.chat.completions.create(**payload).model_dump()
                except APIStatusError as exc:
                    details = exc.body if isinstance(exc.body, dict) else {}
                    err = details.get("error", details)
                    hint = err.get("code") if isinstance(err, dict) else None
                    if exc.status_code != 400 or hint != "failed_generation" or remote_calls >= REMOTE_MAX:
                        raise
                    remote_calls += 1
                    payload["response_format"] = {"type": "json_object"}
                    payload["messages"][0]["content"] += (
                        " Devuelve JSON con estas claves y los tipos indicados: " + json.dumps(remote_params)
                    )
                    result = client.chat.completions.create(**payload).model_dump()
        except APIStatusError as exc:
            detail = exc.body if isinstance(exc.body, dict) else {}
            error = detail.get("error", detail)
            code = error.get("code") if isinstance(error, dict) else None
            if exc.status_code == 400:
                safe_code = code if isinstance(code, str) and re.fullmatch(r"[a-zA-Z0-9_-]{1,64}", code) else "-"
                print(f"Groq HTTP 400 | codigo: {safe_code}", flush=True)
            if code in ("model_permission_blocked_org", "model_permission_blocked_project"):
                message = f"Groq 403: habilita {MODEL} en los permisos de modelo de la organización o proyecto."
            elif code == "model_terms_required":
                message = f"Groq: acepta en la consola los términos de {MODEL} para esa organización."
            elif exc.status_code == 401:
                message = "Groq 401: comprueba que la clave nueva esté activa en el proyecto correcto."
            elif exc.status_code == 429:
                message = "Groq 429: se alcanzó un límite de uso. Puedes seguir en modo local."
            elif exc.status_code == 403 and "error code: 1010" in exc.response.text[:1000].lower():
                message = "Groq 403 (Cloudflare 1010): el servicio rechazó la conexión del cliente."
            elif exc.status_code == 403:
                message = f"Groq 403: revisa los permisos de {MODEL} y de la clave en el proyecto de Groq."
            else:
                message = f"Groq respondió {exc.status_code}. Puedes usar las consultas locales."
            raise ValueError(message) from None
        except APIConnectionError:
            raise ValueError("No hay conexión con Groq. Puedes usar las consultas locales.") from None

        try:
            choice = result["choices"][0]
            if choice.get("finish_reason") == "length":
                raise ValueError("Groq alcanzó el límite de salida. Acorta tu pregunta.")
            content = choice["message"].get("content")
            plan = json.loads(content)
            if not isinstance(plan, dict):
                raise TypeError
        except (KeyError, IndexError, TypeError, json.JSONDecodeError):
            raise ValueError("Groq no devolvió filtros completos. Indica los lugares y el periodo.") from None
        preferido = plan.pop("grafico_preferido", "auto")
        plan = {k: v for k, v in plan.items() if v not in ("", 0, [])}
        plan = interprete.adaptar(plan, NAMES, SERIES)
        if plan.get("operacion") in OPS_EXTRA:
            validate_extra(plan, NAMES, PARAMS)
        else:
            validate_plan(plan)

        if len(INTERPRETATIONS) == 64:
            INTERPRETATIONS.pop(next(iter(INTERPRETATIONS)))
        if preferido in ("linea", "barras", "calor"):
            plan["grafico_preferido"] = preferido
        INTERPRETATIONS[question] = plan
        tokens = result.get("usage", {}).get("total_tokens")
        usage = f"Groq · {tokens} tokens en la respuesta aceptada" if isinstance(tokens, int) else "Groq"
        return plan, usage


def place(value):
    k = normalize(value)
    if k in ("nacional", "peru nacional"):
        k = "peru"
    if k not in SERIES:
        raise ValueError("Indica Perú o un nombre de departamento válido.")
    return k


def period(first, last):
    def number(s):
        if not re.fullmatch(r"20\d{2}-(0[1-9]|1[0-2])", s):
            raise ValueError("Indica los meses con el formato AAAA-MM.")
        return int(s[:4]) * 12 + int(s[5:]) - 1

    a, b = number(first), number(last)
    if not 0 <= b - a < 60:
        raise ValueError("El rango debe estar ordenado y tener hasta 60 meses.")
    return [f"{i//12:04d}-{i%12+1:02d}" for i in range(a, b + 1)]


def validate_plan(plan):
    if not isinstance(plan, dict) or any(k not in PARAMS for k in plan):
        raise ValueError("Consulta no admitida.")
    for k, v in plan.items():
        expected = int if k == "anio_ref" else str
        if type(v) is not expected or (expected is str and len(v) > 60):
            raise ValueError("Parámetros inválidos.")

    op = plan.get("operacion")
    if op not in OPS:
        raise ValueError("Operación no admitida.")
    if op in ("aclarar", "metodologia"):
        return op, "peru", "", "", 0, ""
    if op != "comparar" and {"anio_ref", "territorio_ref"}.intersection(plan):
        raise ValueError("Usa una consulta de comparación para indicar una referencia.")

    default_dep = "peru" if op in ("pronostico", "ranking") else ""
    dep = place(plan.get("territorio", default_dep))
    if op in ("pronostico", "ranking") and dep != "peru":
        raise ValueError("El pronóstico y el ranking de esta versión son nacionales.")
    first, last = plan.get("desde", ""), plan.get("hasta", "")
    year = plan.get("anio_ref", 0)
    other = place(plan["territorio_ref"]) if "territorio_ref" in plan else ""
    if op == "comparar" and (bool(year) == bool(other) or (year and not 2002 <= year <= 2099)):
        raise ValueError("Indica un año o un departamento de referencia.")
    if op != "pronostico" or first or last:
        period(first, last)
    return op, dep, first, last, year, other


def read_period(dep, months):
    rows = SERIES[dep]
    missing = [m for m in months if m not in rows]
    if missing:
        raise ValueError(f"No hay dato observado para {NAMES[dep]} en {missing[0]}. Corte nacional: {CUTOFF}.")
    return [rows[m] for m in months]


def num(n):
    return format(n, ",").replace(",", " ")


def source_of(groups):
    return " | ".join(sorted({r[3] for _, rows in groups for r in rows}))


@lru_cache(maxsize=32)
def answer(op, dep, first, last, year, other):
    if op == "aclarar":
        raise ValueError("Indica lugar, fechas y si quieres un total, una serie, una comparación o un pronóstico.")
    name = NAMES[dep]
    ranking = []

    if op == "pronostico":
        months = period(first, last) if first or last else [
            m for m, r in sorted(FUTURE.items()) if r[2] == "Pronóstico validado"][:3]
        if not months or any(m not in FUTURE or FUTURE[m][2] != "Pronóstico validado"
                             or FUTURE[m][4] is None or FUTURE[m][5] is None for m in months):
            raise ValueError("Solo se muestran los meses futuros con intervalo evaluado.")
        previous = sorted(SERIES["peru"])[-6:]
        obs, pred = read_period("peru", previous), [FUTURE[m] for m in months]
        groups = [("Observado", obs), ("Pronóstico", pred)]
        title = "Pronóstico nacional de casos atendidos"
        text = " · ".join(f"{r[0]}: {num(r[1])} casos ({num(round(r[4]))}–{num(round(r[5]))})" for r in pred)
        why = "La línea azul muestra el dato observado. La línea morada muestra la estimación y la banda su intervalo publicado, con objetivo del 80 %."
    else:
        months = period(first, last)
        label = f"{first} a {last}" if first != last else first
        if op == "ranking":
            groups = [(NAMES[k], read_period(k, months)) for k in SERIES if k != "peru"]
            ranking = sorted(((n, sum(r[1] for r in rows)) for n, rows in groups),
                             key=lambda item: (-item[1], item[0]))
            title = f"Ranking departamental · {label}"
            text = f"{ranking[0][0]} registró el mayor volumen: {num(ranking[0][1])} casos."
            why = "Las barras horizontales ordenan los departamentos por casos atendidos durante el mismo periodo."
        else:
            rows = read_period(dep, months)
            total = sum(r[1] for r in rows)
            groups = [(f"{name} · {label}", rows)]
            title = f"{name} · {label}"
            text = f"{num(total)} casos atendidos."
            why = "La barra muestra el total de casos en el intervalo seleccionado."

            if op == "serie":
                peak = max(rows, key=lambda r: r[1])
                text += f" El mes con el mayor valor fue {peak[0]}, con {num(peak[1])} casos."
                why = ("La línea permite observar la evolución y localizar los picos mensuales."
                       if len(rows) > 1 else "La barra muestra el valor del único mes seleccionado.")

            if op == "comparar":
                if year and (first[:4] != last[:4] or int(first[:4]) == year):
                    raise ValueError("Para comparar años, usa un rango dentro de un año y otro año distinto.")
                if other == dep:
                    raise ValueError("Elige dos departamentos distintos.")
                ref_months = [f"{year:04d}{m[4:]}" for m in months] if year else months
                ref = read_period(other or dep, ref_months)
                ref_label = ref_months[0] if len(ref_months) == 1 else f"{ref_months[0]} a {ref_months[-1]}"
                groups.append((f"{NAMES[other or dep]} · {ref_label}", ref))
                baseline = sum(r[1] for r in ref)
                delta = total - baseline
                change = f" ({delta / baseline:+.1%})" if baseline else " (referencia con cero casos)"
                text = f"Consulta principal: {num(total)}. Referencia: {num(baseline)}. Diferencia: {delta:+d} casos{change}."
                why = "Las barras comparan los totales de los mismos meses. La diferencia describe el cambio observado."

    if any(r[2] == "Preliminar" for _, rows in groups for r in rows):
        text += " Incluye cifras preliminares."
    source = source_of(groups)

    with LOCK_PLOT:
        image = chart(op, title, groups, ranking)
    package = io.BytesIO()
    with ZipFile(package, "w", ZIP_DEFLATED) as archive:
        archive.writestr("grafico.png", image)
        table = io.StringIO()
        writer = csv.writer(table, delimiter=";")
        writer.writerow(["serie", "mes", "casos", "estado", "fuente", "inferior80", "superior80"])
        for group, rows in groups:
            writer.writerows((group, *r) for r in rows)
        archive.writestr("datos.csv", table.getvalue().encode("utf-8-sig"))
        archive.writestr("lectura.txt", f"{title}\n\n{text}\n\n{why}\n\nFuente: {source}\n")
    return dict(titulo=title, resumen=text, lectura=why, fuente=source, grafico=chart_payload(op, groups, ranking),
                png=base64.b64encode(image).decode(), zip=base64.b64encode(package.getvalue()).decode())


def chart(op, title, groups, ranking):
    fig = Figure(figsize=(8.8, 4.6), dpi=135, layout="constrained")
    ax = fig.subplots()
    ax.set_title(title, loc="left", fontsize=13, weight="bold")
    ax.spines[["top", "right"]].set_visible(False)

    if op == "ranking":
        view = ranking[:10][::-1]
        bars = ax.barh([n for n, _ in view], [v for _, v in view], color=BLUE)
        ax.bar_label(bars, labels=[num(v) for _, v in view], padding=4)
        ax.margins(x=.17)
        ax.set_xlabel("Casos atendidos")
        ax.grid(axis="x", alpha=.22)
    else:
        ax.set_ylabel("Casos atendidos")
        ax.grid(axis="y", alpha=.22)
        if op == "pronostico":
            actual, pred = groups[0][1], groups[1][1]
            labels = period(actual[0][0], pred[-1][0])
            x_act = [labels.index(r[0]) for r in actual]
            x_pred = [labels.index(r[0]) for r in pred]
            ax.plot(x_act, [r[1] for r in actual], "o-", color=BLUE, label="Observado")
            ax.plot(x_pred, [r[1] for r in pred], "o--", color=PLUM, label="Pronóstico")
            if len(pred) > 1:
                ax.fill_between(x_pred, [r[4] for r in pred], [r[5] for r in pred],
                                color=PLUM, alpha=.18, label="Intervalo publicado")
            else:
                r = pred[0]
                ax.errorbar(x_pred[0], r[1], yerr=[[r[1]-r[4]], [r[5]-r[1]]],
                            color=PLUM, capsize=5, label="Intervalo publicado")
            ax.axvline(x_act[-1] + .5, color=OCHRE, alpha=.6)
            ax.set_xticks(range(len(labels)), labels, rotation=25, ha="right")
            ax.legend(frameon=False)
        elif op == "serie" and len(groups[0][1]) > 1:
            rows = groups[0][1]
            ax.plot(range(len(rows)), [r[1] for r in rows], "o-", color=BLUE, markersize=3)
            ticks = list(range(0, len(rows), max(1, (len(rows) + 9) // 10)))
            ax.set_xticks(ticks, [rows[i][0] for i in ticks], rotation=25, ha="right")
        else:
            values = [sum(r[1] for r in rows) for _, rows in groups]
            bars = ax.bar([g.replace(" · ", "\n") for g, _ in groups],
                          values, color=[BLUE, PLUM][:len(groups)])
            ax.bar_label(bars, labels=list(map(num, values)), padding=4)
            ax.set_ylim(0, max(1, *values) * 1.18)

    ax.set_axisbelow(True)
    out = io.BytesIO()
    FigureCanvasAgg(fig).print_png(out)
    return out.getvalue()



def answer_escenario_2030(question):
    q = normalize(question.strip(" ¿?!."))
    national = q == "escenario nacional hasta 2030"
    match = re.fullmatch(r"departamentos con mayor demanda en (20\d{2})", q)
    if not national and not match:
        return None

    folder = APP / "escenarios_2030"
    package = folder / "informe_2030.zip"
    if not package.is_file():
        raise ValueError("Primero genera el informe de escenarios con el script de entrenamiento.")

    if national:
        with (folder / "nacional.csv").open(encoding="utf-8-sig", newline="") as f:
            rows = list(csv.DictReader(f))
        text = " · ".join(f'{r["anio"]}: {num(int(r["central"]))} ({r["estado"]})' for r in rows)
        image = folder / "nacional.png"
        title = "Escenario nacional hasta 2030"
        why = "La banda muestra la diferencia entre modelos. La tabla separa los casos observados de los estimados."
    else:
        year = match[1]
        with (folder / "departamentos.csv").open(encoding="utf-8-sig", newline="") as f:
            rows = [r for r in csv.DictReader(f) if r["anio"] == year]
        if not rows:
            raise ValueError("El informe no contiene un escenario para ese año.")
        rows.sort(key=lambda r: int(r["central"]), reverse=True)
        text = " · ".join(f'{r["departamento"].title()}: {num(int(r["central"]))}' for r in rows[:5])
        image = folder / f"departamentos_{year}.png"
        title = f"Demanda estimada por departamento en {year}"
        why = "El gráfico compara el volumen estimado de atenciones. El reparto usa la participación histórica mensual de cada departamento."

    return dict(titulo=title, resumen=text, lectura=why,
                fuente="Warmi Ñan / MIMP; escenarios calculados por CEMContigo.",
                png=base64.b64encode(image.read_bytes()).decode(),
                zip=base64.b64encode(package.read_bytes()).decode(),
                uso="Escenario local · 0 tokens de Groq")



U1_MONTHS = [972, 996, 1069, 1139, 1131, 1165, 1110, 1180, 1321, 1216]
U1_DEPS = dict(zip(
    "amazonas,ancash,apurimac,arequipa,ayacucho,cajamarca,callao,cusco,huancavelica,huanuco,ica,junin,la libertad,lambayeque,lima,loreto,madre de dios,moquegua,pasco,piura,puno,san martin,tacna,tumbes,ucayali".split(","),
    [344,310,168,823,354,337,267,679,151,492,394,570,557,301,3169,302,123,77,113,310,295,569,209,56,329]
))
assert sum(U1_MONTHS) == sum(U1_DEPS.values()) == 11299
U1_URL = "https://portalestadistico.warminan.gob.pe/wp-content/uploads/boletin/2026/Octubre/paginas/U1.xlsx"


def kpi(label, value):
    return {"etiqueta": label, "valor": str(value)}


def consulta_breve(question):
    q = normalize(question.strip(" ¿?!."))
    if q in ("pronostico", "proximos meses"):
        return {"operacion": "pronostico"}
    month_match = re.fullmatch(r"(?:casos |total )?(.+?) ("
                              + "|".join(MONTHS) + r"|setiembre) (20\d{2})", q)
    if month_match and month_match[1].removeprefix("en ") in SERIES:
        dep, month, year = month_match.groups()
        month = MONTHS.index(month.replace("setiembre", "septiembre")) + 1
        date = f"{year}-{month:02d}"
        return dict(operacion="total", territorio=dep.removeprefix("en "), desde=date, hasta=date)
    m = re.fullmatch(r"(casos|total|ranking|evolucion|mapa)(?: (.+?))?(?: (20\d{2}))?", q)
    if not m:
        m = re.fullmatch(r"(.+?) (20\d{2})", q)
        if not m or m[1] not in SERIES:
            return None
        return consulta_breve("casos " + q)
    operation, dep, year = m.groups()
    if year is None and dep and re.fullmatch(r"20\d{2}", dep):
        year, dep = dep, None
    if dep in ("en", "de", "del", "en el ano", "del ano", "de peru"):
        dep = "peru"
    dep = (dep or "peru").removeprefix("en ").strip() or "peru"
    if dep not in SERIES:
        return None
    year = year or CUTOFF[:4]
    last = CUTOFF if year == CUTOFF[:4] else f"{year}-12"
    op = {"ranking": "ranking", "evolucion": "serie"}.get(operation, "total")
    return dict(operacion=op, territorio=dep, desde=f"{year}-01", hasta=last)


@lru_cache(maxsize=28)
def u1_answer(dep, month):
    scope = NAMES[dep]
    period_name = "Enero–octubre de 2026" if not month else f"{MONTHS[month-1].capitalize()} de 2026"
    source = "Warmi Ñan / MIMP, cuadro U1"
    monthly_rows = [(f"2026-{i+1:02d}", value, "Preliminar", source, None, None)
                    for i, value in enumerate(U1_MONTHS) if not month or i+1 == month]
    value = sum(r[1] for r in monthly_rows) if dep == "peru" else U1_DEPS[dep]
    rows = monthly_rows if dep == "peru" else [("2026-01 a 2026-10", value, "Preliminar", source, None, None)]
    title = f"Violación sexual atendida por los CEMF · {scope}"
    why = ("La línea muestra los cambios entre meses. El mapa compara el acumulado departamental."
           if dep == "peru" and not month else "La barra muestra el total publicado para la selección.")
    group = [(scope, rows)]
    with LOCK_PLOT:
        img = chart("serie" if dep == "peru" and not month else "total", title, group, [])
    out = io.BytesIO()
    with ZipFile(out, "w", ZIP_DEFLATED) as z:
        z.writestr("grafico.png", img)
        data = io.StringIO()
        w = csv.writer(data, delimiter=";")
        w.writerow(["territorio", "periodo", "casos", "estado"])
        w.writerows((scope, r[0], r[1], r[2]) for r in rows)
        if not month and dep == "peru":
            w.writerows((NAMES[d], "2026-01 a 2026-10", value, "Preliminar") for d, value in U1_DEPS.items())
        z.writestr("datos.csv", data.getvalue().encode("utf-8-sig"))
        z.writestr("lectura.txt", f"{title}\n{period_name}: {value} casos\n{why}\n{U1_URL}")
    return dict(titulo=title, resumen=f"{num(value)} casos atendidos. {period_name}. Datos preliminares.",
                lectura=why, fuente=source, enlace_fuente=U1_URL,
                png=base64.b64encode(img).decode(), zip=base64.b64encode(out.getvalue()).decode(),
                indicadores=[kpi("Casos atendidos", num(value)), kpi("Periodo", period_name), kpi("Estado", "Preliminar")],
                mapa=[dict(nombre=NAMES[d], casos=U1_DEPS[d]) for d in (U1_DEPS if dep == "peru" else (dep,))] if not month else [],
                periodo_mapa=period_name,
                grafico=chart_payload("serie" if dep == "peru" and not month else "total", group, []))


def consulta_panel(question):
    q = normalize(question.strip(" ¿?!.")).replace("setiembre", "septiembre")
    if re.search(r"\bviola[cs]ion(?:es)?\b", q):
        years = set(re.findall(r"\b20\d{2}\b", q))
        if years and years != {"2026"}:
            return consulta_historica(q, years, NAMES, MONTHS, U1_DEPS)
        if re.search(r"\b(?:del|de) 26\b", q):
            years.add("2026")
        if (years and years != {"2026"}) or re.search(r"\b(?:compar\w*|pronostic\w*|futuro|ambos|edad|mujeres|hombres|ninas?|ninos?|menores|adolescentes|adultos|adultas|distrito|provincia|linea 100|sau|sar|pnp|denuncias)\b", q):
            raise ValueError("Para violación sexual puedes consultar casos CEMF del corte enero–octubre de 2026 por departamento o por mes nacional.")
        found = [d for d in U1_DEPS if re.search(r"(?<!\w)" + re.escape(d) + r"(?!\w)", q)]
        months = [i for i, m in enumerate(MONTHS, 1) if re.search(r"\b" + m + r"\b", q)]
        full_cut = months == [1, 10] and bool(re.search(r"enero (?:a|hasta) octubre", q))
        location = re.search(r"\b(?:en|para) (?!el ano\b|ano\b|el peru\b|todo el peru\b|peru\b|20\d{2}\b|2026\b|" + "|".join(MONTHS) + r"\b)([a-z]+)", q)
        if len(found) > 1 or (location and not found) or (len(months) > 1 and not full_cut):
            raise ValueError("Indica Perú o un departamento y un mes nacional o el acumulado publicado.")
        month = months[0] if months and not full_cut else 0
        if month > 10 or (month and found):
            raise ValueError("El U1 tiene meses nacionales hasta octubre y acumulados por departamento.")
        return u1_answer(found[0] if found else "peru", month)
    if re.search(r"\bviolencia sexual\b|\bfeminicid", q):
        raise ValueError("Esa categoría requiere su propia fuente. Aquí está disponible «Casos de violación sexual en 2026».")
    return None


def escenario_panel(question):
    q = normalize(question.strip(" ¿?!."))
    if re.fullmatch(r"(?:pronostico|escenario)(?: nacional)? (?:hasta )?2030", q):
        q = "escenario nacional hasta 2030"
    match = re.fullmatch(r"(?:mapa|ranking|departamentos) (20(?:2[7-9]|30))", q)
    if match:
        q = f"departamentos con mayor demanda en {match[1]}"
    territorial = re.fullmatch(
        r"(?:(?:que|cuales son los|los) )?(?:departamentos|regiones) "
        r"(?:(?:con|tendran|tendrian|tienen) )?mayor demanda(?: de atencion(?:es)?)? "
        r"(?:en |para )?(?:(?:el )?ano )?(20(?:2[7-9]|30))(?: (?:con|y muestra(?:me)?) (?:el |un )?mapa)?", q)
    if territorial:
        q = f"departamentos con mayor demanda en {territorial[1]}"
    result = answer_escenario_2030(q)
    if not result:
        return None
    if q == "escenario nacional hasta 2030":
        return {**result, "indicadores": [kpi("Ámbito", "Perú"), kpi("Horizonte", "2026–2030"),
                                         kpi("2027–2030", "Escenarios exploratorios")]}
    year = q[-4:]
    with (APP / "escenarios_2030" / "departamentos.csv").open(encoding="utf-8-sig", newline="") as f:
        rows = [dict(nombre=r["departamento"].title(), casos=int(r["central"]))
                for r in csv.DictReader(f) if r["anio"] == year]
    rows.sort(key=lambda row: row["casos"], reverse=True)
    return {**result, "mapa": rows, "periodo_mapa": f"Escenario de demanda · {year}",
            "indicadores": [kpi("Total del escenario", num(sum(row["casos"] for row in rows))),
                            kpi("Mayor volumen", rows[0]["nombre"]), kpi("Año", year)]}


def visual_panel(result, args):
    op, dep, first, last, year, other = args
    if op == "pronostico":
        dates = period(first, last) if first else [
            m for m, row in sorted(FUTURE.items()) if row[2] == "Pronóstico validado"][:3]
        return {**result, "indicadores": [
            kpi("Casos estimados", num(sum(FUTURE[m][1] for m in dates))),
            kpi("Ámbito", "Perú"), kpi("Periodo", " a ".join(dict.fromkeys((dates[0], dates[-1]))))]}
    if op not in ("total", "serie", "comparar", "ranking"):
        return result
    dates = period(first, last)
    scopes = [k for k in SERIES if k != "peru"] if dep == "peru" else [dep]
    if other and other != "peru" and other not in scopes:
        scopes.append(other)
    mapping = [dict(nombre=NAMES[k], casos=sum(SERIES[k][m][1] for m in dates))
               for k in scopes if all(m in SERIES[k] for m in dates)]
    total = sum(SERIES[dep][m][1] for m in dates)
    interval = first if first == last else f"{first} a {last}"
    indicators = [kpi("Casos atendidos", num(total)), kpi("Territorio", NAMES[dep]), kpi("Periodo", interval)]
    if op == "comparar":
        ref_dates = [f"{year:04d}{m[4:]}" for m in dates] if year else dates
        reference = sum(SERIES[other or dep][m][1] for m in ref_dates)
        delta = total - reference
        change = f"{delta / reference:+.1%}" if reference else f"{delta:+,d} casos"
        indicators = [kpi("Consulta principal", num(total)), kpi("Referencia", num(reference)),
                      kpi("Variación", change)]
    elif op == "ranking" and mapping:
        top = max(mapping, key=lambda item: (item["casos"], item["nombre"]))
        indicators = [kpi("Casos en Perú", num(total)), kpi("Mayor volumen", top["nombre"]),
                      kpi("Casos del primer departamento", num(top["casos"]))]
    return {**result, "mapa": mapping, "periodo_mapa": interval, "indicadores": indicators}



def chart_payload(op, groups, ranking):
    if ranking:
        return {"tipo": "barras", "puntos": [
            dict(nombre=n, valor=v, dep=n, nota=f"Puesto {i} por volumen en el periodo")
            for i, (n, v) in enumerate(ranking, 1)
        ]}
    detail = []
    for name, rows in groups:
        if op in ("serie", "pronostico"):
            previous = None
            for date, count, state, _, low, high in rows:
                note = f"{count-previous:+d} casos frente al mes anterior" if previous is not None and low is None else ""
                detail.append(dict(nombre=date, valor=count, estado=state, serie=name, nota=note,
                                   inferior=low, superior=high))
                previous = count
        else:
            detail.append(dict(nombre=name, valor=sum(r[1] for r in rows), dep=name.split(" · ")[0],
                               nota="Suma de casos atendidos en el periodo"))
    return {"tipo": "linea" if op in ("serie", "pronostico") else "barras", "puntos": detail}


def visual_info(question):
    q = normalize(question)
    request_map = re.fullmatch(r"mapa de riesgos? (20(?:2[7-9]|30))", q.rstrip("?"))
    if request_map:
        result = escenario_interactivo(escenario_panel(f"mapa {request_map[1]}"))
        result["lectura"] += " El color representa demanda estimada de atención por departamento."
        return result
    model = re.search(r"\b(?:wape|ridge|modelo predictivo|modelo nacional|validacion temporal|error del modelo)\b", q)
    risk = re.search(r"\briesgos?\b", q)
    if not (model or risk):
        return None
    data = json.loads((APP / "datos.js").read_text(encoding="utf-8-sig").split("=", 1)[1].strip().removesuffix(";"))
    if risk:
        years = set(re.findall(r"\b20\d{2}\b", q))
        named = any(re.search(r"(?<!\w)" + re.escape(d) + r"(?!\w)", q) for d in NAMES if d != "peru")
        filters = r"\b(?:mapa|distritos?|departamentos?|mes|enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre|violacion|feminicidio)\b"
        if years - {"2025"} or named or re.search(filters, q):
            raise ValueError("El riesgo registrado tiene cobertura nacional anual para 2025. Para demanda territorial escribe «Mapa 2030».")
        rows = [r for r in data["composition_2025"] if r["dimension"] == "riesgo"]
        return dict(titulo="Nivel de riesgo registrado · Perú 2025",
                    resumen="Distribución nacional de los niveles registrados en casos atendidos.",
                    lectura="La distribución corresponde a los casos atendidos por los CEMF durante 2025.",
                    fuente=rows[0]["source"],
                    indicadores=[kpi(r["category"], num(r["cases"])) for r in rows],
                    grafico={"tipo": "barras", "puntos": [
                        dict(nombre=r["category"], valor=r["cases"]) for r in rows
                    ]})
    m = data["national_summary"]
    phases = [
        ("Validación 2023–2025", m["validation_wmape"]),
        ("Prueba 2025", m["independent_test_2025_wmape"]),
        ("Seguimiento 2026", m["monitoring_2026_wmape"]),
    ]
    return dict(titulo="Cómo funciona el pronóstico nacional", resumen=m["selected_model"],
                lectura="Ridge aprende patrones históricos y el componente estacional usa el mismo mes del año anterior. "
                       "Se seleccionaron los pesos con 2023–2024 y se evaluaron en 2025. "
                       "WAPE mide el error absoluto total respecto al total observado. "
                       "El intervalo operativo tiene objetivo del 80 % para horizontes de uno a tres meses. "
                       "Los escenarios de largo plazo son exploratorios.",
                fuente="Validación de CEMContigo · Warmi Ñan / MIMP",
                indicadores=[kpi(n, f"{100*v:.2f} %".replace(".", ",")) for n, v in phases],
                grafico={"tipo": "barras", "unidad": "%", "puntos": [
                    dict(nombre=n, valor=round(100*v, 2)) for n, v in phases
                ]})


def escenario_interactivo(result):
    if result.get("mapa"):
        points = [dict(nombre=r["nombre"], valor=r["casos"], dep=r["nombre"], estado="Demanda estimada")
                  for r in result["mapa"]]
        kind = "barras"
    else:
        with (APP / "escenarios_2030" / "nacional.csv").open(encoding="utf-8-sig", newline="") as handle:
            points = [dict(nombre=r["anio"], valor=int(r["central"]), estado=r["estado"],
                           inferior=int(r["menor_entre_modelos"]), superior=int(r["mayor_entre_modelos"]),
                           banda="Rango entre modelos") for r in csv.DictReader(handle)]
        kind = "linea"
    return {**result, "zip": None, "grafico": {"tipo": kind, "puntos": points}}


def elegir_grafico(result, preferido):
    graph = result.get("grafico", {})
    original = graph.get("tipo")
    if original not in ("linea", "barras") or preferido not in ("linea", "barras", "calor") or preferido == original:
        return result
    points = graph.get("puntos", [])
    if len(points) < 2 or len({p.get("serie") for p in points}) > 1:
        return result
    if any(p.get("inferior") is not None or p.get("superior") is not None for p in points):
        return result
    periods = [str(p.get("nombre", "")) for p in points]
    if len(set(periods)) != len(periods) or not all(
            re.fullmatch(r"20\d{2}(?:-(?:0[1-9]|1[0-2]))?", p) for p in periods):
        return result
    if preferido == "calor" and (len(points) < 6 or not all(len(p) == 7 for p in periods)):
        return result
    ordered = sorted(points, key=lambda p: str(p["nombre"]))
    return {**result, "grafico": {**graph, "tipo": preferido, "puntos": ordered}}


def respuesta_del_plan(plan):
    plan = dict(plan)
    preferido = plan.pop("grafico_preferido", "auto")
    plan = interprete.adaptar(plan, NAMES, SERIES)
    if plan.get("operacion") in OPS_EXTRA:
        result = catalogo(validate_extra(plan, NAMES, PARAMS), APP, NAMES, SERIES)
    else:
        args = validate_plan(plan)
        if args[0] == "metodologia":
            return visual_info("modelo predictivo")
        result = visual_panel(answer(*args), args)
    return elegir_grafico(result, preferido)


def reservar_explicacion():
    global remote_calls
    with LOCK_GROQ:
        if remote_calls >= REMOTE_MAX:
            return False
        remote_calls += 1
    return True


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(APP), **kwargs)

    def json_response(self, code, obj):
        body = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.path != "/api/consultor/config":
            return super().do_GET()
        if self.headers.get("Host") != f"127.0.0.1:{PORT}":
            return self.json_response(403, {"error": "Abre el Consultor desde su dirección local."})
        return self.json_response(200, {"groq_configurado": bool(KEY)})

    def do_POST(self):
        if self.path != "/api/consultar" or self.headers.get("Host") != f"127.0.0.1:{PORT}":
            self.json_response(404, {"error": "Ruta no disponible."})
            return
        if self.headers.get("Origin") != ORIGIN or self.headers.get_content_type() != "application/json":
            self.json_response(403, {"error": "Abre el tablero desde su dirección local."})
            return

        try:
            length = int(self.headers.get("Content-Length", 0))
            if not 1 <= length <= 4096:
                raise ValueError("Solicitud demasiado larga o vacía.")
            obj = json.loads(self.rfile.read(length))
            if not isinstance(obj, dict):
                raise ValueError("Solicitud inválida.")
            q = obj.get("pregunta")
            if not isinstance(q, str) or not 1 <= len(q.strip()) <= 600:
                raise ValueError("Escribe una pregunta de hasta 600 caracteres.")
            if re.search(r"gsk_|@|\b\d{7,}\b|\bdni\b", normalize(q)):
                raise ValueError("Usa una consulta de cifras agregadas y retira claves o datos personales.")

            normal = normalize(q)

            def entregar(data):
                if obj.get("usar_groq") is True:
                    data = analisis.explicar(data, normal, KEY, MODEL, reservar_explicacion)
                self.json_response(200, data)

            estimate = analisis.proyeccion(normal, U1_DEPS, U1_MONTHS,
                                          lambda: u1_answer("peru", 0), MONTHS)
            if estimate is not None:
                entregar(estimate)
                return
            info = visual_info(q)
            if info is not None and (obj.get("usar_groq") is not True or "riesgo" in normalize(q)):
                entregar(info)
                return
            special = consulta_panel(q)
            if special is not None:
                entregar(special)
                return
            demand = territorial.detectar(normal, NAMES)
            if demand:
                result = territorial.responder(
                    q, demand, APP, NAMES, SERIES,
                    KEY if obj.get("usar_groq") is True else "", MODEL, reservar_explicacion,
                )
                self.json_response(200, result)
                return
            extra = obj.get("eleccion_criterio")
            if extra is not None:
                if not isinstance(extra, dict) or extra.get("criterio") not in ("volumen", "aumento", "tasa"):
                    raise ValueError("Elige un criterio de comparación disponible.")
                filters = extra.get("filtros")
                if not isinstance(filters, dict) or set(filters) - {"desde", "hasta", "anio_ref"}:
                    raise ValueError("Los filtros del criterio no son válidos.")
                chosen = validate_extra(dict(operacion="ranking_criterio", territorio_ref=extra["criterio"], **filters),
                                        NAMES, PARAMS)
                entregar(catalogo(chosen, APP, NAMES, SERIES))
                return
            matched = plan_mejoras(normalize(q).strip(" ¿?!.¡"), NAMES)
            if matched:
                try:
                    data = respuesta_del_plan(matched)
                except ValueError as exc:
                    data = interprete.orientar(q, NAMES, CUTOFF, str(exc))
                entregar(data)
                return
            comparison = re.fullmatch(r"comparar modelos (20\d{2})", normalize(q).strip(" ¿?!."))
            if comparison:
                year = comparison[1]
                entregar(catalogo(dict(operacion="comparar_modelos", desde=year, hasta=year),
                                                APP, NAMES, SERIES))
                return
            scenario = escenario_panel(q)
            if scenario:
                entregar(escenario_interactivo(scenario))
                return
            comparator = plan_comparador_nacional(q)
            inferred = interprete.local(q, NAMES, SERIES, CUTOFF)
            fallback = comparator or plan_publicado(q, NAMES) or consulta_breve(q) or local_plan(q) or inferred
            plan = fallback
            if obj.get("usar_groq") is True:
                try:
                    plan, _ = remote_plan(" ".join(q.split()))
                except ValueError as exc:
                    if fallback is None and info is None:
                        entregar(interprete.orientar(q, NAMES, CUTOFF, str(exc)))
                        return
                if plan is None or (info and plan.get("operacion") == "aclarar"):
                    if info is not None:
                        entregar(info)
                        return
                if plan and plan.get("operacion") == "aclarar" and fallback is not None:
                    plan = fallback
                if fallback and fallback["operacion"] == "escenario_anual" and plan.get("operacion") in ("pronostico", "aclarar"):
                    plan = fallback
            if comparator and plan is not comparator:
                explicit_year = comparator["desde"]
                compatible = (plan.get("operacion") == "comparar_modelos"
                              and plan.get("desde") == explicit_year and plan.get("hasta") == explicit_year
                              and normalize(plan.get("territorio", "peru")) in ("peru", "nacional", "peru nacional")
                              and not plan.get("territorios")
                              and plan.get("anio_ref", 1) == comparator.get("anio_ref", 1)
                              and not ({"capacidad", "territorio_ref"} & plan.keys()))
                if not compatible:
                    plan = comparator
            if plan is None or plan.get("operacion") == "aclarar":
                result = interprete.orientar(q, NAMES, CUTOFF)
            else:
                try:
                    result = respuesta_del_plan(plan)
                except ValueError as exc:
                    result = interprete.orientar(q, NAMES, CUTOFF, str(exc))
                    if fallback is not None and fallback != plan:
                        try:
                            result = respuesta_del_plan(fallback)
                        except ValueError:
                            pass
            entregar(result)
        except (UnicodeError, json.JSONDecodeError):
            self.json_response(400, {"error": "El contenido de la consulta es inválido."})
        except ValueError as exc:
            self.json_response(400, {"error": str(exc)})

    def list_directory(self, path):
        self.send_error(404)
        return None


if __name__ == "__main__":
    print(f"Consultor CEMContigo · {ORIGIN}/ · corte observado {CUTOFF}", flush=True)
    print("Groq disponible" if KEY else "Modo local, sin clave Groq", flush=True)
    with ThreadingHTTPServer(("127.0.0.1", PORT), Handler) as server:
        server.serve_forever()