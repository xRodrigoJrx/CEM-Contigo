# Plan de trabajo CEMContigo

Plazo: 29 de noviembre de 2026, 23:59, hora de Perú.

## Prioridades

1. Corrección de datos y conciliaciones.
2. Pipeline reproducible y pruebas automatizadas.
3. Validación temporal de modelos nacionales y territoriales.
4. Aplicación, visualizaciones y consultor.
5. Documentación, auditoría y versión estable.

## Cronograma

| Fecha (Perú) | Objetivo verificable | Criterio de cierre |
|---|---|---|
| 23 nov. | Auditar paquete, corregir fechas 2025 y reconstruir agregados | 169 536 fechas válidas, 12 meses, 25 departamentos y totales conciliados |
| 24 nov. | Consolidar rutas, dependencias, manifiesto y ejecución desde cero | Pipeline reproducible y suite crítica en verde |
| 25 nov. | Revalidar el modelo nacional y sus intervalos | Backtesting temporal reproducido, fuga revisada y cobertura documentada |
| 26 nov. | Evaluar pronóstico territorial | Baselines comparados; granularidad mensual solo si la evidencia la sustenta |
| 27 nov. | Mejorar dashboard, filtros, mapa y experiencia móvil | Datos y gráficos coherentes; revisión funcional en escritorio y móvil |
| 28 nov. | Mejorar consultor estructurado e integración opcional de IA | Respuestas numéricas trazables y modo sin API funcional |
| 29 nov. | Congelar funciones, auditar y preparar entrega | Pruebas finales, documentación consistente y versión Git identificable |

## Reglas de ejecución

- No reemplazar un modelo sin una mejora validada.
- No enviar microdatos a servicios externos ni añadirlos al historial Git.
- Ejecutar primero pruebas focalizadas y cerrar cada fase con pruebas integrales.
- Reducir primero mejoras opcionales si existe retraso.
- Mantener `ESTADO_CEMCONTIGO.md` y un commit recuperable después de cada bloque relevante.

