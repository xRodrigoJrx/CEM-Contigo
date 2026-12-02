# Preparación y entrenamiento

`preparar_y_entrenar.py` es un flujo demostrativo seguro y realmente ejecutable. Usa únicamente `datos/cem_nacional_real_y_pronostico.csv`, entrena una regresión Ridge con la biblioteca estándar de Python, guarda el modelo en JSON, vuelve a cargarlo y genera un pronóstico de tres meses.

Ejecute desde la raíz del proyecto:

```powershell
python preparacion/preparar_y_entrenar.py
```

Las salidas aparecen en `modelo/demo_ejecutable/`. Para probar sin modificar esa carpeta:

```powershell
python preparacion/preparar_y_entrenar.py --output-dir resultados_demo
```

Este modelo demo no sustituye el híbrido que alimenta el dashboard. Su propósito es permitir que cualquier revisor compruebe una secuencia completa de lectura, entrenamiento, guardado, carga, evaluación y predicción sin acceder a microdatos.

`pipeline_completo_referencia.py` ejecuta el flujo completo utilizado durante el desarrollo para:

1. normalizar departamentos y periodos;
2. extraer la serie mensual nacional;
3. agregar de forma segura la base 2025;
4. mantener SIDPOL como contexto separado;
5. comparar modelos mediante backtesting temporal;
6. entrenar el híbrido nacional y el baseline territorial;
7. generar CSV, modelos y datos de la interfaz.

Por defecto, el pipeline usa `DataLake/`, `analysis/processed` y `analysis/models`. Así reconstruye RC2 desde la carpeta extraída sin variables de entorno. También acepta rutas explícitas:

```powershell
python preparacion/pipeline_completo_referencia.py `
  --raw-dir "DataLake" `
  --processed-dir "analysis/processed" `
  --models-dir "analysis/models" `
  --publish
```

En Bash, quite los acentos graves y use `\` para continuar una línea. `--publish` copia únicamente los derivados agregados validados a `datos/`, `modelo/` y `aplicacion/datos.js`; nunca copia microdatos a la aplicación.

Las dependencias del flujo principal están en `requirements.txt`. `statsmodels` se mantiene en `requirements-optional.txt` porque solo se importa al solicitar manualmente el candidato Holt-Winters; no es necesario para reproducir el modelo seleccionado ni los derivados publicados.

Los artefactos de oficina tienen actualizadores separados para evitar editar cifras a mano:

```powershell
python preparacion/actualizar_excel.py
python preparacion/actualizar_guia_docx.py
python pruebas/generar_workbook_qa.py
python pruebas/generar_docx_qa.py
```

La regeneración de la guía requiere `requirements-docs.txt`. El Excel y el Word se copian también a `00_ENTREGA_PRINCIPAL/`; las pruebas comprueban que cada par sea idéntico y coincida con los resultados vigentes.

## Crear el paquete de entrega

Después de regenerar el manifiesto y aprobar las pruebas, cree un ZIP fuera de la raíz del proyecto:

```powershell
python preparacion/crear_paquete_entrega.py
```

El script genera tamaños y SHA-256, incorpora todo `DataLake/`, incluye el manifiesto RC2 dentro del ZIP y vuelve a verificar cada entrada. Excluye `.git`, cachés y salidas intermedias. El resultado es privado y no debe publicarse.

## Repetir la auditoría de navegador

Sirva `aplicacion/` en un puerto local, instale la dependencia de desarrollo y ejecute:

```powershell
npm install
npm run audit:browser -- --url http://127.0.0.1:8765/
```

El auditor usa los tamaños 1440 por 1000 y 390 por 844, actualiza el reporte JSON y las cinco capturas, y falla ante errores de consola, desbordamiento o interacciones incompletas.

La columna `FECHA_INGRESO` de la fuente 2025 se interpreta estrictamente como mes/día/año (`%m/%d/%Y`). El pipeline se detiene si encuentra fechas inválidas, años distintos de 2025, meses faltantes, departamentos sin mapear o totales que no concilian. La evidencia de cada ejecución queda en `auditoria_fechas_2025.json`.

Para una ejecución institucional deben sustituirse las rutas por un almacén gobernado, registrar versiones de datos y proteger secretos. La interfaz entregada no requiere ejecutar ninguno de los dos scripts.

