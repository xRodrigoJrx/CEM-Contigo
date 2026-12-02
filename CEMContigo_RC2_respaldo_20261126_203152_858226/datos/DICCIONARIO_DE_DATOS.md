# Diccionario de datos

## `cem_nacional_real_y_pronostico.csv`

| Campo | Descripción |
|---|---|
| `date` | Primer día del mes, usado como marca temporal. |
| `year`, `month`, `month_name` | Año, número y nombre del mes. |
| `cases` | Casos atendidos por los CEMF; reales o pronosticados según `status`. |
| `status` | `Definitivo`, `Preliminar`, `Pronóstico validado` (horizontes 1–3) o `Proyección exploratoria` (pasos posteriores). |
| `source` | Fuente o método que respalda el registro. |
| `lower80`, `upper80` | Límites del intervalo conformal solo para horizontes 1–3; vacíos para datos observados y proyecciones exploratorias posteriores. |

## `cem_departamento_anual_real_2020_2025.csv`

| Campo | Descripción |
|---|---|
| `year` | Año calendario. |
| `department` | Departamento político; Lima se consolida como una sola unidad y Callao se mantiene separado. |
| `cases` | Casos CEMF agregados del año. |
| `status` | Condición real del dato. |
| `source` | Fuente oficial. |

## `cem_departamento_pronostico_2026.csv`

| Campo | Descripción |
|---|---|
| `department`, `year` | Territorio y año proyectado. |
| `lag1` | Cierre real de 2025 usado como referencia. |
| `forecast_cases` | Escenario anual 2026 ajustado al total nacional. |
| `lower80`, `upper80` | Rango territorial orientativo (±15,55 %) recalibrado sobre residuos posteriores a la reconciliación; la muestra anual no permite garantizar cobertura. |
| `change_vs_2025` | Variación relativa frente a 2025. |
| `population` | Población proyectada por el INEI. |
| `rate_per_100k` | Casos proyectados por cada 100 000 habitantes. |
| `model`, `status`, `source` | Método, condición y trazabilidad. |

## `cem_departamento_mes_2025_agregado.csv`

Contiene `department`, `month`, `month_name`, `cases` y `source`. Se generó al agrupar la base 2025; no conserva filas individuales.

## `cem_composicion_2025_agregada.csv`

Contiene `dimension`, `category`, `cases`, `share` y `source`. Las categorías sirven para describir la composición general; no deben utilizarse para perfilar personas.

## `poblacion_departamento_2000_2026.csv`

Contiene `department`, `year`, `population` y `source`. La población se utiliza como denominador y no debe confundirse con usuarios del servicio.

## Archivos SIDPOL

`sidpol_nacional_mes_2018_2026.csv` y `sidpol_departamento_mes_2018_2026.csv` incluyen `reports` y la etiqueta `metric`. Representan hechos registrados por la PNP. Se mantienen separados de los casos CEMF.

## Archivos de evaluación

- `metricas_modelos.csv`: MAE, RMSE, WAPE, sMAPE, sesgo y pruebas específicas.
- `seleccion_peso_hibrido.csv`: comparación de once pesos de Ridge sobre 2023–2024; 2025 no participa en la selección.
- `reconciliacion_departamental_2025.csv`: comparación por departamento entre el total anual publicado y la suma mensual de microdatos agregados; conserva las discrepancias de fuente sin reasignarlas.
- `backtest_nacional.csv`: predicciones por origen y horizonte temporal.
- `backtest_departamental.csv`: evaluación anual por departamento y modelo.
- `backtest_departamental_reconciliado.csv`: evaluación del producto completo con total nacional pronosticado en cada origen, factor de reconciliación y errores crudos/ajustados.
- `auditoria_privacidad.csv`: conciliación de filas y confirmación de que no se exportaron microfilas.
- `dashboard_data.json`: conjunto agregado que alimenta la interfaz.

## Discrepancia territorial de 2025

El consolidado anual y el agregado construido desde `BD Registro de Casos - Año 2025 SDP.csv` coinciden nacionalmente en 169 536, pero difieren en Lima y Callao: el consolidado anual contiene Lima 44 262 y Callao 4 407; el microagregado contiene Lima 44 226 y Callao 4 443. Las diferencias (+36 y −36, respectivamente) se compensan. La inspección no aporta evidencia suficiente para reasignar centros o registros sin inventar una regla. Por ello, los cierres anuales y el escenario territorial usan el consolidado anual, mientras la vista mensual 2025 usa el microagregado; ambas procedencias se muestran en la interfaz y `reconciliacion_departamental_2025.csv` vigila futuras variaciones.

## Procedencia y ejemplos

- `fuentes_y_procedencia.csv`: catálogo auditable de cada fuente real, contextual o simulada.
- `ejemplo/serie_demo_2025_2026.csv`: extracto pequeño para practicar la lectura de datos reales y pronósticos.
- `ejemplo/territorios_demo_2026.csv`: ocho territorios para ejercicios comparativos sin cargar la tabla completa.

