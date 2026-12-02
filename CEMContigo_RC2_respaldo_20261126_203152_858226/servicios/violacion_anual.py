
import re

# 2024: registro SPSS, VIOLACION=1, por departamento del CEM.
# 2025: ficha oficial de diciembre; Lima Metropolitana + Lima Provincia.
DATOS = {
    "amazonas": (248, 319), "ancash": (473, 397), "apurimac": (221, 195),
    "arequipa": (1036, 1014), "ayacucho": (442, 488), "cajamarca": (347, 397),
    "callao": (246, 292), "cusco": (846, 917), "huancavelica": (225, 187),
    "huanuco": (543, 519), "ica": (438, 409), "junin": (693, 678),
    "la libertad": (702, 670), "lambayeque": (315, 323), "lima": (3440, 3518),
    "loreto": (328, 349), "madre de dios": (125, 151), "moquegua": (81, 90),
    "pasco": (105, 136), "piura": (366, 364), "puno": (377, 370),
    "san martin": (597, 608), "tacna": (253, 227), "tumbes": (84, 105),
    "ucayali": (393, 373),
}
if tuple(map(sum, zip(*DATOS.values()))) != (12924, 13096):
    raise RuntimeError("Los agregados no concilian con los totales oficiales.")


def mostrar(numero):
    return f"{numero:,}".replace(",", " ")


def comparar_violacion(q, names, months):
    unsupported = (
        r"\b(?:pronostic\w*|proyect\w*|futuro|edad|sexo|mujeres|hombres|ninas?|ninos?|"
        r"nna|tasa|menores|adolescentes|adult[oa]s?|distritos?|provincias?|"
        r"linea 100|sau|sar|pnp|denuncias?|residencia|mensual|trimestre|semestre)\b"
    )
    if re.search(unsupported, q):
        raise ValueError("Para 2024–2025 está disponible el total anual por departamento del CEM.")
    selected = [m for m in months if re.search(r"\b" + m + r"\b", q)]
    full_year = selected == ["enero", "diciembre"] and re.search(r"enero (?:a|hasta) diciembre", q)
    if (selected and not full_year) or re.search(r"\b20(?:24|25)-\d{2}\b", q):
        raise ValueError("La comparación 2024–2025 usa enero a diciembre de cada año.")
    if re.search(r"\blima (?:metropolitana|provincias?)\b", q):
        raise ValueError("Elige «Lima» para consultar el departamento completo.")
    found = [d for d in DATOS if re.search(r"(?<!\w)" + re.escape(d) + r"(?!\w)", q)]
    if len(found) > 1:
        raise ValueError("Elige Perú o un solo departamento para esta comparación.")
    dep = found[0] if found else None
    keys = [dep] if dep else list(DATOS)
    a, b = (sum(DATOS[k][i] for k in keys) for i in (0, 1))
    change = b - a
    shown = sorted(keys, key=lambda k: -DATOS[k][1])[:6]
    points = [
        dict(nombre=names[k], valor=count, serie=str(year), dep=names[k],
             estado="Enero a diciembre", nota="Departamento del CEM que registró la atención")
        for k in shown for year, count in zip((2024, 2025), DATOS[k])
    ]
    mapped = []
    for key in keys:
        before, after = DATOS[key]
        diff = after - before
        mapped.append(dict(
            nombre=names[key], casos=after, delta=diff,
            nota=f"2024: {mostrar(before)} · 2025: {mostrar(after)} · Diferencia: {diff:+d} casos ({diff / before:+.1%})",
        ))
    reading = "Se comparan los doce meses de ambos años por departamento del CEM."
    if not dep:
        reading += " El gráfico muestra los seis departamentos con más casos en 2025 y el mapa compara los 25."
    reading += " Lima reúne Lima Metropolitana y Lima Provincia."
    return dict(
        titulo="Violación sexual atendida por los CEM · 2024 frente a 2025",
        resumen=f"{names[dep] if dep else 'Perú'} · cambio: {change:+d} casos ({change / a:+.2%}).",
        lectura=reading,
        fuente="Warmi Ñan / MIMP · registro de casos CEM 2024 y ficha nacional de diciembre 2025",
        indicadores=[
            dict(etiqueta="2024", valor=mostrar(a)),
            dict(etiqueta="2025", valor=mostrar(b)),
            dict(etiqueta="Diferencia", valor=f"{change:+d} casos"),
        ],
        grafico=dict(tipo="agrupadas", unidad="casos", puntos=points),
        mapa=mapped, diferencia_mapa=max([1] + [abs(r["delta"]) for r in mapped]),
        referencia_mapa="2024", periodo_mapa="Enero a diciembre · 2025 frente a 2024",
    )
