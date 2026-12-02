# Cómo ejecutar la demostración

## Opción rápida

Haga doble clic en `EJECUTAR_DEMO.bat`. La aplicación se abrirá en el navegador predeterminado y funcionará sin conexión porque los datos agregados están incorporados en `aplicacion/datos.js`.

## Opción manual

Abra `aplicacion/index.html` directamente desde el Explorador de archivos. No es necesario instalar Python, Node.js ni una base de datos para revisar el prototipo.

## Si el navegador restringe archivos locales

Desde una terminal ubicada en la raíz del proyecto, ejecute:

```powershell
python -m http.server 8000 --directory aplicacion
```

Luego abra `http://localhost:8000`.

## Para reproducir el procesamiento

El flujo demo seguro funciona con la biblioteca estándar de Python y con los agregados incluidos. Desde la raíz del proyecto ejecute:

```powershell
python preparacion/preparar_y_entrenar.py
```

El programa entrena una Ridge demostrativa, la guarda, vuelve a cargarla, calcula métricas y genera tres meses en `modelo/demo_ejecutable/`. No necesita microdatos ni instalar paquetes.

El pipeline integral es ejecutable cuando el DataLake está disponible. Cree un entorno virtual, instale las dependencias y señale la carpeta de fuentes:

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python preparacion/pipeline_completo_referencia.py `
  --raw-dir "../DataLake" `
  --processed-dir "analysis/processed" `
  --models-dir "analysis/models" `
  --publish
```

`requirements.txt` contiene lo necesario para el pipeline principal comprobado. Si desea ejecutar manualmente el candidato Holt-Winters adicional, instale `requirements-optional.txt`.

En Linux o macOS, active con `source .venv/bin/activate` y sustituya los acentos graves por `\` para continuar una línea.

Para comprobar las conciliaciones con SQL estándar sobre los agregados publicados:

```powershell
python preparacion/validar_con_sql.py
```

La salida se guarda en `datos/validacion_sql.json`. Ninguna de estas consultas carga microdatos en una base persistente.

