"use strict";

const FORBIDDEN_KEYS = /dni|documento|nombre|apellido|telefono|celular|direccion|correo|email|relato|observacion/i;

function validateAggregateEvidence(value, path = "evidence") {
  if (Array.isArray(value)) {
    value.forEach((item, index) => validateAggregateEvidence(item, `${path}[${index}]`));
    return;
  }
  if (!value || typeof value !== "object") return;
  for (const [key, item] of Object.entries(value)) {
    if (FORBIDDEN_KEYS.test(key)) throw new Error(`Campo no permitido para proveedor externo: ${path}.${key}`);
    validateAggregateEvidence(item, `${path}.${key}`);
  }
}

function validateRequest(payload) {
  if (!payload || typeof payload !== "object") throw new Error("La solicitud debe ser un objeto.");
  if (typeof payload.question !== "string" || !payload.question.trim()) throw new Error("Falta question.");
  if (!payload.evidence || typeof payload.evidence !== "object") throw new Error("Falta evidence agregado.");
  validateAggregateEvidence(payload.evidence);
  return { question: payload.question.trim(), evidence: payload.evidence };
}

class DisabledProvider {
  async explain() {
    throw new Error("IA generativa desactivada: configure un proveedor autorizado.");
  }
}

class MockProvider {
  async explain(payload) {
    const request = validateRequest(payload);
    return {
      provider: "mock",
      model: "mock-local",
      explanation: `Explicación simulada basada en ${Object.keys(request.evidence).length} campos agregados.`,
      citations: request.evidence.sources ?? [],
    };
  }
}

function createProvider(name = process.env.AI_PROVIDER || "disabled") {
  if (name === "mock") return new MockProvider();
  if (name === "disabled") return new DisabledProvider();
  throw new Error(`Proveedor no implementado en RC2: ${name}`);
}

function validateResponse(value) {
  if (!value || typeof value.explanation !== "string" || !value.explanation.trim()) throw new Error("Respuesta generativa inválida.");
  if (!Array.isArray(value.citations)) throw new Error("La respuesta debe incluir citations.");
  return value;
}

module.exports = { DisabledProvider, MockProvider, createProvider, validateAggregateEvidence, validateRequest, validateResponse };

