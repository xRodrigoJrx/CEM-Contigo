# Auditoría técnica de CEMContigo

## Hallazgo crítico: fechas 2025

La fuente `BD Registro de Casos - Año 2025 SDP.csv` contiene 169 536 registros y 365 fechas distintas con orden mes/día/año. El pipeline recibido usaba `pd.to_datetime(..., dayfirst=True)`, incompatible con la fuente.

Efectos comprobados:

- 100 371 registros quedaban sin mes.
- 62 752 registros adicionales cambiaban de fecha aunque ambos parsers produjeran un valor.
- El derivado territorial-mensual contenía 25 filas con mes nulo y solo 69 165 casos asignados a meses válidos.

## Causa

La inferencia de formato se delegó a un parser configurado para día/mes/año, mientras la fuente utiliza mes/día/año. No existían aserciones sobre número de fechas válidas, cobertura de meses o conciliación del agregado.

## Corrección

- Parser estricto `%m/%d/%Y`.
- Error inmediato ante fechas inválidas o años inesperados.
- Validación de los doce meses.
- Validación de mapeo territorial completo.
- Conciliación del total departamento-mes contra las filas válidas.
- Evidencia persistida en `datos/auditoria_fechas_2025.json`.
- Pruebas de regresión con casos ambiguos y con la fuente completa cuando está disponible localmente.

## Reproducibilidad

El pipeline ya no depende de una ubicación rígida. Las rutas de fuentes, procesados y modelos son parámetros de línea de comandos. `--publish` actualiza únicamente derivados agregados y modelos; la fuente sensible permanece en el DataLake y fuera del historial Git.

## Hallazgos de empaquetado

- El proyecto recibido no incluía repositorio Git.
- El manifiesto no registraba dos archivos de entrega principal.
- La suite creaba `__pycache__` y luego lo trataba como un artefacto prohibido.
- Las versiones mínimas de varias dependencias eran superiores a las instaladas, aunque el pipeline funcionaba con las versiones presentes. Se ajustaron a mínimos comprobados.

## Hallazgo de intervalos

El intervalo nacional recibido aplicaba cuantiles globales de residuos a todos los horizontes. Sobre el backtest daba 77,8 % de cobertura total, pero únicamente 50 % a tres meses. Además, la documentación no separaba con suficiente claridad el período de selección del peso y la evaluación posterior.

Se reservó 2023–2024 para seleccionar el peso del híbrido y 2025 para probarlo. El peso 40/60 fue el mejor en desarrollo y en prueba. Los límites se recalibraron con cuantiles conformales finitos del residuo absoluto por horizonte: 91,7 % de cobertura por horizonte en la calibración completa y 100 % en las 12 predicciones de 2025 al calibrar solo con 2023–2024. La muestra de prueba es pequeña, por lo que la interfaz ahora habla de objetivo de 80 % y no de cobertura garantizada.

## Hallazgo territorial

Los totales nacionales 2025 concilian exactamente en 169 536 entre la fuente anual y los microdatos mensuales agregados. A escala departamental, Callao contiene 36 casos más en el agregado mensual y Lima 36 menos. La diferencia se concentra en la taxonomía de centros entre fuentes; no se reasignó ningún registro sin evidencia. `reconciliacion_departamental_2025.csv` deja el contraste explícito.

El proyecto solo dispone de una anualidad mensual territorial CEMF. Con doce observaciones por departamento no es posible estimar y evaluar fuera de muestra una estacionalidad mensual robusta. Se mantiene el pronóstico anual y se documenta la limitación.

## Estado

La corrección crítica de fechas, la reconstrucción, la validación temporal y los intervalos conformales están verificados con las muestras disponibles. La granularidad territorial mensual se descartó por insuficiencia de datos. Chromium validó escritorio y móvil, los siete módulos, mapa, consultor, simulador y descargas sin errores de consola ni desbordamiento. El prototipo es una entrega académica reproducible, no un sistema listo para producción institucional.

