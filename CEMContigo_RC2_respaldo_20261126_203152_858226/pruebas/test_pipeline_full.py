from __future__ import annotations

import csv
import hashlib
import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


class FullPipelineIntegrationTests(unittest.TestCase):
    def test_full_pipeline_rebuilds_validated_outputs(self) -> None:
        raw_dir = ROOT / "DataLake"
        for name in (
            "2.1.1 BdD_CEM_Casos_9.csv",
            "4.1.1.xlsx",
            "UBIGEO 2022_1891 distritos (1).xlsx",
            "proy_03_4.xlsx",
        ):
            raw_digest = hashlib.sha256((raw_dir / name).read_bytes()).hexdigest()
            packaged_digest = hashlib.sha256(
                (ROOT / "originales" / name).read_bytes()
            ).hexdigest()
            self.assertEqual(raw_digest, packaged_digest, name)

        with tempfile.TemporaryDirectory() as temporary:
            base = Path(temporary)
            processed = base / "processed"
            models = base / "models"
            result = subprocess.run(
                [
                    sys.executable,
                    str(ROOT / "preparacion" / "pipeline_completo_referencia.py"),
                    "--raw-dir",
                    str(raw_dir),
                    "--processed-dir",
                    str(processed),
                    "--models-dir",
                    str(models),
                ],
                cwd=ROOT,
                check=False,
                capture_output=True,
                text=True,
                timeout=120,
            )
            self.assertEqual(result.returncode, 0, result.stderr)

            date_audit = json.loads(
                (processed / "auditoria_fechas_2025.json").read_text(encoding="utf-8")
            )
            self.assertEqual(date_audit["raw_rows"], 169_536)
            self.assertEqual(date_audit["valid_dates"], 169_536)
            self.assertEqual(date_audit["invalid_dates"], 0)
            self.assertEqual(date_audit["months"], list(range(1, 13)))

            dashboard = json.loads(
                (processed / "dashboard_data.json").read_text(encoding="utf-8")
            )
            self.assertEqual(dashboard["kpis"]["cases_2025"], 169_536)
            self.assertEqual(dashboard["kpis"]["estimated_2026"], 179_387)
            self.assertEqual(
                dashboard["national_summary"]["selected_model"],
                "Híbrido 40 % Ridge + 60 % estacional",
            )
            self.assertEqual(
                dashboard["department_summary"]["selected_model"],
                "Promedio 2 años",
            )
            self.assertGreaterEqual(
                dashboard["national_summary"]["interval_holdout_2025_coverage"],
                0.8,
            )

            with (processed / "reconciliacion_departamental_2025.csv").open(
                encoding="utf-8-sig", newline=""
            ) as handle:
                reconciliation = list(csv.DictReader(handle))
            self.assertEqual(sum(int(row["difference"]) for row in reconciliation), 0)
            self.assertEqual(
                sum(int(row["difference"]) != 0 for row in reconciliation),
                2,
            )

            self.assertTrue((models / "modelo_nacional.joblib").is_file())
            self.assertTrue((models / "modelo_departamental.joblib").is_file())
            self.assertTrue((models / "resumen_modelos.json").is_file())


if __name__ == "__main__":
    unittest.main()
