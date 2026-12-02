# Auditoría de datos reales

## Resultado de la conciliación

- La base detallada 2025 contenía 169 536 registros y el agregado nacional oficial también reporta 169 536 casos.
- Se asignó departamento al 100 % de las filas procesadas.
- La suma de enero a setiembre de 2026 es 136 604 y se conserva como dato preliminar.
- La proyección territorial 2026 suma exactamente 179 387, igual que el cierre nacional estimado.
- Se consolidaron 25 territorios: 24 departamentos y la Provincia Constitucional del Callao.

## Fuentes utilizadas

1. **Warmi Ñan/MIMP:** serie histórica nacional, agregados territoriales, microdatos 2025 procesados localmente y número de CEMF.
2. **INEI:** estimaciones y proyecciones departamentales de población.
3. **MININTER/PNP:** registros SIDPOL utilizados únicamente como contexto policial.

## Decisiones de calidad

- Se normalizaron nombres y códigos de departamento.
- Lima Metropolitana, Lima Región y Lima Provincias se consolidaron para mantener una unidad política comparable.
- Los totales territoriales se usan desde 2020, periodo que mostró consistencia suficiente para el análisis anual.
- El corte 2026 se trata como preliminar y no se mezcla silenciosamente con datos definitivos.
- Se conservaron intervalos y métricas para que el pronóstico no se presente como certeza.

## Protección de la privacidad

El archivo `BD Registro de Casos - Año 2025 SDP.csv` contiene variables sensibles y cuasiidentificadores. Se procesó para obtener agregados y **no se incluye en el paquete**. Tampoco se entrega el conjunto detallado de SIDPOL. La aplicación no expone nombres, documentos, direcciones, teléfonos, observaciones narrativas ni filas individuales.

## Qué no puede afirmarse

- Los casos atendidos no equivalen a personas únicas ni a prevalencia de violencia.
- Un aumento no demuestra por sí solo un deterioro de seguridad; puede reflejar mayor acceso o registro.
- Las denuncias SIDPOL no son intercambiables con atenciones CEMF.
- El escenario de recursos no representa dotación real.

## Fuentes oficiales en línea

- Warmi Ñan, datos históricos: <https://portalestadistico.warminan.gob.pe/datos-historicos/>
- Warmi Ñan, banco de datos: <https://portalestadistico.warminan.gob.pe/banco-de-datos/>
- Warmi Ñan, boletín diciembre 2025: <https://portalestadistico.warminan.gob.pe/wp-content/uploads/2026/02/ID_913_BR_peru_diciembre2025.pdf>
- INEI, población: <https://www1.inei.gob.pe/estadisticas/indice-tematico/population-estimates-and-projections/>
- Datos Abiertos, SIDPOL: <https://www.datosabiertos.gob.pe/dataset/violencia-contra-la-mujer-y-los-integrantes-del-grupo-familiar-registrada-por-la-pnp>

