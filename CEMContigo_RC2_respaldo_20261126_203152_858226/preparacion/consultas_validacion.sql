-- Validaciones reproducibles sobre datos exclusivamente agregados.

CREATE VIEW resumen_mensual_2025 AS
SELECT
    COUNT(DISTINCT department) AS departments,
    COUNT(DISTINCT month) AS months,
    COUNT(*) AS department_month_rows,
    SUM(cases) AS cases
FROM cem_departamento_mes_2025;

CREATE VIEW resumen_anual_2025 AS
SELECT
    COUNT(DISTINCT department) AS departments,
    SUM(cases) AS cases
FROM cem_departamento_anual
WHERE year = 2025;

CREATE VIEW resumen_pronostico_2026 AS
SELECT
    COUNT(DISTINCT department) AS departments,
    SUM(forecast_cases) AS forecast_cases
FROM cem_departamento_pronostico;

CREATE VIEW resumen_reconciliacion_2025 AS
SELECT
    SUM(annual_source_cases) AS annual_source_cases,
    SUM(microdata_monthly_cases) AS microdata_monthly_cases,
    SUM(difference) AS national_difference,
    SUM(CASE WHEN difference <> 0 THEN 1 ELSE 0 END) AS departments_with_source_difference
FROM reconciliacion_departamental_2025;

CREATE VIEW ranking_pronostico_2026 AS
SELECT department, forecast_cases
FROM cem_departamento_pronostico
ORDER BY forecast_cases DESC, department
LIMIT 5;

