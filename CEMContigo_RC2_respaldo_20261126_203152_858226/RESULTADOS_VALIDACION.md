# Resultados de validación — RC2

Fecha: 23 de noviembre de 2026, hora de Perú.

## Datos y reproducibilidad

- Seis fuentes originales integradas físicamente en `DataLake/` (120 444 426 bytes).
- Hashes individuales conservados en `originales/MANIFIESTO_DATALAKE_SHA256.csv`.
- 169 536/169 536 fechas válidas con `%m/%d/%Y`; 12 meses y 25 territorios.
- Pipeline ejecutable desde la carpeta extraída sin `CEMCONTIGO_RAW_DIR`.
- Lima y Callao difieren en +36/−36 entre consolidado anual y microagregado; el total nacional coincide y no se inventó reasignación.

## Modelo nacional

| Evidencia | Resultado |
|---|---:|
| WAPE desarrollo 2023–2024 | 6,25 % |
| WAPE prueba 2025 | 3,43 % |
| WAPE global 2023–2025 | 5,30 % |
| WAPE seguimiento ene.–set. 2026 | 5,73 % |
| Cobertura seguimiento 2026 a 1–3 meses | 8/9 |

El híbrido 40 % Ridge + 60 % estacional se conserva. RC2 no afirma mejora puntual: las previsiones permanecen iguales porque no se encontró una alternativa simple con evidencia suficiente. Los intervalos se publican solo en horizontes 1–3; 2027 es exploratorio y no contiene `lower80`/`upper80`.

## Modelo territorial completo

| Procedimiento | WAPE 2023–2025 | MAE | WAPE 2025 |
|---|---:|---:|---:|
| Promedio de dos años sin reconciliar | 5,74 % | 385,87 | 4,45 % |
| Reconciliado con total nacional pronosticado | 7,56 % | 508,40 | 4,55 % |

Cada fold usa un pronóstico nacional originado en diciembre previo, nunca el total real futuro. El ajuste aporta coherencia jerárquica, pero empeora levemente el error. El rango territorial se recalibró a ±15,55 % sobre residuos reconciliados y se presenta como orientativo: solo hay tres orígenes anuales.

Mayores errores absolutos reconciliados: Lima 2023 (7 109), Arequipa 2023 (3 419), Lima 2025 (1 521), La Libertad 2023 (1 249) y Lima 2024 (1 243). El WAPE anual reconciliado fue 12,58 % en 2023, 5,63 % en 2024 y 4,55 % en 2025.

## Consultor e IA futura

El consultor resuelve intención, territorios, años, meses, operación y disponibilidad antes de calcular. Los cuatro casos auditados quedaron corregidos y 21 regresiones aprobaron. La IA generativa está desactivada; la interfaz de proveedor, backend local, esquema, validación de agregados, rechazo de campos personales y mock están listos sin credenciales ni consumo externo.

## Limitaciones

- La evaluación nacional por horizonte y la territorial anual tienen muestras pequeñas.
- No existe evidencia para un pronóstico mensual departamental validado.
- No se probó Safari/iOS ni Windows; Chromium Linux sí fue ejercitado.
- Los controles de accesibilidad no sustituyen una auditoría WCAG completa con lector de pantalla.
- La geometría del mapa requiere confirmar vigencia/licencia antes de un piloto institucional.
- El ZIP completo contiene microdatos privados y no debe publicarse.

