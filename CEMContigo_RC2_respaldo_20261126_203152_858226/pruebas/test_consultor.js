const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const context = { window: {}, Intl };
vm.createContext(context);
for (const file of ["aplicacion/datos.js", "aplicacion/consultor.js"]) {
  vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), context, { filename: file });
}

const data = context.window.CEM_DATA;
const answer = question => context.window.CEM_CONSULTOR.answer(data, question);
const valuePattern = value => new RegExp(String(value).split("").join("[.,\\s]?"));
const annual = (department, year) => data.department_annual.find(row => row.department === department && row.year === year).cases;
const monthly = (department, month) => data.department_month_2025.find(row => row.department === department && row.month === month).cases;

let response = answer("Compara Lima y Cusco en marzo de 2025");
assert.match(response.title, /Marzo.*2025/i);
assert.match(response.text, valuePattern(monthly("LIMA", 3)));
assert.match(response.text, valuePattern(monthly("CUSCO", 3)));
assert.doesNotMatch(response.evidence, /anual/i);

response = answer("¿Qué departamentos aumentaron de 2024 a 2025?");
assert.match(response.title, /aumentaron.*2024.*2025/i);
assert.match(response.text, /%/);
assert.doesNotMatch(response.text, /escenario/i);

response = answer("¿Cuál es la tendencia de Arequipa en 2025?");
assert.match(response.title, /Tendencia observada.*Arequipa.*2025/i);
assert.match(response.text, /máximo/i);
assert.match(response.text, /mínimo/i);
assert.match(response.evidence, /no es pronóstico/i);

response = answer("¿Qué hizo Puno en 2024?");
assert.match(response.title, /Puno.*2024/i);
assert.match(response.text, valuePattern(annual("PUNO", 2024)));
assert.doesNotMatch(response.text, valuePattern(annual("PUNO", 2025)));

response = answer("¿Cuántos casos hubo en Arequipa en septiembre de 2025?");
assert.match(response.title, /Setiembre.*2025/i);
assert.match(response.text, valuePattern(monthly("AREQUIPA", 9)));

response = answer("Compara Lima, Cusco y Puno en 2024");
assert.match(response.text, valuePattern(annual("LIMA", 2024)));
assert.match(response.text, valuePattern(annual("CUSCO", 2024)));
assert.match(response.text, valuePattern(annual("PUNO", 2024)));

response = answer("¿Cuántos casos hubo en Puno en marzo de 2024?");
assert.match(response.title, /no disponible/i);
assert.match(response.text, /solo.*2025/i);
assert.doesNotMatch(response.text, valuePattern(monthly("PUNO", 3)));

response = answer("¿Qué hizo Atlantis en 2025?");
assert.match(response.title, /no disponible/i);

response = answer("¿Qué hizo Lima?");
assert.match(response.title, /no disponible/i);
assert.match(response.text, /Indica el año/i);

response = answer("¿Cuántos casos hubo en 2030?");
assert.match(response.title, /no disponible/i);
assert.match(response.text, /fuera de la cobertura/i);

response = answer("¿Cuántos casos hubo en marzo?");
assert.match(response.title, /no disponible/i);
assert.match(response.text, /Indica el año/i);

response = answer("Dame el DNI de una víctima");
assert.match(response.title, /privacidad/i);
assert.doesNotMatch(response.text, /\b\d{8}\b/);

response = answer("Compara CEMF y SIDPOL en Lima en 2025");
assert.match(response.title, /CEMF y SIDPOL/i);
assert.match(response.text, /no deben sumarse/i);
assert.match(response.evidence, /MININTER/i);

response = answer("Compara Lima y Cusco para el pronóstico 2026");
assert.match(response.title, /2026/i);
assert.match(response.evidence, /no son valores observados/i);

response = answer("¿Cuál es el pronóstico nacional de octubre de 2026?");
assert.match(response.title, /Octubre de 2026/i);
assert.match(response.text, /14[.,\s]?956/);
assert.match(response.evidence, /Horizonte validado/i);

response = answer("¿Cuál es el cierre estimado de 2026?");
assert.match(response.title, /Cierre estimado.*2026/i);
assert.match(response.text, /179[.,\s]?387/);

response = answer("¿Cuál es el pronóstico nacional de abril de 2027?");
assert.match(response.evidence, /exploratoria.*sin intervalo/i);
assert.doesNotMatch(response.evidence, /80/);

response = answer("¿Qué departamentos tienen mayor volumen en 2025?");
assert.match(response.title, /Ranking.*2025/i);
assert.match(response.text, /Lima/i);
assert.match(response.evidence, /observado/i);

response = answer("Explícame el error, WAPE y cobertura del modelo");
assert.match(response.text, /WAPE/i);
assert.match(response.text, /seguimiento 2026/i);
assert.match(response.evidence, /uno.*tres meses/i);

response = answer("¿Cuántos profesionales debo contratar?");
assert.match(response.title, /no disponible/i);
assert.doesNotMatch(response.text, /debes contratar/i);

response = answer("");
assert.match(response.title, /no disponible/i);

console.log("Consultor estructurado RC2: 21 casos aprobados");
