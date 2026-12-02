import re

# Tuplas: 2023 anual, 2024 anual, 2025 anual, enero–octubre 2023 y enero–octubre 2024.
DATOS = {
    'amazonas': (183, 248, 319, 154, 201),
    'ancash': (470, 473, 397, 413, 407),
    'apurimac': (226, 221, 195, 187, 198),
    'arequipa': (1087, 1036, 1014, 908, 869),
    'ayacucho': (462, 442, 488, 378, 368),
    'cajamarca': (291, 347, 397, 260, 285),
    'callao': (226, 246, 292, 194, 205),
    'cusco': (739, 846, 917, 623, 709),
    'huancavelica': (257, 225, 187, 211, 196),
    'huanuco': (490, 543, 519, 413, 451),
    'ica': (468, 438, 409, 382, 365),
    'junin': (643, 693, 678, 545, 580),
    'la libertad': (694, 702, 670, 567, 577),
    'lambayeque': (280, 315, 323, 238, 250),
    'lima': (3435, 3440, 3518, 2959, 2880),
    'loreto': (286, 328, 349, 243, 269),
    'madre de dios': (118, 125, 151, 103, 100),
    'moquegua': (90, 81, 90, 82, 76),
    'pasco': (106, 105, 136, 81, 83),
    'piura': (332, 366, 364, 286, 305),
    'puno': (343, 377, 370, 284, 323),
    'san martin': (591, 597, 608, 493, 513),
    'tacna': (254, 253, 227, 223, 212),
    'tumbes': (70, 84, 105, 64, 66),
    'ucayali': (383, 393, 373, 319, 340),
}
NACION = {2020:6323, 2021:10251, 2022:11630, 2023:12524, 2024:12924, 2025:13096}
if tuple(map(sum, zip(*DATOS.values()))) != (12524, 12924, 13096, 10610, 10828):
    raise RuntimeError("Las cifras territoriales no concilian.")


def orientar(message, suggestions=None):
    return dict(aclaracion=message, sugerencias=suggestions or [
        "Evolución nacional de casos de violación sexual de 2020 a 2025",
        "Compara violación sexual 2023 y 2025 con mapa",
        "Compara violación sexual 2024 y 2026",
    ])


def numero(value):
    return f"{value:,}".replace(",", " ")


def consulta_historica(q, years, names, months, actual):
    undefined = (r"\b(?:pronostic\w*|proyect\w*|futuro|edad|sexo|mujeres|hombres|ninas?|ninos?|nna|"
                 r"menores|adolescentes|adult[oa]s?|tasa|distritos?|provincias?|linea 100|sau|sar|pnp|"
                 r"denuncias?|residencia|mensual|trimestre|semestre)\b")
    if re.search(undefined, q):
        return orientar("Este histórico consulta casos atendidos por los CEM por departamento del centro y periodo publicado.")
    if re.search(r"\blima metropolitana\b", q):
        return orientar("Puedes consultar el departamento completo de Lima.")
    picked = sorted(map(int, years))
    if any(y not in {*NACION, 2026} for y in picked):
        return orientar("Cobertura nacional integrada: 2020–2025 completos y 2026 hasta octubre.")
    explicit_series = re.search(r"\b(?:evolucion|tendencia|serie|cada ano)\b", q)
    plain_range = re.search(r"\bde 20\d{2} a 20\d{2}\b", q) and not re.search(r"\b(?:compar\w*|diferencia)\b", q)
    if len(picked) == 2 and (explicit_series or plain_range):
        picked = list(range(picked[0], picked[-1] + 1))

    partial = 2026 in picked
    selected_months = [m for m in months if re.search(r"\b" + m + r"\b", q)]
    final_month = "octubre" if partial else "diciembre"
    if (selected_months and (selected_months != ["enero", final_month]
            or not re.search(r"enero (?:a|hasta) " + final_month, q))) or re.search(r"\b20\d{2}-\d{2}\b", q):
        return orientar(f"Esta comparación usa enero a {final_month}. Elige años con el mismo corte.")
    if partial and not all(y in (2023, 2024, 2026) for y in picked):
        return orientar("Para comparar con 2026 necesito el corte enero–octubre de todos los años. "
                        "Ese corte está integrado para 2023, 2024 y 2026.", [
                            "Compara violación sexual 2024 y 2026", "Compara violación sexual 2024 y 2025"
                        ])

    found = [d for d in DATOS if re.search(r"(?<!\w)" + re.escape(d) + r"(?!\w)", q)]
    if len(found) > 1:
        return orientar("Elige Perú o un solo departamento para consultar esta comparación.")
    dep = found[0] if found else None
    territory = {}
    for year in picked:
        if year == 2026:
            territory[year] = actual
        elif year in (2023, 2024, 2025):
            index = {2023:3, 2024:4}[year] if partial else year - 2023
            territory[year] = {k: row[index] for k, row in DATOS.items()}
    full_map = all(y in territory for y in picked)
    if dep and not full_map:
        return orientar("Para esos años solo está integrado el total nacional.", [
            "Evolución nacional de casos de violación sexual de 2020 a 2025",
            "Compara violación sexual en " + names[dep] + " entre 2023 y 2025",
        ])
    keys = [dep] if dep else list(DATOS)
    totals = {y: (sum(territory[y][d] for d in keys) if full_map else NACION[y]) for y in picked}
    first, last = picked[0], picked[-1]
    change = totals[last] - totals[first]
    period = "Enero a " + final_month
    title = "Violación sexual atendida por los CEM · " + (names[dep] if dep else "Perú")
    reading = f"{period} de cada año. "
    if partial:
        reading += "El corte 2026 es preliminar. "
    if full_map:
        shown = sorted(keys, key=lambda k: -territory[last][k])[:6]
        points = [dict(nombre=names[d], valor=territory[y][d], serie=str(y),
                       estado=period, nota="Departamento del CEM que registró la atención")
                  for d in shown for y in picked]
        mapped = []
        for d in keys:
            a, b = territory[first][d], territory[last][d]
            delta = b - a
            pct = f" ({delta / a:+.1%})" if a else ""
            note = (f"{first}: {numero(a)} · {last}: {numero(b)} · Diferencia: {delta:+d} casos{pct}"
                    if first != last else f"{last}: {numero(b)} casos")
            mapped.append(dict(nombre=names[d], casos=b, delta=delta, nota=note))
        if not dep:
            reading += f"El gráfico muestra los seis departamentos con más casos en {last}. "
        if first != last:
            reading += f"El mapa muestra el cambio de {first} a {last}. "
        kind = "agrupadas"
    else:
        points = [dict(nombre=str(y), valor=totals[y], nota=period) for y in picked]
        mapped, kind = [], "barras"
        reading += "La serie de estos años usa los totales nacionales publicados. "
        if "mapa" in q:
            reading += "El mapa comparativo está disponible cuando ambos años tienen desglose departamental. "
    indicators = [dict(etiqueta=str(y), valor=numero(totals[y])) for y in picked]
    if first != last:
        indicators.append(dict(etiqueta=f"Cambio {first}–{last}", valor=f"{change:+d} casos ({change/totals[first]:+.2%})" if totals[first] else f"{change:+d} casos"))
    result = dict(titulo=title, resumen=period + f" · {first}" + (f" a {last}" if first != last else ""),
                  lectura=reading, fuente="Warmi Ñan / MIMP · ficha 2025, registros CEM y cuadro U1 de octubre 2026",
                  indicadores=indicators, grafico=dict(tipo=kind, unidad="casos", puntos=points),
                  mapa=mapped, periodo_mapa=period + (f" · {last} frente a {first}" if first != last else f" · {last}"))
    if mapped and first != last:
        result.update(diferencia_mapa=max([1]+[abs(r["delta"]) for r in mapped]), referencia_mapa=str(first))
    return result