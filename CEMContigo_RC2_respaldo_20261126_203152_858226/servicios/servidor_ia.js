"use strict";

const http = require("node:http");
const { createProvider, validateRequest, validateResponse } = require("./ia_provider");

const port = Number(process.env.AI_PORT || 8787);
const provider = createProvider();

function send(response, status, payload) {
  response.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
  response.end(JSON.stringify(payload));
}

const server = http.createServer((request, response) => {
  if (request.method === "GET" && request.url === "/health") return send(response, 200, { ok: true, provider: process.env.AI_PROVIDER || "disabled" });
  if (request.method !== "POST" || request.url !== "/api/explain") return send(response, 404, { error: "Ruta no encontrada" });
  let body = "";
  request.on("data", chunk => {
    body += chunk;
    if (body.length > 100_000) request.destroy(new Error("Solicitud demasiado grande"));
  });
  request.on("end", async () => {
    try {
      const input = validateRequest(JSON.parse(body));
      const output = validateResponse(await provider.explain(input));
      send(response, 200, output);
    } catch (error) {
      const disabled = String(error.message).includes("desactivada");
      send(response, disabled ? 503 : 400, { error: error.message });
    }
  });
});

if (require.main === module) server.listen(port, "127.0.0.1", () => console.log(`Servicio IA local en http://127.0.0.1:${port}`));
module.exports = { server };

