"""Genera el informe académico verificable del Grupo 8 en Word."""

from __future__ import annotations

from pathlib import Path

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT
from docx.enum.section import WD_SECTION
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "documentacion" / "INFORME_FINAL_CEMCONTIGO_GRUPO8.docx"


def shade(cell, fill: str) -> None:
    properties = cell._tc.get_or_add_tcPr()
    element = OxmlElement("w:shd")
    element.set(qn("w:fill"), fill)
    properties.append(element)


def add_table(document: Document, headers: list[str], rows: list[list[object]]) -> None:
    table = document.add_table(rows=1, cols=len(headers))
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.style = "Table Grid"
    for cell, value in zip(table.rows[0].cells, headers):
        cell.text = value
        shade(cell, "54275E")
        for run in cell.paragraphs[0].runs:
            run.font.color.rgb = RGBColor(255, 255, 255)
            run.font.bold = True
    for row in rows:
        cells = table.add_row().cells
        for cell, value in zip(cells, row):
            cell.text = str(value)
            cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
    document.add_paragraph()


def add_bullets(document: Document, items: list[str]) -> None:
    for item in items:
        document.add_paragraph(item, style="List Bullet")


def add_picture(document: Document, filename: str, caption: str, width_cm: float = 16.2) -> None:
    path = ROOT / "capturas" / filename
    if path.is_file():
        paragraph = document.add_paragraph()
        paragraph.alignment = WD_ALIGN_PARAGRAPH.CENTER
        run = paragraph.add_run()
        run.add_picture(str(path), width=Cm(width_cm))
        drawing_properties = run._r.xpath(".//wp:docPr")
        if drawing_properties:
            drawing_properties[0].set("descr", caption)
        caption_paragraph = document.add_paragraph(caption)
        caption_paragraph.alignment = WD_ALIGN_PARAGRAPH.CENTER
        caption_paragraph.style = "Caption"


def main() -> None:
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    document = Document()
    section = document.sections[0]
    section.top_margin = Cm(2)
    section.bottom_margin = Cm(2)
    section.left_margin = Cm(2.2)
    section.right_margin = Cm(2.2)

    styles = document.styles
    styles["Normal"].font.name = "Aptos"
    styles["Normal"].font.size = Pt(10.5)
    styles["Title"].font.name = "Aptos Display"
    styles["Title"].font.color.rgb = RGBColor(84, 39, 94)
    for name in ("Heading 1", "Heading 2"):
        styles[name].font.name = "Aptos Display"
        styles[name].font.color.rgb = RGBColor(84, 39, 94)

    title = document.add_paragraph(style="Title")
    title.alignment = WD_ALIGN_PARAGRAPH.CENTER
    title.add_run("CEMContigo RC2")
    subtitle = document.add_paragraph()
    subtitle.alignment = WD_ALIGN_PARAGRAPH.CENTER
    subtitle.add_run("Analítica predictiva para apoyar la planificación de la atención en los CEMF del Perú\n").bold = True
    subtitle.add_run("Informe final del Grupo 8 — Samsung Innovation Campus 2026")
    document.add_paragraph()
    add_picture(document, "dashboard_escritorio.png", "Figura 1. Panorama principal de CEMContigo RC2.")
    note = document.add_paragraph("Versión interna completa. Contiene fuentes originales en DataLake y no debe publicarse en repositorios abiertos.")
    note.alignment = WD_ALIGN_PARAGRAPH.CENTER
    note.runs[0].italic = True
    document.add_page_break()

    document.add_heading("1. Resumen ejecutivo", level=1)
    document.add_paragraph(
        "CEMContigo transforma fuentes administrativas oficiales en agregados auditables, pronósticos temporales y una interfaz local para explorar la demanda registrada por los Centros Emergencia Mujer y Familia (CEMF). RC2 corrige consultas que antes podían usar un período distinto al solicitado, integra las seis fuentes originales, valida el procedimiento territorial reconciliado y separa los horizontes con incertidumbre evaluada de las proyecciones exploratorias."
    )
    document.add_paragraph(
        "El modelo nacional seleccionado combina 40 % Ridge y 60 % ensamble estacional. Obtuvo WAPE 3,43 % en la prueba de 2025 y 5,73 % en el seguimiento enero–setiembre de 2026. El baseline territorial de promedio de dos años obtuvo WAPE 4,45 % en 2025 sin ajuste y 4,55 % después de reconciliar con un total nacional pronosticado desde el origen temporal. El ajuste aporta coherencia jerárquica, pero no mejora la precisión; esta limitación se muestra de forma explícita."
    )

    document.add_heading("2. Problemática y justificación", level=1)
    document.add_paragraph(
        "La planificación de servicios requiere anticipar volúmenes de atención sin confundirlos con prevalencia, denuncias policiales ni riesgo individual. Las fuentes disponibles tienen periodicidades y taxonomías diferentes. CEMContigo responde a esta dificultad con un proceso reproducible que conserva la procedencia, separa indicadores y evita que un modelo generativo calcule cifras libremente."
    )

    document.add_heading("3. Objetivos", level=1)
    add_bullets(document, [
        "Consolidar series reales de atenciones CEMF y contexto SIDPOL sin mezclarlas.",
        "Estimar demanda nacional mensual y escenarios territoriales anuales con validación temporal.",
        "Ofrecer consultas deterministas que respeten período, territorio e indicador.",
        "Comunicar incertidumbre, fuentes y limitaciones en una interfaz accesible y offline.",
        "Dejar preparada, pero desactivada, una futura capa generativa protegida por un backend.",
    ])

    document.add_heading("4. Fuentes de información", level=1)
    add_table(document, ["Fuente", "Uso", "Control principal"], [
        ["Warmi Ñan / MIMP — histórico CEMF", "Serie nacional y cierres territoriales", "Separación de reales y pronósticos"],
        ["Registro de casos 2025", "Agregados mensuales departamentales", "169 536 fechas válidas con %m/%d/%Y"],
        ["SIDPOL — MININTER/PNP", "Contexto policial", "Indicador separado de atenciones CEMF"],
        ["INEI", "Población departamental", "Denominador de tasas, no usuarios del servicio"],
        ["UBIGEO / geometrías", "Correspondencias y mapa offline", "25 territorios y códigos verificados"],
    ])
    document.add_paragraph("El DataLake conserva seis archivos originales con tamaños y SHA-256 registrados. Ninguna fuente original se modifica durante el pipeline.")

    document.add_heading("5. Arquitectura de la solución", level=1)
    document.add_paragraph(
        "La arquitectura separa DataLake, preparación Python, derivados agregados, modelos serializados, aplicación web, servicios futuros de IA y pruebas. El frontend no accede al DataLake: consume `aplicacion/datos.js`, que contiene únicamente agregados. El pipeline puede reconstruirse desde la carpeta extraída sin rutas externas."
    )
    add_picture(document, "flujo_cemcontigo.png", "Figura 2. Flujo general de datos, modelos y aplicación.")

    document.add_heading("6. Ingeniería de datos", level=1)
    add_bullets(document, [
        "Normalización de nombres y códigos de 25 territorios.",
        "Parseo explícito de 169 536 fechas y detención ante valores inválidos.",
        "Agregación mensual, anual y por composición sin exportar microfilas al navegador.",
        "Conciliación nacional y conservación de discrepancias territoriales entre fuentes.",
        "Verificación SQL independiente sobre CSV agregados.",
    ])

    document.add_heading("7. Metodología de Machine Learning", level=1)
    document.add_paragraph(
        "El modelo nacional compara Ridge con rezagos, ensamble estacional y combinaciones híbridas. El peso se selecciona en 2023–2024; 2025 se reserva como evaluación posterior y 2026 como seguimiento. El modelo territorial compara naive, promedio de dos años, Ridge y Extra Trees; se conserva el promedio de dos años porque gana en el período de selección."
    )
    add_table(document, ["Modelo nacional", "WAPE desarrollo", "WAPE 2025", "WAPE global"], [
        ["Híbrido 40 % Ridge + 60 % estacional", "6,25 %", "3,43 %", "5,30 %"],
        ["Ensamble estacional", "7,00 %", "4,01 %", "5,99 %"],
        ["Ridge con rezagos", "7,01 %", "4,14 %", "6,05 %"],
    ])

    document.add_heading("8. Validación territorial completa", level=1)
    document.add_paragraph(
        "Para cada año 2023–2025, RC2 pronostica doce meses nacionales desde diciembre previo y usa ese total pronosticado para reconciliar los resultados departamentales. No emplea el total nacional real futuro."
    )
    add_table(document, ["Procedimiento", "WAPE 2023–2025", "MAE", "WAPE 2025"], [
        ["Promedio de dos años sin ajuste", "5,74 %", "385,87", "4,45 %"],
        ["Sistema completo reconciliado", "7,56 %", "508,40", "4,55 %"],
    ])
    document.add_paragraph("La reconciliación se mantiene para que los departamentos sumen el total nacional, no por una supuesta mejora de precisión. El rango ±15,55 % se describe como orientativo debido a tres orígenes anuales.")

    document.add_heading("9. Incertidumbre y horizontes", level=1)
    document.add_paragraph(
        "Los intervalos nacionales se calibraron por horizonte y solo acompañan octubre–diciembre de 2026. Las proyecciones de 2027 se muestran en ocre, sin límites inferior/superior ni afirmación de cobertura. En 2025 la cobertura fue 12 de 12 sobre una muestra pequeña; en el seguimiento 2026 fue 8 de 9."
    )
    add_picture(document, "pronostico_escritorio.png", "Figura 3. Pronóstico nacional con horizontes validados y tramo exploratorio diferenciado.")

    document.add_heading("10. Discrepancia Lima y Callao", level=1)
    add_table(document, ["Territorio", "Consolidado anual", "Microagregado", "Diferencia"], [
        ["Lima", "44 262", "44 226", "+36"],
        ["Callao", "4 407", "4 443", "−36"],
    ])
    document.add_paragraph(
        "Las diferencias se compensan en el total nacional. La evidencia disponible no permite identificar con certeza una regla de reasignación entre centros y territorios. RC2 no altera los registros: usa el consolidado anual para cierres y escenarios, el microagregado para la vista mensual, y muestra una nota contextual."
    )

    document.add_heading("11. Aplicación y funcionalidades", level=1)
    add_bullets(document, [
        "Panorama ejecutivo con fuente y naturaleza de cada cifra.",
        "Histórico mensual nacional y departamental 2025.",
        "Pronóstico nacional con separación real, validado y exploratorio.",
        "Mapa SVG offline de 25 territorios, teclado, búsqueda y tabla.",
        "Simulador de capacidad identificado como supuesto, no recomendación.",
        "Consultor local con comparaciones, tendencias, rankings, CEMF/SIDPOL y privacidad.",
    ])
    add_picture(document, "territorio_escritorio.png", "Figura 4. Vista territorial reconciliada y mapa offline.")

    document.add_heading("12. Consultor y futura IA generativa", level=1)
    document.add_paragraph(
        "El consultor procesa normalización, intención, territorios, años, meses, operación, disponibilidad y respuesta. Sus 20 pruebas incluyen los cuatro fallos de RC1 y comprueban que no sustituya períodos. La capa generativa futura está desactivada; un proveedor mock valida el contrato y rechaza campos personales. Las credenciales permanecerán en un backend local y solo se enviarán agregados mínimos."
    )

    document.add_heading("13. Calidad, accesibilidad y reproducibilidad", level=1)
    document.add_paragraph(
        "La solución incorpora pruebas unitarias, integración completa, SQL, consistencia de archivos, privacidad, estructura, contraste, navegador y ZIP. Chromium verifica escritorio 1440×1000 y móvil 390×844. No se afirma validación en Safari/iOS ni cumplimiento integral WCAG AA; los controles cubren contraste seleccionado, foco, teclado, etiquetas, semántica y desbordamiento."
    )
    document.add_paragraph("La evidencia visual móvil se conserva en capturas/dashboard_movil.png y capturas/territorio_movil.png.", style="Caption")

    document.add_heading("14. Resultados", level=1)
    add_table(document, ["Indicador", "Resultado"], [
        ["Casos CEMF 2025", "169 536"],
        ["Observado enero–setiembre 2026", "136 604"],
        ["Cierre central 2026", "179 387"],
        ["WAPE nacional prueba 2025", "3,43 %"],
        ["WAPE nacional seguimiento 2026", "5,73 %"],
        ["WAPE territorial reconciliado 2025", "4,55 %"],
        ["Territorios", "25"],
    ])

    document.add_heading("15. Limitaciones", level=1)
    add_bullets(document, [
        "Los registros administrativos miden demanda atendida y están sujetos a cambios de acceso, oferta y registro.",
        "La validación territorial anual contiene pocos orígenes y no respalda garantías operativas.",
        "La extensión 2027 es exploratoria y carece de intervalos validados.",
        "No existen datos oficiales de dotación y productividad para convertir escenarios en decisiones de contratación.",
        "La geometría del mapa se atribuye a límites publicados en 2007 y requiere confirmar vigencia/licencia para un despliegue institucional.",
        "La IA generativa no está activada en RC2."
    ])

    document.add_heading("16. Conclusiones y recomendaciones", level=1)
    document.add_paragraph(
        "CEMContigo RC2 constituye un prototipo académico reproducible y trazable. Su principal mejora no es una nueva cifra puntual, sino una consulta más confiable, una evaluación territorial que mide el producto final, una comunicación honesta de incertidumbre y un paquete privado autocontenido."
    )
    add_bullets(document, [
        "Actualizar el seguimiento al publicarse nuevos meses sin reutilizar repetidamente el holdout como selección.",
        "Validar taxonomía Lima/Callao con documentación institucional antes de reasignar registros.",
        "Confirmar rúbrica Samsung antes de atribuir cumplimiento formal.",
        "Antes de activar IA generativa, revisar proveedor, costos, privacidad, retención y pruebas de fundamentación.",
        "Generar una distribución pública separada que excluya el DataLake sensible."
    ])

    document.add_page_break()
    document.add_heading("17. Referencias y evidencia", level=1)
    add_bullets(document, [
        "Warmi Ñan / MIMP, portal estadístico y banco de datos.",
        "MININTER / PNP, datos abiertos SIDPOL.",
        "INEI, estimaciones y proyecciones de población.",
        "EVALUACION_MODELOS.md, DICCIONARIO_DE_DATOS.md e INTEGRACION_IA_GENERATIVA.md.",
        "pruebas/RESULTADOS_PRUEBAS.md y AUDITORIA_FINAL_RC2.md."
    ])

    footer = document.sections[0].footer.paragraphs[0]
    footer.alignment = WD_ALIGN_PARAGRAPH.CENTER
    footer.add_run("CEMContigo RC2 — Grupo 8 — Samsung Innovation Campus 2026")
    document.core_properties.title = "Informe final CEMContigo RC2 — Grupo 8"
    document.core_properties.subject = "Analítica predictiva y planificación de atención CEMF"
    document.core_properties.author = "Grupo 8"
    document.save(OUTPUT)
    print(f"Informe generado: {OUTPUT}")


if __name__ == "__main__":
    main()
