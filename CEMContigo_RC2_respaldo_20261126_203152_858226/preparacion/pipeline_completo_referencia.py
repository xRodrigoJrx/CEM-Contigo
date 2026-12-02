from __future__ import annotations

import argparse
import json
import math
import re
import shutil
import sys
import unicodedata
from dataclasses import dataclass
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

BASE = Path(__file__).resolve().parents[1]
RAW = BASE / "DataLake" if (BASE / "DataLake").is_dir() else BASE / "source" / "raw"
PROCESSED = BASE / "analysis" / "processed"
MODELS = BASE / "analysis" / "models"
PROCESSED.mkdir(parents=True, exist_ok=True)
MODELS.mkdir(parents=True, exist_ok=True)

sys.path.insert(0, str(BASE / "vendor"))

import joblib  # noqa: E402
import numpy as np  # noqa: E402
import pandas as pd  # noqa: E402
from openpyxl import load_workbook  # noqa: E402
from sklearn.compose import ColumnTransformer  # noqa: E402
from sklearn.ensemble import ExtraTreesRegressor, HistGradientBoostingRegressor  # noqa: E402
from sklearn.linear_model import Ridge  # noqa: E402
from sklearn.metrics import mean_absolute_error, mean_squared_error  # noqa: E402
from sklearn.pipeline import Pipeline  # noqa: E402
from sklearn.preprocessing import OneHotEncoder, StandardScaler  # noqa: E402
MONTHS = [
    "Enero",
    "Febrero",
    "Marzo",
    "Abril",
    "Mayo",
    "Junio",
    "Julio",
    "Agosto",
    "Setiembre",
    "Octubre",
    "Noviembre",
    "Diciembre",
]

ENTRY_DATE_FORMAT = "%m/%d/%Y"

DPTO_CODE = {
    "01": "AMAZONAS",
    "02": "ANCASH",
    "03": "APURIMAC",
    "04": "AREQUIPA",
    "05": "AYACUCHO",
    "06": "CAJAMARCA",
    "07": "CALLAO",
    "08": "CUSCO",
    "09": "HUANCAVELICA",
    "10": "HUANUCO",
    "11": "ICA",
    "12": "JUNIN",
    "13": "LA LIBERTAD",
    "14": "LAMBAYEQUE",
    "15": "LIMA",
    "16": "LORETO",
    "17": "MADRE DE DIOS",
    "18": "MOQUEGUA",
    "19": "PASCO",
    "20": "PIURA",
    "21": "PUNO",
    "22": "SAN MARTIN",
    "23": "TACNA",
    "24": "TUMBES",
    "25": "UCAYALI",
}


def ascii_upper(value: object) -> str:
    text = "" if value is None else str(value)
    text = unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode("ascii")
    return re.sub(r"\s+", " ", text.upper()).strip()


def canonical_department(value: object) -> str:
    text = ascii_upper(value)
    text = text.replace("PROV. CONST. DEL ", "")
    if text.startswith("LIMA"):
        return "LIMA"
    aliases = {
        "ANCASH": "ANCASH",
        "APURIMAC": "APURIMAC",
        "HUANUCO": "HUANUCO",
        "JUNIN": "JUNIN",
        "SAN MARTIN": "SAN MARTIN",
        "CALLAO": "CALLAO",
        "PERU": "PERU",
    }
    return aliases.get(text, text)


def clean_cem(value: object) -> str:
    text = ascii_upper(value)
    text = re.sub(r"[^A-Z0-9]+", " ", text).strip()
    return re.sub(r"^CEM\s+", "", text)


def resolve_raw_file(*names: str) -> Path:
    """Return the first existing spelling of a source filename."""
    for name in names:
        candidate = RAW / name
        if candidate.is_file():
            return candidate
    expected = ", ".join(str(RAW / name) for name in names)
    raise FileNotFoundError(f"No se encontró la fuente. Rutas comprobadas: {expected}")


def parse_entry_dates(values: pd.Series) -> pd.Series:
    """Parse the 2025 source's documented month/day/year dates strictly."""
    return pd.to_datetime(values, format=ENTRY_DATE_FORMAT, errors="coerce")


def metrics_frame(actual: np.ndarray, predicted: np.ndarray) -> dict[str, float]:
    actual = np.asarray(actual, dtype=float)
    predicted = np.asarray(predicted, dtype=float)
    err = actual - predicted
    denom = np.abs(actual).sum()
    smape_denom = (np.abs(actual) + np.abs(predicted)) / 2
    return {
        "mae": float(mean_absolute_error(actual, predicted)),
        "rmse": float(math.sqrt(mean_squared_error(actual, predicted))),
        "wmape": float(np.abs(err).sum() / denom) if denom else float("nan"),
        "smape": float(np.mean(np.divide(np.abs(err), smape_denom, out=np.zeros_like(err), where=smape_denom != 0))),
        "bias": float(err.mean()),
    }


def extract_national_monthly() -> pd.DataFrame:
    path = resolve_raw_file("4.1.1.xlsx")
    wb = load_workbook(path, read_only=False, data_only=True)
    ws = wb.active
    rows: list[dict] = []
    for row in range(9, 34):
        label = ws.cell(row, 1).value
        match = re.search(r"(20\d{2})", str(label))
        if not match:
            continue
        year = int(match.group(1))
        for month in range(1, 13):
            value = ws.cell(row, month + 1).value
            if value is None:
                continue
            rows.append(
                {
                    "date": pd.Timestamp(year=year, month=month, day=1),
                    "year": year,
                    "month": month,
                    "month_name": MONTHS[month - 1],
                    "cases": int(value),
                    "status": "Preliminar" if year == 2026 else "Definitivo",
                    "source": "Warmi Ñan / MIMP, cuadro 4.1.1",
                }
            )
    wb.close()
    result = pd.DataFrame(rows).sort_values("date").reset_index(drop=True)
    result.to_csv(PROCESSED / "cem_nacional_mensual_real.csv", index=False, encoding="utf-8-sig")
    return result


def extract_department_annual() -> tuple[pd.DataFrame, pd.DataFrame]:
    path = resolve_raw_file("2.1.1 BdD_CEM_Casos_9.csv")
    raw = pd.read_csv(path, sep=";", encoding="latin1", usecols=[0, 10, 14, 16], low_memory=False)
    raw.columns = ["year", "department_raw", "cem", "cases"]
    raw["year"] = pd.to_numeric(raw["year"], errors="coerce").astype("Int64")
    raw["cases"] = pd.to_numeric(raw["cases"], errors="coerce").fillna(0)
    raw["department"] = raw["department_raw"].map(canonical_department)
    annual = (
        raw[raw["year"].between(2020, 2025)]
        .groupby(["year", "department"], as_index=False)["cases"]
        .sum()
        .sort_values(["year", "department"])
    )
    annual["year"] = annual["year"].astype(int)
    annual["cases"] = annual["cases"].round().astype(int)
    annual["status"] = "Real"
    annual["source"] = "Warmi Ñan / MIMP, casos por CEM"
    annual.to_csv(PROCESSED / "cem_departamento_anual_real_2020_2025.csv", index=False, encoding="utf-8-sig")
    return annual, raw


def extract_population() -> pd.DataFrame:
    path = resolve_raw_file("proy_03_4.xlsx")
    wb = load_workbook(path, read_only=False, data_only=True)
    rows: list[dict] = []
    for ws in wb.worksheets:
        year_cols: list[tuple[int, int]] = []
        for col in range(3, min(ws.max_column, 20) + 1):
            value = ws.cell(3, col).value
            if isinstance(value, (int, float)) and 2000 <= int(value) <= 2026:
                year_cols.append((col, int(value)))
        for row in range(6, min(ws.max_row, 60) + 1):
            name = ws.cell(row, 2).value
            if not name:
                continue
            department = canonical_department(name)
            if department == "PERU":
                continue
            for col, year in year_cols:
                value = ws.cell(row, col).value
                if isinstance(value, (int, float)):
                    rows.append({"department": department, "year": year, "population": int(value)})
    wb.close()
    result = pd.DataFrame(rows).drop_duplicates(["department", "year"], keep="last")
    result = result.sort_values(["year", "department"]).reset_index(drop=True)
    result["source"] = "INEI, proy_03_4.xlsx"
    result.to_csv(PROCESSED / "poblacion_departamento_2000_2026.csv", index=False, encoding="utf-8-sig")
    return result


def center_department_map(cem_raw: pd.DataFrame) -> dict[str, str]:
    mapping = {
        clean_cem(c): canonical_department(d)
        for c, d in cem_raw.loc[cem_raw["year"] == 2025, ["cem", "department_raw"]].itertuples(index=False)
    }
    manual = {
        "ALTO SELVA ALEGRE": "AREQUIPA",
        "ANTONIO RAIMONDI": "ANCASH",
        "CANETE": "LIMA",
        "CATACAOS": "PIURA",
        "CHACLACAYO": "LIMA",
        "CHINCHA ALTA": "ICA",
        "COMISARIA BARBONCITO": "LIMA",
        "COMISARIA DE FAMILIA CUSCO": "CUSCO",
        "COMISARIA DE FAMILIA JOSE LEONARDO ORTIZ": "LAMBAYEQUE",
        "COMISARIA DE FAMILIA SANTIAGO": "CUSCO",
        "COMISARIA DEL NORTE": "LAMBAYEQUE",
        "COMISARIA FLORENCIA DE MORA": "LA LIBERTAD",
        "COMISARIA HUANCAVELICA": "HUANCAVELICA",
        "COMISARIA JUAN INGUNZA VALDIVIA": "CALLAO",
        "COMISARIA MARISCAL CACERES": "LIMA",
        "COMISARIA RURAL HUANDO": "HUANCAVELICA",
        "COMISARIA RURAL TAMBOGRANDE": "PIURA",
        "COMISARIA SAN MARTIN DE PORRES LAMBAYEQUE": "LAMBAYEQUE",
        "COMISARIA SAN MIGUEL": "ICA",
        "HUANCA SANCOS": "AYACUCHO",
        "LA BANDA DE SHILCAYO": "SAN MARTIN",
        "MAGDALENA DEL MAR": "LIMA",
        "MI PERU": "CALLAO",
        "MONSERRAT": "LIMA",
        "SALAS": "ICA",
        "UCHIZA": "SAN MARTIN",
        "YURA": "AREQUIPA",
    }
    mapping.update(manual)
    return mapping


def aggregate_microdata(cem_raw: pd.DataFrame) -> dict[str, pd.DataFrame]:
    path = resolve_raw_file(
        "BD Registro de Casos - Año 2025 SDP.csv",
        "BD Registro de Casos - Ano 2025 SDP.csv",
    )
    cols = [
        "CEM",
        "FECHA_INGRESO",
        "DPTO_DOMICILIO",
        "EDAD_VICTIMA",
        "SEXO_VICTIMA",
        "AREA_RESIDENCIA_DOMICILIO",
        "TIPO_VIOLENCIA",
        "NIVEL_DE_RIESGO_VICTIMA",
    ]
    data = pd.read_csv(path, usecols=cols, dtype={"DPTO_DOMICILIO": "string"}, low_memory=False)
    data["date"] = parse_entry_dates(data["FECHA_INGRESO"])
    invalid_dates = int(data["date"].isna().sum())
    years = sorted(int(year) for year in data["date"].dt.year.dropna().unique())
    if invalid_dates:
        raise ValueError(
            f"FECHA_INGRESO contiene {invalid_dates} valores incompatibles con "
            f"el formato explícito {ENTRY_DATE_FORMAT}."
        )
    if years != [2025]:
        raise ValueError(f"FECHA_INGRESO contiene años inesperados: {years}")
    data["cem_key"] = data["CEM"].map(clean_cem)
    mapping = center_department_map(cem_raw)
    data["department"] = data["cem_key"].map(mapping)
    missing = data["department"].isna()
    data.loc[missing, "department"] = data.loc[missing, "DPTO_DOMICILIO"].str.zfill(2).map(DPTO_CODE)
    unmapped_departments = int(data["department"].isna().sum())
    if unmapped_departments:
        raise ValueError(f"Quedaron {unmapped_departments} registros sin departamento.")
    data["month"] = data["date"].dt.month.astype("Int64")
    data["month_name"] = data["month"].map({i + 1: m for i, m in enumerate(MONTHS)})
    data["age"] = pd.to_numeric(data["EDAD_VICTIMA"], errors="coerce")
    data["age_group"] = pd.cut(
        data["age"],
        bins=[-np.inf, 17, 59, np.inf],
        labels=["0 a 17 años", "18 a 59 años", "60 años a más"],
    ).astype("string").fillna("No informado")

    dept_month = (
        data.groupby(["department", "month", "month_name"], dropna=False)
        .size()
        .rename("cases")
        .reset_index()
        .sort_values(["department", "month"])
    )
    dept_month["source"] = "Warmi Ñan / MIMP, microdatos 2025 agregados"
    observed_months = sorted(int(month) for month in dept_month["month"].dropna().unique())
    aggregated_total = int(dept_month["cases"].sum())
    if observed_months != list(range(1, 13)):
        raise ValueError(f"La agregación 2025 no contiene los doce meses: {observed_months}")
    if aggregated_total != len(data):
        raise ValueError(
            f"La agregación departamental ({aggregated_total}) no concilia con "
            f"las filas válidas ({len(data)})."
        )
    dept_month.to_csv(PROCESSED / "cem_departamento_mes_2025_agregado.csv", index=False, encoding="utf-8-sig")

    monthly_totals = (
        data.groupby("month", as_index=False)
        .size()
        .rename(columns={"size": "cases"})
        .sort_values("month")
    )
    date_audit = {
        "source_file": path.name,
        "date_format": ENTRY_DATE_FORMAT,
        "raw_rows": int(len(data)),
        "valid_dates": int(data["date"].notna().sum()),
        "invalid_dates": invalid_dates,
        "years": years,
        "months": observed_months,
        "monthly_totals": {
            str(int(row.month)): int(row.cases)
            for row in monthly_totals.itertuples(index=False)
        },
        "department_total": aggregated_total,
        "unmapped_departments": unmapped_departments,
    }
    (PROCESSED / "auditoria_fechas_2025.json").write_text(
        json.dumps(date_audit, ensure_ascii=False, indent=2), encoding="utf-8"
    )

    dimensions: dict[str, str] = {
        "sexo": "SEXO_VICTIMA",
        "riesgo": "NIVEL_DE_RIESGO_VICTIMA",
        "tipo_violencia": "TIPO_VIOLENCIA",
        "area_residencia": "AREA_RESIDENCIA_DOMICILIO",
        "grupo_edad": "age_group",
    }
    composition_rows = []
    for dimension, col in dimensions.items():
        values = data[col].fillna("No informado").astype(str).str.strip().replace("", "No informado")
        counts = values.value_counts(dropna=False)
        for category, count in counts.items():
            composition_rows.append(
                {
                    "dimension": dimension,
                    "category": category,
                    "cases": int(count),
                    "share": float(count / len(data)),
                }
            )
    composition = pd.DataFrame(composition_rows)
    composition["source"] = "Warmi Ñan / MIMP, microdatos 2025 agregados"
    composition.to_csv(PROCESSED / "cem_composicion_2025_agregada.csv", index=False, encoding="utf-8-sig")

    privacy = pd.DataFrame(
        [
            {
                "raw_rows": int(len(data)),
                "mapped_department_rows": int(data["department"].notna().sum()),
                "unmapped_rows": int(data["department"].isna().sum()),
                "exported_micro_rows": 0,
                "aggregation_rule": "Solo totales nacionales y departamento-mes; no se exportan registros individuales.",
            }
        ]
    )
    privacy.to_csv(PROCESSED / "auditoria_privacidad.csv", index=False, encoding="utf-8-sig")
    return {"department_month": dept_month, "composition": composition, "privacy": privacy}


def aggregate_police() -> tuple[pd.DataFrame, pd.DataFrame]:
    path = resolve_raw_file("DATASET_Viol_Cont_Muj_Ene 2018 a Jul 2026.csv")
    data = pd.read_csv(path, encoding="utf-8-sig", low_memory=False)
    data.columns = [ascii_upper(c) for c in data.columns]
    data = data.rename(columns={"ANO": "year", "MES": "month", "DPTO_HECHO": "department", "CANTIDAD": "reports"})
    data["department"] = data["department"].map(canonical_department)
    data["year"] = pd.to_numeric(data["year"], errors="coerce").astype("Int64")
    data["month"] = pd.to_numeric(data["month"], errors="coerce").astype("Int64")
    data["reports"] = pd.to_numeric(data["reports"], errors="coerce").fillna(0)
    dept = data.groupby(["year", "month", "department"], as_index=False)["reports"].sum()
    dept["date"] = pd.to_datetime(dict(year=dept["year"], month=dept["month"], day=1), errors="coerce")
    dept["metric"] = "Hechos registrados por la PNP (SIDPOL)"
    dept["source"] = "MININTER / PNP, SIDPOL"
    national = data.groupby(["year", "month"], as_index=False)["reports"].sum()
    national["date"] = pd.to_datetime(dict(year=national["year"], month=national["month"], day=1), errors="coerce")
    national["metric"] = "Hechos registrados por la PNP (SIDPOL)"
    national["source"] = "MININTER / PNP, SIDPOL"
    dept.to_csv(PROCESSED / "sidpol_departamento_mes_2018_2026.csv", index=False, encoding="utf-8-sig")
    national.to_csv(PROCESSED / "sidpol_nacional_mes_2018_2026.csv", index=False, encoding="utf-8-sig")
    return national, dept


def reconcile_department_2025(
    annual: pd.DataFrame, department_month: pd.DataFrame
) -> pd.DataFrame:
    """Persist the source-level territorial reconciliation without forcing reallocations."""
    annual_2025 = (
        annual[annual["year"] == 2025]
        .groupby("department", as_index=False)["cases"]
        .sum()
        .rename(columns={"cases": "annual_source_cases"})
    )
    monthly_2025 = (
        department_month.groupby("department", as_index=False)["cases"]
        .sum()
        .rename(columns={"cases": "microdata_monthly_cases"})
    )
    result = annual_2025.merge(monthly_2025, on="department", how="outer")
    if result[["annual_source_cases", "microdata_monthly_cases"]].isna().any().any():
        raise ValueError("Las fuentes 2025 no contienen el mismo conjunto de departamentos.")
    result["difference"] = result["annual_source_cases"] - result["microdata_monthly_cases"]
    result["status"] = np.where(result["difference"] == 0, "Conciliado", "Discrepancia de fuente")
    if int(result["annual_source_cases"].sum()) != int(result["microdata_monthly_cases"].sum()):
        raise ValueError("Los totales nacionales 2025 no concilian entre las fuentes territoriales.")
    result.sort_values("department").to_csv(
        PROCESSED / "reconciliacion_departamental_2025.csv",
        index=False,
        encoding="utf-8-sig",
    )
    return result


NATIONAL_FEATURES = ["lag1", "lag2", "lag3", "lag6", "lag12", "mean3", "mean12", "trend", "sin_month", "cos_month"]


def national_feature_row(series: pd.Series, date: pd.Timestamp, origin: pd.Timestamp) -> dict[str, float]:
    previous = series.loc[series.index < date].sort_index()
    if len(previous) < 12:
        raise ValueError("Se requieren al menos 12 meses previos")
    month = int(date.month)
    row = {
        "lag1": float(previous.iloc[-1]),
        "lag2": float(previous.iloc[-2]),
        "lag3": float(previous.iloc[-3]),
        "lag6": float(previous.iloc[-6]),
        "lag12": float(previous.loc[date - pd.DateOffset(months=12)]),
        "mean3": float(previous.iloc[-3:].mean()),
        "mean12": float(previous.iloc[-12:].mean()),
        "trend": float((date.year - origin.year) * 12 + date.month - origin.month),
        "sin_month": float(math.sin(2 * math.pi * month / 12)),
        "cos_month": float(math.cos(2 * math.pi * month / 12)),
    }
    return row


def national_training_frame(series: pd.Series, end_date: pd.Timestamp) -> tuple[pd.DataFrame, pd.Series]:
    rows = []
    targets = []
    dates = []
    origin = series.index.min()
    for date in series.index:
        if date >= end_date or date < origin + pd.DateOffset(months=12):
            continue
        rows.append(national_feature_row(series, date, origin))
        targets.append(float(series.loc[date]))
        dates.append(date)
    return pd.DataFrame(rows, index=dates), pd.Series(targets, index=dates, name="target")


def national_predict_one(model: str, history: pd.Series, date: pd.Timestamp) -> tuple[float, object | None]:
    history = history.sort_index()
    if model == "Naive estacional":
        return float(history.loc[date - pd.DateOffset(months=12)]), None
    if model == "Promedio móvil 3":
        return float(history.iloc[-3:].mean()), None
    if model in {"Ridge con rezagos", "Gradient boosting con rezagos"}:
        x_train, y_train = national_training_frame(history, date)
        if model == "Ridge con rezagos":
            estimator = Pipeline([("scale", StandardScaler()), ("model", Ridge(alpha=10.0))])
        else:
            estimator = HistGradientBoostingRegressor(max_depth=3, learning_rate=0.06, max_iter=250, l2_regularization=2.0, random_state=42)
        estimator.fit(x_train[NATIONAL_FEATURES], y_train)
        row = pd.DataFrame([national_feature_row(history, date, history.index.min())])
        return float(estimator.predict(row[NATIONAL_FEATURES])[0]), estimator
    if model == "Holt-Winters amortiguado":
        try:
            from statsmodels.tsa.holtwinters import ExponentialSmoothing
        except ImportError as exc:
            raise RuntimeError(
                "Holt-Winters es opcional. Instale requirements-optional.txt para usarlo."
            ) from exc

        train = history.loc[history.index >= pd.Timestamp("2021-01-01")]
        estimator = ExponentialSmoothing(
            train,
            trend="add",
            damped_trend=True,
            seasonal="add",
            seasonal_periods=12,
            initialization_method="estimated",
        ).fit(optimized=True, remove_bias=True)
        return float(estimator.forecast(1).iloc[0]), estimator
    raise KeyError(model)


def ridge_recursive_forecast(series: pd.Series, origin: pd.Timestamp, horizon: int) -> tuple[list[float], object]:
    history = series.loc[(series.index >= pd.Timestamp("2021-01-01")) & (series.index <= origin)].copy()
    first_target = origin + pd.DateOffset(months=1)
    x_train, y_train = national_training_frame(history, first_target)
    estimator = Pipeline([("scale", StandardScaler()), ("model", Ridge(alpha=10.0))])
    estimator.fit(x_train[NATIONAL_FEATURES], y_train)
    working = history.copy()
    predictions: list[float] = []
    for step in range(1, horizon + 1):
        target = origin + pd.DateOffset(months=step)
        row = pd.DataFrame([national_feature_row(working, target, working.index.min())])
        pred = max(0.0, float(estimator.predict(row[NATIONAL_FEATURES])[0]))
        predictions.append(pred)
        working.loc[target] = pred
    return predictions, estimator


def seasonal_recursive_forecast(series: pd.Series, origin: pd.Timestamp, horizon: int) -> list[float]:
    working = series.loc[series.index <= origin].copy()
    predictions: list[float] = []
    for step in range(1, horizon + 1):
        target = origin + pd.DateOffset(months=step)
        naive = float(working.loc[target - pd.DateOffset(months=12)])
        seasonal = [float(working.loc[target - pd.DateOffset(months=12 * lag)]) for lag in (1, 2, 3)]
        pred = 0.60 * naive + 0.40 * float(np.median(seasonal))
        predictions.append(pred)
        working.loc[target] = pred
    return predictions


def multihorizon_backtest(series: pd.Series, years: list[int], ridge_weight: float = 0.40) -> pd.DataFrame:
    rows = []
    hybrid_name = (
        f"Híbrido {ridge_weight * 100:.0f} % Ridge + "
        f"{(1 - ridge_weight) * 100:.0f} % estacional"
    )
    for year in years:
        for first_month in (1, 4, 7, 10):
            origin = pd.Timestamp(year=year, month=first_month, day=1) - pd.DateOffset(months=1)
            if origin + pd.DateOffset(months=3) > series.index.max():
                continue
            ridge, _ = ridge_recursive_forecast(series, origin, 3)
            seasonal = seasonal_recursive_forecast(series, origin, 3)
            hybrid = [ridge_weight * r + (1 - ridge_weight) * s for r, s in zip(ridge, seasonal)]
            for horizon, (ridge_pred, seasonal_pred, hybrid_pred) in enumerate(zip(ridge, seasonal, hybrid), start=1):
                target = origin + pd.DateOffset(months=horizon)
                actual = float(series.loc[target])
                rows.extend(
                    [
                        {"scope": "Nacional mensual", "origin": origin, "date": target, "horizon": horizon, "model": "Ridge con rezagos", "actual": actual, "predicted": ridge_pred},
                        {"scope": "Nacional mensual", "origin": origin, "date": target, "horizon": horizon, "model": "Ensamble estacional 60/40", "actual": actual, "predicted": seasonal_pred},
                        {"scope": "Nacional mensual", "origin": origin, "date": target, "horizon": horizon, "model": hybrid_name, "actual": actual, "predicted": hybrid_pred},
                    ]
                )
    return pd.DataFrame(rows)


def select_hybrid_weight(backtest: pd.DataFrame) -> pd.DataFrame:
    """Select the blend only on 2023-2024, leaving 2025 as a holdout."""
    base = backtest[backtest["model"].isin(["Ridge con rezagos", "Ensamble estacional 60/40"])]
    pivot = base.pivot_table(
        index=["origin", "date", "horizon", "actual"],
        columns="model",
        values="predicted",
    ).reset_index()
    development = pivot[pivot["date"].dt.year <= 2024]
    rows = []
    for ridge_weight in np.arange(0.0, 1.01, 0.10):
        predicted = (
            ridge_weight * development["Ridge con rezagos"]
            + (1 - ridge_weight) * development["Ensamble estacional 60/40"]
        )
        result = metrics_frame(development["actual"].to_numpy(), predicted.to_numpy())
        rows.append({"ridge_weight": round(float(ridge_weight), 2), **result})
    return pd.DataFrame(rows).sort_values(["wmape", "rmse"]).reset_index(drop=True)


def conformal_half_width(residuals: pd.Series, coverage: float = 0.80) -> float:
    """Finite-sample absolute-residual quantile for a target marginal coverage."""
    values = np.sort(np.abs(residuals.to_numpy(dtype=float)))
    if not len(values):
        raise ValueError("No hay residuos para calibrar el intervalo.")
    rank = min(int(math.ceil((len(values) + 1) * coverage)), len(values))
    return float(values[rank - 1])


def train_national_model(monthly: pd.DataFrame) -> tuple[pd.DataFrame, pd.DataFrame, dict]:
    series = monthly.set_index("date")["cases"].astype(float).sort_index()
    provisional = multihorizon_backtest(series, [2023, 2024, 2025], 0.40)
    weight_selection = select_hybrid_weight(provisional)
    ridge_weight = float(weight_selection.iloc[0]["ridge_weight"])
    selected = (
        f"Híbrido {ridge_weight * 100:.0f} % Ridge + "
        f"{(1 - ridge_weight) * 100:.0f} % estacional"
    )
    backtest = multihorizon_backtest(series, [2023, 2024, 2025], ridge_weight)
    monitor = multihorizon_backtest(series, [2026], ridge_weight)
    monitor = monitor[monitor["date"] <= series.index.max()].copy()

    metric_rows = []
    for model, group in backtest.groupby("model"):
        model_metrics = metrics_frame(group["actual"].to_numpy(), group["predicted"].to_numpy())
        test_2025 = group[group["date"].dt.year == 2025]
        test_metrics = metrics_frame(test_2025["actual"].to_numpy(), test_2025["predicted"].to_numpy())
        h3 = group[group["horizon"] == 3]
        h3_metrics = metrics_frame(h3["actual"].to_numpy(), h3["predicted"].to_numpy())
        metric_rows.append(
            {
                "scope": "Nacional mensual",
                "model": model,
                "n": len(group),
                **model_metrics,
                "test_2025_wmape": test_metrics["wmape"],
                "horizon_3_wmape": h3_metrics["wmape"],
            }
        )
    metrics = pd.DataFrame(metric_rows).sort_values(["wmape", "rmse"]).reset_index(drop=True)

    origin = series.index.max()
    forecast_dates = pd.date_range(origin + pd.DateOffset(months=1), "2027-12-01", freq="MS")
    ridge_forecast, final_estimator = ridge_recursive_forecast(series, origin, len(forecast_dates))
    seasonal_forecast = seasonal_recursive_forecast(series, origin, len(forecast_dates))
    hybrid_forecast = [ridge_weight * r + (1 - ridge_weight) * s for r, s in zip(ridge_forecast, seasonal_forecast)]
    forecasts = list(zip(forecast_dates, hybrid_forecast))

    selected_bt = backtest[backtest["model"] == selected].copy()
    selected_bt["residual"] = selected_bt["actual"] - selected_bt["predicted"]
    final_half_widths = {
        int(horizon): conformal_half_width(group["residual"])
        for horizon, group in selected_bt.groupby("horizon")
    }

    development = selected_bt[selected_bt["date"].dt.year <= 2024]
    evaluation = selected_bt[selected_bt["date"].dt.year == 2025].copy()
    holdout_half_widths = {
        int(horizon): conformal_half_width(group["residual"])
        for horizon, group in development.groupby("horizon")
    }
    evaluation["covered80"] = [
        abs(row.residual) <= holdout_half_widths[int(row.horizon)]
        for row in evaluation.itertuples(index=False)
    ]
    holdout_coverage_by_horizon = {
        str(int(horizon)): float(group["covered80"].mean())
        for horizon, group in evaluation.groupby("horizon")
    }
    calibration_coverage_by_horizon = {
        str(int(horizon)): float(
            (group["residual"].abs() <= final_half_widths[int(horizon)]).mean()
        )
        for horizon, group in selected_bt.groupby("horizon")
    }

    forecast = pd.DataFrame(forecasts, columns=["date", "cases"])
    forecast["year"] = forecast["date"].dt.year
    forecast["month"] = forecast["date"].dt.month
    forecast["month_name"] = forecast["month"].map({i + 1: m for i, m in enumerate(MONTHS)})
    forecast_horizons = np.arange(1, len(forecast) + 1)
    validated = forecast_horizons <= 3
    forecast["status"] = np.where(validated, "Pronóstico validado", "Proyección exploratoria")
    forecast["source"] = np.where(
        validated,
        f"Modelo {selected}; intervalo conformal por horizonte con objetivo 80 %",
        f"Modelo {selected}; punto exploratorio sin intervalo validado",
    )
    half_width = pd.Series(forecast_horizons).map(final_half_widths).to_numpy(dtype=float)
    forecast["lower80"] = np.where(validated, np.maximum(forecast["cases"] - half_width, 0).round(), np.nan)
    forecast["upper80"] = np.where(validated, np.maximum(forecast["cases"] + half_width, 0).round(), np.nan)
    forecast["cases"] = forecast["cases"].round().astype(int)

    actual_out = monthly.copy()
    actual_out["lower80"] = np.nan
    actual_out["upper80"] = np.nan
    combined = pd.concat([actual_out, forecast], ignore_index=True, sort=False).sort_values("date")
    combined.to_csv(PROCESSED / "cem_nacional_real_y_pronostico.csv", index=False, encoding="utf-8-sig")
    backtest.to_csv(PROCESSED / "backtest_nacional.csv", index=False, encoding="utf-8-sig")
    weight_selection.to_csv(PROCESSED / "seleccion_peso_hibrido.csv", index=False, encoding="utf-8-sig")

    selected_metric = metrics["model"] == selected
    metrics.loc[selected_metric, "interval_target_coverage"] = 0.80
    metrics.loc[selected_metric, "interval_calibration_coverage"] = float(
        np.mean(list(calibration_coverage_by_horizon.values()))
    )
    metrics.loc[selected_metric, "interval_holdout_2025_coverage"] = float(evaluation["covered80"].mean())
    metrics.loc[selected_metric, "interval_mean_width"] = float(
        2 * np.mean(list(final_half_widths.values()))
    )

    summary = {
        "selected_model": selected,
        "training_start": "2021-01-01",
        "last_observed": str(series.index.max().date()),
        "validation_start": "2023-01-01",
        "validation_end": "2025-12-01",
        "validation_months": 36,
        "validation_protocol": "12 orígenes trimestrales, horizontes de 1 a 3 meses",
        "ridge_weight": ridge_weight,
        "seasonal_weight": 1 - ridge_weight,
        "selection_period": "2023-01-01 a 2024-12-01",
        "independent_evaluation_period": "2025-01-01 a 2025-12-01",
        "weight_candidates": "0.0 a 1.0 en pasos de 0.1",
        "interval_method": "Cuantil conformal por horizonte, disponible únicamente para pasos 1 a 3",
        "validated_interval_horizons": [1, 2, 3],
        "long_horizon_uncertainty": "Sin intervalo validado; puntos posteriores etiquetados como exploratorios",
        "interval_target_coverage": 0.80,
        "interval_half_width_by_horizon": {str(key): value for key, value in final_half_widths.items()},
        "interval_calibration_coverage_by_horizon": calibration_coverage_by_horizon,
        "interval_holdout_2025_coverage": float(evaluation["covered80"].mean()),
        "interval_holdout_2025_coverage_by_horizon": holdout_coverage_by_horizon,
        "validation_wmape": float(metrics.loc[metrics["model"] == selected, "wmape"].iloc[0]),
        "independent_test_2025_wmape": float(metrics.loc[metrics["model"] == selected, "test_2025_wmape"].iloc[0]),
        "monitoring_2026_wmape": float(metrics_frame(monitor.loc[monitor["model"] == selected, "actual"].to_numpy(), monitor.loc[monitor["model"] == selected, "predicted"].to_numpy())["wmape"]),
        "observed_2026_jan_sep": int(series.loc["2026-01-01":"2026-09-01"].sum()),
        "estimated_2026_total": int(combined.loc[combined["year"] == 2026, "cases"].sum()),
        "forecast_2027_total": int(combined.loc[combined["year"] == 2027, "cases"].sum()),
        "forecast_q4_2026": int(forecast.loc[forecast["year"] == 2026, "cases"].sum()),
    }
    joblib.dump(
        {"selected_model": selected, "ridge_estimator": final_estimator, "ridge_weight": ridge_weight, "seasonal_weight": 1 - ridge_weight, "features": NATIONAL_FEATURES, "summary": summary},
        MODELS / "modelo_nacional.joblib",
    )
    return combined, metrics, summary


DEPT_NUMERIC_FEATURES = ["lag1", "lag2", "mean2", "growth", "share1", "population", "population_growth", "year"]


def department_feature_table(annual: pd.DataFrame, population: pd.DataFrame) -> pd.DataFrame:
    pivot = annual.pivot(index="year", columns="department", values="cases").sort_index()
    rows = []
    pop_lookup = population.set_index(["year", "department"])["population"].to_dict()
    for target_year in range(2022, 2027):
        if target_year - 1 not in pivot.index or target_year - 2 not in pivot.index:
            continue
        prev_total = float(pivot.loc[target_year - 1].sum())
        for department in pivot.columns:
            lag1 = float(pivot.loc[target_year - 1, department])
            lag2 = float(pivot.loc[target_year - 2, department])
            pop = float(pop_lookup.get((target_year, department), np.nan))
            prev_pop = float(pop_lookup.get((target_year - 1, department), np.nan))
            rows.append(
                {
                    "department": department,
                    "year": target_year,
                    "lag1": lag1,
                    "lag2": lag2,
                    "mean2": (lag1 + lag2) / 2,
                    "growth": (lag1 - lag2) / max(lag2, 1.0),
                    "share1": lag1 / max(prev_total, 1.0),
                    "population": pop,
                    "population_growth": (pop - prev_pop) / max(prev_pop, 1.0) if np.isfinite(pop) and np.isfinite(prev_pop) else 0.0,
                    "actual": float(pivot.loc[target_year, department]) if target_year in pivot.index else np.nan,
                }
            )
    frame = pd.DataFrame(rows)
    frame[DEPT_NUMERIC_FEATURES] = frame[DEPT_NUMERIC_FEATURES].fillna(frame[DEPT_NUMERIC_FEATURES].median(numeric_only=True))
    return frame


def make_department_estimator(model: str) -> object:
    preprocess = ColumnTransformer(
        [
            ("numeric", StandardScaler(), DEPT_NUMERIC_FEATURES),
            ("department", OneHotEncoder(handle_unknown="ignore"), ["department"]),
        ]
    )
    if model == "Ridge departamental":
        estimator = Ridge(alpha=25.0)
    elif model == "Extra Trees departamental":
        estimator = ExtraTreesRegressor(n_estimators=500, min_samples_leaf=2, max_features=0.8, random_state=42, n_jobs=-1)
    else:
        raise KeyError(model)
    return Pipeline([("preprocess", preprocess), ("model", estimator)])


def department_predictions(model: str, train: pd.DataFrame, test: pd.DataFrame) -> tuple[np.ndarray, object | None]:
    if model == "Naive anual":
        return test["lag1"].to_numpy(dtype=float), None
    if model == "Promedio 2 años":
        return test["mean2"].to_numpy(dtype=float), None
    estimator = make_department_estimator(model)
    estimator.fit(train[["department", *DEPT_NUMERIC_FEATURES]], train["actual"])
    pred = estimator.predict(test[["department", *DEPT_NUMERIC_FEATURES]])
    return pred.astype(float), estimator


def train_department_model(
    annual: pd.DataFrame,
    population: pd.DataFrame,
    national_monthly: pd.DataFrame,
    national_summary: dict,
) -> tuple[pd.DataFrame, pd.DataFrame, dict]:
    frame = department_feature_table(annual, population)
    candidates = ["Naive anual", "Promedio 2 años", "Ridge departamental", "Extra Trees departamental"]
    backtest_rows = []
    for fold in (2023, 2024, 2025):
        train = frame[(frame["year"] < fold) & frame["actual"].notna()]
        test = frame[(frame["year"] == fold) & frame["actual"].notna()]
        for model in candidates:
            pred, _ = department_predictions(model, train, test)
            for (_, row), value in zip(test.iterrows(), pred):
                backtest_rows.append(
                    {
                        "scope": "Departamental anual",
                        "year": fold,
                        "department": row["department"],
                        "model": model,
                        "actual": float(row["actual"]),
                        "predicted": max(float(value), 0.0),
                    }
                )
    backtest = pd.DataFrame(backtest_rows)
    metric_rows = []
    for model, group in backtest.groupby("model"):
        m = metrics_frame(group["actual"].to_numpy(), group["predicted"].to_numpy())
        development = group[group["year"] <= 2024]
        holdout = group[group["year"] == 2025]
        development_metrics = metrics_frame(
            development["actual"].to_numpy(), development["predicted"].to_numpy()
        )
        holdout_metrics = metrics_frame(
            holdout["actual"].to_numpy(), holdout["predicted"].to_numpy()
        )
        metric_rows.append(
            {
                "scope": "Departamental anual",
                "model": model,
                "n": len(group),
                **m,
                "development_2023_2024_wmape": development_metrics["wmape"],
                "holdout_2025_wmape": holdout_metrics["wmape"],
            }
        )
    metrics = pd.DataFrame(metric_rows).sort_values(
        ["development_2023_2024_wmape", "rmse"]
    ).reset_index(drop=True)
    selected = str(metrics.iloc[0]["model"])

    # Evalúa el producto compuesto sin usar el total nacional real del año objetivo.
    # El total de reconciliación de cada fold procede de una predicción de 12 meses
    # originada en diciembre del año anterior con la configuración nacional fijada.
    selected_bt = backtest[backtest["model"] == selected].copy()
    national_series = national_monthly.set_index("date")["cases"].astype(float).sort_index()
    reconciled_parts = []
    for fold, group in selected_bt.groupby("year"):
        origin = pd.Timestamp(year=int(fold) - 1, month=12, day=1)
        history = national_series.loc[:origin]
        ridge_forecast, _ = ridge_recursive_forecast(history, origin, 12)
        seasonal_forecast = seasonal_recursive_forecast(history, origin, 12)
        national_forecast = float(sum(
            national_summary["ridge_weight"] * ridge_value
            + national_summary["seasonal_weight"] * seasonal_value
            for ridge_value, seasonal_value in zip(ridge_forecast, seasonal_forecast)
        ))
        fold_rows = group.copy()
        factor = national_forecast / fold_rows["predicted"].sum()
        fold_rows["national_forecast_total"] = national_forecast
        fold_rows["reconciliation_factor"] = factor
        fold_rows["reconciled_predicted"] = fold_rows["predicted"] * factor
        fold_rows["raw_absolute_error"] = (fold_rows["actual"] - fold_rows["predicted"]).abs()
        fold_rows["reconciled_absolute_error"] = (
            fold_rows["actual"] - fold_rows["reconciled_predicted"]
        ).abs()
        reconciled_parts.append(fold_rows)
    reconciled_bt = pd.concat(reconciled_parts, ignore_index=True)
    reconciled_bt.to_csv(
        PROCESSED / "backtest_departamental_reconciliado.csv",
        index=False,
        encoding="utf-8-sig",
    )
    raw_all = metrics_frame(reconciled_bt["actual"], reconciled_bt["predicted"])
    reconciled_all = metrics_frame(
        reconciled_bt["actual"], reconciled_bt["reconciled_predicted"]
    )
    raw_holdout = metrics_frame(
        reconciled_bt.loc[reconciled_bt["year"] == 2025, "actual"],
        reconciled_bt.loc[reconciled_bt["year"] == 2025, "predicted"],
    )
    reconciled_holdout = metrics_frame(
        reconciled_bt.loc[reconciled_bt["year"] == 2025, "actual"],
        reconciled_bt.loc[reconciled_bt["year"] == 2025, "reconciled_predicted"],
    )

    train = frame[(frame["year"] <= 2025) & frame["actual"].notna()]
    future = frame[frame["year"] == 2026].copy()
    raw_pred, estimator = department_predictions(selected, train, future)
    raw_pred = np.maximum(raw_pred, 0)
    national_total = float(national_summary["estimated_2026_total"])
    scale = national_total / raw_pred.sum()
    future["forecast_cases"] = raw_pred * scale
    selected_bt = reconciled_bt.copy()
    selected_bt["relative_residual"] = (
        (selected_bt["actual"] - selected_bt["reconciled_predicted"])
        / selected_bt["reconciled_predicted"].replace(0, np.nan)
    )
    relative_half_width = conformal_half_width(selected_bt["relative_residual"].dropna())
    development_bt = selected_bt[selected_bt["year"] <= 2024]
    holdout_bt = selected_bt[selected_bt["year"] == 2025].copy()
    development_half_width = conformal_half_width(
        development_bt["relative_residual"].dropna()
    )
    holdout_bt["covered80"] = holdout_bt["relative_residual"].abs() <= development_half_width
    calibration_coverage = float(
        (selected_bt["relative_residual"].abs() <= relative_half_width).mean()
    )
    holdout_coverage = float(holdout_bt["covered80"].mean())
    future["lower80"] = np.maximum(
        future["forecast_cases"] * (1 - relative_half_width), 0
    )
    future["upper80"] = np.maximum(
        future["forecast_cases"] * (1 + relative_half_width), 0
    )
    future["forecast_cases"] = future["forecast_cases"].round().astype(int)
    diff = int(round(national_total)) - int(future["forecast_cases"].sum())
    if diff:
        idx = future["forecast_cases"].idxmax()
        future.loc[idx, "forecast_cases"] += diff
    future["lower80"] = future["lower80"].round().astype(int)
    future["upper80"] = future["upper80"].round().astype(int)
    future["rate_per_100k"] = (future["forecast_cases"] / future["population"] * 100000).round(1)
    future["change_vs_2025"] = (future["forecast_cases"] / future["lag1"].replace(0, np.nan) - 1).round(4)
    future["model"] = selected
    future["status"] = "Pronóstico ajustado al total nacional"
    future["source"] = "Modelo sobre agregados Warmi Ñan / MIMP e INEI"
    future = future[
        [
            "department",
            "year",
            "lag1",
            "forecast_cases",
            "lower80",
            "upper80",
            "change_vs_2025",
            "population",
            "rate_per_100k",
            "model",
            "status",
            "source",
        ]
    ].sort_values("forecast_cases", ascending=False)
    future["lag1"] = future["lag1"].round().astype(int)
    future["population"] = future["population"].round().astype(int)
    future.to_csv(PROCESSED / "cem_departamento_pronostico_2026.csv", index=False, encoding="utf-8-sig")
    backtest.to_csv(PROCESSED / "backtest_departamental.csv", index=False, encoding="utf-8-sig")
    summary = {
        "selected_model": selected,
        "selection_years": [2023, 2024],
        "independent_evaluation_year": 2025,
        "validation_years": [2023, 2024, 2025],
        "territories": int(len(future)),
        "scale_to_national": scale,
        "interval_method": "Rango orientativo basado en residuos reconciliados; muestra anual insuficiente para prometer cobertura",
        "interval_target_coverage": 0.80,
        "interval_relative_half_width": relative_half_width,
        "interval_calibration_coverage": calibration_coverage,
        "interval_holdout_2025_coverage": holdout_coverage,
        "raw_backtest_wmape": raw_all["wmape"],
        "reconciled_backtest_wmape": reconciled_all["wmape"],
        "raw_backtest_mae": raw_all["mae"],
        "reconciled_backtest_mae": reconciled_all["mae"],
        "raw_holdout_2025_wmape": raw_holdout["wmape"],
        "reconciled_holdout_2025_wmape": reconciled_holdout["wmape"],
        "reconciled_holdout_2025_mae": reconciled_holdout["mae"],
        "reconciliation_backtest": "Total nacional pronosticado desde diciembre previo; nunca total real futuro",
        "forecast_total_2026": int(future["forecast_cases"].sum()),
    }
    joblib.dump(
        {"selected_model": selected, "estimator": estimator, "features": ["department", *DEPT_NUMERIC_FEATURES], "summary": summary},
        MODELS / "modelo_departamental.joblib",
    )
    return future, metrics, summary


def build_dashboard_json(
    national: pd.DataFrame,
    department_actual: pd.DataFrame,
    department_forecast: pd.DataFrame,
    dept_month_2025: pd.DataFrame,
    composition: pd.DataFrame,
    police_national: pd.DataFrame,
    police_department: pd.DataFrame,
    metrics: pd.DataFrame,
    national_summary: dict,
    department_summary: dict,
) -> None:
    actual_2025 = department_actual[department_actual["year"] == 2025][["department", "cases"]].copy()
    actual_2025 = actual_2025.rename(columns={"cases": "actual_2025"})
    dept = department_forecast.merge(actual_2025, on="department", how="left")
    payload = {
        "meta": {
            "project": "CEMContigo",
            "generated_on": datetime.now(ZoneInfo("America/Lima")).date().isoformat(),
            "last_real_cem_period": "2026-09",
            "real_data": True,
            "simulated_capacity_scenarios": True,
            "privacy": "Solo se publican datos agregados. La base detallada de 2025 no se distribuye.",
            "warnings": [
                "Casos atendidos por CEMF no equivalen a prevalencia de violencia.",
                "Los registros SIDPOL son denuncias policiales y se muestran por separado.",
                "Los escenarios de capacidad son simulaciones; no representan dotación real.",
            ],
        },
        "kpis": {
            "cases_2025": int(department_actual.loc[department_actual["year"] == 2025, "cases"].sum()),
            "cases_2026_jan_sep": int(national_summary["observed_2026_jan_sep"]),
            "estimated_2026": int(national_summary["estimated_2026_total"]),
            "forecast_2027": int(national_summary["forecast_2027_total"]),
            "cem_2025": 433,
        },
        "national_summary": national_summary,
        "department_summary": department_summary,
        "national_series": [
            {
                "date": row.date.strftime("%Y-%m-%d"),
                "cases": int(row.cases),
                "status": row.status,
                "lower80": None if pd.isna(row.lower80) else int(row.lower80),
                "upper80": None if pd.isna(row.upper80) else int(row.upper80),
            }
            for row in national.itertuples(index=False)
            if row.date >= pd.Timestamp("2018-01-01")
        ],
        "departments": dept.replace({np.nan: None}).to_dict(orient="records"),
        "department_annual": (
            department_actual[["year", "department", "cases"]]
            .sort_values(["year", "department"])
            .replace({np.nan: None})
            .to_dict(orient="records")
        ),
        "department_month_2025": dept_month_2025.replace({np.nan: None}).to_dict(orient="records"),
        "composition_2025": composition.replace({np.nan: None}).to_dict(orient="records"),
        "sidpol_national": [
            {"date": row.date.strftime("%Y-%m-%d"), "reports": int(row.reports)}
            for row in police_national.itertuples(index=False)
            if row.date >= pd.Timestamp("2023-01-01")
        ],
        "sidpol_departments_2025": (
            police_department[police_department["year"] == 2025]
            .groupby("department", as_index=False)["reports"]
            .sum()
            .sort_values("reports", ascending=False)
            .to_dict(orient="records")
        ),
        "model_metrics": metrics.round(6).replace({np.nan: None}).to_dict(orient="records"),
        "sources": [
            {
                "name": "Warmi Ñan / MIMP — datos históricos CEMF",
                "url": "https://portalestadistico.warminan.gob.pe/datos-historicos/",
                "use": "Serie mensual nacional y agregados territoriales de casos atendidos.",
            },
            {
                "name": "Warmi Ñan / MIMP — banco de datos",
                "url": "https://portalestadistico.warminan.gob.pe/banco-de-datos/",
                "use": "Base 2025 agregada localmente; no se distribuyen microdatos.",
            },
            {
                "name": "INEI — estimaciones y proyecciones de población",
                "url": "https://www1.inei.gob.pe/estadisticas/indice-tematico/population-estimates-and-projections/",
                "use": "Población departamental para tasas por 100 000 habitantes.",
            },
            {
                "name": "MININTER / PNP — SIDPOL",
                "url": "https://www.datosabiertos.gob.pe/dataset/violencia-contra-la-mujer-y-los-integrantes-del-grupo-familiar-registrada-por-la-pnp",
                "use": "Contexto de denuncias policiales, separado de la demanda CEMF.",
            },
            {
                "name": "INEI / MINAM / GEOIDEP — límites departamentales",
                "url": "https://github.com/juaneladio/peru-geojson",
                "use": "Geometrías departamentales empaquetadas localmente para el mapa interactivo.",
            },
        ],
    }
    json_text = json.dumps(payload, ensure_ascii=False, indent=2)
    (PROCESSED / "dashboard_data.json").write_text(json_text, encoding="utf-8")
    (PROCESSED / "dashboard_data.js").write_text(f"window.CEM_DATA = {json_text};\n", encoding="utf-8")


def publish_outputs() -> None:
    """Copy validated derived artifacts into the demonstrable package."""
    data_dir = BASE / "datos"
    model_dir = BASE / "modelo"
    app_data = BASE / "aplicacion" / "datos.js"
    data_dir.mkdir(parents=True, exist_ok=True)
    model_dir.mkdir(parents=True, exist_ok=True)

    for path in PROCESSED.iterdir():
        if path.is_file() and path.name != "dashboard_data.js":
            shutil.copy2(path, data_dir / path.name)
    for path in MODELS.iterdir():
        if path.is_file():
            shutil.copy2(path, model_dir / path.name)
    shutil.copy2(PROCESSED / "dashboard_data.js", app_data)


def main() -> None:
    global RAW, PROCESSED, MODELS

    parser = argparse.ArgumentParser(
        description="Reconstruye los agregados, modelos y datos de CEMContigo."
    )
    parser.add_argument(
        "--raw-dir",
        type=Path,
        default=RAW,
        help="Carpeta con las fuentes originales (predeterminado: source/raw).",
    )
    parser.add_argument(
        "--processed-dir",
        type=Path,
        default=PROCESSED,
        help="Carpeta de salida para datos procesados.",
    )
    parser.add_argument(
        "--models-dir",
        type=Path,
        default=MODELS,
        help="Carpeta de salida para modelos serializados.",
    )
    parser.add_argument(
        "--publish",
        action="store_true",
        help="Publica los derivados validados en datos/, modelo/ y aplicacion/datos.js.",
    )
    args = parser.parse_args()

    RAW = args.raw_dir.resolve()
    PROCESSED = args.processed_dir.resolve()
    MODELS = args.models_dir.resolve()
    PROCESSED.mkdir(parents=True, exist_ok=True)
    MODELS.mkdir(parents=True, exist_ok=True)

    national_monthly = extract_national_monthly()
    department_annual, cem_raw = extract_department_annual()
    population = extract_population()
    micro = aggregate_microdata(cem_raw)
    reconcile_department_2025(department_annual, micro["department_month"])
    police_national, police_department = aggregate_police()
    national_all, metrics_national, national_summary = train_national_model(national_monthly)
    department_forecast, metrics_department, department_summary = train_department_model(
        department_annual, population, national_monthly, national_summary
    )
    metrics = pd.concat([metrics_national, metrics_department], ignore_index=True)
    metrics.to_csv(PROCESSED / "metricas_modelos.csv", index=False, encoding="utf-8-sig")
    (MODELS / "resumen_modelos.json").write_text(
        json.dumps({"national": national_summary, "department": department_summary}, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    build_dashboard_json(
        national_all,
        department_annual,
        department_forecast,
        micro["department_month"],
        micro["composition"],
        police_national,
        police_department,
        metrics,
        national_summary,
        department_summary,
    )
    if args.publish:
        publish_outputs()
    print(json.dumps({"national": national_summary, "department": department_summary}, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
