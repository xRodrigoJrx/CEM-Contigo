"""Valida conciliaciones de CEMContigo con SQLite y datos agregados."""

from __future__ import annotations

import argparse
import csv
import json
import sqlite3
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "datos"
DEFAULT_OUTPUT = DATA / "validacion_sql.json"
SQL_PATH = Path(__file__).with_name("consultas_validacion.sql")


def read_rows(name: str) -> list[dict[str, str]]:
    with (DATA / name).open(encoding="utf-8-sig", newline="") as handle:
        return list(csv.DictReader(handle))


def one_dict(connection: sqlite3.Connection, view: str) -> dict[str, int]:
    cursor = connection.execute(f"SELECT * FROM {view}")
    row = cursor.fetchone()
    return {column[0]: int(value) for column, value in zip(cursor.description, row)}


def validate(output: Path) -> dict[str, object]:
    connection = sqlite3.connect(":memory:")
    connection.executescript(
        """
        CREATE TABLE cem_departamento_mes_2025 (
            department TEXT NOT NULL, month INTEGER NOT NULL, cases INTEGER NOT NULL
        );
        CREATE TABLE cem_departamento_anual (
            year INTEGER NOT NULL, department TEXT NOT NULL, cases INTEGER NOT NULL
        );
        CREATE TABLE cem_departamento_pronostico (
            department TEXT NOT NULL, forecast_cases INTEGER NOT NULL
        );
        CREATE TABLE reconciliacion_departamental_2025 (
            department TEXT NOT NULL,
            annual_source_cases INTEGER NOT NULL,
            microdata_monthly_cases INTEGER NOT NULL,
            difference INTEGER NOT NULL
        );
        """
    )

    connection.executemany(
        "INSERT INTO cem_departamento_mes_2025 VALUES (?, ?, ?)",
        [
            (row["department"], int(float(row["month"])), int(row["cases"]))
            for row in read_rows("cem_departamento_mes_2025_agregado.csv")
        ],
    )
    connection.executemany(
        "INSERT INTO cem_departamento_anual VALUES (?, ?, ?)",
        [
            (int(row["year"]), row["department"], int(row["cases"]))
            for row in read_rows("cem_departamento_anual_real_2020_2025.csv")
        ],
    )
    connection.executemany(
        "INSERT INTO cem_departamento_pronostico VALUES (?, ?)",
        [
            (row["department"], int(row["forecast_cases"]))
            for row in read_rows("cem_departamento_pronostico_2026.csv")
        ],
    )
    connection.executemany(
        "INSERT INTO reconciliacion_departamental_2025 VALUES (?, ?, ?, ?)",
        [
            (
                row["department"],
                int(row["annual_source_cases"]),
                int(row["microdata_monthly_cases"]),
                int(row["difference"]),
            )
            for row in read_rows("reconciliacion_departamental_2025.csv")
        ],
    )
    connection.executescript(SQL_PATH.read_text(encoding="utf-8"))

    result: dict[str, object] = {
        "monthly_2025": one_dict(connection, "resumen_mensual_2025"),
        "annual_2025": one_dict(connection, "resumen_anual_2025"),
        "forecast_2026": one_dict(connection, "resumen_pronostico_2026"),
        "reconciliation_2025": one_dict(connection, "resumen_reconciliacion_2025"),
        "top_5_forecast_2026": [
            {"department": row[0], "forecast_cases": int(row[1])}
            for row in connection.execute("SELECT * FROM ranking_pronostico_2026")
        ],
    }
    connection.close()

    assert result["monthly_2025"] == {
        "departments": 25,
        "months": 12,
        "department_month_rows": 300,
        "cases": 169_536,
    }
    assert result["annual_2025"] == {"departments": 25, "cases": 169_536}
    assert result["forecast_2026"] == {"departments": 25, "forecast_cases": 179_387}
    assert result["reconciliation_2025"] == {
        "annual_source_cases": 169_536,
        "microdata_monthly_cases": 169_536,
        "national_difference": 0,
        "departments_with_source_difference": 2,
    }

    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
    return result


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=DEFAULT_OUTPUT)
    args = parser.parse_args()
    result = validate(args.output)
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
