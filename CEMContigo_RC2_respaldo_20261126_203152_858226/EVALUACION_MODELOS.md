# Evaluación de modelos

## Separación temporal

- Desarrollo y selección: enero de 2023 a diciembre de 2024.
- Prueba posterior: enero a diciembre de 2025.
- Seguimiento, no usado para seleccionar: enero a setiembre de 2026.
- Esquema: orígenes trimestrales y horizontes de uno, dos y tres meses.

Cada predicción usa únicamente observaciones anteriores a su fecha objetivo. El peso del híbrido se selecciona sobre 2023–2024 entre once valores, de 0,0 a 1,0 en pasos de 0,1. El peso ganador es 0,4 para Ridge y 0,6 para el ensamble estacional.

## Resultados nacionales

| Modelo | WAPE desarrollo 2023–2024 | WAPE prueba 2025 | WAPE global 2023–2025 |
|---|---:|---:|---:|
| Híbrido 40 % Ridge + 60 % estacional | 6,25 % | 3,43 % | 5,30 % |
| Ensamble estacional | 7,00 % | 4,01 % | 5,99 % |
| Ridge con rezagos | 7,01 % | 4,14 % | 6,05 % |

El híbrido gana tanto en desarrollo como en la prueba posterior. No se sustituye el modelo puntual.

## Intervalos nacionales

El intervalo anterior aplicaba dos cuantiles globales a todos los horizontes. Su cobertura sobre el mismo backtest era 77,8 % en conjunto, pero solo 50 % en horizonte tres.

La corrección usa un cuantil conformal finito del residuo absoluto para cada horizonte:

| Horizonte | Semiamplitud final | Cobertura en calibración completa | Cobertura 2025 al calibrar con 2023–2024 |
|---:|---:|---:|---:|
| 1 mes | 1 346 casos | 91,7 % | 100 % |
| 2 meses | 993 casos | 91,7 % | 100 % |
| 3 meses | 2 046 casos | 91,7 % | 100 % |

La evaluación de 2025 contiene solo cuatro predicciones por horizonte. Por ello, 100 % es evidencia favorable, no una promesa de cobertura futura. RC2 publica intervalos únicamente para los pasos 1–3 (octubre–diciembre de 2026). Los puntos de 2027 se mantienen para exploración, con estilo visual distinto y límites vacíos: no reutilizan la amplitud del tercer horizonte ni declaran cobertura del 80 %.

## Modelo territorial

La comparación anual reserva 2023–2024 para selección y 2025 para evaluación posterior:

| Modelo | WAPE desarrollo 2023–2024 | WAPE prueba 2025 | WAPE global |
|---|---:|---:|---:|
| Promedio de dos años | 6,39 % | 4,45 % | 5,74 % |
| Naive anual | 7,31 % | 3,19 % | 5,93 % |
| Ridge departamental | 11,60 % | 5,96 % | 9,70 % |
| Extra Trees | 16,08 % | 3,64 % | 11,90 % |

El promedio de dos años se conserva porque gana en el período de selección; que otros modelos ganen en un único año no justifica cambiar el criterio retrospectivamente. El resultado de 2026 se escala para conciliar con el total nacional de 179 387.

### Evaluación del producto territorial reconciliado

RC2 añadió un backtesting compuesto. Para cada objetivo anual 2023–2025 se origina en diciembre previo un pronóstico nacional de doce meses con la configuración híbrida actual; este total pronosticado —nunca el total real futuro— escala las 25 predicciones departamentales. `datos/backtest_departamental_reconciliado.csv` conserva predicción cruda, total nacional pronosticado, factor, predicción reconciliada y errores por territorio.

| Procedimiento | WAPE 2023–2025 | MAE 2023–2025 | WAPE prueba 2025 |
|---|---:|---:|---:|
| Promedio de dos años, sin reconciliar | 5,74 % | 385,87 | 4,45 % |
| Sistema completo reconciliado | 7,56 % | 508,40 | 4,55 % |

La reconciliación asegura coherencia con el pronóstico nacional, pero no mejora la precisión retrospectiva: en 2025 empeora el WAPE en 0,10 puntos porcentuales. Se conserva porque es necesaria para la coherencia jerárquica, no porque supere al baseline.

El rango territorial se recalculó sobre residuos relativos **posteriores** a la reconciliación. Su semiamplitud es 15,55 %, con cobertura empírica de 81,3 % en 75 predicciones y 100 % en los 25 territorios de 2025 al calibrar con 2023–2024. Debido a solo tres orígenes anuales y a que 2023–2024 son diagnósticos retrospectivos de una configuración fijada después, RC2 lo denomina **rango orientativo**, no intervalo estadístico validado.

## Seguimiento nacional 2026

El WAPE de enero–setiembre de 2026 es 5,73 %, frente a 3,43 % en la prueba 2025. Ocho de nueve predicciones a 1–3 meses quedaron dentro de sus bandas. La desviación aumenta en un período posterior y puede reflejar cambio de nivel, cobertura o estacionalidad; no se reajusta el modelo con esta misma muestra para conservar la independencia del seguimiento. Las 15 cifras puntuales se mantienen porque no se halló una alternativa simple con evidencia suficiente para sustituirlas.

La salida territorial actual es anual. Solo existe una serie mensual CEMF departamental para 2025 (12 observaciones por territorio), insuficiente para estimar estacionalidad estable y evaluarla fuera de muestra. SIDPOL representa denuncias policiales y no puede reemplazar la demanda CEMF. Por ello no se presenta una predicción mensual departamental como entrenada o validada.

## Limitaciones

- Los cambios de política, cobertura, acceso y registro pueden romper la estabilidad histórica.
- La muestra de calibración de intervalos es pequeña.
- La evaluación territorial comparte pocos años y debe interpretarse como comparación de baselines, no como garantía operativa.
- SIDPOL permanece como contexto y no sustituye la demanda registrada por CEMF.

