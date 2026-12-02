"""Entrena y vuelve a cargar un modelo demo usando solo datos agregados seguros.

Este flujo funciona con la biblioteca estándar de Python. No usa microdatos ni
depende de las carpetas de trabajo empleadas durante el desarrollo. El modelo
es una regresión Ridge demostrativa; el modelo final del dashboard continúa
siendo el híbrido documentado en ``modelo/FICHA_DEL_MODELO.md``.
"""

from __future__ import annotations

import argparse
import csv
import json
import math
from dataclasses import dataclass
from datetime import date
from pathlib import Path
from statistics import fmean


ROOT = Path(__file__).resolve().parents[1]
INPUT = ROOT / "datos" / "cem_nacional_real_y_pronostico.csv"
DEFAULT_OUTPUT = ROOT / "modelo" / "demo_ejecutable"
FEATURE_NAMES = (
    "intercepto",
    "tendencia",
    "mes_seno",
    "mes_coseno",
    "rezago_1",
    "rezago_2",
    "rezago_3",
    "rezago_12",
    "promedio_3",
)


@dataclass(frozen=True)
class Observation:
    period: date
    cases: float


def parse_period(value: str) -> date:
    year, month, _ = (int(piece) for piece in value.split("-"))
    return date(year, month, 1)


def next_month(period: date) -> date:
    return date(period.year + (period.month == 12), period.month % 12 + 1, 1)


def load_observations(path: Path) -> list[Observation]:
    with path.open(encoding="utf-8-sig", newline="") as handle:
        rows = list(csv.DictReader(handle))
    observations = [
        Observation(parse_period(row["date"]), float(row["cases"]))
        for row in rows
        if row["status"] not in {"Pronóstico validado", "Proyección exploratoria"}
        and row["date"] >= "2021-01-01"
    ]
    observations.sort(key=lambda item: item.period)
    if len(observations) < 36:
        raise ValueError("Se necesitan al menos 36 meses agregados para la demostración.")
    return observations


def features(history: list[float], period: date, trend: int) -> list[float]:
    if len(history) < 12:
        raise ValueError("No hay suficientes rezagos para construir las variables.")
    angle = 2 * math.pi * period.month / 12
    scale = 10_000.0
    return [
        1.0,
        trend / 100.0,
        math.sin(angle),
        math.cos(angle),
        history[-1] / scale,
        history[-2] / scale,
        history[-3] / scale,
        history[-12] / scale,
        fmean(history[-3:]) / scale,
    ]


def training_matrix(observations: list[Observation]) -> tuple[list[list[float]], list[float]]:
    values = [item.cases for item in observations]
    x_rows: list[list[float]] = []
    y_values: list[float] = []
    for index in range(12, len(observations)):
        x_rows.append(features(values[:index], observations[index].period, index))
        y_values.append(values[index])
    return x_rows, y_values


def solve_linear_system(matrix: list[list[float]], vector: list[float]) -> list[float]:
    augmented = [row[:] + [value] for row, value in zip(matrix, vector)]
    size = len(augmented)
    for column in range(size):
        pivot = max(range(column, size), key=lambda row: abs(augmented[row][column]))
        augmented[column], augmented[pivot] = augmented[pivot], augmented[column]
        divisor = augmented[column][column]
        if abs(divisor) < 1e-12:
            raise ValueError("La matriz del modelo no es invertible.")
        augmented[column] = [value / divisor for value in augmented[column]]
        for row in range(size):
            if row == column:
                continue
            factor = augmented[row][column]
            augmented[row] = [
                current - factor * reference
                for current, reference in zip(augmented[row], augmented[column])
            ]
    return [row[-1] for row in augmented]


def fit_ridge(x_rows: list[list[float]], y_values: list[float], alpha: float) -> list[float]:
    columns = len(x_rows[0])
    xtx = [[0.0 for _ in range(columns)] for _ in range(columns)]
    xty = [0.0 for _ in range(columns)]
    for row, target in zip(x_rows, y_values):
        for i in range(columns):
            xty[i] += row[i] * target
            for j in range(columns):
                xtx[i][j] += row[i] * row[j]
    for index in range(1, columns):
        xtx[index][index] += alpha
    return solve_linear_system(xtx, xty)


def predict(weights: list[float], row: list[float]) -> float:
    return sum(weight * value for weight, value in zip(weights, row))


def quantile(values: list[float], probability: float) -> float:
    ordered = sorted(values)
    position = (len(ordered) - 1) * probability
    lower = math.floor(position)
    upper = math.ceil(position)
    if lower == upper:
        return ordered[lower]
    return ordered[lower] + (ordered[upper] - ordered[lower]) * (position - lower)


def evaluate(observations: list[Observation], alpha: float) -> tuple[dict[str, float], list[float]]:
    split = len(observations) - 12
    train = observations[:split]
    x_train, y_train = training_matrix(train)
    weights = fit_ridge(x_train, y_train, alpha)
    full_values = [item.cases for item in observations]
    actual: list[float] = []
    predicted: list[float] = []
    for index in range(split, len(observations)):
        row = features(full_values[:index], observations[index].period, index)
        actual.append(full_values[index])
        predicted.append(max(0.0, predict(weights, row)))
    residuals = [value - estimate for value, estimate in zip(actual, predicted)]
    mae = fmean(abs(value) for value in residuals)
    rmse = math.sqrt(fmean(value * value for value in residuals))
    wmape = sum(abs(value) for value in residuals) / sum(actual)
    bias = fmean(estimate - value for estimate, value in zip(predicted, actual))
    return {
        "holdout_months": 12,
        "mae": mae,
        "rmse": rmse,
        "wape": wmape,
        "bias": bias,
    }, residuals


def train_and_save(observations: list[Observation], output: Path, alpha: float) -> Path:
    metrics, residuals = evaluate(observations, alpha)
    x_rows, y_values = training_matrix(observations)
    weights = fit_ridge(x_rows, y_values, alpha)
    model = {
        "model_type": "Ridge demostrativo sobre agregados",
        "alpha": alpha,
        "feature_names": FEATURE_NAMES,
        "weights": weights,
        "training_start": observations[0].period.isoformat(),
        "training_end": observations[-1].period.isoformat(),
        "training_months": len(observations),
        "residual_q10": quantile(residuals, 0.10),
        "residual_q90": quantile(residuals, 0.90),
        "metrics": metrics,
        "scope_note": (
            "Modelo demo reproducible; no sustituye al híbrido final del dashboard. "
            "Trabaja únicamente con totales mensuales agregados."
        ),
    }
    output.mkdir(parents=True, exist_ok=True)
    model_path = output / "modelo_demo_agregado.json"
    model_path.write_text(json.dumps(model, ensure_ascii=False, indent=2), encoding="utf-8")
    return model_path


def load_and_forecast(
    model_path: Path, observations: list[Observation], output: Path, horizon: int
) -> list[dict[str, object]]:
    model = json.loads(model_path.read_text(encoding="utf-8"))
    weights = [float(value) for value in model["weights"]]
    history = [item.cases for item in observations]
    period = observations[-1].period
    rows: list[dict[str, object]] = []
    for _ in range(horizon):
        period = next_month(period)
        point = max(0.0, predict(weights, features(history, period, len(history))))
        lower = max(0.0, point + float(model["residual_q10"]))
        upper = max(lower, point + float(model["residual_q90"]))
        rounded = int(round(point))
        rows.append(
            {
                "fecha": period.isoformat(),
                "pronostico_demo": rounded,
                "limite_inferior_80": int(round(lower)),
                "limite_superior_80": int(round(upper)),
                "estado": "Pronóstico demo",
            }
        )
        history.append(float(rounded))
    forecast_path = output / "pronostico_demo_generado.csv"
    with forecast_path.open("w", encoding="utf-8-sig", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=rows[0].keys())
        writer.writeheader()
        writer.writerows(rows)
    (output / "metricas_demo.json").write_text(
        json.dumps(model["metrics"], ensure_ascii=False, indent=2), encoding="utf-8"
    )
    return rows


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Entrena, guarda, carga y usa un modelo demo con datos agregados."
    )
    parser.add_argument("--output-dir", type=Path, default=DEFAULT_OUTPUT)
    parser.add_argument("--alpha", type=float, default=1.0)
    parser.add_argument("--horizon", type=int, default=3)
    args = parser.parse_args()
    if args.horizon < 1 or args.horizon > 24:
        raise SystemExit("El horizonte debe estar entre 1 y 24 meses.")
    observations = load_observations(INPUT)
    model_path = train_and_save(observations, args.output_dir, args.alpha)
    forecasts = load_and_forecast(model_path, observations, args.output_dir, args.horizon)
    metrics = json.loads((args.output_dir / "metricas_demo.json").read_text(encoding="utf-8"))
    print(f"Modelo guardado y cargado: {model_path}")
    print(f"WAPE holdout: {metrics['wape']:.2%}")
    print(f"Pronósticos generados: {len(forecasts)}")
    print(f"Salida: {args.output_dir.resolve()}")


if __name__ == "__main__":
    main()

