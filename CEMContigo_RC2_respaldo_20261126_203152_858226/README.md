# CEMContigo

CEMContigo es un prototipo académico que convierte registros oficiales agregados en una lectura histórica, un pronóstico de demanda y un simulador transparente de escenarios. El objetivo no es reemplazar el criterio profesional, sino mostrar cómo la inteligencia artificial y la ciencia de datos pueden apoyar la planificación cuando se documentan los límites de la evidencia.

## Qué contiene el paquete

- `aplicacion/`: interfaz web dinámica que funciona sin conexión a internet.
- `DataLake/`: seis fuentes originales integradas en el paquete privado RC2; incluye microdatos y no debe publicarse.
- `datos/`: series limpias, resultados, métricas, diccionario y libro de Excel.
- `modelo/`: modelos serializados, resumen técnico y ficha metodológica.
- `preparacion/`: código reproducible para preparar datos y entrenar modelos.
- `originales/`: documentos y fuentes originales seguras incluidas como evidencia.
- `guia/`: guía docente, instrucciones de uso y correo listo para adaptar.
- `demostracion/`: recorrido sugerido para una presentación en clase.
- `pruebas/`: controles automáticos, resultados y manifiesto de integridad.
- `capturas/`: vistas de la interfaz en escritorio y móvil.

## Datos reales y simulación

La serie de casos atendidos por los CEMF proviene de Warmi Ñan/MIMP. El corte real nacional llega a setiembre de 2026. Las proyecciones de población departamental provienen del INEI. Los registros SIDPOL del MININTER/PNP se conservan como una fuente contextual separada, porque una denuncia policial y una atención en un CEMF no representan el mismo fenómeno.

No se encontró una base oficial de dotación, productividad, tiempos de atención ni capacidad por centro. Por esa razón, el módulo de recursos se presenta como **escenario simulado** y pide al usuario definir sus propios supuestos.

## Modelo seleccionado

El pronóstico nacional combina 40 % de una regresión Ridge con rezagos y 60 % de un ensamble estacional. El peso se seleccionó con 2023–2024 y 2025 se reservó para evaluación. En esa prueba obtuvo un WAPE de 3,43 %; en la evaluación global de 2023 a 2025, el WAPE fue 5,30 %. Los intervalos se calibran por horizonte con residuos absolutos y un objetivo de cobertura de 80 %; la cobertura observada y sus limitaciones se detallan en `modelo/FICHA_DEL_MODELO.md`.

Para la proyección territorial anual se usa el promedio de los dos años anteriores y luego se ajusta al total nacional de 2026. El WAPE de la prueba 2025 es 4,45 % sin ajuste y 4,55 % para el sistema completo reconciliado. El ajuste aporta coherencia, no una mejora de precisión. Los rangos territoriales son orientativos. Este resultado es un escenario anual por departamento, no un pronóstico mensual por centro.

## Uso rápido

1. Ejecute `EJECUTAR_DEMO.bat` o abra `aplicacion/index.html`.
2. Recorra Panorama, Histórico, Pronóstico, Territorio, Escenarios, Consultor y Metodología.
3. Revise el Excel para comprobar cifras y fórmulas.
4. Lea la ficha del modelo antes de interpretar una proyección.

## Alcance responsable

- Solo se cargan agregados en el navegador. El ZIP privado RC2 contiene el DataLake para reproducibilidad y no debe publicarse ni enviarse a servicios externos.
- El sistema pronostica volumen registrado, no riesgo individual.
- Una variación puede reflejar cambios de acceso, registro, oferta, campañas o comportamiento de denuncia.
- Los intervalos comunican incertidumbre estadística, pero no cubren todos los cambios institucionales posibles.
- Toda decisión de personal requiere información operativa que este paquete no contiene.

## Reproducibilidad

`preparacion/preparar_y_entrenar.py` ejecuta un flujo seguro sobre la serie agregada. `preparacion/pipeline_completo_referencia.py` reconstruye agregados y modelos desde `DataLake/` de forma predeterminada, sin variables externas, y acepta rutas configurables. La columna `FECHA_INGRESO` se valida con `%m/%d/%Y`; la ejecución se detiene si los totales no concilian. El entorno verificado usa Python 3.12.14 y las versiones exactas están en `requirements-verified.txt`.

`preparacion/validar_con_sql.py` carga únicamente CSV agregados en una base SQLite en memoria y ejecuta `preparacion/consultas_validacion.sql`. Verifica los 25 departamentos, 12 meses, 169 536 casos de 2025, la conciliación entre fuentes y el total proyectado de 179 387.

Las dependencias comprobadas del pipeline principal están en `requirements.txt`. `requirements-optional.txt` añade `statsmodels` únicamente para experimentar con Holt-Winters; no es necesario para el modelo seleccionado.

La procedencia se encuentra en `datos/fuentes_y_procedencia.csv`, con entidad, URL, fecha de consulta, periodo, cobertura, variables, formato, condiciones, limitaciones y clasificación. Para prácticas breves sin cargar toda la serie, `datos/ejemplo/` contiene dos CSV pequeños. Las tres tareas finales para los alumnos están en `guia/TAREAS_PARA_ALUMNOS.md`.

La entrega privada completa se genera con `python preparacion/crear_paquete_entrega.py`. El empaquetador incorpora `DataLake/`, genera `MANIFIESTO_RC2_SHA256.csv`, excluye `.git`, cachés y salidas intermedias, y verifica cada entrada del ZIP.

El módulo Territorio incluye un mapa SVG interactivo sin servicios externos. Sus 25 geometrías y códigos UBIGEO se empaquetan en `aplicacion/peru_departamentos.js`; la procedencia y la verificación de correspondencias están en `aplicacion/FUENTE_MAPA.md`.

El Consultor resuelve primero intención, territorios, años, meses y operación; rechaza combinaciones sin cobertura antes de calcular. Sus cifras proceden de `datos.js`. La futura IA generativa está separada en `servicios/`, desactivada y probada con mock; consulte `INTEGRACION_IA_GENERATIVA.md`.

`pruebas/auditar_frontend_estatico.py` verifica identificadores duplicados, etiquetas de controles, nombres de botones, semántica, referencias locales, destinos de navegación, orden de scripts y ausencia de dependencias remotas. `pruebas/auditar_contraste.py` calcula contraste WCAG de las combinaciones principales. Son controles estructurales y no sustituyen la revisión visual en navegador.

La revisión funcional reproducible usa Chromium mediante `pruebas/auditar_frontend_navegador.js`. Con la aplicación servida localmente, ejecute `npm install` una vez y luego `npm run audit:browser -- --url http://127.0.0.1:8765/`. El reporte vigente está en `pruebas/browser_audit_current.json` y las capturas actuales en `capturas/`.

