import json
import re
from functools import lru_cache

from consultor_mejoras import norm

# Totales agregados de los registros oficiales, VIOLACION=1 por FECHA_INGRESO.
# Cada tupla contiene enero–octubre, noviembre y diciembre.
HISTORICO = {2023: (10610, 1030, 884), 2024: (10828, 1072, 1024)}

VIOLACION = r"\bviola[cs]ion(?:es)?\b"
PREDICCION = r"\b(?:pronostic\w*|proyect\w*|predic\w*|estim\w*|modelos? predictivos?)\b"
EXPLICA = r"\b(?:explic\w*|interpret\w*|analiz\w*|analisis|conclusion(?:es)?|que significa|por que)\b"


def etiquetas(n):
    return f"{n:,}".replace(",", " ")


def estimar(corte, historial):
    base = sum(row[0] for row in historial)
    return [round(corte * sum(row[i] for row in historial) / base) for i in (1, 2)]


def proyeccion(q, departments, observed, baseline, months):
    if not (re.search(VIOLACION, q) and re.search(PREDICCION, q)):
        return None
    years = set(re.findall(r"\b20\d{2}\b", q))
    dates = {m for m in months if re.search(r"\b" + m + r"\b", q)}
    if re.search(r"\benero (?:a|hasta) octubre\b", q):
        dates -= {"enero", "octubre"}
    area = any(re.search(r"(?<!\w)" + re.escape(dep) + r"(?!\w)", q) for dep in departments)
    invalid_group = re.search(
        r"\b(?:edad|sexo|mujeres|hombres|ninas?|ninos?|nna|menores|adolescentes|adult[oa]s?|"
        r"tasa|distritos?|provincias?|linea 100|sau|sar|pnp|denuncias?|residencia|feminicidio|trimestre|semestre)\b", q)
    if (years and years != {"2026"}) or invalid_group or area or (dates and not dates <= {"noviembre", "diciembre"}):
        return dict(
            aclaracion="La estimación disponible cubre Perú, noviembre y diciembre de 2026. "
                        "El mapa conserva el corte observado de enero a octubre.",
            sugerencias=["Pronóstico de casos de violación sexual en Perú para 2026",
                         "Casos de violación sexual en 2026"],
        )
    total = sum(observed)
    nov, dec = estimar(total, list(HISTORICO.values()))
    closed = total + nov + dec
    target = HISTORICO[2024]
    backtest = estimar(target[0], [HISTORICO[2023]])
    wape = 100 * sum(abs(a-b) for a, b in zip(backtest, target[1:])) / sum(target[1:])
    result = {**baseline()}
    points = [
        dict(nombre=f"2026-{i:02}", valor=n, serie="Observado", estado="Preliminar")
        for i, n in enumerate(observed, 1)
    ]
    points += [
        dict(nombre=f"2026-{i}", valor=n, serie="Exploratorio", estado="Estimación estacional exploratoria",
             nota="Proporción histórica de este mes frente a enero–octubre")
        for i, n in ((11, nov), (12, dec))
    ]
    result.update(
        titulo="Violación sexual atendida por los CEM · cierre nacional 2026",
        resumen=f"{etiquetas(total)} observados hasta octubre · cierre estimado: {etiquetas(closed)} casos.",
        lectura="Modelo estacional proporcional para esta categoría. Se multiplica lo observado hasta octubre "
                "por la proporción de noviembre y diciembre en los registros de 2023 y 2024. "
                f"En una prueba con el cierre de 2024 y la proporción de 2023, el WAPE fue {wape:.1f} %. "
                "La estimación es exploratoria y carece de intervalo validado. "
                "El mapa muestra solo los casos observados de enero a octubre.",
        fuente="Warmi Ñan / MIMP · cuadro U1 de octubre 2026 y registros nacionales agregados 2023–2024",
        indicadores=[
            dict(etiqueta="Observados enero–octubre", valor=etiquetas(total)),
            dict(etiqueta="Noviembre estimado", valor=etiquetas(nov)),
            dict(etiqueta="Diciembre estimado", valor=etiquetas(dec)),
            dict(etiqueta="Cierre estimado de 2026", valor=etiquetas(closed)),
        ],
        grafico=dict(tipo="bandas", unidad="casos", puntos=points),
        periodo_mapa="Observado · enero a octubre de 2026",
        permite_explicar=True,
        zip=None,
    )
    result.pop("png", None)
    return result


def hechos(data, q):
    graph = data["grafico"]
    points = graph.get("puntos", [])
    sample = points if len(points) <= 8 else points[:3] + points[-3:]
    rows = data.get("mapa") or []
    focus = [r for r in rows if re.search(r"(?<!\w)" + re.escape(norm(r["nombre"])) + r"(?!\w)", q)]
    context = focus[:2] or sorted(rows, key=lambda row: -row["casos"])[:2]
    goal = "comparación" if re.search(r"\b(?:diferencia|compar\w*|cambio)\b", q) else "lectura del resultado"
    return json.dumps(dict(
        enfoque=goal, titulo=data.get("titulo"), resumen=data.get("resumen"),
        metodo=data.get("lectura"), periodo_mapa=data.get("periodo_mapa"),
        indicadores=data.get("indicadores", []),
        puntos=[{k: p[k] for k in ("nombre", "valor", "serie", "estado") if k in p} for p in sample],
        territorios=[{k: row[k] for k in ("nombre", "casos", "delta") if k in row} for row in context]
    ), ensure_ascii=False, sort_keys=True)


@lru_cache(maxsize=48)
def redactar(key, model, evidence, reserve):
    from groq import Groq

    if not reserve():
        raise ValueError("Límite alcanzado.")
    instruction = (
        "Escribe dos frases breves en español para explicar el resultado de CEMContigo. "
        "Puedes destacar un dato o matiz útil de la evidencia, sin repetir la explicación técnica. "
        "Usa exclusivamente la evidencia. Distingue atenciones registradas y estimaciones. "
        "No infieras causas, prevalencia, riesgo ni garantías. No agregues cifras ni años al texto: ya se muestran en el tablero. "
        "Devuelve solo texto plano, sin títulos, enlaces ni listas."
    )
    with Groq(api_key=key, timeout=6, max_retries=0) as client:
        reply = client.chat.completions.create(
            model=model,
            reasoning_effort="low",
            max_completion_tokens=384,
            messages=[{"role":"system","content":instruction},
                      {"role":"user","content":evidence}],
        )
    choice = reply.choices[0]
    text = " ".join((choice.message.content or "").split())
    if choice.finish_reason == "length" or not 20 <= len(text) <= 520 or re.search(r"[\d<>]|https?://", text):
        raise ValueError("La explicación no cumple el formato.")
    return text


def explicar(data, q, key, model, reserve):
    if not key or not isinstance(data, dict) or not data.get("grafico"):
        return data
    if not data.get("permite_explicar") and not re.search(EXPLICA, q):
        return data
    # La evidencia proviene solo de campos agregados calculados por el servidor.
    try:
        from groq import APIError
    except ImportError:
        return data
    try:
        note = redactar(key, model, hechos(data, q), reserve)
    except (APIError, ValueError, AttributeError, IndexError, TypeError):
        return data
    return {**data, "lectura": data["lectura"] + "\n\nEn palabras simples: " + note}