from __future__ import annotations

import csv
import hashlib
import json
import re
import subprocess
import sys
import tempfile
import unittest
import zipfile
import xml.etree.ElementTree as ET
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "datos"
APP = ROOT / "aplicacion"
EXCLUDED_MANIFEST_PARTS = {".git", ".venv", "__pycache__"}


def is_manifest_deliverable(path: Path) -> bool:
    relative = path.relative_to(ROOT)
    if EXCLUDED_MANIFEST_PARTS.intersection(relative.parts):
        return False
    return relative.parts[:2] not in {
        ("analysis", "processed"),
        ("analysis", "models"),
        ("source", "raw"),
    } or relative.as_posix() == "source/raw/README.md"


class PackageStructureTests(unittest.TestCase):
    def test_required_directories(self) -> None:
        for name in (
            "aplicacion",
            "capturas",
            "datos",
            "demostracion",
            "guia",
            "modelo",
            "originales",
            "preparacion",
            "pruebas",
            "DataLake",
            "documentacion",
            "servicios",
        ):
            self.assertTrue((ROOT / name).is_dir(), name)

    def test_required_core_files(self) -> None:
        for relative in (
            "00_COMIENZA_AQUI.txt",
            "README.md",
            "EJECUTAR_DEMO.bat",
            "requirements.txt",
            "requirements-verified.txt",
            ".env.example",
            "requirements-optional.txt",
            "requirements-docs.txt",
            "package.json",
            "aplicacion/index.html",
            "aplicacion/styles.css",
            "aplicacion/app.js",
            "aplicacion/datos.js",
            "aplicacion/peru_departamentos.js",
            "aplicacion/FUENTE_MAPA.md",
            "aplicacion/consultor.js",
            "datos/dashboard_data.json",
            "datos/validacion_sql.json",
            "datos/cem_nacional_real_y_pronostico.csv",
            "datos/cem_departamento_pronostico_2026.csv",
            "datos/backtest_departamental_reconciliado.csv",
            "datos/fuentes_y_procedencia.csv",
            "datos/ejemplo/serie_demo_2025_2026.csv",
            "datos/ejemplo/territorios_demo_2026.csv",
            "modelo/modelo_nacional.joblib",
            "modelo/modelo_departamental.joblib",
            "modelo/resumen_modelos.json",
            "modelo/FICHA_DEL_MODELO.md",
            "preparacion/consultas_validacion.sql",
            "preparacion/validar_con_sql.py",
            "preparacion/actualizar_excel.py",
            "preparacion/actualizar_guia_docx.py",
            "preparacion/crear_paquete_entrega.py",
            "preparacion/crear_informe_final.py",
            "pruebas/auditar_frontend_estatico.py",
            "pruebas/auditar_frontend_navegador.js",
            "pruebas/browser_audit_current.json",
            "pruebas/auditar_contraste.py",
            "pruebas/contrast_audit.json",
            "pruebas/frontend_static_audit.json",
            "pruebas/generar_workbook_qa.py",
            "pruebas/generar_docx_qa.py",
            "datos/Resumen_CEMContigo.xlsx",
            "guia/Guia_docente_CEMContigo.docx",
            "guia/TAREAS_PARA_ALUMNOS.md",
            "capturas/dashboard_escritorio.png",
            "capturas/dashboard_movil.png",
            "capturas/pronostico_escritorio.png",
            "capturas/territorio_escritorio.png",
            "capturas/territorio_movil.png",
            "documentacion/INFORME_FINAL_CEMCONTIGO_GRUPO8.docx",
            "documentacion/INFORME_FINAL_CEMCONTIGO_GRUPO8.pdf",
            "INTEGRACION_IA_GENERATIVA.md",
            "servicios/ia_provider.js",
            "servicios/servidor_ia.js",
            "servicios/esquemas_ia.json",
            "pruebas/test_ia_provider.js",
        ):
            self.assertTrue((ROOT / relative).is_file(), relative)

        for name in (
            "BD Registro de Casos - Año 2025 SDP.csv",
            "DATASET_Viol_Cont_Muj_Ene 2018 a Jul 2026.csv",
            "2.1.1 BdD_CEM_Casos_9.csv",
            "4.1.1.xlsx",
            "proy_03_4.xlsx",
            "UBIGEO 2022_1891 distritos (1).xlsx",
        ):
            self.assertTrue((ROOT / "DataLake" / name).is_file(), name)

    def test_safe_demo_pipeline_runs_from_package(self) -> None:
        script = ROOT / "preparacion" / "preparar_y_entrenar.py"
        with tempfile.TemporaryDirectory() as temporary:
            output = Path(temporary) / "salida"
            result = subprocess.run(
                [
                    sys.executable,
                    str(script),
                    "--output-dir",
                    str(output),
                    "--horizon",
                    "3",
                ],
                cwd=ROOT,
                check=False,
                capture_output=True,
            )
            self.assertEqual(
                result.returncode,
                0,
                result.stderr.decode("utf-8", errors="replace"),
            )
            model = json.loads(
                (output / "modelo_demo_agregado.json").read_text(encoding="utf-8")
            )
            metrics = json.loads(
                (output / "metricas_demo.json").read_text(encoding="utf-8")
            )
            with (output / "pronostico_demo_generado.csv").open(
                encoding="utf-8-sig", newline=""
            ) as handle:
                forecast = list(csv.DictReader(handle))
            self.assertEqual(model["model_type"], "Ridge demostrativo sobre agregados")
            self.assertGreater(metrics["wape"], 0.0)
            self.assertLess(metrics["wape"], 0.20)
            self.assertEqual(len(forecast), 3)

    def test_structured_consultant_queries(self) -> None:
        result = subprocess.run(
            ["node", str(ROOT / "pruebas" / "test_consultor.js")],
            cwd=ROOT,
            check=False,
            capture_output=True,
            text=True,
        )
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertIn("21 casos aprobados", result.stdout)

    def test_future_ai_provider_is_mocked_and_offline(self) -> None:
        result = subprocess.run(
            ["node", str(ROOT / "pruebas" / "test_ia_provider.js")],
            cwd=ROOT,
            check=False,
            capture_output=True,
            text=True,
        )
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertIn("cero conexiones externas", result.stdout)

    def test_sql_validation_pipeline(self) -> None:
        with tempfile.TemporaryDirectory() as temporary:
            output = Path(temporary) / "validacion_sql.json"
            result = subprocess.run(
                [
                    sys.executable,
                    str(ROOT / "preparacion" / "validar_con_sql.py"),
                    "--output",
                    str(output),
                ],
                cwd=ROOT,
                check=False,
                capture_output=True,
                text=True,
            )
            self.assertEqual(result.returncode, 0, result.stderr)
            payload = json.loads(output.read_text(encoding="utf-8"))
            self.assertEqual(payload["monthly_2025"]["cases"], 169_536)
            self.assertEqual(payload["forecast_2026"]["forecast_cases"], 179_387)
            self.assertEqual(payload["reconciliation_2025"]["national_difference"], 0)

    def test_static_frontend_audit(self) -> None:
        with tempfile.TemporaryDirectory() as temporary:
            output = Path(temporary) / "frontend_static_audit.json"
            result = subprocess.run(
                [
                    sys.executable,
                    str(ROOT / "pruebas" / "auditar_frontend_estatico.py"),
                    "--output",
                    str(output),
                ],
                cwd=ROOT,
                check=False,
                capture_output=True,
                text=True,
            )
            self.assertEqual(result.returncode, 0, result.stderr)
            payload = json.loads(output.read_text(encoding="utf-8"))
            self.assertEqual(payload["duplicate_ids"], [])
            self.assertEqual(payload["unlabeled_controls"], [])
            self.assertEqual(payload["remote_runtime_references"], [])
            self.assertTrue(payload["script_order_matches"])
            self.assertEqual(payload["document_language"], "es")
            self.assertEqual(payload["landmarks"], {"main": 1, "nav": 1, "h1": 1})
            self.assertEqual(payload["skip_targets"], ["contenido"])
            self.assertEqual(payload["missing_skip_targets"], [])

            contrast_output = Path(temporary) / "contrast_audit.json"
            contrast_result = subprocess.run(
                [
                    sys.executable,
                    str(ROOT / "pruebas" / "auditar_contraste.py"),
                    "--output",
                    str(contrast_output),
                ],
                cwd=ROOT,
                check=False,
                capture_output=True,
                text=True,
            )
            self.assertEqual(contrast_result.returncode, 0, contrast_result.stderr)
            contrast_payload = json.loads(contrast_output.read_text(encoding="utf-8"))
            self.assertTrue(contrast_payload["passed"])
            self.assertGreaterEqual(contrast_payload["minimum_ratio"], 4.5)

            browser_payload = json.loads(
                (ROOT / "pruebas" / "browser_audit_current.json").read_text(
                    encoding="utf-8"
                )
            )
            self.assertTrue(browser_payload["passed"])
            self.assertEqual(browser_payload["browser"], "Chromium headless")
            self.assertEqual(
                [result["viewport"]["name"] for result in browser_payload["results"]],
                ["escritorio", "movil"],
            )
            for result in browser_payload["results"]:
                self.assertEqual(result["consoleErrors"], [])
                self.assertEqual(result["pageErrors"], [])
                self.assertTrue(result["passed"])
                self.assertEqual(result["interactionChecks"]["mapDepartments"], 25)
                self.assertTrue(result["interactionChecks"]["mapKeyboardSelection"])
                self.assertEqual(max(result["horizontalOverflow"].values()), 0)

    def test_manifest_matches_files(self) -> None:
        manifest = ROOT / "originales" / "MANIFIESTO_SHA256.csv"
        with manifest.open(encoding="utf-8-sig", newline="") as handle:
            rows = {row["ruta"]: row for row in csv.DictReader(handle)}
        delivered = {
            path.relative_to(ROOT).as_posix(): path
            for path in ROOT.rglob("*")
            if path.is_file() and path != manifest and is_manifest_deliverable(path)
        }
        self.assertEqual(set(rows), set(delivered))
        for relative, path in delivered.items():
            digest = hashlib.sha256(path.read_bytes()).hexdigest()
            self.assertEqual(int(rows[relative]["bytes"]), path.stat().st_size, relative)
            self.assertEqual(rows[relative]["sha256"], digest, relative)

        with tempfile.TemporaryDirectory() as temporary:
            archive_path = Path(temporary) / "entrega.zip"
            result = subprocess.run(
                [
                    sys.executable,
                    str(ROOT / "preparacion" / "crear_paquete_entrega.py"),
                    "--output",
                    str(archive_path),
                    "--compression-level",
                    "1",
                ],
                cwd=ROOT,
                check=False,
                capture_output=True,
                text=True,
            )
            self.assertEqual(result.returncode, 0, result.stderr)
            package = json.loads(result.stdout)
            self.assertTrue(package["manifest_validated"])
            self.assertTrue(package["archive_validated"])
            self.assertTrue(package["microdata_included"])
            self.assertTrue(package["private_internal_package"])
            self.assertEqual(package["datalake_files"], 6)
            with zipfile.ZipFile(archive_path) as archive:
                names = archive.namelist()
                self.assertIsNone(archive.testzip())
            self.assertFalse(any("/.git/" in name for name in names))
            self.assertTrue(any("/DataLake/BD Registro de Casos - Año 2025 SDP.csv" in name for name in names))
            self.assertFalse(
                any(
                    "/source/raw/" in name
                    and not name.endswith("/source/raw/README.md")
                    for name in names
                )
            )
            self.assertFalse(any("/analysis/processed/" in name for name in names))
            self.assertFalse(any("/analysis/models/" in name for name in names))

    def test_office_artifacts_are_valid(self) -> None:
        workbook = ROOT / "datos" / "Resumen_CEMContigo.xlsx"
        with zipfile.ZipFile(workbook) as archive:
            tree = ET.fromstring(archive.read("xl/workbook.xml"))
            namespace = {"x": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}
            names = [
                node.attrib["name"]
                for node in tree.findall("x:sheets/x:sheet", namespace)
            ]
        self.assertEqual(
            names,
            ["Resumen", "Serie_mensual", "Territorios", "Modelos", "Fuentes"],
        )

        document = ROOT / "guia" / "Guia_docente_CEMContigo.docx"
        with zipfile.ZipFile(document) as archive:
            document_xml = archive.read("word/document.xml").decode("utf-8")
            styles_xml = archive.read("word/styles.xml").decode("utf-8")
        self.assertIn("Arial", styles_xml)
        self.assertNotIn("Mensaje del docente", document_xml)

    def test_excel_matches_current_forecasts_and_intervals(self) -> None:
        from openpyxl import load_workbook

        workbook_path = DATA / "Resumen_CEMContigo.xlsx"
        delivery_path = ROOT / "00_ENTREGA_PRINCIPAL" / "Resumen_CEMContigo.xlsx"
        self.assertEqual(
            hashlib.sha256(workbook_path.read_bytes()).hexdigest(),
            hashlib.sha256(delivery_path.read_bytes()).hexdigest(),
        )
        workbook = load_workbook(workbook_path, data_only=False)
        self.assertEqual(sum(len(sheet._charts) for sheet in workbook.worksheets), 2)
        series_sheet = workbook["Serie_mensual"]
        with (DATA / "cem_nacional_real_y_pronostico.csv").open(
            encoding="utf-8-sig", newline=""
        ) as handle:
            expected_national = {
                row["date"]: row
                for row in csv.DictReader(handle)
            }
        for excel_row, date in ((302, "2026-10-01"), (303, "2026-11-01"), (304, "2026-12-01")):
            expected = expected_national[date]
            self.assertEqual(series_sheet.cell(excel_row, 5).value, int(expected["cases"]))
            self.assertEqual(series_sheet.cell(excel_row, 9).value, int(float(expected["lower80"])))
            self.assertEqual(series_sheet.cell(excel_row, 10).value, int(float(expected["upper80"])))
            self.assertIn("conformal", series_sheet.cell(excel_row, 8).value)

        territory_sheet = workbook["Territorios"]
        workbook_territories = {
            territory_sheet.cell(row, 1).value: (
                territory_sheet.cell(row, 3).value,
                territory_sheet.cell(row, 5).value,
                territory_sheet.cell(row, 6).value,
            )
            for row in range(5, 30)
        }
        with (DATA / "cem_departamento_pronostico_2026.csv").open(
            encoding="utf-8-sig", newline=""
        ) as handle:
            for row in csv.DictReader(handle):
                self.assertEqual(
                    workbook_territories[row["department"]],
                    (int(row["forecast_cases"]), int(row["lower80"]), int(row["upper80"])),
                )

        cached = load_workbook(workbook_path, data_only=True)
        cached_summary = [cached["Resumen"][f"B{row}"].value for row in range(6, 12)]
        self.assertEqual(cached_summary[:4], [169_536, 136_604, 42_783, 179_387])
        self.assertAlmostEqual(cached_summary[4], 179_387 / 169_536 - 1)
        self.assertEqual(cached_summary[5], 178_065)
        self.assertEqual(
            [cached["Resumen"][f"B{row}"].value for row in range(15, 18)],
            [14_956, 14_563, 13_264],
        )

    def test_word_guide_matches_current_results(self) -> None:
        guide = ROOT / "guia" / "Guia_docente_CEMContigo.docx"
        delivery = ROOT / "00_ENTREGA_PRINCIPAL" / "Guia_docente_CEMContigo.docx"
        self.assertEqual(
            hashlib.sha256(guide.read_bytes()).hexdigest(),
            hashlib.sha256(delivery.read_bytes()).hexdigest(),
        )
        with zipfile.ZipFile(guide) as archive:
            root = ET.fromstring(archive.read("word/document.xml"))
            embedded_dashboard = archive.read("word/media/image2.png")
            embedded_forecast = archive.read("word/media/image3.png")
        text = "".join(root.itertext())
        for value in ("13 609", "16 302", "13 570", "15 556", "11 218", "15 310"):
            self.assertIn(value, text)
        for value in ("14 354", "16 475", "13 962", "16 082", "12 662", "14 783"):
            self.assertNotIn(value, text)
        self.assertIn("validaciones SQL", text)
        self.assertIn("mapa departamental offline", text)
        self.assertIn("Chromium headless aprobó escritorio", text)
        self.assertNotIn("debe revalidarse en navegador", text)
        self.assertNotIn("También comprobé la vista de escritorio y móvil", text)
        self.assertEqual(
            hashlib.sha256(embedded_dashboard).hexdigest(),
            hashlib.sha256((ROOT / "capturas" / "dashboard_escritorio.png").read_bytes()).hexdigest(),
        )
        self.assertEqual(
            hashlib.sha256(embedded_forecast).hexdigest(),
            hashlib.sha256((ROOT / "capturas" / "pronostico_escritorio.png").read_bytes()).hexdigest(),
        )

        student_tasks = (ROOT / "guia" / "TAREAS_PARA_ALUMNOS.md").read_text(
            encoding="utf-8"
        )
        self.assertIn("13 609 a 16 302", student_tasks)
        for obsolete in ("14 354", "16 475"):
            self.assertNotIn(obsolete, student_tasks)

        documentation = [
            path
            for pattern in ("*.md", "*.txt", "*.html")
            for path in ROOT.rglob(pattern)
            if ".git" not in path.parts
        ]
        for path in documentation:
            content = path.read_text(encoding="utf-8")
            for obsolete in (
                "14 354",
                "16 475",
                "13 962",
                "16 082",
                "12 662",
                "14 783",
            ):
                self.assertNotIn(obsolete, content, path.relative_to(ROOT).as_posix())

    def test_provenance_and_examples_are_complete(self) -> None:
        with (DATA / "fuentes_y_procedencia.csv").open(
            encoding="utf-8-sig", newline=""
        ) as handle:
            reader = csv.DictReader(handle)
            rows = list(reader)
            fields = set(reader.fieldnames or [])
        self.assertEqual(
            fields,
            {
                "entidad",
                "recurso",
                "url_exacta",
                "fecha_consulta",
                "periodo",
                "cobertura",
                "variables",
                "formato",
                "condiciones_uso",
                "limitaciones",
                "clasificacion",
            },
        )
        self.assertGreaterEqual(len(rows), 7)
        self.assertEqual(
            {row["clasificacion"] for row in rows},
            {"Real", "Contexto", "Simulado"},
        )
        for name in ("serie_demo_2025_2026.csv", "territorios_demo_2026.csv"):
            with (DATA / "ejemplo" / name).open(
                encoding="utf-8-sig", newline=""
            ) as handle:
                example_rows = list(csv.DictReader(handle))
            self.assertGreater(len(example_rows), 0)
            self.assertLessEqual(len(example_rows), 25)


class DataInvariantTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.dashboard = json.loads(
            (DATA / "dashboard_data.json").read_text(encoding="utf-8")
        )

    def test_official_2025_total(self) -> None:
        self.assertEqual(self.dashboard["kpis"]["cases_2025"], 169_536)
        actual_2025 = sum(
            row["cases"]
            for row in self.dashboard["national_series"]
            if row["date"].startswith("2025-") and row["status"] != "Pronóstico"
        )
        self.assertEqual(actual_2025, 169_536)

    def test_2025_department_months_are_complete_and_reconciled(self) -> None:
        rows = self.dashboard["department_month_2025"]
        keys = {(row["department"], row["month"]) for row in rows}
        self.assertEqual(len(rows), 25 * 12)
        self.assertEqual(len(keys), len(rows))
        self.assertNotIn(None, {row["month"] for row in rows})
        self.assertEqual({row["month"] for row in rows}, set(range(1, 13)))
        self.assertEqual({row["department"] for row in rows}, {
            row["department"] for row in self.dashboard["departments"]
        })
        self.assertEqual(sum(row["cases"] for row in rows), 169_536)

        monthly = {
            month: sum(row["cases"] for row in rows if row["month"] == month)
            for month in range(1, 13)
        }
        self.assertEqual(
            monthly,
            {
                1: 14_723,
                2: 13_616,
                3: 14_691,
                4: 14_546,
                5: 14_156,
                6: 14_401,
                7: 13_785,
                8: 13_818,
                9: 14_755,
                10: 14_529,
                11: 14_136,
                12: 12_380,
            },
        )

    def test_observed_2026_january_to_september(self) -> None:
        self.assertEqual(self.dashboard["kpis"]["cases_2026_jan_sep"], 136_604)
        observed = sum(
            row["cases"]
            for row in self.dashboard["national_series"]
            if row["date"][:7] >= "2026-01"
            and row["date"][:7] <= "2026-09"
            and row["status"] != "Pronóstico"
        )
        self.assertEqual(observed, 136_604)

    def test_2026_projection_reconciles(self) -> None:
        self.assertEqual(self.dashboard["kpis"]["estimated_2026"], 179_387)
        self.assertEqual(
            sum(row["forecast_cases"] for row in self.dashboard["departments"]),
            179_387,
        )
        self.assertEqual(len(self.dashboard["departments"]), 25)

    def test_map_geometry_matches_all_departments(self) -> None:
        payload = (APP / "peru_departamentos.js").read_text(encoding="utf-8")
        prefix = "window.CEM_GEO = "
        self.assertTrue(payload.startswith(prefix))
        self.assertTrue(payload.endswith(";"))
        geo = json.loads(payload[len(prefix):-1])
        features = geo["features"]
        self.assertEqual(len(features), 25)
        self.assertEqual(
            {feature["properties"]["NOMBDEP"] for feature in features},
            {row["department"] for row in self.dashboard["departments"]},
        )
        self.assertEqual(
            {feature["properties"]["FIRST_IDDP"] for feature in features},
            {f"{code:02d}" for code in range(1, 26)},
        )
        self.assertTrue(
            {feature["geometry"]["type"] for feature in features}
            <= {"Polygon", "MultiPolygon"}
        )

    def test_map_source_is_attributed(self) -> None:
        source = next(
            item for item in self.dashboard["sources"]
            if "límites departamentales" in item["name"].lower()
        )
        self.assertIn("github.com/juaneladio/peru-geojson", source["url"])
        self.assertTrue((APP / "FUENTE_MAPA.md").is_file())

    def test_projection_intervals_are_ordered(self) -> None:
        forecasts = [
            row
            for row in self.dashboard["national_series"]
            if row["status"] == "Pronóstico validado"
        ]
        self.assertEqual(len(forecasts), 3)
        for row in forecasts:
            self.assertLessEqual(row["lower80"], row["cases"])
            self.assertLessEqual(row["cases"], row["upper80"])
        exploratory = [
            row for row in self.dashboard["national_series"]
            if row["status"] == "Proyección exploratoria"
        ]
        self.assertEqual(len(exploratory), 12)
        self.assertTrue(all(row["lower80"] is None and row["upper80"] is None for row in exploratory))

    def test_national_interval_coverage_is_documented(self) -> None:
        summary = self.dashboard["national_summary"]
        self.assertEqual(summary["selection_period"], "2023-01-01 a 2024-12-01")
        self.assertEqual(summary["independent_evaluation_period"], "2025-01-01 a 2025-12-01")
        self.assertEqual(summary["ridge_weight"], 0.4)
        self.assertEqual(summary["interval_target_coverage"], 0.8)
        self.assertGreaterEqual(summary["interval_holdout_2025_coverage"], 0.8)
        self.assertEqual(set(summary["interval_half_width_by_horizon"]), {"1", "2", "3"})
        for coverage in summary["interval_calibration_coverage_by_horizon"].values():
            self.assertGreaterEqual(coverage, 0.8)

    def test_territorial_selection_and_interval_coverage_are_documented(self) -> None:
        summary = self.dashboard["department_summary"]
        self.assertEqual(summary["selection_years"], [2023, 2024])
        self.assertEqual(summary["independent_evaluation_year"], 2025)
        self.assertEqual(summary["selected_model"], "Promedio 2 años")
        self.assertEqual(summary["interval_target_coverage"], 0.8)
        self.assertGreaterEqual(summary["interval_calibration_coverage"], 0.8)
        self.assertGreaterEqual(summary["interval_holdout_2025_coverage"], 0.8)
        self.assertAlmostEqual(summary["raw_holdout_2025_wmape"], 0.0445303652)
        self.assertAlmostEqual(summary["reconciled_holdout_2025_wmape"], 0.0455118048)
        self.assertIn("nunca total real futuro", summary["reconciliation_backtest"])

    def test_department_sources_reconcile_nationally_and_expose_differences(self) -> None:
        with (DATA / "reconciliacion_departamental_2025.csv").open(
            encoding="utf-8-sig", newline=""
        ) as handle:
            rows = list(csv.DictReader(handle))
        self.assertEqual(len(rows), 25)
        self.assertEqual(sum(int(row["annual_source_cases"]) for row in rows), 169_536)
        self.assertEqual(sum(int(row["microdata_monthly_cases"]) for row in rows), 169_536)
        self.assertEqual(sum(int(row["difference"]) for row in rows), 0)
        differences = {
            row["department"]: int(row["difference"])
            for row in rows
            if int(row["difference"]) != 0
        }
        self.assertEqual(differences, {"CALLAO": -36, "LIMA": 36})

    def test_model_metrics_are_nonnegative(self) -> None:
        with (DATA / "metricas_modelos.csv").open(encoding="utf-8", newline="") as handle:
            rows = list(csv.DictReader(handle))
        self.assertGreater(len(rows), 1)
        for row in rows:
            for field in ("mae", "rmse", "wmape", "smape"):
                self.assertGreaterEqual(float(row[field]), 0.0)

    def test_privacy_audit_reports_no_micro_rows(self) -> None:
        with (DATA / "auditoria_privacidad.csv").open(
            encoding="utf-8-sig", newline=""
        ) as handle:
            row = next(csv.DictReader(handle))
        self.assertEqual(int(row["raw_rows"]), 169_536)
        self.assertEqual(int(row["mapped_department_rows"]), 169_536)
        self.assertEqual(int(row["unmapped_rows"]), 0)
        self.assertEqual(int(row["exported_micro_rows"]), 0)


class PrivacyAndInterfaceTests(unittest.TestCase):
    def test_sensitive_raw_files_are_isolated_from_frontend(self) -> None:
        banned_names = {
            "BD Registro de Casos - Año 2025 SDP.csv".casefold(),
            "DATASET_Viol_Cont_Muj_Ene 2018 a Jul 2026.csv".casefold(),
        }
        datalake = {path.name.casefold() for path in (ROOT / "DataLake").iterdir() if path.is_file()}
        self.assertTrue(banned_names.issubset(datalake))
        browser_files = {path.name.casefold() for path in (ROOT / "aplicacion").rglob("*") if path.is_file()}
        self.assertTrue(banned_names.isdisjoint(browser_files))

        forbidden_headers = {
            "DNI",
            "NUMERO_DOCUMENTO",
            "DOCUMENTO_IDENTIDAD",
            "NOMBRES",
            "APELLIDOS",
            "NOMBRES_APELLIDOS",
            "TELEFONO",
            "CELULAR",
            "DIRECCION",
            "CORREO",
            "EMAIL",
            "OBSERVACION",
            "RELATO",
        }
        for path in ROOT.rglob("*.csv"):
            if "DataLake" in path.parts:
                continue
            if not is_manifest_deliverable(path):
                continue
            header: list[str] = []
            for encoding in ("utf-8-sig", "latin-1"):
                try:
                    with path.open(encoding=encoding, newline="") as handle:
                        sample = handle.read(8192)
                        handle.seek(0)
                        try:
                            dialect = csv.Sniffer().sniff(sample, delimiters=",;\t|")
                        except csv.Error:
                            dialect = csv.excel
                        header = next(csv.reader(handle, dialect), [])
                    break
                except UnicodeDecodeError:
                    continue
            normalized = {
                re.sub(r"[^A-Z0-9]+", "_", field.upper()).strip("_")
                for field in header
            }
            self.assertTrue(
                forbidden_headers.isdisjoint(normalized),
                f"Encabezado potencialmente sensible en {path.relative_to(ROOT)}: "
                f"{sorted(forbidden_headers & normalized)}",
            )

    def test_no_cache_or_inspection_artifacts(self) -> None:
        forbidden = [
            path
            for path in ROOT.rglob("*")
            if path.name.endswith(".inspect.ndjson") or path.name == "__pycache__"
        ]
        self.assertEqual(forbidden, [])

    def test_dashboard_payload_avoids_direct_identifiers(self) -> None:
        payload = (APP / "datos.js").read_text(encoding="utf-8").casefold()
        for token in (
            "dni",
            "documento_identidad",
            "telefono_personal",
            "direccion_personal",
            "nombres_apellidos",
        ):
            self.assertNotIn(token, payload)

    def test_interface_has_all_navigation_targets(self) -> None:
        html = (APP / "index.html").read_text(encoding="utf-8")
        javascript = (APP / "app.js").read_text(encoding="utf-8")
        for view_id in (
            "panorama",
            "historico",
            "pronostico",
            "territorio",
            "escenarios",
            "consultor",
            "metodologia",
        ):
            self.assertRegex(html, rf'id=["\']{re.escape(view_id)}["\']')
        self.assertIn('src="peru_departamentos.js"', html)
        self.assertIn('src="consultor.js"', html)
        self.assertIn('id="territoryMap"', html)
        self.assertIn('data-view="panorama" aria-current="page"', html)
        self.assertIn('id="territoryMap" role="img" tabindex="-1"', html)
        self.assertIn('id="projectUpdate"', html)
        self.assertNotIn("10 de noviembre de 2026", html)
        self.assertIn("data.meta.generated_on", javascript)
        self.assertIn('"aria-pressed": String(name === exact)', javascript)
        self.assertIn('event.key === "Escape"', javascript)
        self.assertIn("const readSavedScenario", javascript)
        self.assertIn("const writeSavedScenario", javascript)
        self.assertNotIn(
            'JSON.parse(localStorage.getItem("cemcontigoScenario")',
            javascript,
        )

    def test_no_remote_runtime_dependency(self) -> None:
        html = (APP / "index.html").read_text(encoding="utf-8").casefold()
        self.assertNotIn("<script src=\"http", html)
        self.assertNotIn("<script src='http", html)


if __name__ == "__main__":
    unittest.main(verbosity=2)

