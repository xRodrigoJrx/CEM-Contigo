# Integración futura de IA generativa

## Estado de RC2

La IA generativa está **preparada pero desactivada**. El consultor local continúa resolviendo cifras mediante funciones deterministas; ningún modelo de lenguaje calcula casos, pronósticos ni métricas. RC2 no contiene claves, no consume una API comercial y no envía datos a Internet.

## Arquitectura

1. `aplicacion/consultor.js` interpreta período, territorio y operación y obtiene evidencia agregada.
2. La evidencia se valida antes de abandonar el motor estadístico.
3. `servicios/ia_provider.js` define el contrato del proveedor, bloquea nombres de campos personales y valida la respuesta.
4. `servicios/servidor_ia.js` mantiene las credenciales fuera del navegador y expone `POST /api/explain` solo en `127.0.0.1`.
5. El proveedor externo, cuando sea autorizado, se limitará a explicar la evidencia recibida y devolver citas. El frontend debe conservar la evidencia determinista junto a la explicación.

## Configuración futura

Copiar `.env.example` a `.env` fuera del control de versiones y completar `AI_PROVIDER`, `AI_MODEL`, `AI_API_BASE_URL` y `AI_API_KEY`. RC2 solo implementa `disabled` y `mock`; un proveedor real debe añadirse explícitamente a `createProvider`, usando el SDK aprobado y una lista de modelos autorizados. No debe colocarse `AI_API_KEY` en `aplicacion/` ni en `datos.js`.

## Activación propuesta

1. Confirmar proveedor, cuenta, costos, residencia de datos, retención y límites de tasa.
2. Implementar el adaptador sin cambiar el contrato `explain({question, evidence})`.
3. Enviar exclusivamente agregados mínimos y fuentes; nunca el DataLake ni filas individuales.
4. Validar que la respuesta no introduzca cifras ausentes de `evidence`.
5. Ejecutar `node pruebas/test_ia_provider.js`, la suite completa y pruebas de abuso antes de cambiar `AI_PROVIDER`.

## Pruebas y controles pendientes antes de una API real

- Simular timeouts, respuestas incompletas, límites, indisponibilidad y contenido no fundamentado.
- Registrar proveedor/modelo sin guardar preguntas sensibles ni claves.
- Definir presupuesto mensual y alertas de consumo.
- Incorporar revisión de seguridad y privacidad del Grupo 8.
- Mantener como fallback el consultor local.

El comando `AI_PROVIDER=mock node servicios/servidor_ia.js` sirve solo para desarrollo local. No representa una conexión generativa real.
