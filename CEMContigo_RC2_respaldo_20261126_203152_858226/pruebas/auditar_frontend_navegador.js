"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");

const root = path.resolve(__dirname, "..");
const getArg = (name, fallback) => {
  const index = process.argv.indexOf(name);
  return index >= 0 && process.argv[index + 1] ? process.argv[index + 1] : fallback;
};
const url = getArg("--url", process.env.CEMCONTIGO_URL || "http://127.0.0.1:8765/");
const output = path.resolve(getArg("--output", path.join(__dirname, "browser_audit_current.json")));
const screenshotsDir = path.resolve(getArg("--screenshots-dir", path.join(root, "capturas")));
const requestedExecutable = process.env.CHROMIUM_PATH;
const systemChromium = "/usr/bin/chromium";
const launchOptions = requestedExecutable
  ? { executablePath: requestedExecutable }
  : fs.existsSync(systemChromium)
    ? { executablePath: systemChromium }
    : {};

fs.mkdirSync(path.dirname(output), { recursive: true });
fs.mkdirSync(screenshotsDir, { recursive: true });

const viewports = [
  { name: "escritorio", width: 1440, height: 1000 },
  { name: "movil", width: 390, height: 844 },
];
const viewIds = ["panorama", "historico", "pronostico", "territorio", "escenarios", "consultor", "metodologia"];

async function openView(page, viewport, id) {
  if (viewport.name === "movil") {
    const menu = page.locator("#menuButton");
    if (await menu.getAttribute("aria-expanded") !== "true") await menu.click();
  }
  await page.locator(`.nav-item[data-view="${id}"]`).click();
  await page.locator(`#${id}`).waitFor({ state: "visible" });
  await page.waitForTimeout(300);
}

async function screenshot(page, filename) {
  await page.evaluate(() => {
    if (document.activeElement && typeof document.activeElement.blur === "function") {
      document.activeElement.blur();
    }
    const skipLink = document.querySelector(".skip-link");
    if (skipLink) skipLink.style.transform = "translateY(-140%)";
    window.scrollTo({ top: 0, behavior: "instant" });
  });
  await page.waitForTimeout(100);
  await page.screenshot({ path: path.join(screenshotsDir, filename), fullPage: true });
  await page.evaluate(() => {
    const skipLink = document.querySelector(".skip-link");
    if (skipLink) skipLink.style.removeProperty("transform");
  });
}

async function auditViewport(browser, viewport) {
  const context = await browser.newContext({ viewport, acceptDownloads: true });
  const page = await context.newPage();
  const consoleErrors = [];
  const pageErrors = [];
  page.on("console", message => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });
  page.on("pageerror", error => pageErrors.push(error.message));
  const result = {
    viewport,
    consoleErrors,
    pageErrors,
    viewChecks: [],
    interactionChecks: {},
    horizontalOverflow: {},
    passed: false,
  };

  try {
    await page.goto(url, { waitUntil: "networkidle" });
    await page.locator("#loadingState").waitFor({ state: "hidden" });
    assert.match(await page.locator("#projectUpdate").innerText(), /2026/);
    assert.match(await page.locator("#kpi2025").innerText(), /169[.,\s]?536/);
    assert.match(await page.locator("#kpi2026Forecast").innerText(), /179[.,\s]?387/);

    await openView(page, viewport, "panorama");
    await screenshot(page, `dashboard_${viewport.name}.png`);

    for (const id of viewIds) {
      await openView(page, viewport, id);
      const heading = await page.locator(`#${id} h2`).first().innerText();
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      result.viewChecks.push({ view: id, visible: true, heading });
      result.horizontalOverflow[id] = overflow;
      assert.ok(overflow <= 1, `${id} tiene desbordamiento horizontal de ${overflow}px`);
    }

    await openView(page, viewport, "pronostico");
    const forecastCards = page.locator("#forecastCards .forecast-month");
    assert.equal(await forecastCards.count(), 3);
    assert.match(await forecastCards.nth(0).innerText(), /14[.,\s]?956/);
    if (viewport.name === "escritorio") await screenshot(page, "pronostico_escritorio.png");

    await openView(page, viewport, "territorio");
    const mapPaths = page.locator("#territoryMap .map-department");
    assert.equal(await mapPaths.count(), 25);
    let arequipa = page.locator('#territoryMap .map-department[aria-label^="Arequipa:"]');
    await arequipa.click();
    assert.equal(await page.locator("#territorySearch").inputValue(), "AREQUIPA");
    assert.match(await page.locator("#territoryMapDetail h4").innerText(), /Arequipa/i);
    if (viewport.name === "escritorio") await screenshot(page, "territorio_escritorio.png");
    else await screenshot(page, "territorio_movil.png");
    await page.locator("#territorySearch").fill("");
    arequipa = page.locator('#territoryMap .map-department[aria-label^="Arequipa:"]');
    await arequipa.focus();
    await arequipa.press("Enter");
    assert.equal(await page.locator("#territorySearch").inputValue(), "AREQUIPA");
    await page.locator("#territorySearch").fill("NO EXISTE");
    assert.match(await page.locator("#territoryBars").innerText(), /No hay coincidencias/i);
    await page.locator("#territorySearch").fill("");
    result.interactionChecks.mapDepartments = 25;
    result.interactionChecks.mapKeyboardSelection = true;
    result.interactionChecks.emptyFilter = true;

    await openView(page, viewport, "escenarios");
    const before = await page.locator("#requiredStaff").innerText();
    await page.locator("#scenarioProductivity").evaluate(element => {
      element.value = "12";
      element.dispatchEvent(new Event("input", { bubbles: true }));
    });
    const after = await page.locator("#requiredStaff").innerText();
    assert.notEqual(before, after);
    await page.locator("#saveScenario").click();
    assert.match(await page.locator("#scenarioSaved").innerText(), /guardado localmente/i);
    result.interactionChecks.simulatorChanged = { before, after };
    result.interactionChecks.scenarioSaved = true;

    await openView(page, viewport, "consultor");
    await page.locator("#consultantQuestion").fill("¿Cuál es el cierre estimado de 2026?");
    await page.locator("#askConsultant").click();
    const answer = await page.locator("#answerText").innerText();
    assert.match(answer, /179[.,\s]?387/);
    result.interactionChecks.consultantAnswered = answer;

    if (viewport.name === "escritorio") {
      await openView(page, viewport, "panorama");
      const [download] = await Promise.all([
        page.waitForEvent("download"),
        page.locator("#downloadNational").click(),
      ]);
      const downloadPath = await download.path();
      assert.equal(download.suggestedFilename(), "cemcontigo_serie_nacional.csv");
      assert.ok(fs.statSync(downloadPath).size > 1000);
      result.interactionChecks.csvDownloadBytes = fs.statSync(downloadPath).size;
    } else {
      await openView(page, viewport, "panorama");
      await page.locator("#menuButton").click();
      assert.equal(await page.locator("#menuButton").getAttribute("aria-expanded"), "true");
      await page.keyboard.press("Escape");
      assert.equal(await page.locator("#menuButton").getAttribute("aria-expanded"), "false");
      result.interactionChecks.mobileMenuEscape = true;
    }

    await page.evaluate(() => localStorage.setItem("cemcontigoScenario", "{json-invalido"));
    await page.reload({ waitUntil: "networkidle" });
    await page.locator("#loadingState").waitFor({ state: "hidden" });
    assert.match(await page.locator("#kpi2025").innerText(), /169[.,\s]?536/);
    result.interactionChecks.corruptStorageRecovery = true;

    assert.deepEqual(consoleErrors, []);
    assert.deepEqual(pageErrors, []);
    result.passed = true;
  } catch (error) {
    result.error = error.stack || String(error);
  } finally {
    await context.close();
  }
  return result;
}

(async () => {
  const browser = await chromium.launch({ ...launchOptions, headless: true, args: ["--no-sandbox"] });
  const results = [];
  try {
    for (const viewport of viewports) results.push(await auditViewport(browser, viewport));
  } finally {
    await browser.close();
  }
  const report = {
    generated_at: new Date().toISOString(),
    target_url: url,
    browser: "Chromium headless",
    results,
    passed: results.every(result => result.passed),
  };
  fs.writeFileSync(output, `${JSON.stringify(report, null, 2)}\n`, "utf8");
  process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
  if (!report.passed) process.exitCode = 1;
})();
