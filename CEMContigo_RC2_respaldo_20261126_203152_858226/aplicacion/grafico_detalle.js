(() => {
  "use strict";

  const svgNS = "http://www.w3.org/2000/svg";
  const monthFormat = new Intl.DateTimeFormat("es-PE", { month: "long", year: "numeric", timeZone: "UTC" });
  const number = new Intl.NumberFormat("es-PE");
  const percent = new Intl.NumberFormat("es-PE", { style: "percent", signDisplay: "exceptZero", maximumFractionDigits: 1 });
  const states = new WeakMap();
  const label = row => monthFormat.format(new Date(row.date + "T00:00:00Z"));
  const monthIndex = date => Number(date.slice(0, 4)) * 12 + Number(date.slice(5, 7));
  const tones = {
    observado: "#314b8c",
    pronostico: "#752f7b",
    exploratorio: "#8a6b34",
    sidpol: "#556277",
  };

  const style = document.createElement("style");
  style.textContent = `
    .cem-chart-tools { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between;
      gap:8px 14px; margin:12px 0 2px; padding:8px 10px; min-width:0;
      border:1px solid #e4ddeb; border-radius:12px; background:#faf8fc; }
    .cem-chart-hint { margin:0; color:#534961; font-size:.84rem; }
    .cem-chart-field { display:flex; flex-wrap:wrap; align-items:center; gap:6px 8px; min-width:0; }
    .cem-chart-field select,.cem-chart-tools button,.cem-chart-modal button { font:inherit; font-size:.84rem;
      min-height:40px; padding:5px 10px; max-width:100%; border:1px solid #d3c8df; border-radius:8px;
      color:#432b54; background:#fff; }
    .cem-chart-tools button,.cem-chart-modal button { cursor:pointer; font-weight:650; }
    .cem-chart-field :focus-visible,.cem-chart-modal :focus-visible,.cem-detail-svg:focus-visible {
      outline:2px solid #873b90; outline-offset:2px; }
    .chart-wrap.cem-detail-frame { height:auto; min-height:0; overflow-x:auto; }
    .chart-wrap.cem-detail-frame .cem-detail-svg { height:auto; min-height:0; min-width:540px;
      overflow:hidden; touch-action:pan-x pan-y; }
    .cem-detail-svg .grid-line { stroke:#e5e2eb; }
    .cem-detail-svg .axis-label { fill:#555f74; font-size:12px; }
    .cem-detail-svg [data-cem-hit] { cursor:crosshair; }
    .cem-chart-tip,.cem-chart-modal { color:#1d1930; border:1px solid #d8cbe2;
      border-top:3px solid var(--cem-tone,#752f7b); border-radius:14px;
      background:#fff; box-shadow:0 12px 38px #30204027; }
    .cem-chart-tip { position:fixed; z-index:1200; pointer-events:none; padding:11px 14px;
      width:max-content; max-width:min(280px,calc(100vw - 20px)); font-size:.84rem; }
    .cem-chart-tip[hidden] { display:none; }
    .cem-chart-modal { padding:0; width:min(460px,calc(100% - 28px)); max-height:85dvh; }
    .cem-chart-modal::backdrop { background:#1c173a65; }
    .cem-chart-modal-head { display:flex; align-items:flex-start; justify-content:space-between; gap:12px;
      padding:17px 18px; background:#f6f1fa; }
    .cem-chart-modal-head h2 { margin:4px 0 0; font-size:1.12rem; }
    .cem-chart-modal-body { padding:14px 18px; }
    .cem-chart-modal-nav { display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px;
      padding:12px 18px; border-top:1px solid #e4ddeb; }
    .cem-chart-modal button:disabled { opacity:.45; cursor:default; }
    .cem-chart-stage { color:var(--cem-tone,#752f7b); font-size:.79rem; font-weight:750; }
    .cem-chart-figure { font-size:1.27rem; font-weight:750; font-variant-numeric:tabular-nums; }
    .cem-chart-modal .cem-chart-figure { font-size:1.65rem; }
    .cem-chart-meta { margin:5px 0 0; color:#544f61; font-size:.86rem; }
  `;
  document.head.append(style);

  const tooltip = document.createElement("div");
  tooltip.id = "cem-chart-tooltip";
  tooltip.className = "cem-chart-tip";
  tooltip.setAttribute("role", "tooltip");
  tooltip.hidden = true;

  const dialog = document.createElement("dialog");
  dialog.className = "cem-chart-modal";
  dialog.setAttribute("aria-labelledby", "cem-chart-dialog-title");
  dialog.innerHTML = `
    <div class="cem-chart-modal-head">
      <div><div class="cem-chart-stage"></div><h2 id="cem-chart-dialog-title"></h2></div>
      <form method="dialog"><button type="submit" autofocus>Cerrar</button></form>
    </div>
    <div class="cem-chart-modal-body" aria-live="polite"></div>
    <div class="cem-chart-modal-nav">
      <button type="button" data-month="-1">Mes anterior</button>
      <button type="button" data-month="1">Mes siguiente</button>
    </div>`;
  document.body.append(tooltip, dialog);
  const title = dialog.querySelector("h2");
  const detail = dialog.querySelector(".cem-chart-modal-body");
  const stage = dialog.querySelector(".cem-chart-stage");
  const previous = dialog.querySelector('[data-month="-1"]');
  const next = dialog.querySelector('[data-month="1"]');
  let modalState;
  let hoverState;

  function block(tag, content, className) {
    const element = document.createElement(tag);
    element.textContent = content;
    if (className) element.className = className;
    return element;
  }

  function graphic(tag, attributes) {
    const element = document.createElementNS(svgNS, tag);
    for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
    return element;
  }

  function readMonth(state) {
    const row = state.rows[state.index];
    const prior = state.rows[state.index - 1];
    const sameSeries = prior?.kind === row.kind && monthIndex(row.date) - monthIndex(prior.date) === 1;
    const change = sameSeries && prior.value > 0 ? percent.format((row.value - prior.value) / prior.value) : null;
    const interval = row.kind === "pronostico" && Number.isFinite(row.lower80) && Number.isFinite(row.upper80)
      ? number.format(row.lower80) + " a " + number.format(row.upper80) + " casos" : null;
    return { row, change, interval };
  }

  function clearHover(state = hoverState) {
    if (!state || state !== hoverState) return;
    tooltip.hidden = true;
    if (!dialog.open) state.marker?.setAttribute("visibility", "hidden");
    hoverState = undefined;
  }

  function activate(state, index) {
    state.index = index;
    state.select.value = String(index);
    const row = state.rows[index];
    const tone = tones[row.kind];
    for (const element of state.marker.children) {
      if (element.localName === "line") {
        element.setAttribute("x1", row.x);
        element.setAttribute("x2", row.x);
        element.setAttribute("stroke", tone);
      } else if (state.frame.bars) {
        element.setAttribute("x", row.x - state.frame.barWidth / 2);
        element.setAttribute("y", Math.min(row.y, state.frame.bottom - 1));
        element.setAttribute("height", Math.max(1, state.frame.bottom - row.y));
        element.setAttribute("stroke", tone);
      } else {
        element.setAttribute("cx", row.x);
        element.setAttribute("cy", row.y);
        element.setAttribute("fill", tone);
      }
    }
    state.marker.removeAttribute("visibility");
  }

  function showTip(state, index, anchor) {
    const refresh = hoverState !== state || state.index !== index || tooltip.hidden;
    if (hoverState !== state) clearHover();
    hoverState = state;
    if (refresh) {
      activate(state, index);
      const { row, interval } = readMonth(state);
      tooltip.style.setProperty("--cem-tone", tones[row.kind]);
      tooltip.replaceChildren(
        block("strong", label(row)),
        block("div", number.format(row.value) + " " + state.frame.unit, "cem-chart-figure"),
        block("div", row.status, "cem-chart-stage")
      );
      if (interval) tooltip.append(block("div", "Rango de referencia · " + interval, "cem-chart-meta"));
      tooltip.hidden = false;
    }
    const left = Math.min(anchor.x + 14, innerWidth - tooltip.offsetWidth - 10);
    const top = anchor.y + 14 + tooltip.offsetHeight <= innerHeight - 10
      ? anchor.y + 14 : anchor.y - tooltip.offsetHeight - 12;
    tooltip.style.left = Math.max(10, left) + "px";
    tooltip.style.top = Math.max(10, top) + "px";
  }

  function paintDialog(state, index) {
    activate(state, index);
    const { row, change, interval } = readMonth(state);
    dialog.style.setProperty("--cem-tone", tones[row.kind]);
    title.textContent = label(row);
    stage.textContent = row.status;
    detail.replaceChildren(
      block("div", number.format(row.value) + " " + state.frame.unit, "cem-chart-figure"),
      block("p", state.frame.scope + " · " + state.frame.source, "cem-chart-meta")
    );
    if (change !== null) detail.append(block("p", "Variación respecto al mes anterior · " + change, "cem-chart-meta"));
    if (interval) detail.append(block("p", "Intervalo con objetivo del 80 % · " + interval, "cem-chart-meta"));
    if (row.kind === "exploratorio") detail.append(block("p", "Estimación exploratoria sin intervalo validado.", "cem-chart-meta"));
    previous.disabled = index === 0;
    next.disabled = index === state.rows.length - 1;
  }

  function openMonth(state, index) {
    clearHover();
    modalState = state;
    paintDialog(state, index);
    if (!dialog.open) dialog.showModal();
  }

  for (const button of [previous, next]) {
    button.onclick = () => paintDialog(modalState, modalState.index + Number(button.dataset.month));
  }
  dialog.addEventListener("close", () => {
    modalState?.marker?.setAttribute("visibility", "hidden");
    modalState = undefined;
  });
  window.addEventListener("scroll", () => clearHover(), { capture: true, passive: true });
  window.addEventListener("resize", () => clearHover());
  document.addEventListener("keydown", event => { if (event.key === "Escape") clearHover(); });

  window.CEMChartDetails = (svg, frame, rows) => {
    let state = states.get(svg);
    if (!state) {
      const wrapper = svg.parentElement;
      wrapper.classList.add("cem-detail-frame");
      svg.classList.add("cem-detail-svg");
      const tools = document.createElement("div");
      tools.className = "cem-chart-tools";
      tools.innerHTML = `<p class="cem-chart-hint">Explora por mes · pasa el cursor o toca el gráfico</p>
        <div class="cem-chart-field"><select aria-label="Mes del gráfico"></select>
        <button type="button">Ver detalle</button></div>`;
      wrapper.before(tools);
      const select = tools.querySelector("select");
      const button = tools.querySelector("button");
      const hint = tools.querySelector(".cem-chart-hint");
      hint.id = svg.id + "-explorar";
      svg.setAttribute("aria-describedby", hint.id);
      state = { select, button };
      states.set(svg, state);
      select.onchange = () => {
        clearHover();
        activate(state, Number(select.value));
      };
      button.onclick = () => openMonth(state, Number(select.value));
    }

    clearHover(state);
    state.frame = frame;
    state.rows = rows;
    state.index = Math.max(0, rows.findLastIndex(row => row.kind === "observado" || row.kind === "sidpol"));
    state.select.replaceChildren(...rows.map((row, index) => new Option(label(row), index)));
    state.select.value = String(state.index);
    state.select.disabled = state.button.disabled = rows.length === 0;
    svg.querySelectorAll("[tabindex]").forEach(mark => {
      mark.removeAttribute("tabindex");
      mark.removeAttribute("data-ficha");
      mark.setAttribute("aria-hidden", "true");
    });
    svg.removeAttribute("tabindex");
    if (!rows.length) return;

    svg.append(graphic("rect", {
      x: frame.left, y: frame.top, width: frame.right - frame.left, height: frame.bottom - frame.top,
      fill: "transparent", "data-cem-hit": "", "aria-hidden": "true"
    }));
    const marker = graphic("g", { visibility: "hidden", "pointer-events": "none", "aria-hidden": "true" });
    marker.append(graphic("line", {
      y1: frame.top, y2: frame.bottom, "stroke-dasharray": "4 4", "stroke-width": "1.5"
    }));
    marker.append(frame.bars
      ? graphic("rect", { width: frame.barWidth, fill: "none", rx: 4, "stroke-width": "2.5" })
      : graphic("circle", { r: 7, stroke: "#fff", "stroke-width": "2.5" }));
    svg.append(marker);
    state.marker = marker;
    svg.setAttribute("tabindex", "0");
    svg.setAttribute("role", "group");

    function nearest(event) {
      const matrix = svg.getScreenCTM();
      if (!matrix) return -1;
      const p = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
      if (p.x < frame.left || p.x > frame.right || p.y < frame.top || p.y > frame.bottom) return -1;
      return rows.reduce((best, row, index) => Math.abs(p.x - row.x) < Math.abs(p.x - rows[best].x) ? index : best, 0);
    }
    svg.onpointermove = event => {
      if (event.pointerType === "touch" || dialog.open) return;
      const index = nearest(event);
      if (index >= 0) showTip(state, index, { x: event.clientX, y: event.clientY });
      else clearHover(state);
    };
    svg.onpointerleave = () => clearHover(state);
    svg.onclick = event => {
      const index = nearest(event);
      if (index >= 0) openMonth(state, index);
    };
    svg.onkeydown = event => {
      if (["Enter", " "].includes(event.key)) {
        event.preventDefault();
        openMonth(state, state.index);
      } else if (["ArrowLeft", "ArrowRight"].includes(event.key)) {
        event.preventDefault();
        const index = Math.max(0, Math.min(rows.length - 1, state.index + (event.key === "ArrowLeft" ? -1 : 1)));
        const bounds = svg.getBoundingClientRect();
        showTip(state, index, { x: Math.min(innerWidth - 30, bounds.left + 40), y: Math.max(10, bounds.top + 8) });
      }
    };
    svg.onblur = () => clearHover(state);
  };
})();