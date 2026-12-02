import consultor_mejoras as mejoras
from comparador import respuesta
import csv
import json
import re
import unicodedata

OPS_EXTRA = ("comparar_modelos", "escenario_anual", "historico_anual", "estacionalidad", "composicion",
             "validacion_xy", "errores_modelo", "reparto", "sidpol", "tasas", "proyeccion_mensual")
GUIA = (
    "Usa comparar_modelos al comparar pronósticos de varios modelos con mapa. "
    "Desde/hasta son años y anio_ref es adelanto de la prueba. "
    "Catálogo: escenario_anual usa los escenarios de atención 2026–2030; "
    "elige esta operación para proyecciones por año, especialmente para varios años o departamentos. "
    "Conserva los años pedidos, incluso si exceden 2030. Pronostico es solo mensual operativo. "
    "proyeccion_mensual muestra la serie nacional histórica, validada y exploratoria hasta 2027-12; usa fechas mensuales. "
    "historico_anual usa conteos observados 2020–2025 (si no indican lugar, Perú); "
    "estacionalidad muestra un mapa de calor mensual observado; composicion usa perfil nacional 2025 "
    "(territorio_ref: sexo, grupo_edad, tipo_violencia, area_residencia o riesgo; preserva año y lugar pedidos); "
    "validacion_xy compara observado con estimado en las pruebas anuales (territorio_ref opcional: modelo); "
    "errores_modelo compara WAPE nacional de largo plazo por adelanto (anio_ref: años de adelanto); "
    "reparto muestra error del reparto departamental; sidpol es una serie nacional policial independiente; "
    "tasas compara la tasa proyectada de atención por 100 mil en el cierre departamental 2026. "
    "Para varias regiones usa territorios con sus nombres; para una sola usa territorio. "
    "En operaciones anuales usa AAAA en desde/hasta; en estacionalidad y sidpol usa AAAA-MM. "
    "Si el usuario pide meses futuros fuera del horizonte operativo, ofrece escenario anual mediante esa operación solo si pide un año completo. "
    "Las demás operaciones existentes usan los parámetros habituales. "
)


OPS_EXTRA += mejoras.OPS_MEJORAS
GUIA += mejoras.GUIA_MEJORAS + (
    "Si comparan datos de dos años con mapa y no hay otro indicador explícito, "
    "usa comparar_observados, desde/hasta en el año más reciente y anio_ref en el anterior. "
    "Para preguntas ajenas a las fuentes de CEMContigo, usa aclarar en vez de asignarles un indicador. "
)

def norm(value):
    return "".join(c for c in unicodedata.normalize("NFD", value.lower()) if not unicodedata.combining(c)).strip()


def csv_rows(path):
    if not path.is_file():
        raise ValueError(f"La fuente {path.name} todavía no está generada.")
    with path.open(encoding="utf-8-sig", newline="") as reader:
        return list(csv.DictReader(reader))


def answer(title, reading, source, chart, points, unit="casos", **extra):
    if not points:
        raise ValueError("La fuente tiene disponible el indicador, pero no hay filas para esos filtros.")
    return dict(titulo=title, resumen=f"{len(points)} valores en el gráfico.", lectura=reading, fuente=source,
                grafico=dict(tipo=chart, puntos=points, unidad=unit), **extra)


def point(name, value, **meta):
    return dict(nombre=str(name), valor=value, **meta)


def scopes(plan, names):
    raw = plan.get("territorios") or [plan.get("territorio", "peru")]
    keys = [norm(x) for x in raw]
    keys = list(dict.fromkeys("peru" if x in ("nacional", "peru nacional", "todo el peru", "") else x for x in keys))
    if any(x not in names for x in keys):
        raise ValueError("Indica Perú o departamentos válidos.")
    return keys


def validate_extra(plan, names, params):
    for key, value in plan.items():
        if key not in params:
            raise ValueError("El plan incluye un filtro desconocido.")
        if key == "territorios":
            if type(value) is not list or len(value) > 5 or any(type(x) is not str or len(x) > 60 for x in value):
                raise ValueError("Elige hasta cinco departamentos por comparación.")
        elif type(value) is not (int if key in ("anio_ref", "capacidad") else str) or isinstance(value, str) and len(value) > 80:
            raise ValueError("El plan incluye un filtro inválido.")
    scopes(plan, names)
    return plan


def years(plan, available):
    if not available:
        raise ValueError("La fuente anual todavía no tiene datos.")
    lo, hi = min(available), max(available)
    raw = [plan.get("desde", str(lo)), plan.get("hasta", str(hi))]
    from datetime import date as iso_date

    normalized = []
    for value in raw:
        text = value.strip()
        if not re.fullmatch(r"20\d{2}(?:-\d{2}(?:-\d{2})?)?", text):
            raise ValueError("Esta fuente es anual. Indica años como 2026 y 2028.")
        try:
            iso_date.fromisoformat(text + {4: "-01-01", 7: "-01", 10: ""}[len(text)])
        except ValueError:
            raise ValueError("La consulta contiene una fecha inválida.") from None
        normalized.append(int(text[:4]))
    first, last = normalized
    selected = list(range(max(lo, first), min(hi, last) + 1))
    if not selected or not all(y in available for y in selected):
        raise ValueError(f"Indica un rango ordenado con datos disponibles entre {lo} y {hi}.")
    note = f"Cobertura {lo}–{hi}. Se muestra el tramo disponible." if (first, last) != (selected[0], selected[-1]) else ""
    return selected, note


def annual(plan, folder, names):
    keys = scopes(plan, names)
    national = keys == ["peru"]
    if not national and "peru" in keys:
        raise ValueError("El total nacional incluye a los departamentos. Elige Perú o hasta cinco departamentos.")
    path = folder / ("nacional.csv" if national else "departamentos.csv")
    rows = csv_rows(path)
    dates, note = years(plan, {int(row["anio"]) for row in rows})
    lookup = {(norm(row.get("departamento", "peru")), int(row["anio"])): row for row in rows}
    points = []
    changes = []
    for key in keys:
        values = [lookup.get((key, year)) for year in dates]
        if any(row is None for row in values):
            raise ValueError(f"Hay un año sin escenario para {names[key]}.")
        first = int(values[0]["central"])
        last = int(values[-1]["central"])
        change = last - first
        if len(dates) > 1:
            changes.append(f"{names[key]}: {change:+,d} casos" +
                           (f" ({change / first:+.1%})" if first else "") )
        for year, row in zip(dates, values):
            bounds = {}
            if national:
                bounds = dict(inferior=int(row["menor_entre_modelos"]), superior=int(row["mayor_entre_modelos"]),
                              banda="Rango entre modelos")
            points.append(point(year, int(row["central"]), serie=names[key], dep=names[key],
                                observado=int(row["observados"]), estimado=int(row["estimados"]),
                                estado=row.get("estado", "Escenario departamental"),
                                nota=f'Observados: {int(row["observados"]):,} · Estimados: {int(row["estimados"]):,}' +
                                (f' · {row["modelo"]}' if row.get("modelo") else ""), **bounds))
    title = f"Escenarios de atención · {dates[0]}–{dates[-1]}"
    reading = ("Las barras apiladas separan los casos atendidos de los estimados. "
               "Las marcas verticales indican el rango nacional entre modelos. "
               if len(keys) == 1 else
               "Las barras agrupadas comparan los departamentos en el mismo año. Cada ficha separa lo observado de lo estimado. ")
    if not national and len(keys) == 1:
        reading = "Las barras apiladas separan los casos atendidos de los estimados para el departamento. "
    reading += "Los años futuros son exploratorios. " + note
    if national and any(row and row.get("modelo") == "Estacional" for row in values):
        reading += " La proyección estacional reutiliza el perfil de los últimos doce meses y puede repetir el total anual."
    reply = answer(title, reading, f"CEMContigo / Warmi Ñan · {path.name}",
                   "apiladas" if len(keys) == 1 else "agrupadas", points)
    reply["resumen"] = f"{' · '.join(names[k] for k in keys)}. " + ("Variación entre extremos: " + "; ".join(changes) if changes else f"Año {dates[0]}.")
    reply["indicadores"] = [dict(etiqueta="Periodo", valor=f"{dates[0]}–{dates[-1]}"),
                            dict(etiqueta="Ventana anual", valor=f"{len(dates)} años")]
    if len(keys) == 1:
        reply["indicadores"] += [dict(etiqueta=f"Escenario central {dates[-1]}", valor=str(points[-1]["valor"]))]
    return reply


def months(plan, available):
    if not available:
        raise ValueError("El indicador todavía no tiene datos mensuales.")
    first, last = min(available), max(available)
    lo, hi = plan.get("desde", first), plan.get("hasta", last)
    if any(not re.fullmatch(r"20\d{2}-(0[1-9]|1[0-2])", month) for month in (lo, hi)) or lo > hi:
        raise ValueError("Indica un intervalo mensual ordenado, por ejemplo 2025-01 a 2025-12.")
    selected = sorted(month for month in available if lo <= month <= hi)
    if not selected:
        raise ValueError(f"Cobertura mensual disponible: {first} a {last}.")
    return selected, f" Cobertura: {first} a {last}." if lo < first or hi > last else ""


def catalogo(plan, app, names, series):
    op = plan["operacion"]
    folder = app / "escenarios_2030"
    keys = scopes(plan, names)
    if op in mejoras.OPS_MEJORAS:
        result = mejoras.ejecutar(plan, app, names, series, scopes, csv_rows)
        if isinstance(result, tuple):
            return catalogo(result[1], app, names, series)
        return result
    if op == "comparar_modelos":
        return respuesta(plan, app, names, scopes, years, csv_rows)
    if op == "escenario_anual":
        return annual(plan, folder, names)
    if op == "proyeccion_mensual":
        if keys != ["peru"]:
            raise ValueError("La proyección mensual publicada tiene alcance nacional.")
        rows = {r["date"][:7]: r for r in csv_rows(app.parent / "datos" / "cem_nacional_real_y_pronostico.csv")}
        future = [m for m, r in rows.items() if r["status"] == "Pronóstico validado"]
        start = sorted(m for m in rows if m < min(future))[-12]
        selected, note = months({"desde": start, **plan}, rows)
        points = []
        for month in selected:
            row = rows[month]
            status = row["status"]
            kind = ("Validado" if status == "Pronóstico validado" else
                    "Exploratorio" if "exploratoria" in status else "Observado")
            points.append(point(month, int(row["cases"]), serie=kind, estado=status,
                                inferior=float(row["lower80"]) if row["lower80"] else None,
                                superior=float(row["upper80"]) if row["upper80"] else None))
        return answer("Serie mensual y proyección nacional",
                      "La línea distingue lo observado, el pronóstico validado y la extensión exploratoria. "
                      "La banda se dibuja únicamente con los intervalos publicados del 80 %." + note,
                      "Warmi Ñan / MIMP · CEMContigo", "bandas", points)
    if op == "estacionalidad":
        if len(keys) != 1:
            raise ValueError("Selecciona Perú o un departamento por mapa de calor.")
        key = keys[0]
        selected, note = months(plan, series[key])
        points = [point(m, series[key][m][1], estado=series[key][m][2]) for m in selected]
        return answer("Estacionalidad · " + names[key], "Cada celda representa un mes. Los tonos más oscuros muestran mayor volumen." + note,
                      "Warmi Ñan / MIMP · casos agregados", "calor", points)
    if op not in OPS_EXTRA:
        raise ValueError("El catálogo no reconoce el indicador solicitado.")
    if op in ("validacion_xy", "errores_modelo", "reparto"):
        if keys != ["peru"]:
            raise ValueError("Estas métricas publicadas tienen alcance nacional.")
        filename = {"validacion_xy": "pruebas_por_origen.csv", "errores_modelo": "errores_nacionales.csv",
                    "reparto": "prueba_reparto.csv"}[op]
        rows = csv_rows(folder / filename)
        if op == "validacion_xy":
            if any(plan.get(k, "2025") != "2025" for k in ("desde", "hasta")):
                raise ValueError("La dispersión de prueba independiente tiene disponible 2025.")
            ref = norm(plan.get("territorio_ref", ""))
            rows = [r for r in rows if r["fase"] == "Prueba 2025" and (not ref or ref in norm(r["modelo"]))]
            points = [point(r["modelo"] + " · adelanto " + r["adelanto_anios"], int(float(r["estimado"])),
                            x=int(float(r["observado"])), serie=r["modelo"],
                            nota=f'Observado: {int(float(r["observado"])):,}. Error absoluto: {int(float(r["error_abs"])):,}.') for r in rows]
            return answer("Validación anual · observado y estimado",
                          "La diagonal marca coincidencia exacta. Cada punto es una evaluación ya registrada en la prueba 2025.",
                          filename, "dispersion", points)
        if op == "reparto":
            points = [point(r["anio"] + " · historial " + r["historial_meses_homologos"],
                            float(r["wape_condicional_pct"])) for r in rows]
            return answer("Validación del reparto departamental", "Las barras comparan el error condicional por año e historial disponible.",
                          filename, "barras", points, "%")
        ahead = plan.get("anio_ref", 1)
        points = [point(r["modelo"], float(r["wape_pct"])) for r in rows
                  if r["fase"] == "Prueba 2025" and int(r["adelanto_anios"]) == ahead]
        return answer("WAPE de largo plazo · adelanto " + str(ahead),
                      "Las barras comparan el error absoluto ponderado. Un WAPE más bajo representa menor error en esa prueba.",
                      filename, "barras", sorted(points, key=lambda p: p["valor"]), "%")

    js = (app / "datos.js").read_text(encoding="utf-8-sig")
    data = json.loads(js.split("=", 1)[1].strip().removesuffix(";"))
    if op == "composicion":
        if keys != ["peru"] or any(plan.get(k, "2025") != "2025" for k in ("desde", "hasta")):
            raise ValueError("El perfil por sexo, edad, tipo de violencia y riesgo es nacional y anual de 2025.")
        dim = norm(plan.get("territorio_ref", ""))
        rows = [r for r in data["composition_2025"] if norm(r["dimension"]) == dim]
        points = [point(r["category"], r["cases"], nota=f'{r["share"]:.1%} de esta distribución') for r in rows]
        return answer(f"Perfil de atención · {dim} · 2025", "Las barras muestran la distribución por categoría; las fichas incluyen la proporción.",
                      "Warmi Ñan / MIMP · agregados 2025", "barras", sorted(points,key=lambda p:-p["valor"]))
    if op == "sidpol":
        if keys != ["peru"]:
            if any(plan.get(k, "2025") != "2025" for k in ("desde", "hasta")):
                raise ValueError("La vista departamental SIDPOL está disponible para 2025.")
            points = [point(names[norm(r["department"])], r["reports"]) for r in data["sidpol_departments_2025"]
                      if norm(r["department"]) in keys]
            return answer("Registros policiales · 2025", "Las barras comparan registros SIDPOL por departamento.",
                          "SIDPOL · PNP", "barras", points, "registros")
        rows = {r["date"][:7]: r["reports"] for r in data["sidpol_national"]}
        selected, note = months(plan, rows)
        return answer("Registros policiales en Perú", "La línea muestra la evolución mensual de SIDPOL, una fuente distinta de CEMF." + note,
                      "SIDPOL · PNP", "linea", [point(m, rows[m]) for m in selected], "registros")
    if op == "tasas":
        if any(plan.get(k, "2026") != "2026" for k in ("desde", "hasta")):
            raise ValueError("La tasa proyectada del tablero está disponible para el cierre 2026.")
        rows = [r for r in data["departments"] if keys == ["peru"] or norm(r["department"]) in keys]
        points = [point(r["department"].title(), r["rate_per_100k"]) for r in rows]
        return answer("Tasa proyectada de atención · 2026", "Las barras comparan atenciones estimadas por población. La tasa mide uso del servicio.",
                      "Warmi Ñan / MIMP · escenario de cierre del tablero", "barras",
                      sorted(points,key=lambda p:-p["valor"]), "por 100 mil")
    rows = data["department_annual"]
    if "peru" in keys and keys != ["peru"]:
        raise ValueError("Elige Perú o departamentos para comparar series históricas.")
    dates, note = years(plan, {r["year"] for r in rows})
    points = []
    for key in keys:
        for year in dates:
            values = [r["cases"] for r in rows if r["year"] == year and
                      (key == "peru" or norm(r["department"]) == key)]
            if not values:
                raise ValueError(f"Faltan cifras para {names[key]} en {year}.")
            points.append(point(year, sum(values), serie=names[key]))
    return answer("Casos observados por año", "El gráfico compara conteos anuales del mismo indicador. " + note,
                  "Warmi Ñan / MIMP · agregados anuales", "agrupadas" if len(keys)>1 else "linea", points)


def plan_publicado(question, names):
    q = norm(question)
    if any(re.search(r"(?<!\w)" + re.escape(key) + r"(?!\w)", q) for key in names if key != "peru"):
        return None
    dates = re.findall(r"\b20\d{2}\b", q)
    annual_span = bool(re.search(r"(?:entre|de|del) 20\d{2} (?:y|a|al|hasta) 20\d{2}", q))
    if dates and (annual_span or not re.search(r"\b(?:mes|mensual|enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre)\b", q)):
        if re.search(r"\b(?:escenarios?|pronostic\w*|proyeccion|proyect\w*|estim\w*)\b", q) and re.search(r"\b(?:peru|nacional)\b", q):
            plan = dict(operacion="escenario_anual", hasta=dates[1] if len(dates)>1 else dates[0])
            if len(dates)>1 or "hasta " not in q:
                plan["desde"] = dates[0]
            return plan
    return None