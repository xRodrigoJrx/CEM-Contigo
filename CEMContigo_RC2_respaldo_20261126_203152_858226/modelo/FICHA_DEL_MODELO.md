# Ficha del modelo

## Propósito

Estimar el volumen mensual nacional de casos atendidos por los CEMF y construir un escenario anual por departamento. El resultado apoya análisis académico y conversación de planificación; no predice riesgo individual ni decide recursos.

## Modelo nacional seleccionado

**Híbrido: 40 % Ridge con rezagos + 60 % ensamble estacional.**

La parte Ridge aprende relaciones entre rezagos, calendario y tendencia. El ensamble estacional combina referencias históricas del mismo mes. La mezcla redujo el error de la prueba independiente de 2025 y conservó el descenso estacional esperado en diciembre.

## Datos y corte

- Entrenamiento principal: enero de 2021 a setiembre de 2026.
- Último mes observado: setiembre de 2026.
- Variable objetivo: casos mensuales agregados a escala nacional.
- Horizonte operativo: uno a tres meses para completar 2026.
- Salida exploratoria adicional: 2027; debe actualizarse al ingresar nuevos datos.

## Validación

Se utilizaron 12 orígenes trimestrales entre 2023 y 2025, con horizontes de uno, dos y tres meses. De este modo, cada predicción se produjo únicamente con información disponible antes del mes evaluado. El peso del híbrido se seleccionó con 2023–2024 entre once combinaciones (0 % a 100 % Ridge, en pasos de 10 puntos porcentuales); 2025 se reservó para la evaluación posterior. El 40 % Ridge obtuvo el menor WAPE de desarrollo (6,25 %) y conservó el mejor resultado en 2025.

| Métrica | Resultado |
|---|---:|
| WAPE global 2023-2025 | 5,30 % |
| RMSE global 2023-2025 | 955 casos |
| WAPE de prueba independiente 2025 | 3,43 % |
| WAPE a horizonte de tres meses | 6,88 % |
| WAPE de seguimiento enero-setiembre 2026 | 5,73 % |

Los intervalos usan el cuantil conformal finito de los residuos absolutos por horizonte, con objetivo de cobertura de 80 %. En la calibración completa cubrieron 11 de 12 observaciones (91,7 %) en cada horizonte. Al calibrar únicamente con 2023–2024, cubrieron 12 de 12 predicciones de 2025 (100 %); esta muestra es pequeña y no garantiza que la cobertura futura sea idéntica. RC2 publica límites únicamente en los horizontes 1–3. Los pasos posteriores se etiquetan como proyección exploratoria y dejan vacíos `lower80` y `upper80`.

## Pronóstico vigente

| Periodo | Casos | Límite 80 % inferior | Límite 80 % superior |
|---|---:|---:|---:|
| Octubre 2026 | 14 956 | 13 609 | 16 302 |
| Noviembre 2026 | 14 563 | 13 570 | 15 556 |
| Diciembre 2026 | 13 264 | 11 218 | 15 310 |
| Cierre 2026 | 179 387 | — | — |

## Modelo territorial

El escenario anual por departamento usa el promedio de los dos años previos, porque ganó en 2023–2024. Luego se escala para que los 25 territorios sumen el cierre nacional de 179 387. El WAPE de prueba 2025 es 4,45 % sin ajuste y 4,55 % después de reconciliar con un total nacional pronosticado desde diciembre previo. El ajuste aporta coherencia, no mejora de precisión. El rango ±15,55 % es orientativo por la escasez de orígenes anuales.

## Riesgos y mitigaciones

| Riesgo | Mitigación aplicada |
|---|---|
| Confundir demanda registrada con prevalencia | Advertencias permanentes y redacción precisa. |
| Fuga temporal en la validación | Cortes cronológicos y orígenes múltiples. |
| Sobreinterpretar un único valor | Intervalos, métricas y escenarios. |
| Exponer información sensible | Agregación previa al frontend; DataLake solo en el ZIP privado. |
| Automatizar decisiones de personal | Simulador rotulado; sin recomendación automática. |
| Deriva por cambios institucionales | Actualizar mensualmente y comparar real frente a pronóstico. |

## Criterio de actualización

Al incorporar cada nuevo mes, se debe recalcular el error de seguimiento. Si el WAPE de los últimos seis meses supera 10 % o tres observaciones consecutivas quedan fuera del intervalo, corresponde revisar la calidad de los datos, volver a comparar baselines y documentar cualquier cambio antes de reemplazar el modelo.

