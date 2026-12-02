(() => {
  "use strict";
  const panel = document.querySelector("#cem-groq-panel");
  const actions = panel?.querySelector(".cq-actions");
  if (!actions) return;

  const make = (tag, text) => {
    const element = document.createElement(tag);
    if (text !== undefined) element.textContent = text;
    return element;
  };
  const style = make("style", `
    .cem-datos-consulta { padding:12px 14px; margin:14px 0; border:1px solid #ded3e7;
      border-radius:12px; background:#faf8fc; min-width:0; }
    .cem-datos-consulta summary { color:#512662; font-weight:700; cursor:pointer; }
    .cem-datos-consulta .cem-export-controls { display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin:12px 0; }
    .cem-datos-consulta button { padding:7px 12px; color:#512662; }
    .cem-datos-consulta .cem-export-preview { max-height:340px; max-width:100%; overflow:auto; background:#fff; }
    .cem-datos-consulta table { border-collapse:collapse; font-size:.88rem; width:100%; }
    .cem-datos-consulta th { position:sticky; top:0; background:#f2edf7; color:#352341; white-space:nowrap; }
    .cem-datos-consulta :is(th,td) { padding:6px 10px; text-align:left; border-bottom:1px solid #ede8f2; }
  `);
  document.head.append(style);

  const box = make("details");
  box.className = "cem-datos-consulta";
  box.setAttribute("data-html2canvas-ignore", "");
  box.hidden = true;
  box.innerHTML = `<summary>Datos analizados y descargas</summary>
    <div class="cem-export-controls">
      <select aria-label="Tabla de resultados"></select>
      <button type="button" class="secondary-button" data-export="csv">Descargar tabla CSV</button>
      <button type="button" class="secondary-button" data-export="json">Descargar resultado JSON</button>
    </div>
    <p class="panel-note" role="status"></p>
    <div class="cem-export-preview" tabindex="0" role="region" aria-label="Vista previa de datos"></div>`;
  actions.before(box);

  const tableSelect = box.querySelector("select");
  const csv = box.querySelector('[data-export="csv"]');
  const json = box.querySelector('[data-export="json"]');
  const status = box.querySelector("p");
  const preview = box.querySelector(".cem-export-preview");
  const display = new Intl.NumberFormat("es-PE", {maximumFractionDigits:8});
  const friendly = {
    nombre:"Periodo o territorio", valor:"Valor", x:"Observado (eje X)", casos:"Casos",
    estado:"Estado", inferior:"Límite inferior", superior:"Límite superior",
    interior_inf:"Banda interior inferior", interior_sup:"Banda interior superior",
    serie:"Serie o modelo", central:"Escenario central", delta:"Diferencia", nota:"Detalle",
    dep:"Departamento", etiqueta:"Indicador", unidad:"Unidad", periodo:"Periodo del mapa"
  };
  let result;
  let tables = new Map();

  function rowsFrom(rows, extra = {}) {
    if (!Array.isArray(rows)) return [];
    return rows.map(row => {
      const fields = Object.entries(row).filter(([,v]) =>
        v === null || ["string","number","boolean"].includes(typeof v));
      return {...Object.fromEntries(fields), ...extra};
    });
  }

  function headers(rows) {
    return [...new Set(rows.flatMap(Object.keys))];
  }

  function selectedRows() {
    return tables.get(tableSelect.value) || [];
  }

  function draw() {
    preview.replaceChildren();
    if (!box.open || !result) return;
    const rows = selectedRows();
    status.textContent = rows.length
      ? display.format(rows.length) + " filas · " + (result.fuente || "CEMContigo")
      : "La respuesta contiene una explicación. Puedes descargarla en JSON.";
    if (!rows.length) return;

    const table = make("table");
    const columns = headers(rows);
    const header = table.createTHead().insertRow();
    for (const key of columns) {
      const th = make("th", friendly[key] || key.replaceAll("_", " "));
      th.scope = "col";
      header.append(th);
    }
    const body = table.createTBody();
    for (const row of rows) {
      const tr = body.insertRow();
      for (const key of columns) {
        const value = row[key];
        tr.append(make("td", typeof value === "number" ? display.format(value) : value ?? "—"));
      }
    }
    preview.append(table);
  }

  function csvCell(value) {
    let text = String(value ?? "");
    if (typeof value === "string" && /^(?:\s*[=+@-]|[\t\r\n])/.test(text)) text = "'" + text;
    return '"' + text.replaceAll('"', '""') + '"';
  }

  function download(kind, content, suffix) {
    const date = new Date().toISOString().slice(0, 10);
    const blob = new Blob([content], { type:kind + ";charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = make("a");
    link.href = url;
    link.download = "cemcontigo-" + date + "-" + suffix;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }

  csv.onclick = () => {
    const rows = selectedRows().map(row => ({...row, fuente:result.fuente}));
    if (!rows.length) return;
    const columns = headers(rows);
    const lines = [columns.map(csvCell).join(","),
      ...rows.map(row => columns.map(key => csvCell(row[key])).join(","))];
    download("text/csv", "\uFEFF" + lines.join("\r\n") + "\r\n", tableSelect.value + ".csv");
  };
  json.onclick = () => {
    if (result) download("application/json", JSON.stringify(result, null, 2), "consulta.json");
  };
  tableSelect.onchange = draw;
  box.ontoggle = draw;

  panel.addEventListener("cem:consulta", event => {
    const data = event.detail;
    if (!data) return;
    const graph = rowsFrom(data.grafico?.puntos, data.grafico?.unidad ? {unidad:data.grafico.unidad} : {});
    const map = rowsFrom(data.mapa, data.periodo_mapa ? {periodo:data.periodo_mapa} : {});
    const indicators = rowsFrom(data.indicadores);
    if (!graph.length) {
      panel.querySelector(".cem-view-buttons button")?.click();
    }
    result = {
      version:1,
      consulta:panel.querySelector(".cq-peticion")?.textContent.replace(/^Consulta · /, "") || "",
      titulo:data.titulo || "",
      resumen:data.resumen || "",
      fuente:data.fuente || "",
      enlace_fuente:data.enlace_fuente || null,
      lectura:data.lectura || "",
      tipo_grafico:data.grafico?.tipo || null,
      modelo_activo:data.grafico?.activo || null,
      periodo_mapa:data.periodo_mapa || null,
      datos:{grafico:graph, mapa:map, indicadores:indicators}
    };
    const current = tableSelect.value;
    tables = new Map(Object.entries(result.datos).filter(([,rows]) => rows.length));
    const names = {grafico:"Datos del gráfico", mapa:"Datos del mapa", indicadores:"Indicadores"};
    tableSelect.replaceChildren(...[...tables.keys()].map(key => new Option(names[key], key)));
    if (tables.has(current)) tableSelect.value = current;
    tableSelect.hidden = csv.hidden = tables.size === 0;
    box.hidden = false;
    draw();
  });
})();