from pathlib import Path
import html
import warnings
from zipfile import ZIP_DEFLATED, ZipFile

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
from sklearn.linear_model import Ridge
from statsmodels.tsa.statespace.sarimax import SARIMAX

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "datos"
OUT = ROOT / "aplicacion" / "escenarios_2030"
END = 2030
BLUE, PLUM = "#314b8c", "#54275e"


def monthly(name):
    return pd.read_csv(DATA / name, encoding="utf-8-sig", parse_dates=["date"])


def check(ok, message):
    if not ok:
        raise ValueError(message)


def load():
    real = monthly("cem_nacional_mensual_real.csv")
    check(real.status.isin(["Definitivo", "Preliminar"]).all(), "La serie real contiene estados inesperados.")
    y = real.set_index("date")["cases"].sort_index().astype(float)
    dates = pd.date_range(y.index[0], y.index[-1], freq="MS")
    check(y.index.equals(dates) and np.isfinite(y).all() and (y >= 0).all(),
          "La serie nacional tiene huecos, duplicados o valores inválidos.")
    check(y.index[-1].year <= END, "El corte supera el horizonte configurado.")
    d = pd.read_csv(DATA / "cem_departamento_mes_2023_2026.csv", encoding="utf-8-sig")
    d["date"] = pd.to_datetime(dict(year=d.year, month=d.month, day=1))
    area = d.pivot(index="date", columns="department", values="cases").sort_index()
    check(area.shape[1] == 25 and not area.isna().any().any() and (area >= 0).all().all(),
          "Faltan meses o departamentos en la serie territorial.")
    check(area.index.equals(pd.date_range(area.index[0], y.index[-1], freq="MS")) and
          area.sum(axis=1).eq(y.reindex(area.index)).all(),
          "Los casos de los departamentos deben conciliar cada mes con la serie nacional.")
    return y, area, monthly("cem_nacional_real_y_pronostico.csv")


def history(series):
    s = series.iloc[-72:].copy().asfreq("MS")
    previous = series.shift(12)
    closed = s.index.isin(pd.date_range("2020-04-01", "2020-06-01", freq="MS")) & s.eq(0)
    s.loc[closed] = previous.reindex(s.index).loc[closed]
    return s


def monthly_models(series, future):
    s = history(series)
    steps = len(future)
    seasonal = np.resize(s.iloc[-12:].to_numpy(), steps)

    def features(dates, trend):
        angle = 2 * np.pi * (dates.month.to_numpy() - 1) / 12
        return np.column_stack((trend, np.sin(angle), np.cos(angle), np.sin(2*angle), np.cos(2*angle)))

    t = np.arange(len(s)) / 12
    ridge = Ridge(alpha=3).fit(features(s.index, t), s)
    future_t = t[-1] + np.minimum(np.arange(1, steps + 1), 24) / 12
    r = np.maximum(ridge.predict(features(future, future_t)), 0)
    result = {"Estacional": seasonal, "Ridge amortiguado": r, "Hibrido 40/60": .4*r + .6*seasonal}

    if steps:
        try:
            with warnings.catch_warnings():
                warnings.simplefilter("ignore")
                fit = SARIMAX(s, order=(0, 1, 1), seasonal_order=(0, 1, 1, 12)).fit(disp=False, maxiter=75)
            predicted = np.asarray(fit.forecast(steps))
            if fit.mle_retvals.get("converged") and np.isfinite(predicted).all():
                result["SARIMA"] = np.maximum(predicted, 0)
        except (ValueError, RuntimeError, np.linalg.LinAlgError):
            pass
    return result


def month_start_after(date):
    return date + pd.offsets.MonthBegin(1)


def retrospectiva(y):
    records = []
    cut_month = y.index[-1].month
    last_full = max(year for year, group in y.groupby(y.index.year) if len(group) == 12)
    check(last_full >= 2025, "Se requieren años cerrados hasta 2025 para la separación temporal de esta versión.")

    for year in range(2021, 2026):
        origin = pd.Timestamp(year, cut_month, 1)
        target = min(year + 4, 2025)
        future = pd.date_range(month_start_after(origin), f"{target}-12-01", freq="MS")
        if future.empty:
            continue
        print(f"Validando desde {origin:%Y-%m}...", flush=True)
        for method, prediction in monthly_models(y.loc[:origin], future).items():
            for target_year in sorted(set(future.year)):
                dates = future[future.year == target_year]
                actual = y.reindex(dates).sum()
                estimate = prediction[future.year == target_year].sum()
                records.append((method, origin.strftime("%Y-%m"), target_year, target_year - year,
                                actual, estimate, abs(actual - estimate),
                                "Seleccion" if target_year <= 2024 else "Prueba 2025"))

    raw = pd.DataFrame(records, columns=["modelo", "origen", "anio_objetivo", "adelanto_anios",
                                        "observado", "estimado", "error_abs", "fase"])
    scores = (raw.groupby(["fase", "modelo", "adelanto_anios"], as_index=False)
              .agg(n=("observado", "size"), casos=("observado", "sum"), error_abs=("error_abs", "sum")))
    scores["wape_pct"] = 100 * scores.error_abs / scores.casos

    pool = raw[(raw.fase == "Seleccion") & raw.adelanto_anios.between(1, 3)]
    baseline = pool[pool.modelo == "Estacional"]
    check(not baseline.empty, "Faltan orígenes de comparación.")
    complete = pool.groupby("modelo").size()
    eligible = complete[complete == len(baseline)].index
    subset = scores[(scores.fase == "Seleccion") & scores.adelanto_anios.between(1, 3)]
    order = subset[subset.modelo.isin(eligible)].groupby("modelo").wape_pct.mean().sort_values()
    return raw, scores, order


def integer_split(total, weights):
    portions = total * weights / weights.sum()
    lower = np.floor(portions).astype(int)
    missing = int(total - lower.sum())
    order = np.argsort(-(portions - lower), kind="stable")
    lower[order[:missing]] += 1
    return lower


def weights(area, month, years):
    history = area[area.index.month == month].tail(years)
    check(not history.empty and history.to_numpy().sum() > 0, f"No hay base para repartir el mes {month}.")
    return history.sum(axis=0).to_numpy(dtype=float)


def territorial(area):
    checks = []
    for year in (2024, 2025):
        train = area[area.index.year < year]
        actual = area[area.index.year == year]
        for years in (1, 3):
            check(len(actual) == 12, f"Faltan meses territoriales en {year}.")
            total_error = sum(
                np.abs(row.to_numpy() - integer_split(int(row.sum()), weights(train, date.month, years))).sum()
                for date, row in actual.iterrows()
            )
            checks.append((year, years, len(actual), 100 * total_error / actual.to_numpy().sum()))
    results = pd.DataFrame(checks, columns=["anio", "historial_meses_homologos", "n_meses", "wape_condicional_pct"])
    best = int(results.groupby("historial_meses_homologos").wape_condicional_pct.mean().idxmin())
    return results, best


def forecasts(y, area, published, order, years):
    origin = y.index[-1]
    future = pd.date_range(month_start_after(origin), f"{END}-12-01", freq="MS")
    check(not future.empty, "El horizonte configurado ya se completó con datos observados.")
    models = monthly_models(y, future)
    method = next(name for name in order.index if name in models)
    central = pd.Series(np.rint(models[method]).astype(int), index=future)
    observed = y[y.index.year == origin.year]
    remaining = future[future.year == origin.year]
    remaining_existing = published.set_index("date").reindex(remaining)
    original_obs = published.loc[published.status.isin(["Definitivo", "Preliminar"])].set_index("date")["cases"]
    cutoff_matches = (not original_obs.index.has_duplicates and original_obs.index.max() == origin and
                      original_obs.reindex(observed.index).eq(observed).all())
    bridge = (cutoff_matches and not remaining.empty and len(remaining) <= 3 and
              remaining_existing.status.eq("Pronóstico validado").all() and remaining_existing.cases.notna().all())
    if bridge:
        central.loc[remaining] = remaining_existing.cases.to_numpy(dtype=int)

    rows = []
    for year in range(origin.year, END + 1):
        total_obs = int(observed.sum()) if year == origin.year else 0
        total_future = int(central[central.index.year == year].sum())
        alternatives = [total_obs + round(prediction[future.year == year].sum())
                        for name, prediction in models.items() if name in order.index]
        total = total_obs + total_future
        state = "Observado más estimado" if total_obs and total_future else "Observado" if total_obs else "Exploratorio"
        driver = "Híbrido publicado de corto plazo" if year == origin.year and bridge else method
        rows.append((year, total_obs, total_future, total, min([total, *alternatives]),
                     max([total, *alternatives]), state, driver))
    national = pd.DataFrame(rows, columns=["anio", "observados", "estimados", "central", "menor_entre_modelos",
                                          "mayor_entre_modelos", "estado", "modelo"])

    allocations = pd.DataFrame([integer_split(int(v), weights(area, date.month, years))
                                for date, v in central.items()], index=future, columns=area.columns)
    baseline = area[area.index.year == 2025].sum()
    regions = []
    for year in national.anio:
        obs = area[area.index.year == year].sum()
        est = allocations[allocations.index.year == year].sum()
        for d in area.columns:
            total = int(obs[d] + est[d])
            change = total - int(baseline[d])
            regions.append((year, d, int(obs[d]), int(est[d]), total, int(baseline[d]), change,
                            100 * change / baseline[d] if baseline[d] else None))
    table = pd.DataFrame(regions, columns=["anio", "departamento", "observados", "estimados", "central",
                                          "casos_2025", "diferencia_2025", "variacion_2025_pct"])
    check(table.groupby("anio").central.sum().eq(national.set_index("anio").central).all(),
          "El reparto territorial debe sumar los totales nacionales.")
    return method, national, table


def format_int(n):
    return f"{n:,.0f}".replace(",", ".")


def plots(y, national, regions):
    before = y[y.index.year < y.index[-1].year]
    past = before.groupby(before.index.year).sum().tail(5)
    fig, ax = plt.subplots(figsize=(9, 4.6), layout="constrained")
    ax.plot(past.index, past, "o-", color=BLUE, label="Años observados")
    ax.plot(national.anio, national.central, "o--", color=PLUM, label="Escenario central")
    ax.fill_between(national.anio, national.menor_entre_modelos, national.mayor_entre_modelos,
                    alpha=.18, color=PLUM, label="Rango entre modelos")
    ax.set(title="Demanda nacional atendida por los CEMF", ylabel="Casos por año",
           xticks=[*past.index, *national.anio])
    ax.grid(axis="y", alpha=.22)
    ax.legend(frameon=False)
    fig.savefig(OUT / "nacional.png", dpi=145)
    plt.close(fig)

    for year, values in regions.groupby("anio"):
        top = values.nlargest(10, "central").sort_values("central")
        fig, ax = plt.subplots(figsize=(8.6, 4.9), layout="constrained")
        bars = ax.barh(top.departamento.str.title(), top.central, color=PLUM)
        ax.bar_label(bars, labels=[format_int(v) for v in top.central], padding=5)
        ax.margins(x=.18)
        ax.set(title=f"Departamentos con mayor demanda estimada en {year}", xlabel="Casos atendidos")
        ax.grid(axis="x", alpha=.22)
        fig.savefig(OUT / f"departamentos_{year}.png", dpi=145)
        plt.close(fig)


def report(national, regions, scores, order, model, years, origin):
    show = html.escape
    u = format_int
    scoring = scores[(scores.modelo == model) & (scores.fase == "Prueba 2025") & scores.adelanto_anios.between(1, 4)]
    quality = " · ".join(f"{r.adelanto_anios} año(s): {r.wape_pct:.1f} % (n={r.n})" for r in scoring.itertuples())
    candidate = " · ".join(f"{show(name)}: {error:.1f} %" for name, error in order.items())
    cards = "".join(f"<tr><th scope='row'>{r.anio}</th><td>{u(r.observados)}</td><td>{u(r.estimados)}</td>"
                    f"<td>{u(r.central)}</td><td>{u(r.menor_entre_modelos)}–{u(r.mayor_entre_modelos)}</td>"
                    f"<td>{show(r.estado)}</td></tr>" for r in national.itertuples())
    options, sections = [], []
    for year, rows in regions.groupby("anio"):
        increase = rows.loc[rows.diferencia_2025.idxmax()]
        options.append(f'<option value="{year}">{year}</option>')
        table = "".join(
            f"<tr><th scope='row'>{show(r.departamento.title())}</th><td>{u(r.central)}</td>"
            f"<td>{u(r.casos_2025)}</td><td>{r.diferencia_2025:+,}</td></tr>"
            for r in rows.sort_values("central", ascending=False).itertuples())
        sections.append(f'<section class="ranking" data-year="{year}" {"hidden" if year != national.anio.iloc[0] else ""}>'
                        f'<img src="departamentos_{year}.png" alt="Diez departamentos con mayor volumen estimado en {year}">'
                        f"<p>Mayor diferencia frente a 2025: {show(increase.departamento.title())} ({increase.diferencia_2025:+d} casos).</p>"
                        "<div class='scroll'><table><thead><tr><th>Departamento</th><th>Escenario central</th>"
                        f"<th>Observado 2025</th><th>Diferencia frente a 2025</th></tr></thead><tbody>{table}</tbody></table></div></section>")

    page = f"""<!doctype html><html lang="es"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>CEMContigo | Escenarios hasta 2030</title>
<style>
body{{font:16px 'Segoe UI',system-ui,sans-serif;background:#f7f8fc;color:#162033;margin:0}}
main{{max-width:1050px;margin:auto;padding:16px}}article{{background:#fff;border:1px solid #d8dde8;border-radius:16px;padding:clamp(12px,3vw,24px);margin:16px 0}}
h1{{font-size:clamp(1.65rem,4vw,2.4rem)}}h2{{margin-top:0}}a{{color:#314b8c}}.download{{display:inline-block;background:#8b1e5a;color:white;padding:10px 14px;border-radius:9px}}
img{{max-width:100%;height:auto}}.scroll{{overflow:auto}}table{{border-collapse:collapse;width:100%;min-width:520px;margin:10px 0}}td,th{{border-bottom:1px solid #d8dde8;padding:8px;text-align:right}}
th:first-child{{text-align:left}}select{{font:inherit;padding:8px;border:1px solid #d8dde8;border-radius:8px}}
</style><main>
<a href="../index.html">Volver a CEMContigo</a>
<h1>Escenarios de casos atendidos hasta 2030</h1>
<p>Corte observado {origin:%Y-%m}. Fuente: registros agregados de CEMF, Warmi Ñan. Uso: planificación de demanda registrada.</p>

<article><h2>Perú</h2><img src="nacional.png" alt="Casos anuales observados y escenarios nacionales hasta 2030">
<p>Modelo elegido para los años futuros: <strong>{show(model)}</strong>. La banda muestra los extremos entre modelos elegibles. Cierre del año de corte: {show(national.modelo.iloc[0])}.</p>
<div class="scroll"><table><thead><tr><th>Año</th><th>Observados al corte</th><th>Estimados</th><th>Central</th><th>Rango entre modelos</th><th>Estado</th></tr></thead><tbody>{cards}</tbody></table></div>
</article>
<article><h2>Demanda por departamento</h2><label for="year">Año </label><select id="year">{"".join(options)}</select>
<p>El total nacional se reparte con la participación histórica de cada departamento en meses equivalentes. El gráfico ordena por volumen de atención.</p>
{"".join(sections)}</article>
<article><h2>Cómo se verificó</h2>
<p>Selección por error retrospectivo medio a 1–3 años, con objetivos hasta 2024: {candidate}.</p>
<p>Prueba separada con objetivo 2025, WAPE y número de observaciones: {quality}. A cuatro años solo hay un objetivo en esa prueba.</p>
<p>Para ajustar los modelos se usaron hasta los últimos 72 meses. Solo en el ajuste se sustituyeron los ceros por cierre de abril a junio de 2020 por los mismos meses del año anterior. La base observada conserva sus valores originales.</p>
<p>El reparto usa hasta {years} año(s) histórico(s) por mes. Su prueba usa los totales nacionales observados para medir solo el reparto. La peligrosidad de un territorio requiere otros indicadores.</p>
</article></main>
<script>
const year=document.getElementById('year');
year.onchange=()=>document.querySelectorAll('.ranking').forEach(p=>p.hidden=p.dataset.year!==year.value);
</script></html>"""
    (OUT / "index.html").write_text(page, encoding="utf-8")


QUERY_HELPER = r'''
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

'''


def integrate_queries():
    server = ROOT / "servicios" / "consultor_python.py"
    script = ROOT / "aplicacion" / "consultor_groq.js"
    if not server.is_file():
        return

    s = server.read_text(encoding="utf-8-sig")
    if "def answer_escenario_2030(" not in s:
        target = "            plan = local_plan(q)"
        handler = "class Handler(SimpleHTTPRequestHandler):"
        if s.count(target) != 1 or s.count(handler) != 1:
            print("El informe está disponible en el tablero. El consultor tiene una estructura distinta.")
            return
        lines = (
            "            scenario = answer_escenario_2030(q)\n"
            "            if scenario:\n"
            "                self.json_response(200, scenario)\n"
            "                return\n"
        )
        s = s.replace(target, lines + target, 1)
        s = s.replace(handler, QUERY_HELPER + "\n" + handler, 1)
        compile(s, str(server), "exec")
        server.write_text(s, encoding="utf-8")

    if script.is_file():
        js = script.read_text(encoding="utf-8-sig")
        old = '"Pronóstico nacional"])'
        new = '"Pronóstico nacional", "Escenario nacional hasta 2030", "Departamentos con mayor demanda en 2030"])'
        if old in js and '"Escenario nacional hasta 2030"' not in js:
            script.write_text(js.replace(old, new, 1), encoding="utf-8")


def main():
    y, area, published = load()
    raw, scores, order = retrospectiva(y)
    share_tests, years = territorial(area)
    model, national, regions = forecasts(y, area, published, order, years)

    OUT.mkdir(parents=True, exist_ok=True)
    for name, frame in (("nacional", national), ("departamentos", regions), ("pruebas_por_origen", raw),
                        ("errores_nacionales", scores), ("prueba_reparto", share_tests)):
        frame.to_csv(OUT / f"{name}.csv", index=False, encoding="utf-8-sig")
    plots(y, national, regions)
    report(national, regions, scores, order, model, years, y.index[-1])
    with ZipFile(OUT / "informe_2030.zip", "w", ZIP_DEFLATED) as package:
        for path in sorted(OUT.iterdir()):
            if path.suffix in (".csv", ".png", ".html"):
                package.write(path, arcname=path.name)

    integrate_queries()
    print(f"Modelo nacional a largo plazo: {model}")
    print(national[["anio", "observados", "estimados", "central", "estado"]].to_string(index=False))
    print(f"Informe creado en {OUT}")


if __name__ == "__main__":
    main()