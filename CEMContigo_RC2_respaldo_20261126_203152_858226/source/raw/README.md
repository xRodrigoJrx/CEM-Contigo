# Fuentes locales

El pipeline busca aquí las fuentes originales cuando no se indica `--raw-dir`.

Para esta entrega, el DataLake se conserva fuera del historial Git y se usa directamente:

```bash
python preparacion/pipeline_completo_referencia.py \
  --raw-dir "../DataLake" \
  --publish
```

No copie microdatos a `datos/` ni a `aplicacion/`.

