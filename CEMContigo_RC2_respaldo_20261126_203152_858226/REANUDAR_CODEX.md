# Reanudar CEMContigo RC2

No se configuró reanudación automática porque no hay un programador autorizado ni medición verificable de cuota.

Para continuar, lea `ESTADO_CEMCONTIGO.md`, `RESULTADOS_VALIDACION.md` y `AUDITORIA_FINAL_RC2.md`, compruebe Git y ejecute:

```bash
python -B -m unittest discover -s pruebas -p 'test_*.py' -v
node pruebas/test_consultor.js
node pruebas/test_ia_provider.js
```

El DataLake está en `DataLake/`, excluido de Git pero incluido en el ZIP privado. No lo publique ni lo envíe a servicios externos.
