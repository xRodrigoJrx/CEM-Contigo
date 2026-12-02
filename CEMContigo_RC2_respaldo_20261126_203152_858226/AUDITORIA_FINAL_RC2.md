# Auditoría final de CEMContigo RC2

Fecha de revisión: 23 de noviembre de 2026, hora de Perú.

## Revisión 1 — Ingeniería de software

Se revisaron rutas, dependencias, integridad, seguridad, frontend, documentos, manifiestos y empaquetado.

### Evidencia aprobada

- El pipeline localiza `DataLake/` por defecto y también acepta rutas explícitas.
- `requirements-verified.txt` fija el entorno principal comprobado con CPython 3.12.14.
- No se encontraron claves reales, secretos ni rutas absolutas de desarrollo en el código ejecutable.
- El frontend no tiene dependencias remotas de ejecución; los enlaces externos son referencias de procedencia abiertas por decisión del usuario.
- Los seis archivos originales están aislados de `aplicacion/`; el payload contiene agregados, no microfilas.
- El proveedor generativo está desactivado por defecto, rechaza campos personales y el mock no realiza conexiones.
- Chromium aprobó escritorio/móvil, siete vistas, mapa, teclado, descarga, almacenamiento y cero errores/desbordamiento.
- El empaquetador rechaza rutas inseguras, valida tamaño/SHA-256 y vuelve a comprobar CRC y contenido interno.

### Defectos encontrados y corregidos

1. La pregunta “¿Cuál es el cierre estimado de 2026?” falló en la primera auditoría Chromium porque la intención exigía además “casos” o “total”. Se amplió la intención `cierre + estimación + 2026`, se añadió la regresión 21 y Chromium aprobó al repetir.
2. El Excel interpretó inicialmente las proyecciones exploratorias como reales al cambiar las etiquetas. Se separaron `Real`, `Pronóstico` y `Exploratorio`, se actualizó la fórmula y se verificó el total 2027 de 178 065.
3. La primera composición PDF dejó una captura móvil en una página aislada. Se sustituyó por una referencia a las capturas y el informe final quedó en nueve páginas revisadas.
4. Se localizaron instrucciones RC1 que aún dependían de `CEMCONTIGO_RAW_DIR`; se actualizaron los documentos de ejecución y reanudación.

## Revisión 2 — Ciencia de datos y evaluación académica

Se revisaron separación temporal, métricas, reconciliación, intervalos, procedencia, limitaciones y evidencia Samsung.

### Evidencia aprobada

- Selección nacional en 2023–2024, evaluación posterior 2025 y seguimiento 2026 permanecen separados.
- El WAPE nacional 2025 de 3,43 % y seguimiento 2026 de 5,73 % fueron reproducidos.
- El backtest territorial completo usa un total nacional pronosticado desde diciembre previo, nunca el real futuro.
- Se reproduce 4,45 % sin ajuste y se obtiene 4,55 % reconciliado en 2025; no se afirma mejora inexistente.
- Los intervalos nacionales desaparecen después del horizonte tres; 2027 es exploratorio.
- El rango territorial usa residuos reconciliados (±15,55 %) y se presenta como orientativo por la muestra pequeña.
- Lima/Callao se conserva como discrepancia de fuente sin reasignación artificial.
- El informe del Grupo 8 distingue resultados, limitaciones y competencias sin afirmar cumplimiento de una rúbrica no proporcionada.

### Riesgos que permanecen documentados

- El fold reconciliado de 2023 tiene WAPE 12,58 % y concentra errores en Lima y Arequipa; 2023–2024 son diagnósticos retrospectivos de la configuración actual, no selección prospectiva independiente.
- Doce meses territoriales no permiten entrenar y probar estacionalidad departamental.
- Los cambios de cobertura, acceso o registro pueden degradar el modelo.
- CEMF, SIDPOL y prevalencia son indicadores distintos.
- La IA generativa, la validación con usuarios y una auditoría WCAG completa permanecen fuera del alcance verificado de RC2.

## Cierre técnico

La suite fuente aprobó 33 pruebas Python y 26 controles JavaScript. La entrega final debe conservar una sola carpeta raíz `CEMContigo_RC2/`, los seis archivos del DataLake, el manifiesto interno y las evidencias anteriores. El SHA-256 del ZIP se calcula externamente después de congelar el contenido para evitar una referencia circular.
