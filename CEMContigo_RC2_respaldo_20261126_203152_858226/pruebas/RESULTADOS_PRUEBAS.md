# Resultados de pruebas — RC2

Última ejecución: 23 de noviembre de 2026, hora de Perú.

## Resultado

- Python: 33/33 pruebas aprobadas, sin omisiones, fallos ni errores.
- Consultor JavaScript: 21/21 casos aprobados.
- Proveedor de IA simulado: 5/5 controles aprobados y cero conexiones externas.
- Pipeline integral: reconstruido en directorio temporal usando únicamente `DataLake/` incluido.
- ZIP temporal: manifiesto, CRC, entradas y SHA-256 internos aprobados.
- SQL: 25 territorios, 12 meses, 169 536 casos, discrepancias Lima/Callao y total 179 387 conciliados.

Comando principal:

```bash
python -B -m unittest discover -s pruebas -p 'test_*.py' -v
node pruebas/test_consultor.js
node pruebas/test_ia_provider.js
```

## Navegador y accesibilidad

Chromium headless aprobó 1440×1000 y 390×844: 7/7 módulos, 25 geometrías, mapa por teclado, filtro vacío, simulador, persistencia y recuperación de almacenamiento, consultor, descarga CSV y menú móvil con Escape. No hubo errores de consola/página ni desbordamiento horizontal. El auditor detectó durante RC2 una regresión en “cierre estimado 2026”; fue corregida, cubierta por prueba y la segunda ejecución aprobó.

La auditoría estática encontró 66 identificadores únicos, 8 controles etiquetados, 24 botones nombrados, estructura semántica y cero dependencias remotas. Las 13 combinaciones principales de contraste superan 4,5:1; mínimo 6,28:1. Esto no equivale a cumplimiento integral WCAG AA ni a pruebas en Safari/iOS.

## Artefactos

- Excel: cinco hojas, dos gráficos, fórmulas y cachés recalculados; total exploratorio 2027 = 178 065.
- Guía docente: 10 páginas, 9 tablas, 3 imágenes con texto alternativo.
- Informe Grupo 8: Word y PDF de 9 páginas; PDF etiquetado y revisado visualmente.
- DataLake: seis archivos, tamaños y hashes verificados; ninguna microfila se carga en el navegador.

## Controles numéricos

| Control | Resultado |
|---|---:|
| Casos CEMF 2025 | 169 536 |
| Enero–setiembre 2026 | 136 604 |
| Cierre estimado 2026 | 179 387 |
| Suma de 25 territorios | 179 387 |
| WAPE nacional 2025 | 3,43 % |
| WAPE territorial crudo 2025 | 4,45 % |
| WAPE territorial reconciliado 2025 | 4,55 % |
| Microfilas en `aplicacion/datos.js` | 0 |

`originales/MANIFIESTO_SHA256.csv` debe regenerarse después de cualquier cambio y antes del ZIP final.

