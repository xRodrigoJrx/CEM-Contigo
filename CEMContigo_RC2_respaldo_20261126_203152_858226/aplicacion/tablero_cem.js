(() => {
  "use strict";
  const markSelector = "[data-ficha]";
  const popup = document.createElement("div");
  popup.className = "cem-popup";
  popup.id = "cem-ficha-tablero";
  popup.hidden = true;
  popup.innerHTML = '<strong></strong><div class="cem-popup-value"></div><div class="cem-popup-details"></div>';
  document.body.append(popup);
  const [title, value, details] = popup.children;
  let active, pinned = false;

  function hide() {
    active?.removeAttribute("aria-describedby");
    active = null;
    pinned = false;
    popup.hidden = true;
  }

  function show(mark, lock = false) {
    hide();
    if (!mark.isConnected) return;
    active = mark;
    pinned = lock;
    const [heading, number, ...extra] = mark.dataset.ficha.split(" · ");
    title.textContent = heading;
    value.textContent = number || "";
    details.textContent = extra.join(" · ");
    popup.setAttribute("role", "tooltip");
    popup.hidden = false;
    mark.setAttribute("aria-describedby", popup.id);
    const rect = mark.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const left = Math.max(8, Math.min(x - popup.offsetWidth / 2, innerWidth - popup.offsetWidth - 8));
    const above = rect.top - popup.offsetHeight - 10 >= 8;
    const y = above ? rect.top - popup.offsetHeight - 10 : rect.bottom + 10;
    popup.dataset.side = above ? "above" : "below";
    popup.style.left = left + "px";
    popup.style.top = Math.max(8, Math.min(y, innerHeight - popup.offsetHeight - 8)) + "px";
    popup.style.setProperty("--cem-arrow", Math.max(12, Math.min(x - left, popup.offsetWidth - 12)) + "px");
  }

  const point = node => node instanceof Element ? node.closest(markSelector) : null;
  document.querySelectorAll("#panorama .chart-wrap, #historico .chart-wrap, #pronostico .chart-wrap")
    .forEach(wrapper => wrapper.classList.add("cem-interactive"));
  document.addEventListener("pointerover", event => {
    const mark = point(event.target);
    if (mark && !pinned && event.pointerType !== "touch" && mark !== point(event.relatedTarget)) show(mark);
  });
  document.addEventListener("pointerout", event => {
    if (!pinned && active && point(event.target) === active && point(event.relatedTarget) !== active) hide();
  });
  document.addEventListener("focusin", event => {
    const mark = point(event.target);
    if (mark && !pinned) show(mark);
  });
  document.addEventListener("focusout", event => {
    if (active && point(event.target) === active) hide();
  });
  document.addEventListener("click", event => {
    const mark = point(event.target);
    if (!mark || (pinned && mark === active)) hide();
    else show(mark, true);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && active) hide();
    const mark = point(event.target);
    if (!mark) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (pinned && mark === active) hide();
      else show(mark, true);
    }
    const chart = mark.closest("svg");
    if (!chart || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    const marks = [...chart.querySelectorAll(markSelector)];
    const next = marks[marks.indexOf(mark) + (event.key === "ArrowRight" ? 1 : -1)];
    if (!next) return;
    event.preventDefault();
    hide();
    mark.setAttribute("tabindex", "-1");
    next.setAttribute("tabindex", "0");
    next.focus();
  });
  document.addEventListener("change", hide);
  window.addEventListener("scroll", hide, { capture: true, passive: true });
  window.addEventListener("resize", hide);

  const panel = document.querySelector("#cem-modelos");
  const models = panel.querySelector("#cem-modelo");
  const type = panel.querySelector("#cem-grafico-modelo");
  const host = panel.querySelector(".cem-compare-graph");
  const status = panel.querySelector(".cem-compare-status");
  const reading = panel.querySelector(".cem-compare-reading");
  const retry = panel.querySelector("button");
  const nf = new Intl.NumberFormat("es-PE", { maximumFractionDigits: 2 });
  let result, loading = false;

  function drawComparison() {
    const scatter = type.value === "dispersion";
    const graph = { ...(scatter ? result.comparador.prueba : result.grafico), activo: models.value };
    const wape = result.comparador.errores[models.value];
    reading.textContent = scatter
      ? "Cada punto compara casos observados (horizontal) con casos estimados (vertical) en la prueba temporal de 2025. Cerca de la diagonal hay menos error. El punto grande identifica el modelo elegido."
        + (wape == null ? "" : " WAPE con un año de adelanto: " + nf.format(wape) + " %.")
      : "Cada línea muestra un modelo. La franja exterior abarca el menor y mayor escenario de cada año. El ancho muestra cuánto difieren los modelos. Elige un modelo para explorar sus puntos.";
    if (!graph.puntos.length) {
      host.textContent = "No hay resultados de validación para este modelo.";
      return;
    }
    window.cemGraficoCatalogo(host, graph);
    let first = true;
    host.querySelectorAll("svg [tabindex]").forEach((mark, i) => {
      const p = graph.puntos[i];
      if (!scatter && p.serie !== models.value) {
        mark.removeAttribute("tabindex");
        mark.setAttribute("aria-hidden", "true");
        mark.style.pointerEvents = "none";
        mark.style.opacity = ".5";
        return;
      }
      if (p.serie === models.value) mark.parentElement.append(mark);
      mark.dataset.ficha = [p.nombre, nf.format(p.valor) + (scatter ? " casos estimados" : " casos"), p.serie, p.nota,
        p.inferior == null ? "" : "Rango entre modelos " + nf.format(p.inferior) + " a " + nf.format(p.superior)]
        .filter(Boolean).join(" · ");
      mark.setAttribute("tabindex", first ? "0" : "-1");
      first = false;
    });
  }

  async function loadComparison() {
    if (result || loading) return;
    loading = true;
    retry.hidden = true;
    status.textContent = "Cargando comparación de modelos…";
    try {
      const year = window.CEM_DATA.national_series.find(p => p.status === "Pronóstico validado").date.slice(0, 4);
      const response = await fetch("/api/consultar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pregunta: "Comparar modelos " + year, usar_groq: false })
      });
      const data = await response.json();
      if (!response.ok || !data.comparador?.modelos.length || !window.cemGraficoCatalogo) throw new Error();
      result = data;
      models.replaceChildren(...data.comparador.modelos.map(name => new Option(name, name)));
      const hybrid = data.comparador.modelos.find(name => /h.brido/i.test(name));
      if (hybrid) models.value = hybrid;
      models.disabled = type.disabled = false;
      status.textContent = "";
      drawComparison();
    } catch {
      result = null;
      models.disabled = type.disabled = true;
      status.textContent = "No se pudo abrir la comparación. Comprueba que el servidor CEMContigo esté activo en el puerto 8766.";
      retry.hidden = false;
    } finally {
      loading = false;
    }
  }

  models.addEventListener("change", drawComparison);
  type.addEventListener("change", drawComparison);
  retry.addEventListener("click", loadComparison);
  const view = document.querySelector("#pronostico");
  const onView = () => { if (view.classList.contains("is-visible")) loadComparison(); };
  new MutationObserver(onView).observe(view, { attributes: true, attributeFilter: ["class"] });
  onView();
})();