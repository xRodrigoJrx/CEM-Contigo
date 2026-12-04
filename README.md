# CEMContigo

Prototipo académico para **analizar los casos atendidos por los Centros Emergencia Mujer y Familia (CEMF) en el Perú**, pronosticar el volumen nacional de atenciones y explorar escenarios territoriales y de capacidad.

**Python · pandas · scikit-learn · SQLite · JavaScript · Matplotlib · Groq**

## Qué puedes explorar

| Módulo | Qué muestra |
| --- | --- |
| **Panorama e histórico** | Atenciones registradas, evolución mensual y comparaciones por territorio. |
| **Pronóstico nacional** | Proyección mensual de corto plazo, comparación de modelos e intervalos para los horizontes evaluados. |
| **Territorio** | Mapa interactivo y escenario anual de cierre para los 25 ámbitos territoriales. |
| **Escenarios** | Simulador de capacidad con supuestos editables y escenarios exploratorios hasta 2030. |
| **Asistente inteligente** | Consultas en lenguaje natural sobre datos agregados, con gráficos y descargas para revisar los resultados. |

## Datos y alcance

Los casos atendidos provienen de **Warmi Ñan / MIMP**. El [catálogo de fuentes][fuentes] también documenta las proyecciones de población del **INEI** y las denuncias registradas en **SIDPOL / PNP**, que se presentan como un indicador de contexto independiente.

La aplicación utiliza datos agregados. Los casos atendidos representan el volumen registrado por el servicio. El simulador de capacidad permite explorar supuestos de planificación sobre recursos y productividad. La base detallada se reserva para el flujo privado de preparación.

## Modelos y resultados

El pronóstico mensual nacional combina **40 % de una regresión Ridge con rezagos** y **60 % de un ensamble estacional**. El peso se seleccionó mediante validación temporal en 2023–2024. El año 2025 se reservó para evaluar el modelo seleccionado.

| Indicador | Resultado |
| --- | ---: |
| WAPE nacional del híbrido en la prueba de 2025 | **3,43 %** |
| Casos atendidos en 2025, cierre definitivo | **169 536** |
| Casos registrados de enero a octubre de 2026, corte preliminar | **152 930** |
| Cierre estimado de 2026 con el corte de octubre | **181 044** |

El cierre estimado de 2026 suma el volumen observado al corte y **28 114 casos pronosticados para noviembre y diciembre**. La proyección territorial combina lo observado en cada ámbito con un reparto de los meses pendientes según participaciones históricas.

Los [escenarios hasta 2030][escenarios] son exploratorios. Su banda muestra el rango entre modelos. El [informe de evaluación][evaluacion] documenta la prueba temporal y los resultados del corte anterior. Para el cierre actualizado, consulta la [serie mensual][serie] y el [archivo territorial][territorial].

## Asistente inteligente y Groq

El [servidor local en Python][consultor] procesa consultas sobre territorios, periodos, gráficos y modelos. Utiliza las series agregadas para generar respuestas, visualizaciones y archivos descargables.

Con **Groq** activado, el asistente puede interpretar la pregunta, seleccionar qué datos o resultados del modelo analizar y sugerir una visualización. El servidor valida el plan de consulta y construye la respuesta con las cifras disponibles. Los modelos de pronóstico se entrenan en Python.

## Ejecutar la demo

Desde la carpeta `CEMContigo_RC2_respaldo_20261126_203152_858226/`, en un entorno virtual de Python:

```bash
python -m pip install matplotlib
python -X utf8 servicios/consultor_python.py
```

Abre **http://127.0.0.1:8766/**. Puedes probar la consulta *¿Cuántos casos se atendieron en 2025?* con el modo local.

Para usar Groq, instala el paquete `groq`, configura `GROQ_API_KEY` en el entorno del servidor, reinícialo y pulsa **Activar asistente**.

## Reproducibilidad y documentación

| Recurso | Contenido |
| --- | --- |
| [Preparación y entrenamiento][preparacion] | Flujo de preparación, entrenamiento y publicación de agregados. |
| [Demostración de Ridge][demo] | Entrenamiento, evaluación y pronóstico de ejemplo con los agregados incluidos. |
| [Diccionario de datos][diccionario] | Variables, estados de la serie y trazabilidad de las fuentes. |
| [Documentación técnica de RC2][rc2] | Diseño, metodología y evidencia del corte inicial. |

[fuentes]: CEMContigo_RC2_respaldo_20261126_203152_858226/datos/fuentes_y_procedencia.csv
[escenarios]: CEMContigo_RC2_respaldo_20261126_203152_858226/aplicacion/escenarios_2030/index.html
[evaluacion]: CEMContigo_RC2_respaldo_20261126_203152_858226/EVALUACION_MODELOS.md
[serie]: CEMContigo_RC2_respaldo_20261126_203152_858226/datos/cem_nacional_real_y_pronostico.csv
[territorial]: CEMContigo_RC2_respaldo_20261126_203152_858226/datos/cem_departamento_pronostico_2026.csv
[consultor]: CEMContigo_RC2_respaldo_20261126_203152_858226/servicios/consultor_python.py
[preparacion]: CEMContigo_RC2_respaldo_20261126_203152_858226/preparacion/README.md
[demo]: CEMContigo_RC2_respaldo_20261126_203152_858226/preparacion/preparar_y_entrenar.py
[diccionario]: CEMContigo_RC2_respaldo_20261126_203152_858226/datos/DICCIONARIO_DE_DATOS.md
[rc2]: CEMContigo_RC2_respaldo_20261126_203152_858226/README.md
