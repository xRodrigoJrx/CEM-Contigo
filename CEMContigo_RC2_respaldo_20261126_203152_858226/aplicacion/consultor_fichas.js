(() => {
  "use strict";
  const panel = document.querySelector("#cem-groq-panel");
  if (!panel) return;
  const result = panel.querySelector(".cq-result");
  const graph = panel.querySelector(".cq-datos,.cq-graph");
  const toggle = panel.querySelector(".cq-toggle");
  if (!result || !graph || !toggle) return;
  const view = panel.closest("#consultor");
  const format = new Intl.NumberFormat("es-PE", { maximumFractionDigits: 2 });
  const normalize = text => String(text || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const make = (tag, text, cls) => {
    const item = document.createElement(tag);
    if (text !== undefined) item.textContent = text;
    if (cls) item.className = cls;
    return item;
  };

  const popup = make("div", undefined, "cem-popup");
  popup.id = "cem-popup";
  popup.hidden = true;
  const heading = make("strong");
  heading.id = "cem-popup-title";
  const value = make("div", undefined, "cem-popup-value");
  const details = make("div", undefined, "cem-popup-details");
  const close = make("button", "×", "cem-popup-close");
  close.type = "button";
  close.setAttribute("aria-label", "Cerrar ficha");
  popup.append(heading, value, details, close);
  document.body.append(popup);

  let data, active, pointerLocation, pinned = false, skipFocus = false;
  let manualToggle = false;
  toggle.addEventListener("click", () => { manualToggle = true; });
  fetch("/api/consultor/config", { cache: "no-store" })
    .then(response => response.ok ? response.json() : null)
    .then(config => {
      if (config?.groq_configurado && !manualToggle && toggle.getAttribute("aria-pressed") !== "true") {
        toggle.click();
      }
    })
    .catch(() => { /* El interruptor conserva su estado manual. */ });

  const pointSelector = ".cq-datos [tabindex][aria-label],.cq-graph [tabindex][aria-label],.cq-geo [tabindex][aria-label]";
  const getPoint = target => target instanceof Element ? target.closest(pointSelector) : null;
  const describe = element => {
    if (element.closest(".cq-geo")) {
      const name = element.dataset.territory || element.dataset.departamento;
      const row = data.mapa?.find(item => normalize(item.nombre) === normalize(name));
      if (!row) return null;
      const tier = element.getAttribute("aria-label").match(/Volumen (alto|medio|bajo)/i)?.[0];
      return {
        title: row.nombre,
        value: format.format(row.casos) + " casos",
        details: [data.diferencia_mapa ? null : tier, data.periodo_mapa, row.nota,
          tier ? "Nivel relativo al volumen del mapa." : "Departamento consultado."].filter(Boolean)
      };
    }
    const index = [...graph.querySelectorAll("[tabindex][aria-label]")].indexOf(element);
    const row = data.grafico.puntos[index];
    if (!row) return null;
    const unit = data.grafico.unidad || "casos";
    const interval = row.inferior == null ? null : (row.banda ||
      "Intervalo publicado con objetivo de cobertura del 80 %") +
      " · " + format.format(Math.round(row.inferior)) + " a " + format.format(Math.round(row.superior));
    return {
      title: row.nombre, value: format.format(row.valor) + " " + unit,
      details: [row.serie, row.estado, interval, row.nota].filter(Boolean)
    };
  };

  function position(pointer) {
    const rect = active.getBoundingClientRect();
    const x = pointer ? pointer.clientX : rect.left + rect.width / 2;
    const y = pointer ? pointer.clientY : rect.top + rect.height / 2;
    const left = Math.max(10, Math.min(x - popup.offsetWidth / 2, innerWidth - popup.offsetWidth - 10));
    const above = y - popup.offsetHeight - 15 >= 8;
    const top = above ? y - popup.offsetHeight - 15 : Math.max(8, Math.min(y + 15, innerHeight - popup.offsetHeight - 9));
    popup.style.left = left + "px";
    popup.style.top = top + "px";
    popup.style.setProperty("--cem-arrow", Math.max(14, Math.min(x - left, popup.offsetWidth - 14)) + "px");
    popup.dataset.side = above ? "above" : "below";
  }

  function hide(restoreFocus = false) {
    const before = active;
    popup.hidden = true;
    popup.classList.remove("is-fixed");
    pinned = false;
    active = null;
    pointerLocation = null;
    if (restoreFocus && before?.isConnected) {
      skipFocus = true;
      before.focus({ preventScroll: true });
      skipFocus = false;
    }
  }

  function show(element, pointer, lock = false) {
    if (!data || result.hidden) return;
    const item = describe(element);
    if (!item) return;
    active = element;
    pointerLocation = pointer && { clientX: pointer.clientX, clientY: pointer.clientY };
    pinned = lock;
    heading.textContent = item.title;
    value.textContent = item.value;
    details.replaceChildren(...item.details.map(line => make("p", line)));
    popup.setAttribute("role", lock ? "dialog" : "tooltip");
    popup.setAttribute("aria-labelledby", heading.id);
    popup.classList.toggle("is-fixed", lock);
    close.hidden = !lock;
    popup.hidden = false;
    position(pointerLocation);
  }

  result.addEventListener("pointerover", e => {
    const mark = getPoint(e.target);
    if (mark && !pinned && e.pointerType !== "touch" && mark !== getPoint(e.relatedTarget)) show(mark, e);
  });
  result.addEventListener("pointerout", e => {
    if (active && !pinned && getPoint(e.target) === active && getPoint(e.relatedTarget) !== active) hide();
  });
  result.addEventListener("focusin", e => {
    const mark = getPoint(e.target);
    if (mark && !pinned && !skipFocus) {
      if (mark.matches(":focus-visible")) mark.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "instant" });
      show(mark);
    }
  });
  result.addEventListener("focusout", e => {
    if (active && !pinned && getPoint(e.target) === active) hide();
  });
  result.addEventListener("click", e => {
    const mark = getPoint(e.target);
    if (!mark) return;
    if (pinned && active === mark) hide();
    else show(mark, e.detail ? e : undefined, true);
  });
  result.addEventListener("keydown", e => {
    const mark = getPoint(e.target);
    if (!mark || !["Enter", " "].includes(e.key)) return;
    e.preventDefault();
    if (pinned && active === mark) hide();
    else {
      mark.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "instant" });
      show(mark, undefined, true);
      close.focus({ preventScroll: true });
    }
  });
  close.onclick = () => hide(document.activeElement === close);
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && active) hide(document.activeElement === close);
  });
  document.addEventListener("pointerdown", e => {
    if (active && !popup.contains(e.target) && !getPoint(e.target)) hide();
  });
  const reposition = () => {
    if (!active) return;
    const rect = active.getBoundingClientRect();
    if (!active.isConnected || rect.bottom < 0 || rect.top > innerHeight) {
      hide();
      return;
    }
    if (!pinned && pointerLocation) {
      const { clientX, clientY } = pointerLocation;
      if (getPoint(document.elementFromPoint(clientX, clientY)) !== active) {
        hide();
        return;
      }
    }
    position(pinned ? undefined : pointerLocation);
  };
  window.addEventListener("resize", reposition);
  window.addEventListener("scroll", reposition, { passive: true, capture: true });
  const sheetObserver = new MutationObserver(() => {
    result.querySelectorAll(pointSelector).forEach(mark => mark.querySelector("title")?.remove());
    if (active && !active.isConnected) hide();
  });
  sheetObserver.observe(result, { childList: true, subtree: true });
  const viewObserver = new MutationObserver(() => {
    if (result.hidden || !view.classList.contains("is-visible")) hide();
  });
  viewObserver.observe(result, { attributes: true, attributeFilter: ["hidden"] });
  viewObserver.observe(view, { attributes: true, attributeFilter: ["class"] });

  const bar = make("div", undefined, "cem-chartbar");
  bar.setAttribute("data-html2canvas-ignore", "");
  const title = make("strong");
  const actions = make("div", undefined, "cem-view-buttons");
  const chartButton = make("button", "Gráfico");
  const dataButton = make("button", "Datos");
  [chartButton, dataButton].forEach(button => { button.type = "button"; });
  actions.append(chartButton, dataButton);
  bar.append(title, actions);
  graph.before(bar);

  const tableView = make("div", undefined, "cem-table-wrap");
  const filter = make("input");
  filter.type = "search";
  filter.placeholder = "Filtrar filas";
  filter.setAttribute("aria-label", "Filtrar los datos de la consulta");
  filter.setAttribute("data-html2canvas-ignore", "");
  const table = make("table");
  const header = table.createTHead().insertRow();
  ["Periodo o categoría", "Valor", "Detalle"].forEach(text => {
    const th = make("th", text);
    th.scope = "col";
    header.append(th);
  });
  const body = table.createTBody();
  const empty = make("p", "Sin filas para ese filtro.");
  tableView.append(filter, table, empty);
  graph.after(tableView);
  const extras = [...graph.parentElement.querySelectorAll(".cq-ficha,.cq-series,.cq-expand")];

  function showData(showTable) {
    hide();
    graph.hidden = showTable;
    tableView.hidden = !showTable;
    chartButton.setAttribute("aria-pressed", String(!showTable));
    dataButton.setAttribute("aria-pressed", String(showTable));
    extras.forEach(el => el.classList.toggle("cem-data-only-hide", showTable));
  }

  function fillTable() {
    const query = normalize(filter.value.trim());
    const unit = data.grafico.unidad || "casos";
    const rows = data.grafico.puntos
      .map(row => [(row.serie ? row.nombre + " · " + row.serie : row.nombre), format.format(row.valor) + " " + unit,
        [row.estado, row.inferior == null ? "" : format.format(Math.round(row.inferior)) +
          " a " + format.format(Math.round(row.superior)), row.nota].filter(Boolean).join(" · ")])
      .filter(cells => normalize(cells.join(" ")).includes(query));
    body.replaceChildren(...rows.map(cells => {
      const tr = make("tr");
      tr.append(...cells.map(text => make("td", text || "—")));
      return tr;
    }));
    empty.hidden = rows.length > 0;
  }

  chartButton.onclick = () => showData(false);
  dataButton.onclick = () => showData(true);
  filter.oninput = fillTable;
  showData(false);
  panel.addEventListener("cem:consulta", e => {
    data = e.detail;
    if (!data.grafico?.puntos?.length) return;
    const chart = data.grafico;
    const titles = {abanico:"Trayectorias nacionales", apiladas:"Observados y estimados", agrupadas:"Comparación anual", calor:"Estacionalidad mensual",
      dispersion:"Observados frente a estimados", bandas:"Proyección e intervalos"};
    title.textContent = titles[chart.tipo] || (chart.unidad === "%" ? "Métricas de validación"
      : chart.tipo === "linea" ? "Evolución por periodo"
      : chart.puntos.length > 10 ? "Volumen por departamento"
      : chart.puntos.length === 1 ? "Total de la consulta" : "Comparación de valores");
    filter.value = "";
    fillTable();
    showData(false);
  });
})();