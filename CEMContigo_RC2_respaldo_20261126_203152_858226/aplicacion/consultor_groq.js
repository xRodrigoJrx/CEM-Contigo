(() => {
  const view = document.querySelector("#consultor");
  if (!view || view.querySelector("#cem-groq-panel")) return;

  const style = document.createElement("style");
  style.textContent = `
    #consultor .consultant-layout[hidden],#cem-groq-panel [hidden]{display:none!important}
    .cq-bar{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin-top:8px;padding:7px;border:1px solid var(--border,#d8cadd);border-radius:14px;background:#fff}
    .cq-bar:focus-within{outline:2px solid #845094;outline-offset:2px}
    .cq-bar input{flex:1 1 13rem;min-width:0;width:auto;border:0!important;padding:10px;color:inherit;font:inherit;background:none;outline:none}
    .cq-toggle{cursor:pointer;white-space:nowrap;font:inherit;font-weight:700;color:#572760;background:#f2eaf5;border:1px solid #dbc9e3;border-radius:9px;padding:9px 12px}
    .cq-toggle[aria-pressed="true"]{background:#6e1597;border-color:#8e32be;color:#fff;box-shadow:0 0 0 2px #c479f2,0 0 14px #a238e5}
    .cq-result{border-top:1px solid var(--border,#d8cadd);margin-top:18px;padding-top:18px}
    .cq-kpis,.cq-grid{display:grid;gap:14px;margin:14px 0}
    .cq-kpis{grid-template-columns:repeat(auto-fit,minmax(min(100%,10rem),1fr))}
    .cq-kpis div,.cq-card{min-width:0;background:#fff;border:1px solid var(--border,#d8cadd);border-radius:12px;padding:12px}
    .cq-kpis dt{font-size:.85rem;color:#574461}
    .cq-kpis dd{margin:5px 0 0;font-size:1.18rem;font-weight:800}
    .cq-grid{align-items:start}
    .cq-grid:has(aside:not([hidden])){grid-template-columns:minmax(0,3fr) minmax(16rem,2fr)}
    .cq-card figure{margin:0}
    .cq-card img{display:block;width:100%;height:auto}
    .cq-card svg{display:block;width:100%;height:clamp(215px,36vw,340px)}
    .cq-card path{stroke:#fff;stroke-width:1.2;vector-effect:non-scaling-stroke}
    .cq-card path[tabindex]{cursor:pointer}
    .cq-card path[tabindex]:is(:focus,:hover,[aria-pressed="true"]){stroke:#341444;stroke-width:2.5}
    .cq-scale{height:9px;margin:7px 0;background:linear-gradient(90deg,hsl(284 52% 86%),hsl(284 52% 29%));border-radius:8px}
    .cq-actions{display:flex;gap:8px;flex-wrap:wrap}
    @media(max-width:860px){.cq-grid:has(aside:not([hidden])){grid-template-columns:1fr}}
  `;
  document.head.append(style);

  view.querySelectorAll(".cem-link-2030,.cem-groq-legacy,a[href*='escenarios_2030/']").forEach(node => node.remove());
  const old = view.querySelector(".consultant-layout");
  if (old) old.hidden = true;
  view.querySelector(".section-heading h2")?.replaceChildren("Asistente inteligente");
  view.querySelector(".section-intro")?.replaceChildren("Explora los casos atendidos en Perú o por departamento.");

  const panel = document.createElement("article");
  panel.id = "cem-groq-panel";
  panel.className = "panel";
  panel.innerHTML = `
    <form>
      <label for="cem-groq-question">¿Qué quieres consultar?</label>
      <div class="cq-bar">
        <input id="cem-groq-question" type="text" maxlength="600" required>
        <button class="cq-toggle" type="button" aria-pressed="false">Activar asistente</button>
        <button class="primary-button" type="submit">Consultar</button>
      </div>
    </form>
    <p class="panel-note" role="status"></p>
    <section class="cq-result" hidden>
      <p class="cq-peticion"></p><h3></h3><p class="cq-summary"></p><dl class="cq-kpis"></dl>
      <div class="cq-grid">
        <div class="cq-card"><figure><div class="cq-datos"></div><div class="cq-ficha" role="status" hidden></div><figcaption></figcaption></figure></div>
        <aside class="cq-card" hidden>
          <h4>Mapa por departamento</h4><p class="cq-period panel-note"></p>
          <p class="cq-detail" aria-live="polite"></p><div class="cq-geo"></div>
          <div class="cq-scale" aria-hidden="true"></div><p class="cq-legend panel-note"></p>
        </aside>
      </div>
      <p class="cq-source panel-note"></p>
      <div class="cq-actions" data-html2canvas-ignore>
        <a class="secondary-button" href="#" download="cemcontigo_grafico.png">Descargar captura PNG</a>
        <a class="secondary-button" download="cemcontigo_resultado.zip">Descargar informe ZIP</a>
      </div>
    </section>`;
  if (old) old.before(panel);
  else view.append(panel);

  const $ = selector => panel.querySelector(selector);
  const input = $("input");
  const toggle = $(".cq-toggle");
  const submit = $("button[type=submit]");
  const status = $("[role=status]");
  const result = $(".cq-result");
  const fmt = new Intl.NumberFormat("es-PE");
  const key = name => name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();

  toggle.onclick = () => {
    const active = toggle.getAttribute("aria-pressed") === "false";
    toggle.setAttribute("aria-pressed", String(active));
    toggle.textContent = active ? "Asistente activo" : "Activar asistente";
  };


  const chartsStyle = document.createElement("style");
  chartsStyle.textContent = `
    .cq-datos svg{display:block;width:100%;height:auto}
    .cq-result .cq-datos [tabindex]{cursor:pointer}
    .cq-datos [aria-pressed="true"] rect,.cq-datos [aria-pressed="true"] circle,
    .cq-datos [tabindex]:hover rect,.cq-datos [tabindex]:focus-visible circle{stroke:#391342;stroke-width:2.2}
    .cq-ficha{border-left:3px solid #6b267f;background:#f5f1f8;padding:9px 12px;
      margin:7px 0;border-radius:8px;line-height:1.45;font-size:.92rem}
    .cq-peticion{color:#64416b;font-weight:700;overflow-wrap:anywhere}
    .cq-result{background:white;padding:16px 10px}
  `;
  style.after(chartsStyle);

  const crearSVG = (tag, attrs, content) => {
    const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    if (content) el.textContent = content;
    return el;
  };

  function resaltar(name) {
    panel.querySelectorAll(".cq-datos [tabindex],.cq-geo [tabindex]").forEach(el => {
      el.setAttribute("aria-pressed", String(Boolean(name && el.dataset.departamento === name)));
    });
  }

  function mostrarSerie(data) {
    const graph = data.grafico;
    if (!graph?.puntos?.length) {
      $(".cq-datos").textContent = "La consulta no incluye una serie gráfica.";
      $(".cq-ficha").hidden = true;
      return;
    }
    if (window.cemGraficoCatalogo?.($(".cq-datos"), graph, name => resaltar(key(name)))) {
      $(".cq-ficha").hidden = true;
      return;
    }
    const points = graph.puntos;
    const line = graph.tipo === "linea";
    const unit = graph.unidad || "casos";
    const height = line ? 255 : Math.max(115, 32 * points.length + 38);
    const width = 460;
    const graphStart = line ? 49 : 123;
    const graphEnd = 390;
    const bottom = height - 29;
    const max = Math.max(1, ...points.map(p => Math.max(p.valor, p.superior ?? 0))) * 1.07;
    const labels = [...new Set(points.map(p => p.nombre))];
    const x = p => graphStart + (graphEnd - graphStart) *
      (labels.length === 1 ? .5 : labels.indexOf(p.nombre) / (labels.length - 1));
    const y = count => bottom - (bottom - 20) * count / max;
    const svg = crearSVG("svg", {
      viewBox: `0 0 ${width} ${height}`, role: "group", "aria-label": "Gráfico interactivo · " + unit,
      fill: "#2b3449", "font-size": 12, "font-family": "Segoe UI, Arial"
    });
    const ficha = $(".cq-ficha");
    ficha.hidden = true;
    if (line) {
      for (let tick = 0; tick <= 4; tick++) {
        const value = max * tick / 4;
        svg.append(crearSVG("line", {
          x1: graphStart, x2: graphEnd, y1: y(value), y2: y(value), stroke: "#e4dce9"
        }));
        svg.append(crearSVG("text", {
          x: graphStart - 5, y: y(value) + 4, "text-anchor": "end"
        }, fmt.format(Math.round(value))));
      }
      const series = [...new Set(points.map(p => p.serie || "Datos"))];
      series.forEach((name, i) => {
        const rows = points.filter(p => (p.serie || "Datos") === name);
        const color = i ? "#6b267f" : "#314b8c";
        const band = rows.filter(p => p.inferior != null);
        const coordinates = (rows, field) => rows.map(p => `${x(p)},${y(p[field])}`).join(" ");
        if (band.length > 1) {
          svg.append(crearSVG("polygon", {
            points: coordinates(band, "superior") + " " + coordinates([...band].reverse(), "inferior"),
            fill: color, opacity: .17
          }));
        }
        svg.append(crearSVG("polyline", {
          points: coordinates(rows, "valor"), stroke: color, "stroke-width": 2.4, fill: "none"
        }));
      });
    }

    points.forEach((p, i) => {
      const mark = crearSVG("g", { tabindex: 0, role: "button", "aria-pressed": "false" });
      mark.dataset.departamento = p.dep ? key(p.dep) : "";
      const amount = fmt.format(p.valor) + " " + unit;
      const bandName = p.banda || "Intervalo publicado con objetivo del 80 %";
      const range = p.inferior != null
        ? ` · ${bandName}: ${fmt.format(Math.round(p.inferior))}–${fmt.format(Math.round(p.superior))}` : "";
      const description = [p.nombre, amount, p.estado, p.nota].filter(Boolean).join(" · ") + range;
      mark.setAttribute("aria-label", description);
      mark.append(crearSVG("title", {}, description));
      const show = () => { ficha.textContent = description; ficha.hidden = false; };
      mark.onfocus = mark.onpointerenter = show;
      mark.onclick = () => {
        resaltar(mark.dataset.departamento);
        mark.setAttribute("aria-pressed", "true");
        show();
      };
      mark.onkeydown = event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          mark.onclick();
        }
      };

      if (line) {
        const cx = x(p);
        const cy = y(p.valor);
        const color = p.inferior != null ? "#6b267f" : "#314b8c";
        if (p.inferior != null) {
          mark.append(crearSVG("line", { x1: cx, x2: cx, y1: y(p.inferior), y2: y(p.superior), stroke: color }));
        }
        mark.append(crearSVG("circle", { cx, cy, r: 12, fill: "transparent" }));
        mark.append(crearSVG("circle", { cx, cy, r: 4.5, fill: color }));
        if (i % Math.ceil(points.length / 5) === 0) {
          svg.append(crearSVG("text", { x: cx, y: bottom + 17, "text-anchor": "middle" }, p.nombre));
        }
      } else {
        const midpoint = 25 + 32 * i;
        const bar = Math.max(1, (graphEnd - graphStart) * p.valor / max);
        const short = p.nombre.length > 19 ? p.nombre.slice(0, 18) + "…" : p.nombre;
        mark.append(crearSVG("text", { x: graphStart - 8, y: midpoint + 4, "text-anchor": "end" }, short));
        mark.append(crearSVG("rect", {
          x: graphStart, y: midpoint - 9, width: bar, height: 18, rx: 4, fill: i % 2 ? "#6b267f" : "#314b8c"
        }));
        mark.append(crearSVG("text", { x: graphStart + bar + 5, y: midpoint + 4 }, fmt.format(p.valor)));
      }
      svg.append(mark);
    });
    $(".cq-datos").replaceChildren(svg);
  }

  $('[download$=".png"]').onclick = async event => {
    event.preventDefault();
    if (submit.disabled) return;
    submit.disabled = true;
    status.textContent = "Preparando la captura…";
    try {
      await document.fonts.ready;
      const canvas = await window.html2canvas(result, {
        scale: 2, backgroundColor: "#fff", logging: false,
        onclone: (_doc, clone) => clone.querySelectorAll("svg").forEach(svg => {
          const box = svg.getBoundingClientRect();
          svg.setAttribute("width", box.width);
          svg.setAttribute("height", box.height);
          svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
          svg.querySelectorAll("path").forEach(p => p.setAttribute(
            "stroke", p.getAttribute("aria-pressed") === "true" ? "#291038" : "#fff"
          ));
        })
      });
      const link = document.createElement("a");
      link.download = "CEMContigo_consulta.png";
      link.href = canvas.toDataURL("image/png");
      link.click();
      status.textContent = "Captura PNG preparada.";
    } catch {
      status.textContent = "No se pudo generar la captura.";
    } finally {
      submit.disabled = false;
    }
  };

  function renderMap(data) {
    const atlas = document.querySelector("#territoryMap");
    const aside = $("aside");
    aside.hidden = true;
    if (!atlas?.hasAttribute("viewBox") || !data.mapa?.length) return;

    const points = new Map(data.mapa.map(row => [key(row.nombre), row]));
    const values = data.mapa.map(row => row.casos).sort((a, b) => a - b);
    const lo = data.cortes_mapa?.[0] ?? values[Math.ceil(values.length / 3) - 1];
    const hi = data.cortes_mapa?.[1] ?? values[Math.ceil(2 * values.length / 3) - 1];
    const level = r => values.length < 3 ? 2 : r.casos <= lo ? 0 : r.casos <= hi ? 1 : 2;
    const names = ["Volumen bajo", "Volumen medio", "Volumen alto"];
    const map = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    map.setAttribute("viewBox", atlas.getAttribute("viewBox"));
    map.setAttribute("role", "group");
    map.setAttribute("aria-label", "Mapa de casos atendidos por departamento");

    let selected;
    let defaultDetail = "Pasa el cursor o selecciona un departamento para ver su cifra.";
    const detail = $(".cq-detail");

    for (const original of atlas.querySelectorAll("path[aria-label]")) {
      const name = original.getAttribute("aria-label").split(":")[0];
      const row = points.get(key(name));
      const path = document.createElementNS(map.namespaceURI, "path");
      path.setAttribute("d", original.getAttribute("d"));
      path.setAttribute("fill-rule", "evenodd");
      path.setAttribute("fill", row ? ["#c8e1df", "#cfa8db", "#691b55"][level(row)] : "#e1dfe5");
      map.append(path);
      if (!row) {
        path.setAttribute("aria-hidden", "true");
        continue;
      }

      const category = values.length < 3 ? "Territorio consultado" : names[level(row)];
      const description = `${row.nombre} · ${fmt.format(row.casos)} casos · ${category} · ${data.periodo_mapa || ""}`;
      path.dataset.departamento = key(row.nombre);
      const title = document.createElementNS(map.namespaceURI, "title");
      title.textContent = description;
      path.append(title);
      path.setAttribute("aria-label", description);
      path.setAttribute("tabindex", "0");
      path.setAttribute("role", "button");
      path.setAttribute("aria-pressed", "false");

      const show = () => { detail.textContent = description; };
      const reset = () => { detail.textContent = selected?.getAttribute("aria-label") || defaultDetail; };
      const select = () => {
        selected?.setAttribute("aria-pressed", "false");
        selected = path;
        path.setAttribute("aria-pressed", "true");
        resaltar(key(row.nombre));
        show();
      };
      path.onpointerenter = path.onfocus = show;
      path.onpointerleave = path.onblur = reset;
      path.onclick = select;
      path.onkeydown = event => {
        if (["Enter", " "].includes(event.key)) {
          event.preventDefault();
          select();
        }
      };
      if (points.size === 1) {
        defaultDetail = description;
        select();
      }
    }

    if (!map.querySelector("[tabindex]")) return;
    $(".cq-period").textContent = data.periodo_mapa || "";
    $(".cq-geo").replaceChildren(map);
    $(".cq-scale").hidden = true;
    $(".cq-legend").textContent = values.length < 3 ? "Morado: territorio consultado. Gris: fuera de la consulta."
      : `Turquesa: hasta ${fmt.format(lo)} casos. Lila: más de ${fmt.format(lo)} y hasta ${fmt.format(hi)}. Morado: más de ${fmt.format(hi)}. Los colores representan volumen de atención.`;
    detail.textContent = defaultDetail;
    aside.hidden = false;
  }

  const firmado = n => (n > 0 ? "+" : "") + fmt.format(n);

  function render(data, question) {
    $(".cem-capacidad")?.remove();
    if (!data.simulador) return renderComparador(data, question);
    $(".cem-comparador")?.remove();
    const { demanda, mensual } = data.simulador;
    const box = document.createElement("form");
    box.className = "cem-comparador cem-capacidad";
    box.setAttribute("data-html2canvas-ignore", "");
    const label = document.createElement("label");
    const field = document.createElement("input");
    field.type = "number";
    field.min = "1";
    field.max = "999999";
    field.step = "1";
    field.required = true;
    field.value = mensual;
    field.setAttribute("aria-label", "Capacidad mensual supuesta");
    label.append("Capacidad mensual supuesta", field);
    const button = document.createElement("button");
    button.type = "submit";
    button.className = "secondary-button";
    button.textContent = "Recalcular";
    box.append(label, button);
    $(".cq-grid").before(box);

    function mostrar() {
      const assumed = Number(field.value);
      const capacity = assumed * 12;
      const gap = demanda - capacity;
      const current = {
        ...data,
        grafico: { ...data.grafico, puntos: [
          { nombre: "Demanda anual", valor: demanda },
          { nombre: "Capacidad anual", valor: capacity, nota: fmt.format(assumed) + " al mes × 12" }
        ] },
        indicadores: [
          { etiqueta: "Demanda anual del escenario", valor: fmt.format(demanda) },
          { etiqueta: "Capacidad anual supuesta", valor: fmt.format(capacity) },
          { etiqueta: gap >= 0 ? "Brecha anual" : "Margen anual",
            valor: fmt.format(Math.abs(gap)) + " atenciones" }
        ],
        lectura: data.lectura + " Capacidad ingresada: " + fmt.format(assumed) + " atenciones al mes."
      };
      presentar(current, question);
      return current;
    }
    box.onsubmit = event => {
      event.preventDefault();
      if (!field.reportValidity()) return;
      const current = mostrar();
      panel.dispatchEvent(new CustomEvent("cem:consulta", { detail: current }));
    };
    return mostrar();
  }

  function pintarDiferencia(data) {
    if (!data.diferencia_mapa) return;
    const rows = new Map(data.mapa.map(r => [key(r.nombre), r]));
    const scale = data.diferencia_mapa;
    const reference = data.referencia_mapa || "el escenario central";
    $(".cq-geo").querySelectorAll("path[tabindex]").forEach(path => {
      const row = rows.get(path.dataset.departamento || path.dataset.territory);
      if (!row) return;
      const delta = row.delta;
      const color = delta == null ? "#dfdce3" : delta === 0 ? "#f2eef4"
        : `hsl(${delta < 0 ? 177 : 309} 42% ${88 - 54 * Math.abs(delta) / scale}%)`;
      path.setAttribute("fill", color);
      const text = row.nombre + " · " +
        (delta == null ? "Sin escenario de referencia" : firmado(delta) + " atenciones frente a " + reference);
      path.setAttribute("aria-label", text);
    });
    const legend = $(".cq-legend");
    const text = (data.referencia_mapa ? "Turquesa: menos casos observados · claro: sin cambio · morado: más casos observados. " : "Turquesa: menor demanda · claro: sin cambio · morado: mayor demanda. ")
      + "Extremos de la escala: ±" + fmt.format(scale) + " atenciones.";
    if (legend.matches("ul")) {
      const item = document.createElement("li");
      item.textContent = text;
      legend.replaceChildren(item);
    } else legend.textContent = text;
    const basis = $(".cq-basis");
    if (basis) basis.textContent = data.referencia_mapa
      ? "Diferencia frente a " + reference + " en los mismos meses."
      : "Diferencia con el escenario central del mismo año. La escala se conserva al cambiar de modelo.";
    const detail = $(".cq-detail");
    if (detail) detail.textContent = "Selecciona un departamento para ver la diferencia y el porcentaje.";
  }
  function renderVistas(data, question) {
    const choices = document.createElement("div");
    choices.className = "cem-chartbar cem-comparador";
    choices.setAttribute("data-html2canvas-ignore", "");
    const field = document.createElement("label");
    const select = document.createElement("select");
    select.setAttribute("aria-label", "Vista del análisis territorial");
    field.append("Visualización ", select);
    choices.append(field);
    for (const view of data.vistas_grafico) select.add(new Option(view.etiqueta, view.id));
    select.value = data.vista_grafico;
    $(".cq-grid").before(choices);
    presentar(data, question);
    select.addEventListener("change", () => {
      const view = data.vistas_grafico.find(option => option.id === select.value);
      if (!view) return;
      const selected = $('.cq-geo [aria-pressed="true"]')?.dataset.departamento;
      const current = { ...data, vista_grafico: view.id, grafico: view.grafico,
        lectura: data.lectura_general + " " + view.lectura };
      mostrarSerie(current);
      if (selected) resaltar(selected);
      $("figcaption").textContent = current.lectura;
      panel.dispatchEvent(new CustomEvent("cem:consulta", { detail: current }));
    });
    return data;
  }

  function renderComparador(data, question) {
    $(".cem-comparador")?.remove();
    if (data.vistas_grafico?.length) return renderVistas(data, question);
    if (!data.comparador) {
      presentar(data, question);
      return data;
    }

    const comparison = data.comparador;
    const controls = document.createElement("div");
    controls.className = "cem-chartbar cem-comparador";
    controls.setAttribute("data-html2canvas-ignore", "");
    const select = (label, options) => {
      const field = document.createElement("label");
      const input = document.createElement("select");
      input.setAttribute("aria-label", label);
      field.append(label + " ", input);
      for (const [value, text] of options) input.add(new Option(text, value));
      controls.append(field);
      return input;
    };
    const model = select("Modelo", comparison.modelos.map(m => [m, m]));
    const year = select("Año del mapa", Object.keys(comparison.anios).map(y => [y, y]));
    const chart = select("Gráfico", [
      ["abanico", "Abanico anual"],
      ["dispersion", "Validación: observado vs estimado"]
    ]);
    const mapStyle = select("Vista del mapa", [
      ["volumen", "Volumen estimado"],
      ["diferencia", "Diferencia frente al escenario central"]
    ]);
    year.value = comparison.anio;
    $(".cq-grid").before(controls);

    function show() {
      const variants = comparison.anios[year.value];
      const rows = variants[model.value];
      const scale = Object.values(variants).flatMap(group => group.map(r => r.casos)).sort((a, b) => a - b);
      const cuts = [1, 2].map(part => scale[Math.ceil(scale.length * part / 3) - 1]);
      const difference = mapStyle.value === "diferencia";
      const bound = Math.max(1, ...Object.values(variants).flatMap(group => group
        .filter(r => r.central != null).map(r => Math.abs(r.casos - r.central))));
      const noObserved = Number(year.value) > Number(comparison.corte.slice(0, 4));
      const audit = chart.value === "dispersion";
      const score = comparison.errores[model.value];
      const observed = rows.reduce((total, r) => total + r.observado, 0);
      const estimated = rows.reduce((total, r) => total + r.estimado, 0);
      const current = {
        ...data,
        titulo: "Comparación de modelos · " + model.value + " · " + year.value,
        resumen: fmt.format(observed + estimated) + " casos en el escenario seleccionado.",
        grafico: { ...(audit ? comparison.prueba : data.grafico), activo: model.value },
        mapa: rows.map(r => {
          const delta = r.central == null ? null : r.casos - r.central;
          const pct = r.central > 0 ? " (" + firmado(delta * 100 / r.central) + " %)" : "";
          return { ...r, delta,
            nota: (noObserved ? "Sin datos observados · 100 % estimado"
              : "Observados: " + fmt.format(r.observado) + " · Estimados: " + fmt.format(r.estimado))
              + (delta == null ? " · Sin referencia central"
                : " · Central: " + fmt.format(r.central) + " · Diferencia: " + firmado(delta) + " atenciones" + pct)
          };
        }),
        cortes_mapa: cuts,
        diferencia_mapa: difference ? bound : null,
        periodo_mapa: model.value + " · " + year.value,
        lectura: (audit
          ? "Cada punto corresponde a una prueba de 2025. La diagonal indica coincidencia exacta; la distancia muestra el desvío. "
          : "La línea más gruesa corresponde al modelo seleccionado. ") + data.lectura
          + " El sombreado representa escenarios, sin cobertura probabilística asignada.",
        indicadores: [
          { etiqueta: "Observados", valor: noObserved ? "Sin datos observados" : fmt.format(observed) },
          { etiqueta: noObserved ? "Estimados · 100 %" : "Estimados", valor: fmt.format(estimated) },
          { etiqueta: "WAPE · prueba 2025 · " + (comparison.horizonte === 1 ? "1 año de adelanto" : comparison.horizonte + " años de adelanto"),
            valor: score == null ? "Sin dato comparable" : fmt.format(score) + " %" }
        ]
      };
      presentar(current, question);
      return current;
    }

    controls.addEventListener("change", () => {
      const current = show();
      panel.dispatchEvent(new CustomEvent("cem:consulta", { detail: current }));
    });
    return show();
  }
  function presentar(data, question) {
    $("h3").textContent = data.titulo;
    $(".cq-summary").textContent = data.resumen;
    $("figcaption").textContent = data.lectura;
    $(".cq-kpis").replaceChildren(...(data.indicadores || []).map(item => {
      const card = document.createElement("div");
      const label = document.createElement("dt");
      const value = document.createElement("dd");
      label.textContent = item.etiqueta;
      value.textContent = item.valor;
      card.append(label, value);
      return card;
    }));
    $(".cq-kpis").hidden = !data.indicadores?.length;

    const source = $(".cq-source");
    source.textContent = "Fuente: " + data.fuente;
    if (data.enlace_fuente?.startsWith("https://portalestadistico.warminan.gob.pe/")) {
      const link = document.createElement("a");
      link.href = data.enlace_fuente;
      link.textContent = "Ver Excel oficial";
      source.append(" · ", link);
    }

    $(".cq-peticion").textContent = "Consulta · " + question;
    mostrarSerie(data);
    const zip = $('[download$=".zip"]');
    zip.hidden = !data.zip;
    if (data.zip) zip.href = "data:application/zip;base64," + data.zip;
    renderMap(data);
    pintarDiferencia(data);
    result.hidden = false;
  }

  if (location.origin !== "http://127.0.0.1:8766") {
    status.textContent = "Abre http://127.0.0.1:8766/ con el servidor Python.";
    submit.disabled = toggle.disabled = true;
  }

  $("form").onsubmit = async event => {
    event.preventDefault();
    if (submit.disabled || !input.value.trim()) return;
    const preguntaEnviada = input.value.trim();
    submit.disabled = true;
    result.hidden = true;
    status.textContent = "Consultando…";
    try {
      const response = await fetch("/api/consultar", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ pregunta: preguntaEnviada, usar_groq: toggle.getAttribute("aria-pressed") === "true"
        })
      });
      const data = await response.json();
      if (!response.ok) {
        status.textContent = data.error?.replace(/\bGro[qk]\b/gi, "El asistente inteligente") || "No se pudo completar la consulta.";
        return;
      }
      if (data.aclaracion || data.sugerencias?.length || data.opciones?.length) {
        const aviso = data.aclaracion || "Agrega el indicador, el lugar o el periodo a tu pregunta.";
        const criterios = (data.opciones || []).map(option => option[1]).filter(Boolean);
        status.textContent = aviso.replace("Elige un ejemplo o indica lugar y periodo.",
          "Indica el lugar y el periodo en la misma pregunta.")
          + (criterios.length ? " Agrega el criterio a tu pregunta: " + criterios.join(", ") + "." : "");
        return;
      }
      const current = render(data, preguntaEnviada);
      panel.dispatchEvent(new CustomEvent("cem:consulta", { detail: current }));
      status.textContent = "Resultados disponibles.";
    } catch {
      status.textContent = "No se pudo completar la consulta. Comprueba el servidor local.";
    } finally {
      submit.disabled = false;
    }
  };
})();