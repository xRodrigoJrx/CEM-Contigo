# Matriz de competencias Samsung Innovation Campus

Esta matriz documenta evidencia técnica del proyecto; no afirma cumplimiento formal de una rúbrica oficial no incluida.

| Competencia | Implementación | Evidencia | Estado |
|---|---|---|---|
| Python | ETL, validaciones, entrenamiento y pruebas | `preparacion/`, `pruebas/` | Implementada |
| Limpieza y transformación | Normalización territorial, fechas estrictas y agregados | `pipeline_completo_referencia.py`, `auditoria_fechas_2025.json` | Validada en P0 |
| ETL | Fuentes originales a derivados agregados y publicación | Parámetros de rutas y `--publish` | Implementada |
| SQL | Vistas de conciliación, agregación y ranking sobre SQLite en memoria | `preparacion/consultas_validacion.sql`, `validar_con_sql.py`, `datos/validacion_sql.json` | Implementada y probada |
| Big Data | Procesamiento local de una fuente de 169 536 filas; no requiere Spark | DataLake y auditoría | Aplicación proporcional |
| Estadística | MAE, RMSE, WAPE, sMAPE, sesgo e intervalos conformales por horizonte | `metricas_modelos.csv`, `resumen_modelos.json`, ficha del modelo | Implementada y validada con muestra limitada |
| Machine Learning | Ridge, baselines estacionales y modelos territoriales | `modelo/`, backtests | Implementada |
| Series temporales | Rezagos, estacionalidad y validación con orígenes temporales | `backtest_nacional.csv` | Implementada |
| Evaluación | Backtesting nacional y territorial reconciliado, separación temporal y pruebas automatizadas | `backtest_departamental_reconciliado.csv`, `pruebas/`, `RESULTADOS_VALIDACION.md` | Implementada; requiere seguimiento con nuevos meses |
| Visualización | Dashboard web responsive con siete módulos, mapa y gráficos | `aplicacion/`, `pruebas/browser_audit_current.json`, `capturas/` | Implementada y validada en Chromium |
| IA generativa | Interfaz de proveedor, backend local, esquemas, validación y mock; sin proveedor externo ni consumo de API | `servicios/`, `.env.example`, `INTEGRACION_IA_GENERATIVA.md`, `test_ia_provider.js` | Arquitectura preparada; activación real pendiente |
| Privacidad | Solo derivados agregados en la aplicación; DataLake privado aislado del frontend y de servicios externos | `auditoria_privacidad.csv`, pruebas | Implementada para RC2 local |

