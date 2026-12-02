(() => {
  const ns = "http://www.w3.org/2000/svg";
  const colors = ["#304c8e", "#793878", "#98620c", "#267574", "#546077"];
  const num = new Intl.NumberFormat("es-PE", { maximumFractionDigits: 1 });
  const svg = (tag, attrs, text) => {
    const el = document.createElementNS(ns, tag);
    for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
    if (text !== undefined) el.textContent = text;
    return el;
  };

  function graficoParticipacion(host, graph, select) {
    const colors = ["#304c8e", "#793878", "#98620c", "#267574", "#6650a4", "#a6a6b7"];
    const total = graph.puntos.reduce((sum, row) => sum + row.valor, 0);
    const figure = svg("svg", {viewBox:"0 0 490 258", role:"group",
      "aria-label":"Participación de los territorios en el volumen de atención", style:"display:block;width:100%;height:auto"});
    figure.append(
      svg("circle", {cx:122, cy:127, r:85, fill:"none", stroke:"#eeebf2", "stroke-width":30}),
      svg("text", {x:122, y:124, "text-anchor":"middle", "font-size":27, "font-weight":750, fill:"#322345"}, num.format(total)),
      svg("text", {x:122, y:148, "text-anchor":"middle", "font-size":12, fill:"#544c66"}, "Total de atenciones")
    );
    let offset = 0;
    graph.puntos.forEach((row, index) => {
      const share = total ? row.valor * 100 / total : 0;
      const color = colors[index];
      const y = 37 + index * 36;
      const label = num.format(share) + " %";
      const mark = svg("g", {tabindex:0, role:"button", "aria-pressed":"false",
        "aria-label":row.nombre + " · " + num.format(row.valor) + " casos · " + label, style:"cursor:pointer"});

      if (row.dep) mark.dataset.departamento = row.dep.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
      const selectRow = () => {
        if (select && row.dep) select(row.dep);
        figure.querySelectorAll("[aria-pressed]").forEach(node => {
          node.setAttribute("aria-pressed", String(node === mark));
        });
      };
      mark.addEventListener("click", selectRow);
      mark.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          selectRow();
        }
      });
      mark.append(
        svg("circle", {cx:122, cy:127, r:85, fill:"none", stroke:color, "stroke-width":30, pathLength:100,
          "stroke-dasharray":Math.max(0, share - .4) + " 100", "stroke-dashoffset":-offset,
          transform:"rotate(-90 122 127)", style:"stroke:" + color + ";stroke-width:30px"}),
        svg("rect", {x:235, y:y-16, width:246, height:27, fill:"transparent"}),
        svg("rect", {x:244, y:y-9, width:10, height:10, rx:2, fill:color}),
        svg("text", {x:263, y, "font-size":14, fill:"#332f46"}, row.nombre),
        svg("text", {x:477, y, "text-anchor":"end", "font-size":14, "font-weight":700, fill:"#332f46"}, label)
      );
      figure.append(mark);
      offset += share;
    });
    host.replaceChildren(figure);
    return true;
  }

  window.cemGraficoCatalogo = (host, graph, select) => {
    if (graph.tipo === "dona") return graficoParticipacion(host, graph, select);
    if (!["apiladas", "agrupadas", "calor", "dispersion", "bandas", "abanico"].includes(graph.tipo)) return false;
    const points = graph.puntos;
    const type = graph.tipo;
    const heat = type === "calor";
    const scatter = type === "dispersion";
    const ensemble = type === "abanico";
    const timeline = type === "bandas" || ensemble;
    const label = p => String(p.nombre);
    const categories = [...new Set(points.map(label))];
    const series = [...new Set(points.map(p => p.serie || "Casos"))];
    const plotYears = heat ? [...new Set(categories.map(s => s.slice(0, 4)))] : [];
    const height = heat ? 70 + plotYears.length * 32 : 305;
    const figure = svg("svg", { viewBox: `0 0 575 ${height}`, role: "group",
      "aria-label": "Gráfico interactivo", fill: "#2c3348", "font-family": "Segoe UI, Arial",
      "font-size": 12, style: "display:block;width:100%;height:auto" });
    const start = 67, end = 544, top = 22, bottom = height - 52;
    const maxValue = Math.max(1, ...points.map(p => Math.max(p.valor, p.x || 0, p.superior || 0)));
    const magnitude = 10 ** Math.floor(Math.log10(maxValue / 4));
    const step = [1, 2, 2.5, 5, 10].find(v => v * magnitude >= maxValue / 4) * magnitude;
    const max = step * 4;
    const groupWidth = (end - start) / categories.length;
    const y = value => bottom - (bottom - top) * value / max;
    const x = p => start + (scatter ? p.x / max : categories.indexOf(label(p)) / Math.max(1, categories.length - 1)) * (end - start);
    const colorNames = ["Azul","Morado","Ocre","Verde","Gris"];
    const colorIndex = name => timeline && !ensemble ? ["Observado","Validado","Exploratorio"].indexOf(name) : series.indexOf(name) % colors.length;
    const lineColor = p => colors[colorIndex(p.serie || "Casos")];
    const text = (x, y, value, anchor = "middle") => svg("text", { x, y, "text-anchor": anchor }, value);
    const grid = (x1, y1, x2, y2, color = "#dfdeeb") => svg("line", {x1, y1, x2, y2, stroke:color});
    if (heat) {
      ["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"].forEach((m,i) =>
        figure.append(text(start + i * 39 + 18, 20, m)));
      plotYears.forEach((a,i) => figure.append(text(start-9, 51+i*32, a, "end")));
    } else {
      for (let i = 0; i <= 4; i++) {
        const level = i * step;
        figure.append(grid(start,y(level),end,y(level)), text(start-8,y(level)+4,num.format(level),"end"));
        if (scatter) {
          const xx = start + i * (end - start) / 4;
          figure.append(grid(xx,top,xx,bottom), text(xx,bottom+19,num.format(level)));
        }
      }
      if (scatter) {
        const diagonal = grid(start,bottom,end,top,"#8c7996");
        diagonal.setAttribute("stroke-dasharray","5 4");
        figure.append(diagonal, text((start+end)/2,height-9,"Casos observados"),
          svg("text",{x:14,y:156,transform:"rotate(-90 14 156)","text-anchor":"middle"},"Casos estimados"));
      } else {
        categories.forEach((p,i) => {
          if (!timeline || i % Math.ceil(categories.length / 6) === 0) {
            const xx = timeline ? x({nombre:p}) : start + (i+.5)*groupWidth;
            figure.append(text(xx,bottom+21,p));
          }
        });
      }
    }
    if (timeline) {
      const forecast = ensemble ? -1 : points.findIndex(p => p.serie !== "Observado");
      if (forecast > 0) {
        const xx = (x(points[forecast-1]) + x(points[forecast])) / 2;
        const cut = grid(xx,top,xx,bottom,"#906295");
        cut.setAttribute("stroke-dasharray","4 3");
        figure.append(cut);
      }
      const band = points.filter(p => p.inferior != null && p.superior != null && (!ensemble || p.serie === series[0]));
      const coords = (rows,k) => rows.map(p => `${x(p)},${y(p[k])}`).join(" ");
      if (band.length > 1) figure.append(svg("polygon", {
        points: coords(band,"superior") + " " + coords([...band].reverse(),"inferior"), fill:"#ead9ec"
      }));
      const interior = ensemble ? band.filter(p => p.interior_inf != null) : [];
      if (interior.length > 1) figure.append(svg("polygon", {
        points:coords(interior,"interior_sup")+" "+coords([...interior].reverse(),"interior_inf"), fill:"#cfabd7"
      }));
      series.forEach(name => {
        const group = points.filter(p => p.serie === name);
        const index = points.indexOf(group[0]);
        const path = !ensemble && index > 0 ? [points[index-1], ...group] : group;
        figure.append(svg("polyline", {points:coords(path,"valor"), fill:"none", stroke:lineColor(group[0]),
          "stroke-width":ensemble && name === graph.activo ? 4 : 2.5, "stroke-dasharray":name === "Exploratorio" ? "4 4" : "none"}));
      });
    }

    const markFor = p => {
      const mark = svg("g", { tabindex:0, role:"button", "aria-pressed":"false",
        "aria-label":[p.nombre,p.serie,num.format(p.valor),graph.unidad,p.nota].filter(Boolean).join(" · "),
        style:"cursor:pointer" });

      if (p.dep) mark.dataset.departamento = p.dep.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
      const activate = () => {
        figure.querySelectorAll("[aria-pressed]").forEach(el => el.setAttribute("aria-pressed", String(el === mark)));
        if (select && p.dep) select(p.dep);
      };
      mark.addEventListener("click", activate);
      mark.addEventListener("keydown", event => {
        if (["Enter"," "].includes(event.key)) { event.preventDefault(); activate(); }
      });
      return mark;
    };
    points.forEach(p => {
      const mark = markFor(p);
      if (heat) {
        const month = Number(label(p).slice(5)) - 1;
        const row = plotYears.indexOf(label(p).slice(0,4));
        const left = start+39*month;
        const yy = 30+32*row;
        const strength = p.valor/maxValue;
        mark.append(svg("rect", {x:left,y:yy,width:36,height:28,rx:4,fill:`hsl(282 32% ${94-53*strength}%)`}),
          svg("text",{x:left+18,y:yy+18,"text-anchor":"middle","font-size":8,
            fill:strength>.57?"#fff":"#27213a"},num.format(p.valor)));
      } else if (scatter || timeline) {
        if (timeline && !ensemble && p.inferior != null) {
          mark.append(grid(x(p),y(p.inferior),x(p),y(p.superior),lineColor(p)));
        }
        mark.append(svg("circle",{cx:x(p),cy:y(p.valor),r:10,fill:"transparent"}),
          svg("circle",{cx:x(p),cy:y(p.valor),r:p.serie === graph.activo ? 6.5 : 5,fill:lineColor(p),stroke:"#fff","stroke-width":1}));
      } else {
        const grouped = type === "agrupadas";
        const count = grouped ? series.length : 1;
        const width = Math.min(44, groupWidth*.76/count);
        const center = start + (categories.indexOf(label(p))+.5)*groupWidth;
        const left = center - count*width/2 + (grouped ? series.indexOf(p.serie)*width : 0);
        if (grouped) {
          mark.append(svg("rect",{x:left,y:y(p.valor),width:width-2,height:bottom-y(p.valor),fill:lineColor(p)}));
        } else {
          const observed = p.observado || 0;
          mark.append(svg("rect",{x:left,y:y(observed),width,height:bottom-y(observed),fill:colors[0]}),
            svg("rect",{x:left,y:y(p.valor),width,height:y(observed)-y(p.valor),fill:colors[1]}));
          if (p.inferior != null) {
            mark.append(grid(center,y(p.superior),center,y(p.inferior),"#4f3060"),
              grid(center-5,y(p.superior),center+5,y(p.superior),"#4f3060"),
              grid(center-5,y(p.inferior),center+5,y(p.inferior),"#4f3060"));
          }
        }
      }
      figure.append(mark);
    });
    const legend = document.createElement("p");
    legend.className = "panel-note";
    legend.textContent = type === "apiladas" ? "Azul · Observado   |   Morado · Estimado"
      : heat ? "Escala de claro a oscuro según el volumen mensual."
      : series.map(s => `${colorNames[colorIndex(s)]} · ${s}`).join("   |   ");
    host.replaceChildren(figure,legend);
    return true;
  };
})();