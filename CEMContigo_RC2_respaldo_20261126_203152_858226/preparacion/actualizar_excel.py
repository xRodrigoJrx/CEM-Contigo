"""Sincroniza el Excel académico con los CSV y métricas publicados."""

from __future__ import annotations

import csv
import shutil
import subprocess
import tempfile
from datetime import datetime
from pathlib import Path

from openpyxl import load_workbook
from openpyxl.workbook.properties import CalcProperties


ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "datos"
WORKBOOK = DATA / "Resumen_CEMContigo.xlsx"
DELIVERY_WORKBOOK = ROOT / "00_ENTREGA_PRINCIPAL" / "Resumen_CEMContigo.xlsx"

SHORT_MONTHS = {
    1: "Ene",
    2: "Feb",
    3: "Mar",
    4: "Abr",
    5: "May",
    6: "Jun",
    7: "Jul",
    8: "Ago",
    9: "Set",
    10: "Oct",
    11: "Nov",
    12: "Dic",
}


def rows(name: str) -> list[dict[str, str]]:
    with (DATA / name).open(encoding="utf-8-sig", newline="") as handle:
        return list(csv.DictReader(handle))


def optional_int(value: str) -> int | None:
    return None if value == "" else int(round(float(value)))


def update() -> None:
    workbook = load_workbook(WORKBOOK)

    national = rows("cem_nacional_real_y_pronostico.csv")
    series_sheet = workbook["Serie_mensual"]
    if len(national) != 312:
        raise ValueError(f"Se esperaban 312 periodos nacionales y se recibieron {len(national)}.")
    for index, item in enumerate(national, start=5):
        period = datetime.strptime(item["date"], "%Y-%m-%d")
        forecast = item["status"] in {"Pronóstico validado", "Proyección exploratoria"}
        display_type = "Exploratorio" if item["status"] == "Proyección exploratoria" else "Pronóstico" if forecast else "Real"
        values = [
            period,
            int(item["year"]),
            int(item["month"]),
            item["month_name"],
            int(item["cases"]),
            display_type,
            item["status"],
            item["source"],
            optional_int(item["lower80"]),
            optional_int(item["upper80"]),
            f"{SHORT_MONTHS[period.month]} {period.year}",
            f'=IF(F{index}="Real",E{index},"")',
            f'=IF(OR(F{index}="Pronóstico",F{index}="Exploratorio"),E{index},"")',
        ]
        for column, value in enumerate(values, start=1):
            series_sheet.cell(index, column, value)
    series_sheet["A3"] = (
        "Datos reales hasta setiembre de 2026; pronóstico desde octubre de 2026. "
        "Los intervalos con objetivo 80 % se publican solo para horizontes 1–3; 2027 es exploratorio."
    )
    series_sheet["I4"] = "Límite inferior (objetivo 80 %)"
    series_sheet["J4"] = "Límite superior (objetivo 80 %)"

    territory = rows("cem_departamento_pronostico_2026.csv")
    territory_sheet = workbook["Territorios"]
    if len(territory) != 25:
        raise ValueError(f"Se esperaban 25 territorios y se recibieron {len(territory)}.")
    for index, item in enumerate(territory, start=5):
        values = [
            item["department"],
            int(float(item["lag1"])),
            int(item["forecast_cases"]),
            f"=C{index}/B{index}-1",
            int(item["lower80"]),
            int(item["upper80"]),
            int(float(item["population"])),
            f"=C{index}/G{index}*100000",
            item["model"],
            item["status"],
            item["source"],
        ]
        for column, value in enumerate(values, start=1):
            territory_sheet.cell(index, column, value)
    territory_sheet["E4"] = "Límite inferior (objetivo 80 %)"
    territory_sheet["F4"] = "Límite superior (objetivo 80 %)"

    metric_rows = rows("metricas_modelos.csv")
    models_sheet = workbook["Modelos"]
    selected = {
        "Nacional mensual": "Híbrido 40 % Ridge + 60 % estacional",
        "Departamental anual": "Promedio 2 años",
    }
    for index, item in enumerate(metric_rows, start=5):
        values = [
            item["scope"],
            item["model"],
            int(item["n"]),
            float(item["mae"]),
            float(item["rmse"]),
            float(item["wmape"]),
            float(item["smape"]),
            float(item["bias"]),
            "Sí" if selected[item["scope"]] == item["model"] else "No",
        ]
        for column, value in enumerate(values, start=1):
            models_sheet.cell(index, column, value)
    models_sheet["A3"] = (
        "Selección: 2023-2024; evaluación posterior: 2025. "
        "Un WAPE menor indica menor error agregado."
    )

    summary_sheet = workbook["Resumen"]
    summary_sheet["B11"] = '=SUMIFS(Serie_mensual!$E$5:$E$316,Serie_mensual!$B$5:$B$316,2027,Serie_mensual!$F$5:$F$316,"Exploratorio")'
    summary_sheet["C14"] = "Límite inferior (objetivo 80 %)"
    summary_sheet["D14"] = "Límite superior (objetivo 80 %)"

    sources_sheet = workbook["Fuentes"]
    source_values = [
        "INEI / MINAM / GEOIDEP",
        "Geometría del mapa departamental offline",
        "Límites INEI 2007",
        "https://github.com/juaneladio/peru-geojson",
        "Los 25 nombres y códigos UBIGEO se conciliaron con la aplicación.",
    ]
    for column, value in enumerate(source_values, start=1):
        sources_sheet.cell(11, column, value)

    if workbook.calculation is None:
        workbook.calculation = CalcProperties()
    workbook.calculation.fullCalcOnLoad = True
    workbook.calculation.forceFullCalc = True
    workbook.calculation.calcMode = "auto"
    workbook.save(WORKBOOK)

    office = shutil.which("soffice") or shutil.which("libreoffice")
    if office:
        with tempfile.TemporaryDirectory() as temporary:
            temporary_path = Path(temporary)
            input_dir = temporary_path / "input"
            output_dir = temporary_path / "output"
            input_dir.mkdir()
            output_dir.mkdir()
            source = input_dir / WORKBOOK.name
            shutil.copy2(WORKBOOK, source)
            result = subprocess.run(
                [
                    office,
                    "--headless",
                    "--convert-to",
                    "xlsx",
                    "--outdir",
                    str(output_dir),
                    str(source),
                ],
                check=False,
                capture_output=True,
                text=True,
                timeout=120,
            )
            recalculated = output_dir / WORKBOOK.name
            if result.returncode != 0 or not recalculated.is_file():
                raise RuntimeError(
                    "No se pudo recalcular el libro con LibreOffice: "
                    f"{result.stderr or result.stdout}"
                )
            shutil.copy2(recalculated, WORKBOOK)
    else:
        print("Aviso: no se encontró LibreOffice; Excel recalculará las fórmulas al abrir el libro.")

    shutil.copy2(WORKBOOK, DELIVERY_WORKBOOK)
    print(f"Excel actualizado: {WORKBOOK}")
    print(f"Copia de entrega actualizada: {DELIVERY_WORKBOOK}")


if __name__ == "__main__":
    update()
