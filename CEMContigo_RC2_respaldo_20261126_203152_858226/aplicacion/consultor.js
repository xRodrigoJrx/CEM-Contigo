(() => {
  "use strict";

  const normalize = value => String(value ?? "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const titleCase = value => value.toLowerCase().replace(/(^|\s)\S/g, char => char.toUpperCase());
  const number = new Intl.NumberFormat("es-PE", { maximumFractionDigits: 0 });
  const decimal = new Intl.NumberFormat("es-PE", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const months = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "setiembre", "octubre", "noviembre", "diciembre"];
  const escapeRegex = value => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const mentions = (text, value) => new RegExp(`(?:^|\\b)${escapeRegex(normalize(value)).replace(/\\s+/g, "\\s+")}(?:\\b|$)`).test(text);
  const result = (title, text, evidence) => ({ title, text, evidence });
  const unavailable = detail => result("Combinación no disponible", detail, "Se respetan territorio, período e indicador; nunca se sustituyen silenciosamente por otros.");

  function extractPeriod(text) {
    const years = [...new Set([...text.matchAll(/\b(20\d{2})\b/g)].map(match => Number(match[1])))];
    let month = null;
    months.forEach((name, index) => { if (mentions(text, name)) month = index + 1; });
    if (mentions(text, "septiembre")) month = 9;
    return { years, month };
  }

  function answer(data, question) {
    const q = normalize(question);
    const { years, month } = extractPeriod(q);
    const departments = data.departments.filter(row => mentions(q, row.department));
    const annual = data.department_annual ?? [];
    const asksForecast = /pronost|proyec|escenario|estimad|futuro/.test(q);
    const asksCompare = /compar|versus|\bvs\b|diferenc/.test(q) || departments.length > 1;
    const asksTrend = /tendenc|evoluc|comport|como cambio/.test(q);
    const asksRanking = /ranking|mayor|menor|promedio|departamentos/.test(q);
    const annualRow = (department, year) => annual.find(row => row.department === department && Number(row.year) === Number(year));
    const monthlyRows = department => data.department_month_2025.filter(row => row.department === department).sort((a, b) => Number(a.month) - Number(b.month));
    const nationalMonth = (year, value) => data.national_series.find(row => row.date.startsWith(`${year}-${String(value).padStart(2, "0")}`));
    const nationalYear = year => {
      const rows = data.national_series.filter(row => row.date.startsWith(`${year}-`) && !/Pronóstico|exploratoria/i.test(row.status));
      return rows.length === 12 ? rows.reduce((sum, row) => sum + Number(row.cases), 0) : null;
    };
    const pct = (current, previous) => previous ? current / previous - 1 : null;

    if (!q.trim()) return unavailable("Escribe una pregunta con el indicador y el período.");
    if (/priv|personal|individual|dni|nombre de victima|direccion/.test(q)) {
      return result("Protección de la privacidad", "La aplicación solo permite consultar agregados; no muestra ni infiere registros personales.", "Cero filas individuales en el navegador y cero microdatos enviados a servicios externos.");
    }

    const asksSidpol = /polic|sidpol|denuncia/.test(q);
    if (asksSidpol && departments.length === 1 && years.includes(2025)) {
      const department = departments[0].department;
      const sidpol = data.sidpol_departments_2025.find(row => row.department === department);
      const cem = annualRow(department, 2025);
      if (sidpol && cem) return result(`CEMF y SIDPOL en ${titleCase(department)}, 2025`, `CEMF registró ${number.format(cem.cases)} casos atendidos y SIDPOL ${number.format(sidpol.reports)} hechos policiales. Son indicadores distintos y no deben sumarse.`, "CEMF: Warmi Ñan / MIMP. SIDPOL: MININTER / PNP. Enero–diciembre de 2025.");
    }
    if (asksSidpol) return result("SIDPOL y CEMF miden hechos distintos", "SIDPOL registra hechos policiales; CEMF registra casos atendidos por el servicio. No deben sumarse.", "Fuentes: MININTER/PNP y Warmi Ñan/MIMP.");

    if (years.some(year => year < 2018 || year > 2027)) return unavailable(`El período ${years.join(", ")} está fuera de la cobertura publicada.`);
    if (month && !years.length) return unavailable(`Indica el año de ${months[month - 1]}.`);

    if (departments.length >= 2 && month) {
      if (years.length !== 1 || asksForecast) return unavailable("Selecciona un año para comparar casos observados.");
      const values = departments.map(item => ({ department: item.department, row: data.department_month_history.find(row => row.year === years[0] && row.department === item.department && Number(row.month) === month) }));
      if (values.some(item => !item.row)) return unavailable("No existe la combinación mensual solicitada para todos los departamentos.");
      const ordered = values.map(item => ({ department: item.department, cases: Number(item.row.cases) })).sort((a, b) => b.cases - a.cases);
      return result(`Comparación en ${titleCase(months[month - 1])} de ${years[0]}`, `${ordered.map(item => `${titleCase(item.department)}: ${number.format(item.cases)}`).join(" · ")}. Diferencia: ${number.format(ordered[0].cases - ordered.at(-1).cases)} casos.`, "Microdatos Warmi Ñan / MIMP agregados por departamento y mes; período exacto solicitado.");
    }

    if (departments.length >= 2 && asksCompare) {
      if (years.length !== 1) return unavailable("Indica un único año observado o el escenario 2026.");
      const year = years[0];
      let values;
      let evidence;
      if (year === 2026 && asksForecast) {
        values = departments.map(row => ({ department: row.department, cases: Number(row.forecast_cases) }));
        evidence = "Escenarios reconciliados al pronóstico nacional; no son valores observados.";
      } else {
        values = departments.map(item => ({ department: item.department, row: annualRow(item.department, year) }));
        if (values.some(item => !item.row)) return unavailable(`No hay cierres observados de ${year} para todos los territorios.`);
        values = values.map(item => ({ department: item.department, cases: Number(item.row.cases) }));
        evidence = `Consolidado anual Warmi Ñan / MIMP; enero–diciembre de ${year}.`;
      }
      values.sort((a, b) => b.cases - a.cases);
      return result(`Comparación territorial de ${year}`, `${values.map(item => `${titleCase(item.department)}: ${number.format(item.cases)}`).join(" · ")}. Diferencia: ${number.format(values[0].cases - values.at(-1).cases)} casos.`, evidence);
    }

    if (years.length === 2 && asksRanking && !departments.length) {
      const [fromYear, toYear] = [...years].sort((a, b) => a - b);
      const changes = [...new Set(annual.map(row => row.department))].map(department => {
        const before = annualRow(department, fromYear);
        const after = annualRow(department, toYear);
        if (!before || !after) return null;
        return { department, difference: Number(after.cases) - Number(before.cases), change: pct(Number(after.cases), Number(before.cases)) };
      }).filter(Boolean);
      if (!changes.length) return unavailable(`No hay cobertura comparable entre ${fromYear} y ${toYear}.`);
      const increased = changes.filter(row => row.difference > 0).sort((a, b) => b.difference - a.difference);
      return result(`Departamentos que aumentaron de ${fromYear} a ${toYear}`, increased.length ? increased.map(row => `${titleCase(row.department)}: +${number.format(row.difference)} (${decimal.format(row.change * 100)} %)`).join(" · ") : "Ningún departamento aumentó.", `Diferencias absolutas y porcentuales sobre cierres anuales observados de ${fromYear} y ${toYear}.`);
    }

    if (departments.length === 1 && asksTrend) {
      const department = departments[0].department;
      if (years.length !== 1 || years[0] !== 2025) return unavailable("La tendencia mensual departamental publicada solo cubre 2025.");
      const rows = monthlyRows(department);
      if (rows.length !== 12) return unavailable("La serie mensual solicitada no está completa.");
      const peak = rows.reduce((a, b) => Number(a.cases) >= Number(b.cases) ? a : b);
      const trough = rows.reduce((a, b) => Number(a.cases) <= Number(b.cases) ? a : b);
      const first = rows.slice(0, 6).reduce((sum, row) => sum + Number(row.cases), 0);
      const second = rows.slice(6).reduce((sum, row) => sum + Number(row.cases), 0);
      const change = pct(second, first);
      const direction = Math.abs(change) < .01 ? "se mantuvo estable" : change > 0 ? "aumentó" : "disminuyó";
      return result(`Tendencia observada de ${titleCase(department)} en 2025`, `El segundo semestre ${direction} ${decimal.format(Math.abs(change) * 100)} % frente al primero. Máximo: ${titleCase(months[Number(peak.month) - 1])} (${number.format(peak.cases)}); mínimo: ${titleCase(months[Number(trough.month) - 1])} (${number.format(trough.cases)}).`, "Cálculo determinista sobre doce agregados mensuales observados; no es pronóstico.");
    }

    if (departments.length === 1 && month) {
      const department = departments[0].department;
      if (years.length !== 1 || asksForecast) return unavailable("Indica un año para consultar casos mensuales observados.");
      const row = data.department_month_history.find(item => item.year === years[0] && item.department === department && Number(item.month) === month);
      if (!row) return unavailable("No existe la combinación departamental mensual solicitada.");
      return result(`${titleCase(department)} en ${titleCase(months[month - 1])} de ${years[0]}`, `Se registraron ${number.format(row.cases)} casos en ese mes.`, "Warmi Ñan / MIMP, agregado mensual territorial.");
    }

    if (departments.length === 1) {
      const row = departments[0];
      const department = row.department;
      if (years.length === 1 && years[0] === 2026 && asksForecast) return result(`Escenario 2026 para ${titleCase(department)}`, `Se estiman ${number.format(row.forecast_cases)} casos. El rango ${number.format(row.lower80)}–${number.format(row.upper80)} es orientativo, no un intervalo validado del producto reconciliado.`, `Modelo ${data.department_summary.selected_model}; noviembre y diciembre distribuidos según los mismos meses de 2025.`);
      if (years.length !== 1) return unavailable(`Indica el año observado de ${titleCase(department)} o solicita su escenario 2026.`);
      const actual = annualRow(department, years[0]);
      if (!actual) return unavailable(`No existe cierre observado de ${titleCase(department)} para ${years[0]}.`);
      return result(`${titleCase(department)} en ${years[0]}`, `El consolidado anual registra ${number.format(actual.cases)} casos atendidos.`, `Warmi Ñan / MIMP; enero–diciembre de ${years[0]}.`);
    }

    if (month && years.length === 1) {
      const row = nationalMonth(years[0], month);
      if (!row) return unavailable(`No hay valor nacional para ${months[month - 1]} de ${years[0]}.`);
      const predicted = /Pronóstico|exploratoria/i.test(row.status);
      const evidence = row.status === "Pronóstico validado" ? `Horizonte validado; intervalo ${number.format(row.lower80)}–${number.format(row.upper80)}.` : row.status === "Proyección exploratoria" ? "Proyección exploratoria sin intervalo validado." : `Dato ${row.status.toLowerCase()}; Warmi Ñan / MIMP.`;
      return result(`${titleCase(months[month - 1])} de ${years[0]}`, `A escala nacional se ${predicted ? "estiman" : "registraron"} ${number.format(row.cases)} casos.`, evidence);
    }

    if (years.length === 2 && /tendenc|cambio|variacion|compar/.test(q)) {
      const [fromYear, toYear] = [...years].sort((a, b) => a - b);
      const before = nationalYear(fromYear), after = nationalYear(toYear);
      if (before == null || after == null) return unavailable("No hay dos cierres nacionales completos para comparar.");
      const change = pct(after, before);
      return result(`Cambio nacional de ${fromYear} a ${toYear}`, `Los casos pasaron de ${number.format(before)} a ${number.format(after)}: ${after - before >= 0 ? "+" : ""}${number.format(after - before)} (${change >= 0 ? "+" : ""}${decimal.format(change * 100)} %).`, "Doce meses observados por año; Warmi Ñan / MIMP.");
    }

    if (years.length === 1 && years[0] === 2026 && asksForecast && /cierre/.test(q)) {
      return result("Cierre estimado de 2026", `El escenario central estima ${number.format(data.kpis.estimated_2026)} casos.`, `${number.format(data.kpis.cases_2026_observed)} observados hasta octubre; noviembre–diciembre modelados.`);
    }

    if (years.length === 1 && /cuanto|casos|atendid|total/.test(q)) {
      const total = nationalYear(years[0]);
      if (total != null) return result(`Casos atendidos en ${years[0]}`, `Los CEMF registraron ${number.format(total)} casos.`, "Total de doce meses observados; Warmi Ñan / MIMP.");
      if (years[0] === 2026 && asksForecast) return result("Cierre estimado de 2026", `El escenario central estima ${number.format(data.kpis.estimated_2026)} casos.`, `${number.format(data.kpis.cases_2026_observed)} observados hasta octubre; noviembre–diciembre modelados.`);
      return unavailable(`No existe cierre anual observado completo para ${years[0]}.`);
    }

    if (asksRanking) {
      if (years.length !== 1) return unavailable("Indica el año del ranking.");
      let values, evidence;
      if (years[0] === 2026 && asksForecast) {
        values = data.departments.map(row => ({ department: row.department, cases: Number(row.forecast_cases) }));
        evidence = "Escenario territorial reconciliado; no observado.";
      } else {
        values = annual.filter(row => Number(row.year) === years[0]).map(row => ({ department: row.department, cases: Number(row.cases) }));
        evidence = `Consolidado anual observado de ${years[0]}.`;
      }
      if (!values.length) return unavailable(`No existe ranking para ${years[0]}.`);
      values.sort((a, b) => b.cases - a.cases);
      if (q.includes("menor")) values.reverse();
      return result(`Ranking territorial ${years[0]}`, values.slice(0, 5).map((row, index) => `${index + 1}. ${titleCase(row.department)}: ${number.format(row.cases)}`).join(" · "), evidence);
    }

    if (/modelo|error|wape|cobertura|precision|ia/.test(q)) {
      const metric = data.model_metrics.find(row => row.scope === "Nacional mensual" && row.model === data.national_summary.selected_model);
      return result("Modelo predictivo y evaluación", `Modelo ${data.national_summary.selected_model}. WAPE 2023–2025: ${decimal.format(metric.wmape * 100)} %; prueba 2025: ${decimal.format(metric.test_2025_wmape * 100)} %; seguimiento 2026: ${decimal.format(data.national_summary.monitoring_2026_wmape * 100)} %.`, "Intervalos nacionales validados solo a uno–tres meses. IA generativa: pendiente de activación.");
    }

    return unavailable("Puedo consultar agregados, comparaciones, tendencias 2025, rankings, pronósticos y métricas. Añade territorio, período y operación.");
  }

  window.CEM_CONSULTOR = { answer, normalize, extractPeriod };
})();
