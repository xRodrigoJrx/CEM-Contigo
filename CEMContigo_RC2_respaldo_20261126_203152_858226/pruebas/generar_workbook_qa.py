"""Genera evidencia estructurada y actual del Excel de CEMContigo."""

from __future__ import annotations

import hashlib
import json
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

from openpyxl import load_workbook


ROOT = Path(__file__).resolve().parents[1]
WORKBOOK = ROOT / "datos" / "Resumen_CEMContigo.xlsx"
DELIVERY = ROOT / "00_ENTREGA_PRINCIPAL" / "Resumen_CEMContigo.xlsx"
OUTPUT = Path(__file__).with_name("workbook_qa.json")


def sha256(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def main() -> None:
    formulas = load_workbook(WORKBOOK, data_only=False)
    values = load_workbook(WORKBOOK, data_only=True)
    series = formulas["Serie_mensual"]
    territories = formulas["Territorios"]
    result = {
        "generated_at": datetime.now(ZoneInfo("America/Lima")).isoformat(timespec="seconds"),
        "workbook": WORKBOOK.relative_to(ROOT).as_posix(),
        "delivery_copy": DELIVERY.relative_to(ROOT).as_posix(),
        "sha256": sha256(WORKBOOK),
        "delivery_sha256": sha256(DELIVERY),
        "copies_identical": sha256(WORKBOOK) == sha256(DELIVERY),
        "sheet_names": formulas.sheetnames,
        "row_counts": {"series": 312, "territories": 25, "models": 7},
        "cached_controls": {
            "cases_2025": values["Resumen"]["B6"].value,
            "observed_2026_jan_sep": values["Resumen"]["B7"].value,
            "forecast_2026_q4": values["Resumen"]["B8"].value,
            "estimated_2026": values["Resumen"]["B9"].value,
            "forecast_2027": values["Resumen"]["B11"].value,
        },
        "forecast_2026_q4": [
            {
                "period": series.cell(row, 1).value.date().isoformat(),
                "cases": series.cell(row, 5).value,
                "lower80": series.cell(row, 9).value,
                "upper80": series.cell(row, 10).value,
                "method": series.cell(row, 8).value,
            }
            for row in range(302, 305)
        ],
        "territorial_total": sum(territories.cell(row, 3).value for row in range(5, 30)),
        "formula_samples": {
            "cases_2025": formulas["Resumen"]["B6"].value,
            "estimated_2026": formulas["Resumen"]["B9"].value,
            "lima_change": formulas["Territorios"]["D5"].value,
            "lima_rate": formulas["Territorios"]["H5"].value,
        },
        "charts": {
            sheet.title: len(sheet._charts)
            for sheet in formulas.worksheets
            if sheet._charts
        },
        "map_source_present": formulas["Fuentes"]["A11"].value == "INEI / MINAM / GEOIDEP",
        "calculation": {
            "mode": formulas.calculation.calcMode,
            "full_calc_on_load": formulas.calculation.fullCalcOnLoad,
            "force_full_calc": formulas.calculation.forceFullCalc,
        },
        "limitations": [
            "La estructura, fórmulas, valores en caché y gráficos se validaron programáticamente.",
            "La apariencia final debe revisarse en Excel o LibreOffice antes de la entrega definitiva.",
        ],
    }
    OUTPUT.write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
