"""Actualiza cifras y afirmaciones de la guía Word sin reconstruir su diseño."""

from __future__ import annotations

import shutil
import tempfile
import zipfile
from pathlib import Path

from docx import Document
from docx.shared import Pt


ROOT = Path(__file__).resolve().parents[1]
GUIDE = ROOT / "guia" / "Guia_docente_CEMContigo.docx"
DELIVERY_GUIDE = ROOT / "00_ENTREGA_PRINCIPAL" / "Guia_docente_CEMContigo.docx"
MEDIA_REPLACEMENTS = {
    "word/media/image2.png": ROOT / "capturas" / "dashboard_escritorio.png",
    "word/media/image3.png": ROOT / "capturas" / "pronostico_escritorio.png",
}

REPLACEMENTS = {
    "Versión académica 2026   Fecha de corte 30 de setiembre de 2026":
        "Versión académica actualizada 2026   Corte de datos 30 de setiembre de 2026",
    "Añadí una hoja de cálculo, una ficha de modelo, scripts reproducibles y verificaciones de consistencia.":
        "Añadí una hoja de cálculo sincronizada, una ficha de modelo, validaciones SQL, scripts reproducibles y 32 pruebas automáticas.",
    "31 pruebas automáticas": "32 pruebas automáticas",
    "Utilicé 12 orígenes trimestrales entre 2023 y 2025. En cada origen, el modelo solo vio los meses anteriores y estimó los tres siguientes. Así se reprodujo la forma en que operaría una predicción real. Además, reservé 2025 como prueba independiente: allí el WAPE fue 3,43 %, el RMSE fue cercano a 600 casos y el sesgo fue de menos 0,21 %.":
        "Utilicé 2023 y 2024 para seleccionar el peso del híbrido entre once combinaciones y reservé 2025 para la evaluación posterior. En cada origen, el modelo solo vio meses anteriores y estimó los tres siguientes. El peso 40/60 obtuvo un WAPE de 6,25 % en desarrollo y 3,43 % en la prueba de 2025, con un RMSE cercano a 600 casos.",
    "Los intervalos del 80 % se obtuvieron de los residuos observados en esa validación. Deben leerse como un rango plausible, no como una garantía. Si la política de registro, la cobertura o la cantidad de centros cambia, el error también puede cambiar.":
        "Los intervalos nacionales solo se publican para los pasos 1-3. Cubrieron 91,7 % en calibración y 12 de 12 predicciones de 2025, sobre una muestra pequeña. Los puntos de 2027 son exploratorios y no muestran bandas con cobertura declarada.",
    "Los intervalos usan cuantiles conformales de residuos absolutos por horizonte, con objetivo de cobertura de 80 %. Cubrieron 91,7 % en la calibración completa y 12 de 12 predicciones de 2025 al calibrar con 2023-2024. La muestra es pequeña: el rango comunica incertidumbre, no garantiza cobertura futura.":
        "Los intervalos nacionales solo se publican para los pasos 1-3. Cubrieron 91,7 % en calibración y 12 de 12 predicciones de 2025, sobre una muestra pequeña. Los puntos de 2027 son exploratorios y no muestran bandas con cobertura declarada.",
    "Límite inferior 80 %": "Límite inferior (objetivo 80 %)",
    "Límite superior 80 %": "Límite superior (objetivo 80 %)",
    "14 354": "13 609",
    "16 475": "16 302",
    "13 962": "13 570",
    "16 082": "15 556",
    "12 662": "11 218",
    "14 783": "15 310",
    "Para los departamentos utilicé el promedio de los dos años anteriores, ajustado para que la suma territorial coincida con el total nacional de 2026. Esta línea base obtuvo un WAPE de 5,74 % y superó a Ridge y Extra Trees en la validación anual. Por eso la versión actual presenta un escenario anual por departamento y no finge disponer de un pronóstico mensual territorial que los datos todavía no sostienen.":
        "Para los departamentos utilicé el promedio de dos años. El WAPE de prueba 2025 es 4,45 % sin ajuste y 4,55 % para el sistema completo reconciliado. El ajuste asegura coherencia nacional, no mayor precisión. El rango territorial ±15,55 % es orientativo.",
    "Para los departamentos utilicé el promedio de los dos años anteriores, seleccionado con 2023-2024 y evaluado después en 2025. Obtuvo WAPE de 6,39 % en desarrollo, 4,45 % en 2025 y 5,74 % global. Solo existe una anualidad mensual territorial CEMF, por lo que la versión mantiene un escenario anual y no presenta un pronóstico mensual sin evidencia suficiente.":
        "Para los departamentos utilicé el promedio de dos años. El WAPE de prueba 2025 es 4,45 % sin ajuste y 4,55 % para el sistema completo reconciliado. El ajuste asegura coherencia nacional, no mayor precisión. El rango territorial ±15,55 % es orientativo.",
    "La interfaz funciona de manera local y organiza la información en recorridos breves. Utilicé una paleta con índigo, magenta, turquesa y ámbar para diferenciar estados sin depender de un solo color. También comprobé la vista de escritorio y móvil, la navegación lateral, los filtros y el simulador.":
        "La interfaz funciona de manera local e incorpora gráficos, filtros, un mapa departamental offline, simulador y consultor estructurado. Chromium headless aprobó escritorio de 1440 por 1000 y móvil de 390 por 844, los siete módulos, mapa, simulador, consultor, descarga CSV y cero desbordamiento o errores de consola.",
    "La interfaz funciona de manera local e incorpora gráficos, filtros, un mapa departamental offline, simulador y consultor estructurado. La auditoría estática actual aprobó identificadores, etiquetas, botones, archivos y navegación; la vista de escritorio y móvil debe revalidarse en navegador antes de la entrega definitiva.":
        "La interfaz funciona de manera local e incorpora gráficos, filtros, un mapa departamental offline, simulador y consultor estructurado. Chromium headless aprobó escritorio de 1440 por 1000 y móvil de 390 por 844, los siete módulos, mapa, simulador, consultor, descarga CSV y cero desbordamiento o errores de consola.",
    "Totales, tasas y comparación departamental": "Mapa, totales, tasas y comparación departamental",
    "Dashboard local responsive": "Dashboard local con mapa y consultor estructurado",
    "Probar con usuarios de planificación regional": "Realizar una prueba con usuarios de planificación regional",
    "Revalidar vista móvil y probar con usuarios de planificación regional":
        "Realizar una prueba con usuarios de planificación regional",
}


def all_paragraphs(document: Document):
    yield from document.paragraphs
    for table in document.tables:
        for row in table.rows:
            for cell in row.cells:
                yield from cell.paragraphs
    for section in document.sections:
        yield from section.header.paragraphs
        yield from section.footer.paragraphs


def replace_in_paragraph(paragraph, old: str, new: str) -> int:
    replacements = 0
    for run in paragraph.runs:
        if old in run.text:
            run.text = run.text.replace(old, new)
            replacements += 1
    return replacements


def replace_media(document_path: Path) -> None:
    with tempfile.NamedTemporaryFile(
        dir=document_path.parent,
        suffix=".docx",
        delete=False,
    ) as handle:
        temporary = Path(handle.name)
    found: set[str] = set()
    try:
        with zipfile.ZipFile(document_path) as source, zipfile.ZipFile(temporary, "w") as target:
            for info in source.infolist():
                replacement = MEDIA_REPLACEMENTS.get(info.filename)
                if replacement:
                    data = replacement.read_bytes()
                    found.add(info.filename)
                else:
                    data = source.read(info.filename)
                target.writestr(info, data)
        missing = set(MEDIA_REPLACEMENTS) - found
        if missing:
            raise ValueError(f"No se encontraron imágenes esperadas en el Word: {sorted(missing)}")
        temporary.replace(document_path)
    finally:
        temporary.unlink(missing_ok=True)


def update() -> None:
    document = Document(GUIDE)
    counts = {old: 0 for old in REPLACEMENTS}
    for paragraph in all_paragraphs(document):
        for old, new in REPLACEMENTS.items():
            counts[old] += replace_in_paragraph(paragraph, old, new)

    updated_text = "\n".join(paragraph.text for paragraph in all_paragraphs(document))
    missing = [
        old
        for old, count in counts.items()
        if count == 0 and REPLACEMENTS[old] not in updated_text
    ]
    if missing:
        raise ValueError(f"No se encontraron textos esperados en la guía: {missing}")

    source_added = False
    for paragraph in all_paragraphs(document):
        # Esta referencia es un hipervínculo y python-docx no la expone como run.
        if "Límites departamentales INEI/MINAM/GEOIDEP" in paragraph.text:
            source_added = True
            break
        if paragraph.text.strip() == "Datos abiertos de violencia registrada por la PNP":
            paragraph.add_run("\nLímites departamentales INEI/MINAM/GEOIDEP")
            source_added = True
            break
    if not source_added:
        raise ValueError("No se encontró la referencia de datos PNP")

    # Compacta la lista para evitar una página casi vacía antes de las preguntas.
    for paragraph in document.paragraphs:
        if paragraph.text.startswith(tuple(f"{number}. " for number in range(1, 7))):
            paragraph.paragraph_format.space_before = Pt(0)
            paragraph.paragraph_format.space_after = Pt(3)

    for table in document.tables:
        for row in table.rows:
            first = row.cells[0].text.strip()
            if first == "Territorios" and len(row.cells) >= 4:
                row.cells[3].paragraphs[0].runs[0].text = "Limitado por evidencia"
            if first == "Interfaz" and len(row.cells) >= 4:
                row.cells[3].paragraphs[0].runs[0].text = "Validada"

    document.save(GUIDE)
    replace_media(GUIDE)
    shutil.copy2(GUIDE, DELIVERY_GUIDE)
    print(f"Guía actualizada: {GUIDE}")
    print(f"Copia de entrega actualizada: {DELIVERY_GUIDE}")


if __name__ == "__main__":
    update()
