import csv
import json
import runpy
from pathlib import Path


def generar(root):
    import pandas as pd

    train = runpy.run_path(str(root / "preparacion" / "entrenar_escenarios_2030.py"))
    observed, area, _ = train["load"]()
    future = pd.date_range(
        train["month_start_after"](observed.index[-1]), f'{train["END"]}-12-01', freq="MS",
    )
    _, history = train["territorial"](area)
    models = train["monthly_models"](observed, future)
    app = root / "aplicacion" / "escenarios_2030"
    with (app / "departamentos.csv").open(encoding="utf-8-sig", newline="") as handle:
        central = {(int(r["anio"]), r["departamento"]): int(r["central"]) for r in csv.DictReader(handle)}

    result = {}
    for name, values in models.items():
        shares = pd.DataFrame([
            train["integer_split"](int(round(v)), train["weights"](area, month.month, history))
            for month, v in zip(future, values)
        ], index=future, columns=area.columns)
        for year in sorted(set(future.year)):
            total = int(sum(round(v) for m, v in zip(future, values) if m.year == year))
            actual = area[area.index.year == year].sum()
            expected = shares[shares.index.year == year].sum()
            if int(expected.sum()) != total:
                raise ValueError(f"El reparto no concilia para {name}, {year}.")
            result.setdefault(int(year), {})[name] = [
                dict(nombre=dep.title(), observado=int(actual[dep]), estimado=int(expected[dep]),
                     casos=int(actual[dep] + expected[dep]), central=central.get((year, dep)))
                for dep in area.columns
            ]

    target = app / "comparativa_modelos.json"
    temp = target.with_suffix(".tmp")
    temp.write_text(
        json.dumps(dict(anios=result, corte=str(observed.index[-1])[:7], historial=history),
                   ensure_ascii=False),
        encoding="utf-8",
    )
    temp.replace(target)
    print("Proyecciones por modelo y departamento generadas: " + ", ".join(models), flush=True)


def respuesta(plan, app, names, scopes, years, csv_rows):
    if scopes(plan, names) != ["peru"]:
        raise ValueError("El comparador muestra Perú y sus 25 departamentos.")
    folder = app / "escenarios_2030"
    file = folder / "comparativa_modelos.json"
    if not file.is_file():
        raise ValueError("Vuelve a ejecutar el instalador para generar las proyecciones.")
    data = json.loads(file.read_text(encoding="utf-8"))
    raw = data["anios"]
    dates, coverage = years(plan, {int(y) for y in raw})
    models = list(raw[str(dates[0])])
    selected = str(dates[-1])
    horizon = plan.get("anio_ref", 1)
    tests = [
        r for r in csv_rows(folder / "pruebas_por_origen.csv")
        if r["fase"] == "Prueba 2025" and int(r["adelanto_anios"]) == horizon and r["modelo"] in models
    ]
    if not tests:
        raise ValueError("La prueba de 2025 tiene adelantos de 0 a 4 años. Sin adelanto se evalúa el cierre parcial.")

    audit = []
    scores = {}
    for r in tests:
        real, estimate = float(r["observado"]), float(r["estimado"])
        error = abs(real - estimate)
        denom, absolute = scores.get(r["modelo"], (0, 0))
        scores[r["modelo"]] = (denom + real, absolute + error)
        audit.append(dict(nombre=r["origen"] + " → " + r["anio_objetivo"],
                          valor=round(estimate), x=round(real), serie=r["modelo"],
                          nota=f"Observado: {real:,.0f} · Error absoluto: {error:,.0f}"))
    metrics = {m: 100 * e / n for m, (n, e) in scores.items() if n > 0}

    points = []
    graph_dates = {str(y) for y in dates} if len(dates) > 1 else set(raw)
    for year, versions in raw.items():
        if year not in graph_dates:
            continue
        totals = {m: sum(r["casos"] for r in rows) for m, rows in versions.items()}
        ranked = sorted(totals.values())
        low, high = ranked[0], ranked[-1]
        inner = dict(interior_inf=ranked[1], interior_sup=ranked[-2]) if len(ranked) >= 4 else {}
        for model, rows in versions.items():
            obs = sum(r["observado"] for r in rows)
            sin_observados = int(year) > int(data["corte"][:4])
            points.append(dict(nombre=year, valor=totals[model], serie=model,
                               inferior=low, superior=high, banda="Rango entre modelos",
                               nota=("Sin datos observados · 100 % estimado" if sin_observados else f"Observados: {obs:,} · Estimados: {totals[model]-obs:,}"), **inner))

    description = (
        "La banda exterior abarca el mínimo y máximo anual. Si hay cuatro modelos, "
        "la banda interior une los dos valores centrales de cada año. "
        "El ancho expresa desacuerdo entre escenarios. "
        "El mapa aplica el mismo reparto mensual histórico a cada modelo. "
        "La escala de colores se mantiene fija al cambiar de modelo en un mismo año. "
        f'Último mes observado: {data["corte"]}. Se usaron {data["historial"]} años de meses homólogos para el reparto. '
        + coverage
    )
    return dict(
        titulo="Comparación de modelos de demanda",
        resumen="Selecciona el modelo, el año y la visualización.",
        lectura=description,
        fuente="Warmi Ñan / MIMP · retrospectiva y reparto territorial de CEMContigo",
        grafico=dict(tipo="abanico", unidad="casos", puntos=points),
        comparador=dict(anios={y: raw[y] for y in raw if y in graph_dates},
                        modelos=models, anio=selected, horizonte=horizon, errores=metrics, corte=data["corte"],
                        prueba=dict(tipo="dispersion", unidad="casos", puntos=audit)),
    )


if __name__ == "__main__":
    import sys
    generar(Path(sys.argv[1]))