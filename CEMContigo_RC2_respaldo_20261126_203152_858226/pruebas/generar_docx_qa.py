"""Genera evidencia estructural y de renderizado de la guía Word."""

from __future__ import annotations

import hashlib
import json
import shutil
import subprocess
import tempfile
import zipfile
import xml.etree.ElementTree as ET
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo


ROOT = Path(__file__).resolve().parents[1]
GUIDE = ROOT / "guia" / "Guia_docente_CEMContigo.docx"
DELIVERY = ROOT / "00_ENTREGA_PRINCIPAL" / "Guia_docente_CEMContigo.docx"
OUTPUT = Path(__file__).with_name("docx_a11y.json")
CURRENT_INTERVALS = ("13 609", "16 302", "13 570", "15 556", "11 218", "15 310")
OBSOLETE_INTERVALS = ("14 354", "16 475", "13 962", "16 082", "12 662", "14 783")


def sha256(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def extract_text(root: ET.Element) -> str:
    return "".join(root.itertext())


def render_page_count() -> tuple[int | None, str]:
    if not shutil.which("soffice") or not shutil.which("pdfinfo"):
        return None, "No disponible: se requieren soffice y pdfinfo."
    with tempfile.TemporaryDirectory() as temporary:
        result = subprocess.run(
            [
                "soffice",
                "--headless",
                "--convert-to",
                "pdf",
                "--outdir",
                temporary,
                str(GUIDE),
            ],
            check=False,
            capture_output=True,
            text=True,
        )
        pdf = Path(temporary) / f"{GUIDE.stem}.pdf"
        if result.returncode != 0 or not pdf.is_file():
            return None, result.stderr.strip() or "LibreOffice no produjo el PDF."
        info = subprocess.run(
            ["pdfinfo", str(pdf)],
            check=False,
            capture_output=True,
            text=True,
        )
        for line in info.stdout.splitlines():
            if line.startswith("Pages:"):
                return int(line.split(":", 1)[1].strip()), "Renderizado con LibreOffice."
        return None, "pdfinfo no informó el número de páginas."


def main() -> None:
    with zipfile.ZipFile(GUIDE) as archive:
        document = ET.fromstring(archive.read("word/document.xml"))
        styles = archive.read("word/styles.xml").decode("utf-8")
        text = extract_text(document)

    doc_properties = [
        element
        for element in document.iter()
        if element.tag.endswith("}docPr")
    ]
    images_with_alt_text = sum(bool(item.attrib.get("descr")) for item in doc_properties)
    headings = sum(
        1
        for item in document.iter()
        if item.tag.endswith("}pStyle")
        and item.attrib.get("{http://schemas.openxmlformats.org/wordprocessingml/2006/main}val", "").startswith("Heading")
    )
    page_count, render_note = render_page_count()
    checks = {
        "copies_identical": sha256(GUIDE) == sha256(DELIVERY),
        "arial_style_present": "Arial" in styles,
        "all_images_have_alt_text": images_with_alt_text == len(doc_properties),
        "current_intervals_present": all(value in text for value in CURRENT_INTERVALS),
        "obsolete_intervals_absent": all(value not in text for value in OBSOLETE_INTERVALS),
        "outdated_visual_claim_absent": "También comprobé la vista de escritorio y móvil" not in text,
        "map_and_sql_documented": "mapa departamental offline" in text and "validaciones SQL" in text,
        "browser_validation_documented": "Chromium headless aprobó escritorio" in text,
        "visual_revalidation_pending_absent": "debe revalidarse en navegador" not in text,
    }
    findings = []
    if not all(checks.values()):
        findings.append({
            "severity": "high",
            "message": "Uno o más controles estructurales de la guía no aprobaron.",
        })
    result = {
        "generated_at": datetime.now(ZoneInfo("America/Lima")).isoformat(timespec="seconds"),
        "file": GUIDE.relative_to(ROOT).as_posix(),
        "delivery_copy": DELIVERY.relative_to(ROOT).as_posix(),
        "sha256": sha256(GUIDE),
        "delivery_sha256": sha256(DELIVERY),
        "counts": {
            "high": sum(item["severity"] == "high" for item in findings),
            "medium": 0,
            "low": 0,
        },
        "structure": {
            "headings": headings,
            "tables": sum(1 for item in document.iter() if item.tag.endswith("}tbl")),
            "images": len(doc_properties),
            "images_with_alt_text": images_with_alt_text,
        },
        "checks": checks,
        "render": {
            "pages": page_count,
            "note": render_note,
            "manual_reviewed_pages": [1, 4, 6, 7, 8, 9, 10],
            "manual_result": "Sin recortes ni páginas casi vacías en las vistas revisadas.",
        },
        "findings": findings,
        "limitations": [
            "La validación estructural no sustituye el comprobador de accesibilidad de Microsoft Word.",
            "La auditoría en Chromium no sustituye una prueba institucional con usuarios de planificación regional.",
        ],
    }
    OUTPUT.write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
