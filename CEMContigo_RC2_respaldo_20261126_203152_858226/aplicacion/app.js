(() => {
  "use strict";

  const data = window.CEM_DATA;
  const departmentGeo = window.CEM_GEO;
  if (!data) {
    document.body.innerHTML = '<main style="max-width:760px;margin:60px auto;font-family:Arial;padding:24px"><h1>No se pudo cargar la información</h1><p>Verifica que el archivo <strong>datos.js</strong> se encuentre junto a la aplicación.</p></main>';
    return;
  }

  const number = new Intl.NumberFormat("es-PE", { maximumFractionDigits: 0 });
  const oneDecimal = new Intl.NumberFormat("es-PE", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const monthFormat = new Intl.DateTimeFormat("es-PE", { month: "long", year: "numeric", timeZone: "UTC" });
  const shortMonth = new Intl.DateTimeFormat("es-PE", { month: "short", year: "2-digit", timeZone: "UTC" });
  const longDate = new Intl.DateTimeFormat("es-PE", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const svgNS = "http://www.w3.org/2000/svg";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const createSvg = (tag, attrs = {}, text = "") => {
    const node = document.createElementNS(svgNS, tag);
    Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, String(value)));
    if (text) node.textContent = text;
    return node;
  };
  const titleCase = value => value.toLowerCase().replace(/(^|\s)\S/g, char => char.toUpperCase());

  function activateView(id) {
    $$(".view").forEach(view => view.classList.toggle("is-visible", view.id === id));
    $$(".nav-item").forEach(button => {
      const active = button.dataset.view === id;
      button.classList.toggle("is-active", active);
      if (active) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });
    const view = document.getElementById(id);
    if (view) {
      view.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    $("#sidebar").classList.remove("is-open");
    $("#menuButton")?.setAttribute("aria-expanded", "false");
    $("#menuButton")?.setAttribute("aria-label", "Abrir menú");
  }

  $$(".nav-item").forEach(button => button.addEventListener("click", () => activateView(button.dataset.view)));
  $$('[data-jump]').forEach(button => button.addEventListener("click", () => activateView(button.dataset.jump)));
  $("#menuButton")?.addEventListener("click", event => {
    const open = $("#sidebar").classList.toggle("is-open");
    event.currentTarget.setAttribute("aria-expanded", String(open));
    event.currentTarget.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && $("#sidebar").classList.contains("is-open")) {
      $("#sidebar").classList.remove("is-open");
      $("#menuButton")?.setAttribute("aria-expanded", "false");
      $("#menuButton")?.setAttribute("aria-label", "Abrir menú");
      $("#menuButton")?.focus();
    }
  });

  function populateKpis() {
    const generatedOn = new Date(`${data.meta.generated_on}T00:00:00Z`);
    $("#projectUpdate").textContent = Number.isNaN(generatedOn.getTime())
      ? data.meta.generated_on
      : longDate.format(generatedOn);
    $("#kpi2025").textContent = number.format(data.kpis.cases_2025);
    $("#kpi2026Observed").textContent = number.format(data.kpis.cases_2026_observed);
    $("#kpi2026Forecast").textContent = number.format(data.kpis.estimated_2026);
    $("#kpiCenters").textContent = number.format(data.kpis.cem_2025);
    const delta = data.kpis.estimated_2026 / data.kpis.cases_2025 - 1;
    $("#kpiForecastDelta").textContent = `${delta >= 0 ? "+" : ""}${oneDecimal.format(delta * 100)} % frente a 2025`;
    $("#executiveInsight").textContent = `Hasta octubre de 2026 se registraron ${number.format(data.kpis.cases_2026_observed)} casos. El cierre central se estima en ${number.format(data.kpis.estimated_2026)}; el valor debe leerse junto con su intervalo y actualizarse cuando se publiquen nuevos meses.`;
  }

  function linePath(points, xScale, yScale, valueKey = "cases") {
    return points.map((point, index) => `${index ? "L" : "M"}${xScale(point, index).toFixed(1)},${yScale(point[valueKey]).toFixed(1)}`).join(" ");
  }

  function chartMark(mark, text, index) {
    mark.dataset.ficha = text;
    mark.setAttribute("aria-label", text);
    mark.setAttribute("tabindex", index === 0 ? "0" : "-1");
    mark.setAttribute("role", "button");
    return mark;
  }

  function drawNationalChart(selector = "#nationalChart") {
    const svg = $(selector);
    const points = data.national_series.filter(row => row.date >= "2022-01-01");
    const width = 900, height = 310, margin = { top: 22, right: 22, bottom: 42, left: 62 };
    const innerW = width - margin.left - margin.right;
    const innerH = height - margin.top - margin.bottom;
    const values = points.flatMap(row => [row.cases, row.lower80 || row.cases, row.upper80 || row.cases]);
    const minY = Math.floor(Math.min(...values) * .88 / 1000) * 1000;
    const maxY = Math.ceil(Math.max(...values) * 1.08 / 1000) * 1000;
    const x = (_point, index) => margin.left + index * innerW / Math.max(points.length - 1, 1);
    const y = value => margin.top + (maxY - value) * innerH / (maxY - minY || 1);
    svg.innerHTML = "";
    svg.removeAttribute("aria-labelledby");
    svg.setAttribute("role", "group");
    svg.setAttribute("aria-label", selector === "#forecastChart"
      ? "Evolución mensual de casos CEMF con datos observados hasta octubre de 2026 y pronósticos posteriores"
      : "Evolución mensual nacional de casos CEMF, con datos reales y pronósticos diferenciados");
    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);

    for (let i = 0; i <= 4; i += 1) {
      const value = minY + (maxY - minY) * i / 4;
      const yy = y(value);
      svg.append(createSvg("line", { x1: margin.left, x2: width - margin.right, y1: yy, y2: yy, class: "grid-line" }));
      svg.append(createSvg("text", { x: margin.left - 10, y: yy + 4, "text-anchor": "end", class: "axis-label" }, number.format(value)));
    }
    points.forEach((point, index) => {
      if (index % 6 === 0 || index === points.length - 1) {
        svg.append(createSvg("text", { x: x(point, index), y: height - 14, "text-anchor": "middle", class: "axis-label" }, shortMonth.format(new Date(`${point.date}T00:00:00Z`)).replace(".", "")));
      }
    });

    const firstForecast = points.findIndex(point => /Pronóstico validado|Proyección exploratoria/.test(point.status));
    const validatedPoints = points.filter(point => point.status === "Pronóstico validado");
    const firstValidated = points.findIndex(point => point.status === "Pronóstico validado");
    if (validatedPoints.length) {
      const upper = validatedPoints.map((point, index) => `${x(point, firstValidated + index)},${y(point.upper80)}`).join(" ");
      const lower = [...validatedPoints].reverse().map((point, reverseIndex) => {
        const index = validatedPoints.length - 1 - reverseIndex;
        return `${x(point, firstValidated + index)},${y(point.lower80)}`;
      }).join(" ");
      svg.append(createSvg("polygon", { points: `${upper} ${lower}`, fill: "#d8bfdc", opacity: ".42" }));
      const dividerX = x(points[firstForecast], firstForecast);
      svg.append(createSvg("line", { x1: dividerX, x2: dividerX, y1: margin.top, y2: height - margin.bottom, stroke: "#8b1e5a", "stroke-dasharray": "5 5", "stroke-width": 1.4 }));
      svg.append(createSvg("text", { x: dividerX + 7, y: margin.top + 12, class: "axis-title" }, "Inicio del pronóstico"));
    }
    const realPoints = points.slice(0, firstForecast < 0 ? points.length : firstForecast);
    const forecastLine = firstValidated > 0 ? points.slice(firstValidated - 1, firstValidated + validatedPoints.length) : [];
    const firstExploratory = points.findIndex(point => point.status === "Proyección exploratoria");
    const exploratoryLine = firstExploratory > 0 ? points.slice(firstExploratory - 1) : [];
    svg.append(createSvg("path", { d: linePath(realPoints, x, y), fill: "none", stroke: "#314b8c", "stroke-width": 3, "stroke-linejoin": "round", "stroke-linecap": "round" }));
    if (forecastLine.length) svg.append(createSvg("path", { d: linePath(forecastLine, (point, index) => x(point, firstValidated - 1 + index), y), fill: "none", stroke: "#54275e", "stroke-width": 3, "stroke-dasharray": "7 5", "stroke-linecap": "round" }));
    if (exploratoryLine.length) svg.append(createSvg("path", { d: linePath(exploratoryLine, (point, index) => x(point, firstExploratory - 1 + index), y), fill: "none", stroke: "#8a6b34", "stroke-width": 2.5, "stroke-dasharray": "2 7", "stroke-linecap": "round" }));

    points.forEach((point, index) => {
      const color = point.status === "Proyección exploratoria" ? "#8a6b34" : point.status === "Pronóstico validado" ? "#54275e" : "#314b8c";
      const circle = createSvg("circle", { cx: x(point, index), cy: y(point.cases), r: 5, fill: color, stroke: "#fff", "stroke-width": 1.5 });
      const month = monthFormat.format(new Date(`${point.date}T00:00:00Z`));
      const interval = point.status === "Pronóstico validado" && point.lower80 != null && point.upper80 != null
        ? ` · Intervalo con objetivo 80 % de ${number.format(point.lower80)} a ${number.format(point.upper80)}` : "";
      svg.append(chartMark(circle, `${month} · ${number.format(point.cases)} casos · ${point.status}${interval}`, index));
    });
    window.CEMChartDetails?.(svg, {
      left: margin.left, right: width - margin.right, top: margin.top, bottom: height - margin.bottom,
      scope: "Perú", source: "Serie nacional CEMContigo / Warmi Ñan", unit: "casos"
    }, points.map((row, index) => {
      const kind = {
        "Pronóstico validado": "pronostico",
        "Proyección exploratoria": "exploratorio"
      }[row.status] || "observado";
      return { ...row, x: x(row, index), y: y(row.cases), value: row.cases, kind };
    }));

  }

  function drawBarChart(svg, rows, valueKey, color, labelFormatter = row => row.label) {
    const width = 900, height = 255, margin = { top: 18, right: 18, bottom: 42, left: 56 };
    const innerW = width - margin.left - margin.right;
    const innerH = height - margin.top - margin.bottom;
    const maximum = Math.max(...rows.map(row => Number(row[valueKey])), 1);
    const magnitude = 10 ** Math.floor(Math.log10(maximum / 4));
    const step = [1, 2, 2.5, 3, 4, 5, 6, 7.5, 10].find(level => level * magnitude >= maximum / 4);
    const max = step * magnitude * 4;
    const barW = innerW / rows.length * .68;
    svg.innerHTML = "";
    svg.removeAttribute("aria-labelledby");
    const chartLabels = {
      historyChart: "Casos CEMF agregados por mes para el ámbito territorial seleccionado",
      sidpolChart: "Hechos de violencia registrados mensualmente por la Policía Nacional en SIDPOL",
    };
    svg.setAttribute("role", "group");
    svg.setAttribute("aria-label", chartLabels[svg.id] || "Gráfico de barras con datos agregados");
    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
    for (let i = 0; i <= 4; i += 1) {
      const value = max * i / 4;
      const yy = margin.top + innerH - innerH * i / 4;
      svg.append(createSvg("line", { x1: margin.left, x2: width - margin.right, y1: yy, y2: yy, class: "grid-line" }));
      svg.append(createSvg("text", { x: margin.left - 8, y: yy + 4, "text-anchor": "end", class: "axis-label" }, number.format(value)));
    }
    rows.forEach((row, index) => {
      const value = Number(row[valueKey]);
      const x = margin.left + (index + .5) * innerW / rows.length - barW / 2;
      const h = value / max * innerH;
      const y = margin.top + innerH - h;
      const bar = createSvg("rect", { x, y: h ? y : y - 2, width: barW, height: h || 2, rx: 4, fill: color, opacity: .9 });
      const period = row.date ? monthFormat.format(new Date(`${row.date}T00:00:00Z`)) : row.label;
      const unit = svg.id === "sidpolChart" ? "hechos registrados en SIDPOL" : "casos atendidos por los CEMF";
      svg.append(chartMark(bar, `${period} · ${number.format(value)} ${unit}`, index));
      if (svg.id !== "sidpolChart" || index % 3 === 0 || index === rows.length - 1) {
        svg.append(createSvg("text", { x: x + barW / 2, y: height - 15, "text-anchor": "middle", class: "axis-label" }, labelFormatter(row)));
      }
    });
    const sidpol = svg.id === "sidpolChart";
    const scope = sidpol ? "Perú" : $("#historyTitle").textContent.split(" · ")[0];
    const statuses = new Map(data.national_series.map(row => [row.date, row.status]));
    window.CEMChartDetails?.(svg, {
      left: margin.left, right: width - margin.right, top: margin.top, bottom: height - margin.bottom,
      scope, source: sidpol ? "PNP / SIDPOL" : "Warmi Ñan / MIMP",
      unit: sidpol ? "hechos registrados" : "casos atendidos", bars: true, barWidth: barW
    }, rows.map((row, index) => ({
      date: row.date,
      value: Number(row[valueKey]),
      x: margin.left + (index + .5) * innerW / rows.length,
      y: margin.top + innerH - Number(row[valueKey]) / max * innerH,
      status: sidpol ? "Registro policial" : statuses.get(row.date) || "Observado",
      kind: sidpol ? "sidpol" : "observado"
    })));

  }

  function populateTopDepartments() {
    const rows = [...data.departments].sort((a, b) => b.forecast_cases - a.forecast_cases).slice(0, 6);
    const max = rows[0]?.forecast_cases || 1;
    $("#topDepartments").innerHTML = rows.map(row => `<div class="rank-row" tabindex="0" data-ficha="${titleCase(row.department)} · ${number.format(row.forecast_cases)} casos · Cierre estimado" aria-label="${titleCase(row.department)}, ${number.format(row.forecast_cases)} casos estimados"><span class="rank-label" title="${titleCase(row.department)}">${titleCase(row.department)}</span><div class="bar-track"><div class="bar-fill" style="width:${row.forecast_cases / max * 100}%"></div></div><span class="rank-value">${number.format(row.forecast_cases)}</span></div>`).join("");
  }

  function setupHistory() {
    const year = $("#historyYear");
    const territory = $("#historyDepartment");
    const rows = data.department_month_history;
    const years = [...new Set(rows.map(r => r.year))].sort((a,b) => b-a);
    years.forEach(y => year.add(new Option(String(y), String(y))));
    [...new Set(rows.map(r => r.department))].sort()
      .forEach(d => territory.add(new Option(titleCase(d), d)));
    const render = () => {
      const grouped = new Map();
      rows.filter(r => r.year === Number(year.value) && (territory.value === "ALL" || r.department === territory.value))
        .forEach(r => grouped.set(r.month, (grouped.get(r.month) || 0) + r.cases));
      const labels = ["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Set","Oct","Nov","Dic"];
      const groups = [...grouped.entries()].sort((a,b) => a[0]-b[0])
        .map(([month,cases]) => ({ label: labels[month-1], date: `${year.value}-${String(month).padStart(2, "0")}-01`, cases }));
      const scope = territory.value === "ALL" ? "Perú" : titleCase(territory.value);
      $("#historyTitle").textContent = `${scope} · ${year.value}`;
      drawBarChart($("#historyChart"), groups, "cases", "#314b8c");
      const total = groups.reduce((sum,r) => sum+r.cases, 0);
      const period = year.value === "2026" ? "Enero–octubre, preliminar" : "Enero–diciembre";
      $("#historySummary").textContent = `${period} · ${number.format(total)} casos · Warmi Ñan / MIMP`;
    };
    [year, territory].forEach(el => el.addEventListener("change", render));
    $("#resetHistory").addEventListener("click", () => { year.value = String(years[0]); territory.value = "ALL"; render(); });
    render();
  }

  function renderComposition(dimension, target) {
    const rows = data.composition_2025.filter(row => row.dimension === dimension).sort((a, b) => b.cases - a.cases);
    const max = rows[0]?.cases || 1;
    $(target).innerHTML = rows.map(row => `<div class="composition-row" tabindex="0" data-ficha="${row.category || "No informado"} · ${number.format(row.cases)} casos · ${oneDecimal.format(row.share * 100)} % del perfil nacional de 2025" aria-label="${row.category || "No informado"}, ${number.format(row.cases)} casos"><span>${row.category || "No informado"}</span><strong>${oneDecimal.format(row.share * 100)} %</strong><div class="bar-track"><div class="bar-fill" style="width:${row.cases / max * 100}%"></div></div></div>`).join("");
  }

  function renderSidpol() {
    const byMonth = data.sidpol_national.slice(-24).map(row => ({ ...row, label: shortMonth.format(new Date(`${row.date}T00:00:00Z`)).replace(".", "") }));
    drawBarChart($("#sidpolChart"), byMonth, "reports", "#5c667a");
  }

  function renderForecast() {
    $("#selectedModel").textContent = data.national_summary.selected_model;
    const months = data.national_series.filter(row => row.status === "Pronóstico validado");
    $("#forecastCards").innerHTML = months.map(row => `<div class="forecast-month"><span>${titleCase(monthFormat.format(new Date(`${row.date}T00:00:00Z`)))}</span><strong>${number.format(row.cases)}</strong><small>Intervalo con objetivo 80 %: ${number.format(row.lower80)} a ${number.format(row.upper80)} casos</small></div>`).join("");
    const metrics = data.model_metrics.filter(row => row.scope === "Nacional mensual").sort((a, b) => a.wmape - b.wmape).slice(0, 6);
    $("#modelMetrics").innerHTML = metrics.map(row => `<div class="model-row ${row.model === data.national_summary.selected_model ? "is-selected" : ""}"><div><strong>${row.model}</strong><br><span>MAE ${number.format(row.mae)} · RMSE ${number.format(row.rmse)}</span></div><span class="model-score">${oneDecimal.format(row.wmape * 100)} %</span></div>`).join("");
  }

  function territoryRows() {
    const query = $("#territorySearch").value.trim().toUpperCase();
    const sort = $("#territorySort").value;
    const rows = data.departments.filter(row => row.department.includes(query));
    const compare = {
      forecast: (a, b) => b.forecast_cases - a.forecast_cases,
      rate: (a, b) => b.rate_per_100k - a.rate_per_100k,
      change: (a, b) => b.change_vs_2025 - a.change_vs_2025,
      name: (a, b) => a.department.localeCompare(b.department, "es"),
    }[sort];
    return rows.sort(compare);
  }

  function renderTerritoryMap(filteredRows) {
    const svg = $("#territoryMap");
    if (!departmentGeo?.features?.length) {
      svg.outerHTML = '<p class="empty-state">La geometría del mapa no está disponible.</p>';
      return;
    }
    const width = 560, height = 640, padding = 18;
    const pairs = [];
    const collectPairs = value => {
      if (Array.isArray(value) && value.length >= 2 && typeof value[0] === "number" && typeof value[1] === "number") {
        pairs.push(value);
      } else if (Array.isArray(value)) {
        value.forEach(collectPairs);
      }
    };
    departmentGeo.features.forEach(feature => collectPairs(feature.geometry.coordinates));
    const xs = pairs.map(pair => pair[0]);
    const ys = pairs.map(pair => pair[1]);
    const bounds = { minX: Math.min(...xs), maxX: Math.max(...xs), minY: Math.min(...ys), maxY: Math.max(...ys) };
    const scale = Math.min((width - 2 * padding) / (bounds.maxX - bounds.minX), (height - 2 * padding) / (bounds.maxY - bounds.minY));
    const offsetX = (width - (bounds.maxX - bounds.minX) * scale) / 2;
    const offsetY = (height - (bounds.maxY - bounds.minY) * scale) / 2;
    const point = pair => [offsetX + (pair[0] - bounds.minX) * scale, height - offsetY - (pair[1] - bounds.minY) * scale];
    const ringPath = ring => ring.map((pair, index) => {
      const [x, y] = point(pair);
      return `${index ? "L" : "M"}${x.toFixed(2)},${y.toFixed(2)}`;
    }).join(" ") + " Z";
    const geometryPath = geometry => {
      const polygons = geometry.type === "Polygon" ? [geometry.coordinates] : geometry.coordinates;
      return polygons.flatMap(polygon => polygon.map(ringPath)).join(" ");
    };
    const rowByName = new Map(data.departments.map(row => [row.department, row]));
    const filteredNames = new Set(filteredRows.map(row => row.department));
    const ordered = [...data.departments].sort((a, b) => a.forecast_cases - b.forecast_cases);
    const rankByName = new Map(ordered.map((row, index) => [row.department, index]));
    const query = $("#territorySearch").value.trim().toUpperCase();
    const exact = rowByName.has(query) ? query : null;
    const detail = $("#territoryMapDetail");
    const showDetail = name => {
      const row = rowByName.get(name);
      if (!row) return;
      const change = row.change_vs_2025 * 100;
      detail.innerHTML = `<span class="panel-kicker">${row.department === exact ? "Seleccionado" : "Departamento"}</span><h4>${titleCase(row.department)}</h4><dl><div><dt>Real 2025</dt><dd>${number.format(row.actual_2025 ?? row.lag1)}</dd></div><div><dt>Pronóstico 2026</dt><dd>${number.format(row.forecast_cases)}</dd></div><div><dt>Rango orientativo</dt><dd>${number.format(row.lower80)}–${number.format(row.upper80)}</dd></div><div><dt>Variación</dt><dd>${change >= 0 ? "+" : ""}${oneDecimal.format(change)} %</dd></div></dl>`;
    };
    svg.innerHTML = "";
    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
    departmentGeo.features.forEach(feature => {
      const name = feature.properties.NOMBDEP;
      const row = rowByName.get(name);
      if (!row) return;
      const rank = rankByName.get(name) ?? 0;
      const ratio = rank / Math.max(ordered.length - 1, 1);
      const path = createSvg("path", {
        d: geometryPath(feature.geometry),
        class: `map-department${name === exact ? " is-selected" : ""}${filteredNames.has(name) ? "" : " is-filtered"}`,
        fill: `hsl(330 48% ${88 - ratio * 43}%)`,
        "fill-rule": "evenodd",
        tabindex: 0,
        role: "button",
        "aria-pressed": String(name === exact),
        "aria-label": `${titleCase(name)}: ${number.format(row.forecast_cases)} casos proyectados para 2026`,
      });
      const select = () => {
        $("#territorySearch").value = name;
        renderTerritory();
        $("#territoryMap").focus({ preventScroll: true });
      };
      path.addEventListener("mouseenter", () => showDetail(name));
      path.addEventListener("focus", () => showDetail(name));
      path.addEventListener("click", select);
      path.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          select();
        }
      });
      svg.append(path);
    });
    if (exact) showDetail(exact);
  }

  function renderTerritory() {
    const rows = territoryRows();
    renderTerritoryMap(rows);
    if (!rows.length) {
      const message = '<p class="empty-state" role="status">No hay coincidencias. Prueba con otro nombre de departamento o restablece la búsqueda.</p>';
      $("#territoryBars").innerHTML = message;
      $("#territoryTableBody").innerHTML = '<tr><td colspan="6">No se encontraron resultados para el filtro aplicado.</td></tr>';
      return;
    }
    const max = Math.max(...rows.map(row => row.forecast_cases), 1);
    $("#territoryBars").innerHTML = rows.map(row => `<div class="territory-bar-row"><span class="rank-label" title="${titleCase(row.department)}">${titleCase(row.department)}</span><div class="bar-track"><div class="bar-fill" style="width:${row.forecast_cases / max * 100}%"></div></div><span class="rank-value">${number.format(row.forecast_cases)}</span></div>`).join("");
    $("#territoryTableBody").innerHTML = rows.map(row => {
      const deltaClass = row.change_vs_2025 >= 0 ? "delta-up" : "delta-down";
      return `<tr><td>${titleCase(row.department)}</td><td>${number.format(row.actual_2025 ?? row.lag1)}</td><td>${number.format(row.forecast_cases)}</td><td>${number.format(row.lower80)}–${number.format(row.upper80)}</td><td class="${deltaClass}">${row.change_vs_2025 >= 0 ? "+" : ""}${oneDecimal.format(row.change_vs_2025 * 100)} %</td><td>${oneDecimal.format(row.rate_per_100k)}</td></tr>`;
    }).join("");
  }

  $("#territorySearch").addEventListener("input", renderTerritory);
  $("#territorySort").addEventListener("change", renderTerritory);

  function downloadCsv(filename, rows) {
    if (!rows.length) return;
    const headers = Object.keys(rows[0]);
    const escape = value => `"${String(value ?? "").replaceAll('"', '""')}"`;
    const csv = "\ufeff" + [headers.map(escape).join(","), ...rows.map(row => headers.map(header => escape(row[header])).join(","))].join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url; link.download = filename; link.click();
    URL.revokeObjectURL(url);
  }
  $("#downloadNational").addEventListener("click", () => downloadCsv("cemcontigo_serie_nacional.csv", data.national_series));
  $("#downloadTerritory").addEventListener("click", () => downloadCsv("cemcontigo_pronostico_departamental.csv", territoryRows()));

  function setupScenario() {
    const controls = [$("#scenarioDemand"), $("#scenarioProductivity"), $("#scenarioStaff"), $("#scenarioReserve")];
    const readSavedScenario = () => {
      try {
        const value = localStorage.getItem("cemcontigoScenario");
        return value ? JSON.parse(value) : null;
      } catch (_error) {
        return null;
      }
    };
    const writeSavedScenario = scenario => {
      try {
        localStorage.setItem("cemcontigoScenario", JSON.stringify(scenario));
        return true;
      } catch (_error) {
        return false;
      }
    };
    $("#scenarioDemand").value = data.kpis.estimated_2026;
    const render = () => {
      const demand = Number($("#scenarioDemand").value);
      const productivity = Number($("#scenarioProductivity").value);
      const staff = Number($("#scenarioStaff").value);
      const reserve = Number($("#scenarioReserve").value) / 100;
      const required = Math.ceil(demand * (1 + reserve) / (productivity * 12));
      const gap = staff - required;
      $("#scenarioDemandOutput").textContent = `${number.format(demand)} casos`;
      $("#productivityOutput").textContent = `${productivity}`;
      $("#staffOutput").textContent = number.format(staff);
      $("#reserveOutput").textContent = `${oneDecimal.format(reserve * 100)} %`;
      $("#requiredStaff").textContent = number.format(required);
      const coverage = Math.min(staff / Math.max(required, 1), 1);
      $("#gapMeterFill").style.width = `${coverage * 100}%`;
      $("#gapMeterFill").style.background = gap >= 0 ? "#006b72" : gap > -required * .15 ? "#9a5700" : "#a12b3a";
      $("#scenarioNarrative").innerHTML = gap >= 0 ? `Con estos supuestos habría una holgura equivalente a <strong>${number.format(gap)}</strong> profesionales.` : `Con estos supuestos aparece una brecha equivalente a <strong>${number.format(Math.abs(gap))}</strong> profesionales. No es una recomendación de contratación.`;
    };
    controls.forEach(control => control.addEventListener("input", render));
    $("#saveScenario").addEventListener("click", () => {
      const scenario = Object.fromEntries(controls.map(control => [control.id, control.value]));
      $("#scenarioSaved").textContent = writeSavedScenario(scenario)
        ? "Escenario guardado localmente. No se enviaron datos a ningún servidor."
        : "El navegador bloqueó el almacenamiento local. El escenario sigue visible, pero no se conservará al cerrar.";
    });
    const saved = readSavedScenario();
    if (saved) controls.forEach(control => { if (saved[control.id] != null) control.value = saved[control.id]; });
    render();
  }

  function answerQuestion(question) {
    const response = window.CEM_CONSULTOR?.answer(data, question);
    if (!response) return;
    $("#answerTitle").textContent = response.title;
    $("#answerText").textContent = response.text;
    $("#answerEvidence").textContent = response.evidence;
  }
  $("#askConsultant").addEventListener("click", () => answerQuestion($("#consultantQuestion").value));
  $("#consultantQuestion").addEventListener("keydown", event => { if (event.key === "Enter") answerQuestion(event.currentTarget.value); });
  $$(".suggestions button").forEach(button => button.addEventListener("click", () => { $("#consultantQuestion").value = button.textContent; answerQuestion(button.textContent); }));

  function renderSources() {
    $("#sourcesList").innerHTML = data.sources.map(source => `<div class="source-item"><a href="${source.url}" target="_blank" rel="noopener noreferrer">${source.name}</a><p>${source.use}</p></div>`).join("");
  }

  populateKpis();
  drawNationalChart();
  populateTopDepartments();
  setupHistory();
  renderComposition("tipo_violencia", "#violenceComposition");
  renderComposition("riesgo", "#riskComposition");
  renderSidpol();
  renderForecast();
  drawNationalChart("#forecastChart");
  renderTerritory();
  setupScenario();
  renderSources();
  $("#loadingState").hidden = true;
})();
