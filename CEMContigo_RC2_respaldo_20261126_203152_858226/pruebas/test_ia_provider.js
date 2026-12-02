const assert = require("node:assert/strict");
const { DisabledProvider, MockProvider, validateRequest, validateResponse } = require("../servicios/ia_provider");

(async () => {
  const payload = { question: "Explica la variación", evidence: { period: "2024–2025", value: 0.03, sources: ["Warmi Ñan / MIMP"] } };
  assert.deepEqual(validateRequest(payload), payload);
  const mock = validateResponse(await new MockProvider().explain(payload));
  assert.equal(mock.provider, "mock");
  assert.match(mock.explanation, /simulada/i);
  assert.deepEqual(mock.citations, payload.evidence.sources);
  assert.throws(() => validateRequest({ question: "x", evidence: { dni: "00000000" } }), /no permitido/i);
  await assert.rejects(() => new DisabledProvider().explain(payload), /desactivada/i);
  console.log("Proveedor IA simulado: 5 controles aprobados; cero conexiones externas");
})().catch(error => { console.error(error); process.exitCode = 1; });

