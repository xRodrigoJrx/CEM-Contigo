# Revisión de requisitos

| Requisito | Estado | Evidencia |
|---|---|---|
| Crear una carpeta independiente para el proyecto | Cumplido | Esta carpeta contiene el proyecto completo bajo una sola raíz. |
| Utilizar datos reales | Cumplido | Warmi Ñan/MIMP, INEI y MININTER/PNP; fuentes documentadas en `originales/README_FUENTES.md`. |
| Simular únicamente lo que no está disponible | Cumplido | Solo la capacidad operativa se simula; la interfaz la rotula de forma permanente. |
| Aplicar inteligencia artificial y ciencia de datos | Cumplido | Modelo híbrido nacional, backtesting temporal, intervalos y proyección territorial. |
| Incluir los modelos correspondientes | Cumplido | Archivos `.joblib`, métricas, ficha y script reproducible en `modelo/` y `preparacion/`. |
| Crear una interfaz dinámica y atractiva | Cumplido | Aplicación responsive con gráficos, mapa offline, filtros, escenarios y consultor trazable; Chromium aprobó escritorio, móvil e interacciones sin errores de consola. |
| Aplicar una paleta de colores variada | Cumplido | Índigo, magenta, ciruela, turquesa y ámbar. Trece combinaciones principales superan WCAG AA y las capturas actuales se revisaron en ambos tamaños. |
| Preparar un Word humanizado en voz docente | Cumplido | `guia/Guia_docente_CEMContigo.docx`. |
| Usar Arial y formatos claros en el Word | Cumplido | Tipografía y tablas revisadas mediante renderizado visual. |
| Preparar un Excel de resultados | Cumplido | `datos/Resumen_CEMContigo.xlsx`. |
| Preparar un correo breve | Cumplido | `guia/Correo_para_estudiantes.md` y versión incluida en el Word. |
| Proteger información sensible | Cumplido | No se entrega el microdato de 169 536 filas; solo agregados. |
| Entregar una carpeta lista para comprimir y subir | Cumplido | Estructura autocontenida, manifiesto, pruebas automáticas, auditoría en Chromium y empaquetador con verificación interna. |

## Observaciones para la evaluación

El prototipo demuestra el ciclo completo de un proyecto de datos: revisión de fuentes, preparación, auditoría, modelado, validación, comunicación y diseño de una interfaz. No pretende afirmar que el sistema ya está desplegado en una institución ni que asigna personal en tiempo real. Esas etapas requieren datos operativos, validación con especialistas, gobierno de datos, seguridad y una prueba piloto.

