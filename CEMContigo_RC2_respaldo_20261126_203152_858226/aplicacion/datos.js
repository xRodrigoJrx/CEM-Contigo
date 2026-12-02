window.CEM_DATA = {
  "meta": {
    "project": "CEMContigo",
    "generated_on": "2026-11-26",
    "last_real_cem_period": "2026-10",
    "real_data": true,
    "simulated_capacity_scenarios": true,
    "privacy": "Solo se publican datos agregados. La base detallada de 2025 no se distribuye.",
    "warnings": [
      "Casos atendidos por CEMF no equivalen a prevalencia de violencia.",
      "Los registros SIDPOL son denuncias policiales y se muestran por separado.",
      "Los escenarios de capacidad son simulaciones; no representan dotación real."
    ]
  },
  "kpis": {
    "cases_2025": 169536,
    "cases_2026_jan_sep": 136604,
    "estimated_2026": 181044,
    "forecast_2027": 179909,
    "cem_2025": 433,
    "cases_2026_observed": 152930
  },
  "national_summary": {
    "selected_model": "Híbrido 40 % Ridge + 60 % estacional",
    "training_start": "2021-01-01",
    "last_observed": "2026-10-01",
    "validation_start": "2023-01-01",
    "validation_end": "2025-12-01",
    "validation_months": 36,
    "validation_protocol": "12 orígenes trimestrales, horizontes de 1 a 3 meses",
    "ridge_weight": 0.4,
    "seasonal_weight": 0.6,
    "selection_period": "2023-01-01 a 2024-12-01",
    "independent_evaluation_period": "2025-01-01 a 2025-12-01",
    "weight_candidates": "0.0 a 1.0 en pasos de 0.1",
    "interval_method": "Cuantil conformal por horizonte, disponible únicamente para pasos 1 a 3",
    "validated_interval_horizons": [
      1,
      2,
      3
    ],
    "long_horizon_uncertainty": "Sin intervalo validado; puntos posteriores etiquetados como exploratorios",
    "interval_target_coverage": 0.8,
    "interval_half_width_by_horizon": {
      "1": 1346.460189933623,
      "2": 993.0595683567099,
      "3": 2046.0019963376508
    },
    "interval_calibration_coverage_by_horizon": {
      "1": 0.9166666666666666,
      "2": 0.9166666666666666,
      "3": 0.9166666666666666
    },
    "interval_holdout_2025_coverage": 1.0,
    "interval_holdout_2025_coverage_by_horizon": {
      "1": 1.0,
      "2": 1.0,
      "3": 1.0
    },
    "validation_wmape": 0.05302098234225552,
    "independent_test_2025_wmape": 0.03425623551230772,
    "monitoring_2026_wmape": 0.05734294072072054,
    "observed_2026_jan_sep": 136604,
    "estimated_2026_total": 181044,
    "forecast_2027_total": 179909,
    "forecast_q4_2026": 28114
  },
  "department_summary": {
    "selected_model": "Observado + reparto mensual",
    "forecast_total_2026": 181044,
    "interval_method": "Rango orientativo con los extremos mensuales nacionales.",
    "source": "Cuadro 2.7 de octubre 2026 y participaciones de noviembre y diciembre de 2025"
  },
  "national_series": [
    {
      "date": "2018-01-01",
      "cases": 9907,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2018-02-01",
      "cases": 9554,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2018-03-01",
      "cases": 9826,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2018-04-01",
      "cases": 10925,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2018-05-01",
      "cases": 10984,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2018-06-01",
      "cases": 10244,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2018-07-01",
      "cases": 11110,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2018-08-01",
      "cases": 11352,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2018-09-01",
      "cases": 11669,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2018-10-01",
      "cases": 12269,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2018-11-01",
      "cases": 12894,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2018-12-01",
      "cases": 12963,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2019-01-01",
      "cases": 14491,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2019-02-01",
      "cases": 12941,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2019-03-01",
      "cases": 14420,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2019-04-01",
      "cases": 14419,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2019-05-01",
      "cases": 15259,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2019-06-01",
      "cases": 14804,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2019-07-01",
      "cases": 15334,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2019-08-01",
      "cases": 15245,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2019-09-01",
      "cases": 16210,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2019-10-01",
      "cases": 16289,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2019-11-01",
      "cases": 16240,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2019-12-01",
      "cases": 16233,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2020-01-01",
      "cases": 18466,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2020-02-01",
      "cases": 17181,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2020-03-01",
      "cases": 9357,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2020-04-01",
      "cases": 0,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2020-05-01",
      "cases": 0,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2020-06-01",
      "cases": 0,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2020-07-01",
      "cases": 5658,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2020-08-01",
      "cases": 4899,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2020-09-01",
      "cases": 7582,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2020-10-01",
      "cases": 17539,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2020-11-01",
      "cases": 17681,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2020-12-01",
      "cases": 16132,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2021-01-01",
      "cases": 13947,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2021-02-01",
      "cases": 11857,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2021-03-01",
      "cases": 14917,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2021-04-01",
      "cases": 12604,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2021-05-01",
      "cases": 13350,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2021-06-01",
      "cases": 13634,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2021-07-01",
      "cases": 12895,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2021-08-01",
      "cases": 14623,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2021-09-01",
      "cases": 14810,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2021-10-01",
      "cases": 14170,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2021-11-01",
      "cases": 13933,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2021-12-01",
      "cases": 13057,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2022-01-01",
      "cases": 12104,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2022-02-01",
      "cases": 12886,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2022-03-01",
      "cases": 14795,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2022-04-01",
      "cases": 13469,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2022-05-01",
      "cases": 14438,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2022-06-01",
      "cases": 13048,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2022-07-01",
      "cases": 12245,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2022-08-01",
      "cases": 12664,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2022-09-01",
      "cases": 12450,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2022-10-01",
      "cases": 12366,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2022-11-01",
      "cases": 12783,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2022-12-01",
      "cases": 10954,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2023-01-01",
      "cases": 12555,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2023-02-01",
      "cases": 12379,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2023-03-01",
      "cases": 14135,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2023-04-01",
      "cases": 13375,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2023-05-01",
      "cases": 14632,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2023-06-01",
      "cases": 14769,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2023-07-01",
      "cases": 14437,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2023-08-01",
      "cases": 14999,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2023-09-01",
      "cases": 14751,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2023-10-01",
      "cases": 14769,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2023-11-01",
      "cases": 13680,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2023-12-01",
      "cases": 11832,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2024-01-01",
      "cases": 13640,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2024-02-01",
      "cases": 12911,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2024-03-01",
      "cases": 13009,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2024-04-01",
      "cases": 14766,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2024-05-01",
      "cases": 14296,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2024-06-01",
      "cases": 13332,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2024-07-01",
      "cases": 13837,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2024-08-01",
      "cases": 14059,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2024-09-01",
      "cases": 14707,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2024-10-01",
      "cases": 15482,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2024-11-01",
      "cases": 14776,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2024-12-01",
      "cases": 13677,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2025-01-01",
      "cases": 14723,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2025-02-01",
      "cases": 13616,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2025-03-01",
      "cases": 14691,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2025-04-01",
      "cases": 14546,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2025-05-01",
      "cases": 14156,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2025-06-01",
      "cases": 14401,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2025-07-01",
      "cases": 13785,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2025-08-01",
      "cases": 13818,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2025-09-01",
      "cases": 14755,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2025-10-01",
      "cases": 14529,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2025-11-01",
      "cases": 14136,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2025-12-01",
      "cases": 12380,
      "status": "Definitivo",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2026-01-01",
      "cases": 13686,
      "status": "Preliminar",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2026-02-01",
      "cases": 13522,
      "status": "Preliminar",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2026-03-01",
      "cases": 15257,
      "status": "Preliminar",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2026-04-01",
      "cases": 15120,
      "status": "Preliminar",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2026-05-01",
      "cases": 15359,
      "status": "Preliminar",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2026-06-01",
      "cases": 15945,
      "status": "Preliminar",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2026-07-01",
      "cases": 15475,
      "status": "Preliminar",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2026-08-01",
      "cases": 15812,
      "status": "Preliminar",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2026-09-01",
      "cases": 16428,
      "status": "Preliminar",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2026-10-01",
      "cases": 16326,
      "status": "Preliminar",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2026-11-01",
      "cases": 14701,
      "status": "Pronóstico validado",
      "lower80": 13355.0,
      "upper80": 16048.0
    },
    {
      "date": "2026-12-01",
      "cases": 13413,
      "status": "Pronóstico validado",
      "lower80": 12420.0,
      "upper80": 14406.0
    },
    {
      "date": "2027-01-01",
      "cases": 14147,
      "status": "Pronóstico validado",
      "lower80": 12101.0,
      "upper80": 16193.0
    },
    {
      "date": "2027-02-01",
      "cases": 13992,
      "status": "Proyección exploratoria",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2027-03-01",
      "cases": 15126,
      "status": "Proyección exploratoria",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2027-04-01",
      "cases": 15186,
      "status": "Proyección exploratoria",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2027-05-01",
      "cases": 15239,
      "status": "Proyección exploratoria",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2027-06-01",
      "cases": 15563,
      "status": "Proyección exploratoria",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2027-07-01",
      "cases": 15222,
      "status": "Proyección exploratoria",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2027-08-01",
      "cases": 15379,
      "status": "Proyección exploratoria",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2027-09-01",
      "cases": 15807,
      "status": "Proyección exploratoria",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2027-10-01",
      "cases": 15915,
      "status": "Proyección exploratoria",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2027-11-01",
      "cases": 14723,
      "status": "Proyección exploratoria",
      "lower80": null,
      "upper80": null
    },
    {
      "date": "2027-12-01",
      "cases": 13610,
      "status": "Proyección exploratoria",
      "lower80": null,
      "upper80": null
    }
  ],
  "departments": [
    {
      "department": "AMAZONAS",
      "lag1": 2251,
      "observed_2026": 2290,
      "forecast_cases": 2701,
      "lower80": 2667,
      "upper80": 2735,
      "change_vs_2025": 0.1999111506,
      "population": 430305,
      "rate_per_100k": 627.7,
      "year": 2026,
      "model": "Observado + reparto mensual",
      "status": "Escenario de cierre",
      "source": "Cuadro 2.7 de octubre 2026 y participaciones de noviembre y diciembre de 2025",
      "actual_2025": 2251
    },
    {
      "department": "ANCASH",
      "lag1": 8194,
      "observed_2026": 6794,
      "forecast_cases": 8185,
      "lower80": 8069,
      "upper80": 8301,
      "change_vs_2025": -0.0010983647,
      "population": 1208895,
      "rate_per_100k": 677.1,
      "year": 2026,
      "model": "Observado + reparto mensual",
      "status": "Escenario de cierre",
      "source": "Cuadro 2.7 de octubre 2026 y participaciones de noviembre y diciembre de 2025",
      "actual_2025": 8194
    },
    {
      "department": "APURIMAC",
      "lag1": 3177,
      "observed_2026": 2533,
      "forecast_cases": 3060,
      "lower80": 3016,
      "upper80": 3104,
      "change_vs_2025": -0.0368271955,
      "population": 423128,
      "rate_per_100k": 723.2,
      "year": 2026,
      "model": "Observado + reparto mensual",
      "status": "Escenario de cierre",
      "source": "Cuadro 2.7 de octubre 2026 y participaciones de noviembre y diciembre de 2025",
      "actual_2025": 3177
    },
    {
      "department": "AREQUIPA",
      "lag1": 16013,
      "observed_2026": 14192,
      "forecast_cases": 16899,
      "lower80": 16673,
      "upper80": 17124,
      "change_vs_2025": 0.0553300443,
      "population": 1656746,
      "rate_per_100k": 1020.0,
      "year": 2026,
      "model": "Observado + reparto mensual",
      "status": "Escenario de cierre",
      "source": "Cuadro 2.7 de octubre 2026 y participaciones de noviembre y diciembre de 2025",
      "actual_2025": 16013
    },
    {
      "department": "AYACUCHO",
      "lag1": 5939,
      "observed_2026": 5339,
      "forecast_cases": 6473,
      "lower80": 6380,
      "upper80": 6567,
      "change_vs_2025": 0.089914127,
      "population": 668193,
      "rate_per_100k": 968.7,
      "year": 2026,
      "model": "Observado + reparto mensual",
      "status": "Escenario de cierre",
      "source": "Cuadro 2.7 de octubre 2026 y participaciones de noviembre y diciembre de 2025",
      "actual_2025": 5939
    },
    {
      "department": "CAJAMARCA",
      "lag1": 4126,
      "observed_2026": 3914,
      "forecast_cases": 4591,
      "lower80": 4535,
      "upper80": 4647,
      "change_vs_2025": 0.1126999515,
      "population": 1439748,
      "rate_per_100k": 318.9,
      "year": 2026,
      "model": "Observado + reparto mensual",
      "status": "Escenario de cierre",
      "source": "Cuadro 2.7 de octubre 2026 y participaciones de noviembre y diciembre de 2025",
      "actual_2025": 4126
    },
    {
      "department": "CALLAO",
      "lag1": 4407,
      "observed_2026": 4609,
      "forecast_cases": 5415,
      "lower80": 5349,
      "upper80": 5482,
      "change_vs_2025": 0.2287270252,
      "population": 1247227,
      "rate_per_100k": 434.2,
      "year": 2026,
      "model": "Observado + reparto mensual",
      "status": "Escenario de cierre",
      "source": "Cuadro 2.7 de octubre 2026 y participaciones de noviembre y diciembre de 2025",
      "actual_2025": 4407
    },
    {
      "department": "CUSCO",
      "lag1": 11081,
      "observed_2026": 9530,
      "forecast_cases": 11430,
      "lower80": 11272,
      "upper80": 11588,
      "change_vs_2025": 0.0314953524,
      "population": 1414069,
      "rate_per_100k": 808.3,
      "year": 2026,
      "model": "Observado + reparto mensual",
      "status": "Escenario de cierre",
      "source": "Cuadro 2.7 de octubre 2026 y participaciones de noviembre y diciembre de 2025",
      "actual_2025": 11081
    },
    {
      "department": "HUANCAVELICA",
      "lag1": 2674,
      "observed_2026": 2059,
      "forecast_cases": 2534,
      "lower80": 2495,
      "upper80": 2574,
      "change_vs_2025": -0.0523560209,
      "population": 319894,
      "rate_per_100k": 792.1,
      "year": 2026,
      "model": "Observado + reparto mensual",
      "status": "Escenario de cierre",
      "source": "Cuadro 2.7 de octubre 2026 y participaciones de noviembre y diciembre de 2025",
      "actual_2025": 2674
    },
    {
      "department": "HUANUCO",
      "lag1": 5659,
      "observed_2026": 4943,
      "forecast_cases": 5919,
      "lower80": 5838,
      "upper80": 6000,
      "change_vs_2025": 0.0459445132,
      "population": 737187,
      "rate_per_100k": 802.9,
      "year": 2026,
      "model": "Observado + reparto mensual",
      "status": "Escenario de cierre",
      "source": "Cuadro 2.7 de octubre 2026 y participaciones de noviembre y diciembre de 2025",
      "actual_2025": 5659
    },
    {
      "department": "ICA",
      "lag1": 6676,
      "observed_2026": 5699,
      "forecast_cases": 6771,
      "lower80": 6682,
      "upper80": 6860,
      "change_vs_2025": 0.0142300779,
      "population": 1104956,
      "rate_per_100k": 612.8,
      "year": 2026,
      "model": "Observado + reparto mensual",
      "status": "Escenario de cierre",
      "source": "Cuadro 2.7 de octubre 2026 y participaciones de noviembre y diciembre de 2025",
      "actual_2025": 6676
    },
    {
      "department": "JUNIN",
      "lag1": 7212,
      "observed_2026": 5913,
      "forecast_cases": 7072,
      "lower80": 6976,
      "upper80": 7168,
      "change_vs_2025": -0.019412091,
      "population": 1385412,
      "rate_per_100k": 510.5,
      "year": 2026,
      "model": "Observado + reparto mensual",
      "status": "Escenario de cierre",
      "source": "Cuadro 2.7 de octubre 2026 y participaciones de noviembre y diciembre de 2025",
      "actual_2025": 7212
    },
    {
      "department": "LA LIBERTAD",
      "lag1": 8708,
      "observed_2026": 8418,
      "forecast_cases": 9807,
      "lower80": 9691,
      "upper80": 9923,
      "change_vs_2025": 0.1262057878,
      "population": 2181593,
      "rate_per_100k": 449.5,
      "year": 2026,
      "model": "Observado + reparto mensual",
      "status": "Escenario de cierre",
      "source": "Cuadro 2.7 de octubre 2026 y participaciones de noviembre y diciembre de 2025",
      "actual_2025": 8708
    },
    {
      "department": "LAMBAYEQUE",
      "lag1": 3958,
      "observed_2026": 3956,
      "forecast_cases": 4564,
      "lower80": 4513,
      "upper80": 4615,
      "change_vs_2025": 0.1531076301,
      "population": 1382858,
      "rate_per_100k": 330.0,
      "year": 2026,
      "model": "Observado + reparto mensual",
      "status": "Escenario de cierre",
      "source": "Cuadro 2.7 de octubre 2026 y participaciones de noviembre y diciembre de 2025",
      "actual_2025": 3958
    },
    {
      "department": "LIMA",
      "lag1": 44262,
      "observed_2026": 42743,
      "forecast_cases": 49857,
      "lower80": 49263,
      "upper80": 50452,
      "change_vs_2025": 0.1264063983,
      "population": 11618679,
      "rate_per_100k": 429.1,
      "year": 2026,
      "model": "Observado + reparto mensual",
      "status": "Escenario de cierre",
      "source": "Cuadro 2.7 de octubre 2026 y participaciones de noviembre y diciembre de 2025",
      "actual_2025": 44262
    },
    {
      "department": "LORETO",
      "lag1": 3514,
      "observed_2026": 2779,
      "forecast_cases": 3273,
      "lower80": 3232,
      "upper80": 3314,
      "change_vs_2025": -0.0685828116,
      "population": 1069225,
      "rate_per_100k": 306.1,
      "year": 2026,
      "model": "Observado + reparto mensual",
      "status": "Escenario de cierre",
      "source": "Cuadro 2.7 de octubre 2026 y participaciones de noviembre y diciembre de 2025",
      "actual_2025": 3514
    },
    {
      "department": "MADRE DE DIOS",
      "lag1": 1465,
      "observed_2026": 1240,
      "forecast_cases": 1451,
      "lower80": 1434,
      "upper80": 1469,
      "change_vs_2025": -0.009556314,
      "population": 209165,
      "rate_per_100k": 693.7,
      "year": 2026,
      "model": "Observado + reparto mensual",
      "status": "Escenario de cierre",
      "source": "Cuadro 2.7 de octubre 2026 y participaciones de noviembre y diciembre de 2025",
      "actual_2025": 1465
    },
    {
      "department": "MOQUEGUA",
      "lag1": 1772,
      "observed_2026": 1483,
      "forecast_cases": 1798,
      "lower80": 1772,
      "upper80": 1824,
      "change_vs_2025": 0.0146726862,
      "population": 204742,
      "rate_per_100k": 878.2,
      "year": 2026,
      "model": "Observado + reparto mensual",
      "status": "Escenario de cierre",
      "source": "Cuadro 2.7 de octubre 2026 y participaciones de noviembre y diciembre de 2025",
      "actual_2025": 1772
    },
    {
      "department": "PASCO",
      "lag1": 1450,
      "observed_2026": 1258,
      "forecast_cases": 1526,
      "lower80": 1504,
      "upper80": 1549,
      "change_vs_2025": 0.0524137931,
      "population": 261297,
      "rate_per_100k": 584.0,
      "year": 2026,
      "model": "Observado + reparto mensual",
      "status": "Escenario de cierre",
      "source": "Cuadro 2.7 de octubre 2026 y participaciones de noviembre y diciembre de 2025",
      "actual_2025": 1450
    },
    {
      "department": "PIURA",
      "lag1": 7467,
      "observed_2026": 6546,
      "forecast_cases": 7786,
      "lower80": 7683,
      "upper80": 7889,
      "change_vs_2025": 0.0427213071,
      "population": 2195231,
      "rate_per_100k": 354.7,
      "year": 2026,
      "model": "Observado + reparto mensual",
      "status": "Escenario de cierre",
      "source": "Cuadro 2.7 de octubre 2026 y participaciones de noviembre y diciembre de 2025",
      "actual_2025": 7467
    },
    {
      "department": "PUNO",
      "lag1": 4966,
      "observed_2026": 4081,
      "forecast_cases": 4920,
      "lower80": 4850,
      "upper80": 4990,
      "change_vs_2025": -0.0092629883,
      "population": 1190370,
      "rate_per_100k": 413.3,
      "year": 2026,
      "model": "Observado + reparto mensual",
      "status": "Escenario de cierre",
      "source": "Cuadro 2.7 de octubre 2026 y participaciones de noviembre y diciembre de 2025",
      "actual_2025": 4966
    },
    {
      "department": "SAN MARTIN",
      "lag1": 6836,
      "observed_2026": 5750,
      "forecast_cases": 6900,
      "lower80": 6804,
      "upper80": 6996,
      "change_vs_2025": 0.0093622001,
      "population": 965964,
      "rate_per_100k": 714.3,
      "year": 2026,
      "model": "Observado + reparto mensual",
      "status": "Escenario de cierre",
      "source": "Cuadro 2.7 de octubre 2026 y participaciones de noviembre y diciembre de 2025",
      "actual_2025": 6836
    },
    {
      "department": "TACNA",
      "lag1": 3024,
      "observed_2026": 2694,
      "forecast_cases": 3206,
      "lower80": 3163,
      "upper80": 3248,
      "change_vs_2025": 0.0601851852,
      "population": 407996,
      "rate_per_100k": 785.8,
      "year": 2026,
      "model": "Observado + reparto mensual",
      "status": "Escenario de cierre",
      "source": "Cuadro 2.7 de octubre 2026 y participaciones de noviembre y diciembre de 2025",
      "actual_2025": 3024
    },
    {
      "department": "TUMBES",
      "lag1": 2138,
      "observed_2026": 1764,
      "forecast_cases": 2106,
      "lower80": 2077,
      "upper80": 2134,
      "change_vs_2025": -0.0149672591,
      "population": 273604,
      "rate_per_100k": 769.7,
      "year": 2026,
      "model": "Observado + reparto mensual",
      "status": "Escenario de cierre",
      "source": "Cuadro 2.7 de octubre 2026 y participaciones de noviembre y diciembre de 2025",
      "actual_2025": 2138
    },
    {
      "department": "UCAYALI",
      "lag1": 2567,
      "observed_2026": 2403,
      "forecast_cases": 2800,
      "lower80": 2767,
      "upper80": 2833,
      "change_vs_2025": 0.0907674328,
      "population": 663630,
      "rate_per_100k": 421.9,
      "year": 2026,
      "model": "Observado + reparto mensual",
      "status": "Escenario de cierre",
      "source": "Cuadro 2.7 de octubre 2026 y participaciones de noviembre y diciembre de 2025",
      "actual_2025": 2567
    }
  ],
  "department_annual": [
    {
      "year": 2020,
      "department": "AMAZONAS",
      "cases": 1454
    },
    {
      "year": 2020,
      "department": "ANCASH",
      "cases": 5119
    },
    {
      "year": 2020,
      "department": "APURIMAC",
      "cases": 2841
    },
    {
      "year": 2020,
      "department": "AREQUIPA",
      "cases": 11229
    },
    {
      "year": 2020,
      "department": "AYACUCHO",
      "cases": 3962
    },
    {
      "year": 2020,
      "department": "CAJAMARCA",
      "cases": 2763
    },
    {
      "year": 2020,
      "department": "CALLAO",
      "cases": 2804
    },
    {
      "year": 2020,
      "department": "CUSCO",
      "cases": 8335
    },
    {
      "year": 2020,
      "department": "HUANCAVELICA",
      "cases": 1335
    },
    {
      "year": 2020,
      "department": "HUANUCO",
      "cases": 2831
    },
    {
      "year": 2020,
      "department": "ICA",
      "cases": 3545
    },
    {
      "year": 2020,
      "department": "JUNIN",
      "cases": 4669
    },
    {
      "year": 2020,
      "department": "LA LIBERTAD",
      "cases": 5782
    },
    {
      "year": 2020,
      "department": "LAMBAYEQUE",
      "cases": 3169
    },
    {
      "year": 2020,
      "department": "LIMA",
      "cases": 32576
    },
    {
      "year": 2020,
      "department": "LORETO",
      "cases": 1963
    },
    {
      "year": 2020,
      "department": "MADRE DE DIOS",
      "cases": 795
    },
    {
      "year": 2020,
      "department": "MOQUEGUA",
      "cases": 853
    },
    {
      "year": 2020,
      "department": "PASCO",
      "cases": 1102
    },
    {
      "year": 2020,
      "department": "PIURA",
      "cases": 4760
    },
    {
      "year": 2020,
      "department": "PUNO",
      "cases": 3888
    },
    {
      "year": 2020,
      "department": "SAN MARTIN",
      "cases": 3929
    },
    {
      "year": 2020,
      "department": "TACNA",
      "cases": 2071
    },
    {
      "year": 2020,
      "department": "TUMBES",
      "cases": 1907
    },
    {
      "year": 2020,
      "department": "UCAYALI",
      "cases": 813
    },
    {
      "year": 2021,
      "department": "AMAZONAS",
      "cases": 1720
    },
    {
      "year": 2021,
      "department": "ANCASH",
      "cases": 8310
    },
    {
      "year": 2021,
      "department": "APURIMAC",
      "cases": 3823
    },
    {
      "year": 2021,
      "department": "AREQUIPA",
      "cases": 15159
    },
    {
      "year": 2021,
      "department": "AYACUCHO",
      "cases": 4924
    },
    {
      "year": 2021,
      "department": "CAJAMARCA",
      "cases": 3587
    },
    {
      "year": 2021,
      "department": "CALLAO",
      "cases": 3597
    },
    {
      "year": 2021,
      "department": "CUSCO",
      "cases": 11408
    },
    {
      "year": 2021,
      "department": "HUANCAVELICA",
      "cases": 2066
    },
    {
      "year": 2021,
      "department": "HUANUCO",
      "cases": 5792
    },
    {
      "year": 2021,
      "department": "ICA",
      "cases": 5981
    },
    {
      "year": 2021,
      "department": "JUNIN",
      "cases": 7723
    },
    {
      "year": 2021,
      "department": "LA LIBERTAD",
      "cases": 7543
    },
    {
      "year": 2021,
      "department": "LAMBAYEQUE",
      "cases": 4222
    },
    {
      "year": 2021,
      "department": "LIMA",
      "cases": 44463
    },
    {
      "year": 2021,
      "department": "LORETO",
      "cases": 2531
    },
    {
      "year": 2021,
      "department": "MADRE DE DIOS",
      "cases": 1225
    },
    {
      "year": 2021,
      "department": "MOQUEGUA",
      "cases": 1536
    },
    {
      "year": 2021,
      "department": "PASCO",
      "cases": 1543
    },
    {
      "year": 2021,
      "department": "PIURA",
      "cases": 7425
    },
    {
      "year": 2021,
      "department": "PUNO",
      "cases": 5069
    },
    {
      "year": 2021,
      "department": "SAN MARTIN",
      "cases": 7032
    },
    {
      "year": 2021,
      "department": "TACNA",
      "cases": 2597
    },
    {
      "year": 2021,
      "department": "TUMBES",
      "cases": 2165
    },
    {
      "year": 2021,
      "department": "UCAYALI",
      "cases": 2356
    },
    {
      "year": 2022,
      "department": "AMAZONAS",
      "cases": 1737
    },
    {
      "year": 2022,
      "department": "ANCASH",
      "cases": 7854
    },
    {
      "year": 2022,
      "department": "APURIMAC",
      "cases": 3135
    },
    {
      "year": 2022,
      "department": "AREQUIPA",
      "cases": 14932
    },
    {
      "year": 2022,
      "department": "AYACUCHO",
      "cases": 4380
    },
    {
      "year": 2022,
      "department": "CAJAMARCA",
      "cases": 3025
    },
    {
      "year": 2022,
      "department": "CALLAO",
      "cases": 3443
    },
    {
      "year": 2022,
      "department": "CUSCO",
      "cases": 10079
    },
    {
      "year": 2022,
      "department": "HUANCAVELICA",
      "cases": 2407
    },
    {
      "year": 2022,
      "department": "HUANUCO",
      "cases": 4775
    },
    {
      "year": 2022,
      "department": "ICA",
      "cases": 5786
    },
    {
      "year": 2022,
      "department": "JUNIN",
      "cases": 7183
    },
    {
      "year": 2022,
      "department": "LA LIBERTAD",
      "cases": 7290
    },
    {
      "year": 2022,
      "department": "LAMBAYEQUE",
      "cases": 3848
    },
    {
      "year": 2022,
      "department": "LIMA",
      "cases": 41440
    },
    {
      "year": 2022,
      "department": "LORETO",
      "cases": 2802
    },
    {
      "year": 2022,
      "department": "MADRE DE DIOS",
      "cases": 1188
    },
    {
      "year": 2022,
      "department": "MOQUEGUA",
      "cases": 1453
    },
    {
      "year": 2022,
      "department": "PASCO",
      "cases": 1548
    },
    {
      "year": 2022,
      "department": "PIURA",
      "cases": 7830
    },
    {
      "year": 2022,
      "department": "PUNO",
      "cases": 4551
    },
    {
      "year": 2022,
      "department": "SAN MARTIN",
      "cases": 6257
    },
    {
      "year": 2022,
      "department": "TACNA",
      "cases": 2788
    },
    {
      "year": 2022,
      "department": "TUMBES",
      "cases": 1818
    },
    {
      "year": 2022,
      "department": "UCAYALI",
      "cases": 2653
    },
    {
      "year": 2023,
      "department": "AMAZONAS",
      "cases": 1777
    },
    {
      "year": 2023,
      "department": "ANCASH",
      "cases": 8624
    },
    {
      "year": 2023,
      "department": "APURIMAC",
      "cases": 3015
    },
    {
      "year": 2023,
      "department": "AREQUIPA",
      "cases": 17226
    },
    {
      "year": 2023,
      "department": "AYACUCHO",
      "cases": 4985
    },
    {
      "year": 2023,
      "department": "CAJAMARCA",
      "cases": 3537
    },
    {
      "year": 2023,
      "department": "CALLAO",
      "cases": 3710
    },
    {
      "year": 2023,
      "department": "CUSCO",
      "cases": 10462
    },
    {
      "year": 2023,
      "department": "HUANCAVELICA",
      "cases": 2657
    },
    {
      "year": 2023,
      "department": "HUANUCO",
      "cases": 4861
    },
    {
      "year": 2023,
      "department": "ICA",
      "cases": 6168
    },
    {
      "year": 2023,
      "department": "JUNIN",
      "cases": 7259
    },
    {
      "year": 2023,
      "department": "LA LIBERTAD",
      "cases": 8055
    },
    {
      "year": 2023,
      "department": "LAMBAYEQUE",
      "cases": 4040
    },
    {
      "year": 2023,
      "department": "LIMA",
      "cases": 46524
    },
    {
      "year": 2023,
      "department": "LORETO",
      "cases": 3036
    },
    {
      "year": 2023,
      "department": "MADRE DE DIOS",
      "cases": 1103
    },
    {
      "year": 2023,
      "department": "MOQUEGUA",
      "cases": 1714
    },
    {
      "year": 2023,
      "department": "PASCO",
      "cases": 1340
    },
    {
      "year": 2023,
      "department": "PIURA",
      "cases": 7658
    },
    {
      "year": 2023,
      "department": "PUNO",
      "cases": 4511
    },
    {
      "year": 2023,
      "department": "SAN MARTIN",
      "cases": 6424
    },
    {
      "year": 2023,
      "department": "TACNA",
      "cases": 2698
    },
    {
      "year": 2023,
      "department": "TUMBES",
      "cases": 1999
    },
    {
      "year": 2023,
      "department": "UCAYALI",
      "cases": 2930
    },
    {
      "year": 2024,
      "department": "AMAZONAS",
      "cases": 2059
    },
    {
      "year": 2024,
      "department": "ANCASH",
      "cases": 8624
    },
    {
      "year": 2024,
      "department": "APURIMAC",
      "cases": 3160
    },
    {
      "year": 2024,
      "department": "AREQUIPA",
      "cases": 16200
    },
    {
      "year": 2024,
      "department": "AYACUCHO",
      "cases": 5305
    },
    {
      "year": 2024,
      "department": "CAJAMARCA",
      "cases": 4417
    },
    {
      "year": 2024,
      "department": "CALLAO",
      "cases": 4014
    },
    {
      "year": 2024,
      "department": "CUSCO",
      "cases": 10972
    },
    {
      "year": 2024,
      "department": "HUANCAVELICA",
      "cases": 2821
    },
    {
      "year": 2024,
      "department": "HUANUCO",
      "cases": 5457
    },
    {
      "year": 2024,
      "department": "ICA",
      "cases": 6427
    },
    {
      "year": 2024,
      "department": "JUNIN",
      "cases": 6985
    },
    {
      "year": 2024,
      "department": "LA LIBERTAD",
      "cases": 8389
    },
    {
      "year": 2024,
      "department": "LAMBAYEQUE",
      "cases": 3765
    },
    {
      "year": 2024,
      "department": "LIMA",
      "cases": 43969
    },
    {
      "year": 2024,
      "department": "LORETO",
      "cases": 3495
    },
    {
      "year": 2024,
      "department": "MADRE DE DIOS",
      "cases": 1403
    },
    {
      "year": 2024,
      "department": "MOQUEGUA",
      "cases": 1664
    },
    {
      "year": 2024,
      "department": "PASCO",
      "cases": 1356
    },
    {
      "year": 2024,
      "department": "PIURA",
      "cases": 7529
    },
    {
      "year": 2024,
      "department": "PUNO",
      "cases": 5180
    },
    {
      "year": 2024,
      "department": "SAN MARTIN",
      "cases": 7394
    },
    {
      "year": 2024,
      "department": "TACNA",
      "cases": 3023
    },
    {
      "year": 2024,
      "department": "TUMBES",
      "cases": 2022
    },
    {
      "year": 2024,
      "department": "UCAYALI",
      "cases": 2862
    },
    {
      "year": 2025,
      "department": "AMAZONAS",
      "cases": 2251
    },
    {
      "year": 2025,
      "department": "ANCASH",
      "cases": 8194
    },
    {
      "year": 2025,
      "department": "APURIMAC",
      "cases": 3177
    },
    {
      "year": 2025,
      "department": "AREQUIPA",
      "cases": 16013
    },
    {
      "year": 2025,
      "department": "AYACUCHO",
      "cases": 5939
    },
    {
      "year": 2025,
      "department": "CAJAMARCA",
      "cases": 4126
    },
    {
      "year": 2025,
      "department": "CALLAO",
      "cases": 4407
    },
    {
      "year": 2025,
      "department": "CUSCO",
      "cases": 11081
    },
    {
      "year": 2025,
      "department": "HUANCAVELICA",
      "cases": 2674
    },
    {
      "year": 2025,
      "department": "HUANUCO",
      "cases": 5659
    },
    {
      "year": 2025,
      "department": "ICA",
      "cases": 6676
    },
    {
      "year": 2025,
      "department": "JUNIN",
      "cases": 7212
    },
    {
      "year": 2025,
      "department": "LA LIBERTAD",
      "cases": 8708
    },
    {
      "year": 2025,
      "department": "LAMBAYEQUE",
      "cases": 3958
    },
    {
      "year": 2025,
      "department": "LIMA",
      "cases": 44262
    },
    {
      "year": 2025,
      "department": "LORETO",
      "cases": 3514
    },
    {
      "year": 2025,
      "department": "MADRE DE DIOS",
      "cases": 1465
    },
    {
      "year": 2025,
      "department": "MOQUEGUA",
      "cases": 1772
    },
    {
      "year": 2025,
      "department": "PASCO",
      "cases": 1450
    },
    {
      "year": 2025,
      "department": "PIURA",
      "cases": 7467
    },
    {
      "year": 2025,
      "department": "PUNO",
      "cases": 4966
    },
    {
      "year": 2025,
      "department": "SAN MARTIN",
      "cases": 6836
    },
    {
      "year": 2025,
      "department": "TACNA",
      "cases": 3024
    },
    {
      "year": 2025,
      "department": "TUMBES",
      "cases": 2138
    },
    {
      "year": 2025,
      "department": "UCAYALI",
      "cases": 2567
    }
  ],
  "department_month_2025": [
    {
      "department": "AMAZONAS",
      "month": 1,
      "month_name": "Enero",
      "cases": 147,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "AMAZONAS",
      "month": 2,
      "month_name": "Febrero",
      "cases": 147,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "AMAZONAS",
      "month": 3,
      "month_name": "Marzo",
      "cases": 197,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "AMAZONAS",
      "month": 4,
      "month_name": "Abril",
      "cases": 188,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "AMAZONAS",
      "month": 5,
      "month_name": "Mayo",
      "cases": 195,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "AMAZONAS",
      "month": 6,
      "month_name": "Junio",
      "cases": 173,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "AMAZONAS",
      "month": 7,
      "month_name": "Julio",
      "cases": 164,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "AMAZONAS",
      "month": 8,
      "month_name": "Agosto",
      "cases": 218,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "AMAZONAS",
      "month": 9,
      "month_name": "Setiembre",
      "cases": 196,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "AMAZONAS",
      "month": 10,
      "month_name": "Octubre",
      "cases": 239,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "AMAZONAS",
      "month": 11,
      "month_name": "Noviembre",
      "cases": 192,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "AMAZONAS",
      "month": 12,
      "month_name": "Diciembre",
      "cases": 195,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "ANCASH",
      "month": 1,
      "month_name": "Enero",
      "cases": 670,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "ANCASH",
      "month": 2,
      "month_name": "Febrero",
      "cases": 681,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "ANCASH",
      "month": 3,
      "month_name": "Marzo",
      "cases": 699,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "ANCASH",
      "month": 4,
      "month_name": "Abril",
      "cases": 719,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "ANCASH",
      "month": 5,
      "month_name": "Mayo",
      "cases": 697,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "ANCASH",
      "month": 6,
      "month_name": "Junio",
      "cases": 728,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "ANCASH",
      "month": 7,
      "month_name": "Julio",
      "cases": 676,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "ANCASH",
      "month": 8,
      "month_name": "Agosto",
      "cases": 681,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "ANCASH",
      "month": 9,
      "month_name": "Setiembre",
      "cases": 696,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "ANCASH",
      "month": 10,
      "month_name": "Octubre",
      "cases": 634,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "ANCASH",
      "month": 11,
      "month_name": "Noviembre",
      "cases": 725,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "ANCASH",
      "month": 12,
      "month_name": "Diciembre",
      "cases": 588,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "APURIMAC",
      "month": 1,
      "month_name": "Enero",
      "cases": 285,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "APURIMAC",
      "month": 2,
      "month_name": "Febrero",
      "cases": 247,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "APURIMAC",
      "month": 3,
      "month_name": "Marzo",
      "cases": 242,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "APURIMAC",
      "month": 4,
      "month_name": "Abril",
      "cases": 241,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "APURIMAC",
      "month": 5,
      "month_name": "Mayo",
      "cases": 280,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "APURIMAC",
      "month": 6,
      "month_name": "Junio",
      "cases": 274,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "APURIMAC",
      "month": 7,
      "month_name": "Julio",
      "cases": 272,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "APURIMAC",
      "month": 8,
      "month_name": "Agosto",
      "cases": 277,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "APURIMAC",
      "month": 9,
      "month_name": "Setiembre",
      "cases": 265,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "APURIMAC",
      "month": 10,
      "month_name": "Octubre",
      "cases": 297,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "APURIMAC",
      "month": 11,
      "month_name": "Noviembre",
      "cases": 259,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "APURIMAC",
      "month": 12,
      "month_name": "Diciembre",
      "cases": 238,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "AREQUIPA",
      "month": 1,
      "month_name": "Enero",
      "cases": 1278,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "AREQUIPA",
      "month": 2,
      "month_name": "Febrero",
      "cases": 1203,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "AREQUIPA",
      "month": 3,
      "month_name": "Marzo",
      "cases": 1323,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "AREQUIPA",
      "month": 4,
      "month_name": "Abril",
      "cases": 1356,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "AREQUIPA",
      "month": 5,
      "month_name": "Mayo",
      "cases": 1447,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "AREQUIPA",
      "month": 6,
      "month_name": "Junio",
      "cases": 1408,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "AREQUIPA",
      "month": 7,
      "month_name": "Julio",
      "cases": 1337,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "AREQUIPA",
      "month": 8,
      "month_name": "Agosto",
      "cases": 1216,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "AREQUIPA",
      "month": 9,
      "month_name": "Setiembre",
      "cases": 1361,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "AREQUIPA",
      "month": 10,
      "month_name": "Octubre",
      "cases": 1531,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "AREQUIPA",
      "month": 11,
      "month_name": "Noviembre",
      "cases": 1367,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "AREQUIPA",
      "month": 12,
      "month_name": "Diciembre",
      "cases": 1186,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "AYACUCHO",
      "month": 1,
      "month_name": "Enero",
      "cases": 444,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "AYACUCHO",
      "month": 2,
      "month_name": "Febrero",
      "cases": 408,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "AYACUCHO",
      "month": 3,
      "month_name": "Marzo",
      "cases": 531,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "AYACUCHO",
      "month": 4,
      "month_name": "Abril",
      "cases": 497,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "AYACUCHO",
      "month": 5,
      "month_name": "Mayo",
      "cases": 512,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "AYACUCHO",
      "month": 6,
      "month_name": "Junio",
      "cases": 497,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "AYACUCHO",
      "month": 7,
      "month_name": "Julio",
      "cases": 461,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "AYACUCHO",
      "month": 8,
      "month_name": "Agosto",
      "cases": 520,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "AYACUCHO",
      "month": 9,
      "month_name": "Setiembre",
      "cases": 484,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "AYACUCHO",
      "month": 10,
      "month_name": "Octubre",
      "cases": 517,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "AYACUCHO",
      "month": 11,
      "month_name": "Noviembre",
      "cases": 523,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "AYACUCHO",
      "month": 12,
      "month_name": "Diciembre",
      "cases": 545,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "CAJAMARCA",
      "month": 1,
      "month_name": "Enero",
      "cases": 338,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "CAJAMARCA",
      "month": 2,
      "month_name": "Febrero",
      "cases": 326,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "CAJAMARCA",
      "month": 3,
      "month_name": "Marzo",
      "cases": 351,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "CAJAMARCA",
      "month": 4,
      "month_name": "Abril",
      "cases": 346,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "CAJAMARCA",
      "month": 5,
      "month_name": "Mayo",
      "cases": 373,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "CAJAMARCA",
      "month": 6,
      "month_name": "Junio",
      "cases": 332,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "CAJAMARCA",
      "month": 7,
      "month_name": "Julio",
      "cases": 351,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "CAJAMARCA",
      "month": 8,
      "month_name": "Agosto",
      "cases": 363,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "CAJAMARCA",
      "month": 9,
      "month_name": "Setiembre",
      "cases": 357,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "CAJAMARCA",
      "month": 10,
      "month_name": "Octubre",
      "cases": 351,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "CAJAMARCA",
      "month": 11,
      "month_name": "Noviembre",
      "cases": 330,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "CAJAMARCA",
      "month": 12,
      "month_name": "Diciembre",
      "cases": 308,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "CALLAO",
      "month": 1,
      "month_name": "Enero",
      "cases": 363,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "CALLAO",
      "month": 2,
      "month_name": "Febrero",
      "cases": 354,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "CALLAO",
      "month": 3,
      "month_name": "Marzo",
      "cases": 366,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "CALLAO",
      "month": 4,
      "month_name": "Abril",
      "cases": 385,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "CALLAO",
      "month": 5,
      "month_name": "Mayo",
      "cases": 379,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "CALLAO",
      "month": 6,
      "month_name": "Junio",
      "cases": 364,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "CALLAO",
      "month": 7,
      "month_name": "Julio",
      "cases": 360,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "CALLAO",
      "month": 8,
      "month_name": "Agosto",
      "cases": 348,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "CALLAO",
      "month": 9,
      "month_name": "Setiembre",
      "cases": 384,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "CALLAO",
      "month": 10,
      "month_name": "Octubre",
      "cases": 381,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "CALLAO",
      "month": 11,
      "month_name": "Noviembre",
      "cases": 369,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "CALLAO",
      "month": 12,
      "month_name": "Diciembre",
      "cases": 390,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "CUSCO",
      "month": 1,
      "month_name": "Enero",
      "cases": 936,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "CUSCO",
      "month": 2,
      "month_name": "Febrero",
      "cases": 858,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "CUSCO",
      "month": 3,
      "month_name": "Marzo",
      "cases": 951,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "CUSCO",
      "month": 4,
      "month_name": "Abril",
      "cases": 939,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "CUSCO",
      "month": 5,
      "month_name": "Mayo",
      "cases": 932,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "CUSCO",
      "month": 6,
      "month_name": "Junio",
      "cases": 911,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "CUSCO",
      "month": 7,
      "month_name": "Julio",
      "cases": 885,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "CUSCO",
      "month": 8,
      "month_name": "Agosto",
      "cases": 901,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "CUSCO",
      "month": 9,
      "month_name": "Setiembre",
      "cases": 1018,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "CUSCO",
      "month": 10,
      "month_name": "Octubre",
      "cases": 958,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "CUSCO",
      "month": 11,
      "month_name": "Noviembre",
      "cases": 956,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "CUSCO",
      "month": 12,
      "month_name": "Diciembre",
      "cases": 836,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "HUANCAVELICA",
      "month": 1,
      "month_name": "Enero",
      "cases": 169,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "HUANCAVELICA",
      "month": 2,
      "month_name": "Febrero",
      "cases": 197,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "HUANCAVELICA",
      "month": 3,
      "month_name": "Marzo",
      "cases": 236,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "HUANCAVELICA",
      "month": 4,
      "month_name": "Abril",
      "cases": 238,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "HUANCAVELICA",
      "month": 5,
      "month_name": "Mayo",
      "cases": 231,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "HUANCAVELICA",
      "month": 6,
      "month_name": "Junio",
      "cases": 242,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "HUANCAVELICA",
      "month": 7,
      "month_name": "Julio",
      "cases": 223,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "HUANCAVELICA",
      "month": 8,
      "month_name": "Agosto",
      "cases": 212,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "HUANCAVELICA",
      "month": 9,
      "month_name": "Setiembre",
      "cases": 256,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "HUANCAVELICA",
      "month": 10,
      "month_name": "Octubre",
      "cases": 222,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "HUANCAVELICA",
      "month": 11,
      "month_name": "Noviembre",
      "cases": 237,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "HUANCAVELICA",
      "month": 12,
      "month_name": "Diciembre",
      "cases": 211,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "HUANUCO",
      "month": 1,
      "month_name": "Enero",
      "cases": 451,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "HUANUCO",
      "month": 2,
      "month_name": "Febrero",
      "cases": 432,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "HUANUCO",
      "month": 3,
      "month_name": "Marzo",
      "cases": 496,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "HUANUCO",
      "month": 4,
      "month_name": "Abril",
      "cases": 508,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "HUANUCO",
      "month": 5,
      "month_name": "Mayo",
      "cases": 455,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "HUANUCO",
      "month": 6,
      "month_name": "Junio",
      "cases": 491,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "HUANUCO",
      "month": 7,
      "month_name": "Julio",
      "cases": 455,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "HUANUCO",
      "month": 8,
      "month_name": "Agosto",
      "cases": 463,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "HUANUCO",
      "month": 9,
      "month_name": "Setiembre",
      "cases": 476,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "HUANUCO",
      "month": 10,
      "month_name": "Octubre",
      "cases": 513,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "HUANUCO",
      "month": 11,
      "month_name": "Noviembre",
      "cases": 453,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "HUANUCO",
      "month": 12,
      "month_name": "Diciembre",
      "cases": 466,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "ICA",
      "month": 1,
      "month_name": "Enero",
      "cases": 659,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "ICA",
      "month": 2,
      "month_name": "Febrero",
      "cases": 590,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "ICA",
      "month": 3,
      "month_name": "Marzo",
      "cases": 594,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "ICA",
      "month": 4,
      "month_name": "Abril",
      "cases": 578,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "ICA",
      "month": 5,
      "month_name": "Mayo",
      "cases": 560,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "ICA",
      "month": 6,
      "month_name": "Junio",
      "cases": 569,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "ICA",
      "month": 7,
      "month_name": "Julio",
      "cases": 520,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "ICA",
      "month": 8,
      "month_name": "Agosto",
      "cases": 520,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "ICA",
      "month": 9,
      "month_name": "Setiembre",
      "cases": 563,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "ICA",
      "month": 10,
      "month_name": "Octubre",
      "cases": 512,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "ICA",
      "month": 11,
      "month_name": "Noviembre",
      "cases": 539,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "ICA",
      "month": 12,
      "month_name": "Diciembre",
      "cases": 472,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "JUNIN",
      "month": 1,
      "month_name": "Enero",
      "cases": 654,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "JUNIN",
      "month": 2,
      "month_name": "Febrero",
      "cases": 547,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "JUNIN",
      "month": 3,
      "month_name": "Marzo",
      "cases": 619,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "JUNIN",
      "month": 4,
      "month_name": "Abril",
      "cases": 640,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "JUNIN",
      "month": 5,
      "month_name": "Mayo",
      "cases": 564,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "JUNIN",
      "month": 6,
      "month_name": "Junio",
      "cases": 607,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "JUNIN",
      "month": 7,
      "month_name": "Julio",
      "cases": 600,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "JUNIN",
      "month": 8,
      "month_name": "Agosto",
      "cases": 624,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "JUNIN",
      "month": 9,
      "month_name": "Setiembre",
      "cases": 625,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "JUNIN",
      "month": 10,
      "month_name": "Octubre",
      "cases": 640,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "JUNIN",
      "month": 11,
      "month_name": "Noviembre",
      "cases": 563,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "JUNIN",
      "month": 12,
      "month_name": "Diciembre",
      "cases": 529,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LA LIBERTAD",
      "month": 1,
      "month_name": "Enero",
      "cases": 704,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LA LIBERTAD",
      "month": 2,
      "month_name": "Febrero",
      "cases": 737,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LA LIBERTAD",
      "month": 3,
      "month_name": "Marzo",
      "cases": 764,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LA LIBERTAD",
      "month": 4,
      "month_name": "Abril",
      "cases": 751,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LA LIBERTAD",
      "month": 5,
      "month_name": "Mayo",
      "cases": 738,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LA LIBERTAD",
      "month": 6,
      "month_name": "Junio",
      "cases": 798,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LA LIBERTAD",
      "month": 7,
      "month_name": "Julio",
      "cases": 725,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LA LIBERTAD",
      "month": 8,
      "month_name": "Agosto",
      "cases": 695,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LA LIBERTAD",
      "month": 9,
      "month_name": "Setiembre",
      "cases": 773,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LA LIBERTAD",
      "month": 10,
      "month_name": "Octubre",
      "cases": 712,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LA LIBERTAD",
      "month": 11,
      "month_name": "Noviembre",
      "cases": 715,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LA LIBERTAD",
      "month": 12,
      "month_name": "Diciembre",
      "cases": 596,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LAMBAYEQUE",
      "month": 1,
      "month_name": "Enero",
      "cases": 358,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LAMBAYEQUE",
      "month": 2,
      "month_name": "Febrero",
      "cases": 392,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LAMBAYEQUE",
      "month": 3,
      "month_name": "Marzo",
      "cases": 377,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LAMBAYEQUE",
      "month": 4,
      "month_name": "Abril",
      "cases": 337,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LAMBAYEQUE",
      "month": 5,
      "month_name": "Mayo",
      "cases": 323,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LAMBAYEQUE",
      "month": 6,
      "month_name": "Junio",
      "cases": 327,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LAMBAYEQUE",
      "month": 7,
      "month_name": "Julio",
      "cases": 330,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LAMBAYEQUE",
      "month": 8,
      "month_name": "Agosto",
      "cases": 315,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LAMBAYEQUE",
      "month": 9,
      "month_name": "Setiembre",
      "cases": 345,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LAMBAYEQUE",
      "month": 10,
      "month_name": "Octubre",
      "cases": 280,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LAMBAYEQUE",
      "month": 11,
      "month_name": "Noviembre",
      "cases": 316,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LAMBAYEQUE",
      "month": 12,
      "month_name": "Diciembre",
      "cases": 258,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LIMA",
      "month": 1,
      "month_name": "Enero",
      "cases": 4242,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LIMA",
      "month": 2,
      "month_name": "Febrero",
      "cases": 3798,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LIMA",
      "month": 3,
      "month_name": "Marzo",
      "cases": 3847,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LIMA",
      "month": 4,
      "month_name": "Abril",
      "cases": 3804,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LIMA",
      "month": 5,
      "month_name": "Mayo",
      "cases": 3479,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LIMA",
      "month": 6,
      "month_name": "Junio",
      "cases": 3620,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LIMA",
      "month": 7,
      "month_name": "Julio",
      "cases": 3533,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LIMA",
      "month": 8,
      "month_name": "Agosto",
      "cases": 3604,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LIMA",
      "month": 9,
      "month_name": "Setiembre",
      "cases": 3907,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LIMA",
      "month": 10,
      "month_name": "Octubre",
      "cases": 3677,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LIMA",
      "month": 11,
      "month_name": "Noviembre",
      "cases": 3710,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LIMA",
      "month": 12,
      "month_name": "Diciembre",
      "cases": 3005,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LORETO",
      "month": 1,
      "month_name": "Enero",
      "cases": 273,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LORETO",
      "month": 2,
      "month_name": "Febrero",
      "cases": 298,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LORETO",
      "month": 3,
      "month_name": "Marzo",
      "cases": 305,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LORETO",
      "month": 4,
      "month_name": "Abril",
      "cases": 298,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LORETO",
      "month": 5,
      "month_name": "Mayo",
      "cases": 329,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LORETO",
      "month": 6,
      "month_name": "Junio",
      "cases": 346,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LORETO",
      "month": 7,
      "month_name": "Julio",
      "cases": 338,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LORETO",
      "month": 8,
      "month_name": "Agosto",
      "cases": 292,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LORETO",
      "month": 9,
      "month_name": "Setiembre",
      "cases": 290,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LORETO",
      "month": 10,
      "month_name": "Octubre",
      "cases": 279,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LORETO",
      "month": 11,
      "month_name": "Noviembre",
      "cases": 251,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "LORETO",
      "month": 12,
      "month_name": "Diciembre",
      "cases": 215,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "MADRE DE DIOS",
      "month": 1,
      "month_name": "Enero",
      "cases": 132,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "MADRE DE DIOS",
      "month": 2,
      "month_name": "Febrero",
      "cases": 115,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "MADRE DE DIOS",
      "month": 3,
      "month_name": "Marzo",
      "cases": 121,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "MADRE DE DIOS",
      "month": 4,
      "month_name": "Abril",
      "cases": 104,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "MADRE DE DIOS",
      "month": 5,
      "month_name": "Mayo",
      "cases": 165,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "MADRE DE DIOS",
      "month": 6,
      "month_name": "Junio",
      "cases": 128,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "MADRE DE DIOS",
      "month": 7,
      "month_name": "Julio",
      "cases": 111,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "MADRE DE DIOS",
      "month": 8,
      "month_name": "Agosto",
      "cases": 132,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "MADRE DE DIOS",
      "month": 9,
      "month_name": "Setiembre",
      "cases": 131,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "MADRE DE DIOS",
      "month": 10,
      "month_name": "Octubre",
      "cases": 127,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "MADRE DE DIOS",
      "month": 11,
      "month_name": "Noviembre",
      "cases": 96,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "MADRE DE DIOS",
      "month": 12,
      "month_name": "Diciembre",
      "cases": 103,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "MOQUEGUA",
      "month": 1,
      "month_name": "Enero",
      "cases": 172,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "MOQUEGUA",
      "month": 2,
      "month_name": "Febrero",
      "cases": 140,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "MOQUEGUA",
      "month": 3,
      "month_name": "Marzo",
      "cases": 162,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "MOQUEGUA",
      "month": 4,
      "month_name": "Abril",
      "cases": 149,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "MOQUEGUA",
      "month": 5,
      "month_name": "Mayo",
      "cases": 150,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "MOQUEGUA",
      "month": 6,
      "month_name": "Junio",
      "cases": 158,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "MOQUEGUA",
      "month": 7,
      "month_name": "Julio",
      "cases": 123,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "MOQUEGUA",
      "month": 8,
      "month_name": "Agosto",
      "cases": 135,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "MOQUEGUA",
      "month": 9,
      "month_name": "Setiembre",
      "cases": 136,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "MOQUEGUA",
      "month": 10,
      "month_name": "Octubre",
      "cases": 150,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "MOQUEGUA",
      "month": 11,
      "month_name": "Noviembre",
      "cases": 158,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "MOQUEGUA",
      "month": 12,
      "month_name": "Diciembre",
      "cases": 139,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "PASCO",
      "month": 1,
      "month_name": "Enero",
      "cases": 117,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "PASCO",
      "month": 2,
      "month_name": "Febrero",
      "cases": 103,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "PASCO",
      "month": 3,
      "month_name": "Marzo",
      "cases": 119,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "PASCO",
      "month": 4,
      "month_name": "Abril",
      "cases": 121,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "PASCO",
      "month": 5,
      "month_name": "Mayo",
      "cases": 124,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "PASCO",
      "month": 6,
      "month_name": "Junio",
      "cases": 124,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "PASCO",
      "month": 7,
      "month_name": "Julio",
      "cases": 120,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "PASCO",
      "month": 8,
      "month_name": "Agosto",
      "cases": 116,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "PASCO",
      "month": 9,
      "month_name": "Setiembre",
      "cases": 114,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "PASCO",
      "month": 10,
      "month_name": "Octubre",
      "cases": 139,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "PASCO",
      "month": 11,
      "month_name": "Noviembre",
      "cases": 131,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "PASCO",
      "month": 12,
      "month_name": "Diciembre",
      "cases": 122,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "PIURA",
      "month": 1,
      "month_name": "Enero",
      "cases": 661,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "PIURA",
      "month": 2,
      "month_name": "Febrero",
      "cases": 613,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "PIURA",
      "month": 3,
      "month_name": "Marzo",
      "cases": 666,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "PIURA",
      "month": 4,
      "month_name": "Abril",
      "cases": 644,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "PIURA",
      "month": 5,
      "month_name": "Mayo",
      "cases": 616,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "PIURA",
      "month": 6,
      "month_name": "Junio",
      "cases": 637,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "PIURA",
      "month": 7,
      "month_name": "Julio",
      "cases": 590,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "PIURA",
      "month": 8,
      "month_name": "Agosto",
      "cases": 635,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "PIURA",
      "month": 9,
      "month_name": "Setiembre",
      "cases": 631,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "PIURA",
      "month": 10,
      "month_name": "Octubre",
      "cases": 605,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "PIURA",
      "month": 11,
      "month_name": "Noviembre",
      "cases": 620,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "PIURA",
      "month": 12,
      "month_name": "Diciembre",
      "cases": 549,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "PUNO",
      "month": 1,
      "month_name": "Enero",
      "cases": 417,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "PUNO",
      "month": 2,
      "month_name": "Febrero",
      "cases": 322,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "PUNO",
      "month": 3,
      "month_name": "Marzo",
      "cases": 421,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "PUNO",
      "month": 4,
      "month_name": "Abril",
      "cases": 421,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "PUNO",
      "month": 5,
      "month_name": "Mayo",
      "cases": 437,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "PUNO",
      "month": 6,
      "month_name": "Junio",
      "cases": 412,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "PUNO",
      "month": 7,
      "month_name": "Julio",
      "cases": 401,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "PUNO",
      "month": 8,
      "month_name": "Agosto",
      "cases": 401,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "PUNO",
      "month": 9,
      "month_name": "Setiembre",
      "cases": 469,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "PUNO",
      "month": 10,
      "month_name": "Octubre",
      "cases": 473,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "PUNO",
      "month": 11,
      "month_name": "Noviembre",
      "cases": 432,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "PUNO",
      "month": 12,
      "month_name": "Diciembre",
      "cases": 360,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "SAN MARTIN",
      "month": 1,
      "month_name": "Enero",
      "cases": 645,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "SAN MARTIN",
      "month": 2,
      "month_name": "Febrero",
      "cases": 505,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "SAN MARTIN",
      "month": 3,
      "month_name": "Marzo",
      "cases": 568,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "SAN MARTIN",
      "month": 4,
      "month_name": "Abril",
      "cases": 588,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "SAN MARTIN",
      "month": 5,
      "month_name": "Mayo",
      "cases": 538,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "SAN MARTIN",
      "month": 6,
      "month_name": "Junio",
      "cases": 551,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "SAN MARTIN",
      "month": 7,
      "month_name": "Julio",
      "cases": 586,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "SAN MARTIN",
      "month": 8,
      "month_name": "Agosto",
      "cases": 541,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "SAN MARTIN",
      "month": 9,
      "month_name": "Setiembre",
      "cases": 614,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "SAN MARTIN",
      "month": 10,
      "month_name": "Octubre",
      "cases": 615,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "SAN MARTIN",
      "month": 11,
      "month_name": "Noviembre",
      "cases": 584,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "SAN MARTIN",
      "month": 12,
      "month_name": "Diciembre",
      "cases": 501,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "TACNA",
      "month": 1,
      "month_name": "Enero",
      "cases": 239,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "TACNA",
      "month": 2,
      "month_name": "Febrero",
      "cases": 232,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "TACNA",
      "month": 3,
      "month_name": "Marzo",
      "cases": 275,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "TACNA",
      "month": 4,
      "month_name": "Abril",
      "cases": 272,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "TACNA",
      "month": 5,
      "month_name": "Mayo",
      "cases": 243,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "TACNA",
      "month": 6,
      "month_name": "Junio",
      "cases": 282,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "TACNA",
      "month": 7,
      "month_name": "Julio",
      "cases": 243,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "TACNA",
      "month": 8,
      "month_name": "Agosto",
      "cases": 238,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "TACNA",
      "month": 9,
      "month_name": "Setiembre",
      "cases": 260,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "TACNA",
      "month": 10,
      "month_name": "Octubre",
      "cases": 258,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "TACNA",
      "month": 11,
      "month_name": "Noviembre",
      "cases": 244,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "TACNA",
      "month": 12,
      "month_name": "Diciembre",
      "cases": 238,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "TUMBES",
      "month": 1,
      "month_name": "Enero",
      "cases": 175,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "TUMBES",
      "month": 2,
      "month_name": "Febrero",
      "cases": 186,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "TUMBES",
      "month": 3,
      "month_name": "Marzo",
      "cases": 204,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "TUMBES",
      "month": 4,
      "month_name": "Abril",
      "cases": 199,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "TUMBES",
      "month": 5,
      "month_name": "Mayo",
      "cases": 195,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "TUMBES",
      "month": 6,
      "month_name": "Junio",
      "cases": 192,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "TUMBES",
      "month": 7,
      "month_name": "Julio",
      "cases": 165,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "TUMBES",
      "month": 8,
      "month_name": "Agosto",
      "cases": 126,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "TUMBES",
      "month": 9,
      "month_name": "Setiembre",
      "cases": 182,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "TUMBES",
      "month": 10,
      "month_name": "Octubre",
      "cases": 192,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "TUMBES",
      "month": 11,
      "month_name": "Noviembre",
      "cases": 167,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "TUMBES",
      "month": 12,
      "month_name": "Diciembre",
      "cases": 155,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "UCAYALI",
      "month": 1,
      "month_name": "Enero",
      "cases": 194,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "UCAYALI",
      "month": 2,
      "month_name": "Febrero",
      "cases": 185,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "UCAYALI",
      "month": 3,
      "month_name": "Marzo",
      "cases": 257,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "UCAYALI",
      "month": 4,
      "month_name": "Abril",
      "cases": 223,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "UCAYALI",
      "month": 5,
      "month_name": "Mayo",
      "cases": 194,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "UCAYALI",
      "month": 6,
      "month_name": "Junio",
      "cases": 230,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "UCAYALI",
      "month": 7,
      "month_name": "Julio",
      "cases": 216,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "UCAYALI",
      "month": 8,
      "month_name": "Agosto",
      "cases": 245,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "UCAYALI",
      "month": 9,
      "month_name": "Setiembre",
      "cases": 222,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "UCAYALI",
      "month": 10,
      "month_name": "Octubre",
      "cases": 227,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "UCAYALI",
      "month": 11,
      "month_name": "Noviembre",
      "cases": 199,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "department": "UCAYALI",
      "month": 12,
      "month_name": "Diciembre",
      "cases": 175,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    }
  ],
  "composition_2025": [
    {
      "dimension": "sexo",
      "category": "Mujer",
      "cases": 141808,
      "share": 0.8364477161192903,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "dimension": "sexo",
      "category": "Hombre",
      "cases": 27728,
      "share": 0.1635522838807097,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "dimension": "riesgo",
      "category": "Moderado",
      "cases": 86824,
      "share": 0.5121272178180446,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "dimension": "riesgo",
      "category": "Severo",
      "cases": 51487,
      "share": 0.303693610796527,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "dimension": "riesgo",
      "category": "Leve",
      "cases": 31225,
      "share": 0.18417917138542847,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "dimension": "tipo_violencia",
      "category": "Psicológica",
      "cases": 74004,
      "share": 0.43650906002265005,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "dimension": "tipo_violencia",
      "category": "Física",
      "cases": 62617,
      "share": 0.36934338429596075,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "dimension": "tipo_violencia",
      "category": "Sexual",
      "cases": 32180,
      "share": 0.1898121932804832,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "dimension": "tipo_violencia",
      "category": "Económica o patrimonial",
      "cases": 735,
      "share": 0.0043353624009060026,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "dimension": "area_residencia",
      "category": "Urbano",
      "cases": 140505,
      "share": 0.8287620328425821,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "dimension": "area_residencia",
      "category": "Rural",
      "cases": 29031,
      "share": 0.1712379671574179,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "dimension": "grupo_edad",
      "category": "18 a 59 años",
      "cases": 94300,
      "share": 0.5562240468101171,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "dimension": "grupo_edad",
      "category": "0 a 17 años",
      "cases": 64345,
      "share": 0.3795359097772744,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "dimension": "grupo_edad",
      "category": "60 años a más",
      "cases": 10891,
      "share": 0.06424004341260853,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    }
  ],
  "sidpol_national": [
    {
      "date": "2023-01-01",
      "reports": 20720
    },
    {
      "date": "2023-02-01",
      "reports": 20720
    },
    {
      "date": "2023-03-01",
      "reports": 22805
    },
    {
      "date": "2023-04-01",
      "reports": 22949
    },
    {
      "date": "2023-05-01",
      "reports": 22052
    },
    {
      "date": "2023-06-01",
      "reports": 20352
    },
    {
      "date": "2023-07-01",
      "reports": 21455
    },
    {
      "date": "2023-08-01",
      "reports": 21002
    },
    {
      "date": "2023-09-01",
      "reports": 20623
    },
    {
      "date": "2023-10-01",
      "reports": 21809
    },
    {
      "date": "2023-11-01",
      "reports": 20705
    },
    {
      "date": "2023-12-01",
      "reports": 21090
    },
    {
      "date": "2024-01-01",
      "reports": 22414
    },
    {
      "date": "2024-02-01",
      "reports": 22245
    },
    {
      "date": "2024-03-01",
      "reports": 22351
    },
    {
      "date": "2024-04-01",
      "reports": 20784
    },
    {
      "date": "2024-05-01",
      "reports": 19556
    },
    {
      "date": "2024-06-01",
      "reports": 19249
    },
    {
      "date": "2024-07-01",
      "reports": 18890
    },
    {
      "date": "2024-08-01",
      "reports": 19152
    },
    {
      "date": "2024-09-01",
      "reports": 19546
    },
    {
      "date": "2024-10-01",
      "reports": 19266
    },
    {
      "date": "2024-11-01",
      "reports": 19532
    },
    {
      "date": "2024-12-01",
      "reports": 21045
    },
    {
      "date": "2025-01-01",
      "reports": 20946
    },
    {
      "date": "2025-02-01",
      "reports": 19289
    },
    {
      "date": "2025-03-01",
      "reports": 21089
    },
    {
      "date": "2025-04-01",
      "reports": 18767
    },
    {
      "date": "2025-05-01",
      "reports": 17630
    },
    {
      "date": "2025-06-01",
      "reports": 17326
    },
    {
      "date": "2025-07-01",
      "reports": 16739
    },
    {
      "date": "2025-08-01",
      "reports": 17310
    },
    {
      "date": "2025-09-01",
      "reports": 17332
    },
    {
      "date": "2025-10-01",
      "reports": 17434
    },
    {
      "date": "2025-11-01",
      "reports": 18234
    },
    {
      "date": "2025-12-01",
      "reports": 17321
    },
    {
      "date": "2026-01-01",
      "reports": 19100
    },
    {
      "date": "2026-02-01",
      "reports": 18043
    },
    {
      "date": "2026-03-01",
      "reports": 20100
    },
    {
      "date": "2026-04-01",
      "reports": 18069
    },
    {
      "date": "2026-05-01",
      "reports": 18443
    },
    {
      "date": "2026-06-01",
      "reports": 16808
    },
    {
      "date": "2026-07-01",
      "reports": 15425
    }
  ],
  "sidpol_departments_2025": [
    {
      "department": "LIMA",
      "reports": 75749
    },
    {
      "department": "AREQUIPA",
      "reports": 14988
    },
    {
      "department": "CUSCO",
      "reports": 11605
    },
    {
      "department": "LAMBAYEQUE",
      "reports": 10112
    },
    {
      "department": "PIURA",
      "reports": 9364
    },
    {
      "department": "CALLAO",
      "reports": 9311
    },
    {
      "department": "JUNIN",
      "reports": 9114
    },
    {
      "department": "ICA",
      "reports": 8802
    },
    {
      "department": "LA LIBERTAD",
      "reports": 8603
    },
    {
      "department": "ANCASH",
      "reports": 7893
    },
    {
      "department": "REGION LIMA",
      "reports": 7337
    },
    {
      "department": "CAJAMARCA",
      "reports": 5750
    },
    {
      "department": "SAN MARTIN",
      "reports": 4849
    },
    {
      "department": "HUANUCO",
      "reports": 4548
    },
    {
      "department": "PUNO",
      "reports": 4491
    },
    {
      "department": "AYACUCHO",
      "reports": 4359
    },
    {
      "department": "APURIMAC",
      "reports": 4116
    },
    {
      "department": "LORETO",
      "reports": 3863
    },
    {
      "department": "TACNA",
      "reports": 3262
    },
    {
      "department": "AMAZONAS",
      "reports": 2192
    },
    {
      "department": "UCAYALI",
      "reports": 1914
    },
    {
      "department": "TUMBES",
      "reports": 1843
    },
    {
      "department": "MOQUEGUA",
      "reports": 1682
    },
    {
      "department": "MADRE DE DIOS",
      "reports": 1462
    },
    {
      "department": "HUANCAVELICA",
      "reports": 1185
    },
    {
      "department": "PASCO",
      "reports": 1023
    }
  ],
  "model_metrics": [
    {
      "scope": "Nacional mensual",
      "model": "Híbrido 40 % Ridge + 60 % estacional",
      "n": 36,
      "mae": 742.795979,
      "rmse": 954.729872,
      "wmape": 0.053021,
      "smape": 0.053969,
      "bias": 418.575001,
      "test_2025_wmape": 0.034256,
      "horizon_3_wmape": 0.068753,
      "interval_target_coverage": 0.8,
      "interval_calibration_coverage": 0.916667,
      "interval_holdout_2025_coverage": 1.0,
      "interval_mean_width": 2923.68117,
      "development_2023_2024_wmape": null,
      "holdout_2025_wmape": null
    },
    {
      "scope": "Nacional mensual",
      "model": "Ensamble estacional 60/40",
      "n": 36,
      "mae": 839.433333,
      "rmse": 1076.618609,
      "wmape": 0.059919,
      "smape": 0.061142,
      "bias": 459.633333,
      "test_2025_wmape": 0.040095,
      "horizon_3_wmape": 0.071428,
      "interval_target_coverage": null,
      "interval_calibration_coverage": null,
      "interval_holdout_2025_coverage": null,
      "interval_mean_width": null,
      "development_2023_2024_wmape": null,
      "holdout_2025_wmape": null
    },
    {
      "scope": "Nacional mensual",
      "model": "Ridge con rezagos",
      "n": 36,
      "mae": 847.230877,
      "rmse": 1047.962389,
      "wmape": 0.060476,
      "smape": 0.061922,
      "bias": 356.987502,
      "test_2025_wmape": 0.041415,
      "horizon_3_wmape": 0.083153,
      "interval_target_coverage": null,
      "interval_calibration_coverage": null,
      "interval_holdout_2025_coverage": null,
      "interval_mean_width": null,
      "development_2023_2024_wmape": null,
      "holdout_2025_wmape": null
    },
    {
      "scope": "Departamental anual",
      "model": "Promedio 2 años",
      "n": 75,
      "mae": 385.873333,
      "rmse": 627.727082,
      "wmape": 0.057383,
      "smape": 0.075901,
      "bias": 235.753333,
      "test_2025_wmape": null,
      "horizon_3_wmape": null,
      "interval_target_coverage": null,
      "interval_calibration_coverage": null,
      "interval_holdout_2025_coverage": null,
      "interval_mean_width": null,
      "development_2023_2024_wmape": 0.063891,
      "holdout_2025_wmape": 0.04453
    },
    {
      "scope": "Departamental anual",
      "model": "Naive anual",
      "n": 75,
      "mae": 398.48,
      "rmse": 791.593903,
      "wmape": 0.059258,
      "smape": 0.066907,
      "bias": 204.453333,
      "test_2025_wmape": null,
      "horizon_3_wmape": null,
      "interval_target_coverage": null,
      "interval_calibration_coverage": null,
      "interval_holdout_2025_coverage": null,
      "interval_mean_width": null,
      "development_2023_2024_wmape": 0.073099,
      "holdout_2025_wmape": 0.031922
    },
    {
      "scope": "Departamental anual",
      "model": "Ridge departamental",
      "n": 75,
      "mae": 652.383838,
      "rmse": 1161.615812,
      "wmape": 0.097015,
      "smape": 0.141991,
      "bias": -45.208123,
      "test_2025_wmape": null,
      "horizon_3_wmape": null,
      "interval_target_coverage": null,
      "interval_calibration_coverage": null,
      "interval_holdout_2025_coverage": null,
      "interval_mean_width": null,
      "development_2023_2024_wmape": 0.115976,
      "holdout_2025_wmape": 0.059572
    },
    {
      "scope": "Departamental anual",
      "model": "Extra Trees departamental",
      "n": 75,
      "mae": 800.300268,
      "rmse": 3008.016907,
      "wmape": 0.119012,
      "smape": 0.106896,
      "bias": 163.746823,
      "test_2025_wmape": null,
      "horizon_3_wmape": null,
      "interval_target_coverage": null,
      "interval_calibration_coverage": null,
      "interval_holdout_2025_coverage": null,
      "interval_mean_width": null,
      "development_2023_2024_wmape": 0.160825,
      "holdout_2025_wmape": 0.036438
    }
  ],
  "sources": [
    {
      "name": "Warmi Ñan / MIMP — datos históricos CEMF",
      "url": "https://portalestadistico.warminan.gob.pe/datos-historicos/",
      "use": "Serie mensual nacional y agregados territoriales de casos atendidos."
    },
    {
      "name": "Warmi Ñan / MIMP — banco de datos",
      "url": "https://portalestadistico.warminan.gob.pe/banco-de-datos/",
      "use": "Base 2025 agregada localmente; no se distribuyen microdatos."
    },
    {
      "name": "INEI — estimaciones y proyecciones de población",
      "url": "https://www1.inei.gob.pe/estadisticas/indice-tematico/population-estimates-and-projections/",
      "use": "Población departamental para tasas por 100 000 habitantes."
    },
    {
      "name": "MININTER / PNP — SIDPOL",
      "url": "https://www.datosabiertos.gob.pe/dataset/violencia-contra-la-mujer-y-los-integrantes-del-grupo-familiar-registrada-por-la-pnp",
      "use": "Contexto de denuncias policiales, separado de la demanda CEMF."
    },
    {
      "name": "INEI / MINAM / GEOIDEP — límites departamentales",
      "url": "https://github.com/juaneladio/peru-geojson",
      "use": "Geometrías departamentales empaquetadas localmente para el mapa interactivo."
    }
  ],
  "department_month_history": [
    {
      "year": 2023,
      "month": 1,
      "department": "AMAZONAS",
      "cases": 116,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 1,
      "department": "ANCASH",
      "cases": 602,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 1,
      "department": "APURIMAC",
      "cases": 163,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 1,
      "department": "AREQUIPA",
      "cases": 1303,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 1,
      "department": "AYACUCHO",
      "cases": 374,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 1,
      "department": "CAJAMARCA",
      "cases": 243,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 1,
      "department": "CALLAO",
      "cases": 269,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 1,
      "department": "CUSCO",
      "cases": 684,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 1,
      "department": "HUANCAVELICA",
      "cases": 225,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 1,
      "department": "HUANUCO",
      "cases": 385,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 1,
      "department": "ICA",
      "cases": 492,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 1,
      "department": "JUNIN",
      "cases": 610,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 1,
      "department": "LA LIBERTAD",
      "cases": 608,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 1,
      "department": "LAMBAYEQUE",
      "cases": 344,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 1,
      "department": "LIMA",
      "cases": 3763,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 1,
      "department": "LORETO",
      "cases": 229,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 1,
      "department": "MADRE DE DIOS",
      "cases": 56,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 1,
      "department": "MOQUEGUA",
      "cases": 137,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 1,
      "department": "PASCO",
      "cases": 113,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 1,
      "department": "PIURA",
      "cases": 662,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 1,
      "department": "PUNO",
      "cases": 166,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 1,
      "department": "SAN MARTIN",
      "cases": 446,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 1,
      "department": "TACNA",
      "cases": 190,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 1,
      "department": "TUMBES",
      "cases": 167,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 1,
      "department": "UCAYALI",
      "cases": 208,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 2,
      "department": "AMAZONAS",
      "cases": 153,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 2,
      "department": "ANCASH",
      "cases": 585,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 2,
      "department": "APURIMAC",
      "cases": 216,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 2,
      "department": "AREQUIPA",
      "cases": 1320,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 2,
      "department": "AYACUCHO",
      "cases": 323,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 2,
      "department": "CAJAMARCA",
      "cases": 219,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 2,
      "department": "CALLAO",
      "cases": 259,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 2,
      "department": "CUSCO",
      "cases": 696,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 2,
      "department": "HUANCAVELICA",
      "cases": 175,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 2,
      "department": "HUANUCO",
      "cases": 374,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 2,
      "department": "ICA",
      "cases": 456,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 2,
      "department": "JUNIN",
      "cases": 624,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 2,
      "department": "LA LIBERTAD",
      "cases": 658,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 2,
      "department": "LAMBAYEQUE",
      "cases": 342,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 2,
      "department": "LIMA",
      "cases": 3534,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 2,
      "department": "LORETO",
      "cases": 262,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 2,
      "department": "MADRE DE DIOS",
      "cases": 100,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 2,
      "department": "MOQUEGUA",
      "cases": 127,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 2,
      "department": "PASCO",
      "cases": 96,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 2,
      "department": "PIURA",
      "cases": 633,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 2,
      "department": "PUNO",
      "cases": 207,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 2,
      "department": "SAN MARTIN",
      "cases": 464,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 2,
      "department": "TACNA",
      "cases": 212,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 2,
      "department": "TUMBES",
      "cases": 127,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 2,
      "department": "UCAYALI",
      "cases": 217,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 3,
      "department": "AMAZONAS",
      "cases": 151,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 3,
      "department": "ANCASH",
      "cases": 671,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 3,
      "department": "APURIMAC",
      "cases": 284,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 3,
      "department": "AREQUIPA",
      "cases": 1508,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 3,
      "department": "AYACUCHO",
      "cases": 369,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 3,
      "department": "CAJAMARCA",
      "cases": 255,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 3,
      "department": "CALLAO",
      "cases": 300,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 3,
      "department": "CUSCO",
      "cases": 962,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 3,
      "department": "HUANCAVELICA",
      "cases": 204,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 3,
      "department": "HUANUCO",
      "cases": 418,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 3,
      "department": "ICA",
      "cases": 534,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 3,
      "department": "JUNIN",
      "cases": 671,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 3,
      "department": "LA LIBERTAD",
      "cases": 643,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 3,
      "department": "LAMBAYEQUE",
      "cases": 300,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 3,
      "department": "LIMA",
      "cases": 4046,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 3,
      "department": "LORETO",
      "cases": 258,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 3,
      "department": "MADRE DE DIOS",
      "cases": 111,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 3,
      "department": "MOQUEGUA",
      "cases": 150,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 3,
      "department": "PASCO",
      "cases": 131,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 3,
      "department": "PIURA",
      "cases": 637,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 3,
      "department": "PUNO",
      "cases": 355,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 3,
      "department": "SAN MARTIN",
      "cases": 525,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 3,
      "department": "TACNA",
      "cases": 264,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 3,
      "department": "TUMBES",
      "cases": 168,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 3,
      "department": "UCAYALI",
      "cases": 220,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 4,
      "department": "AMAZONAS",
      "cases": 124,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 4,
      "department": "ANCASH",
      "cases": 795,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 4,
      "department": "APURIMAC",
      "cases": 218,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 4,
      "department": "AREQUIPA",
      "cases": 1349,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 4,
      "department": "AYACUCHO",
      "cases": 392,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 4,
      "department": "CAJAMARCA",
      "cases": 251,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 4,
      "department": "CALLAO",
      "cases": 281,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 4,
      "department": "CUSCO",
      "cases": 857,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 4,
      "department": "HUANCAVELICA",
      "cases": 192,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 4,
      "department": "HUANUCO",
      "cases": 415,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 4,
      "department": "ICA",
      "cases": 535,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 4,
      "department": "JUNIN",
      "cases": 619,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 4,
      "department": "LA LIBERTAD",
      "cases": 703,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 4,
      "department": "LAMBAYEQUE",
      "cases": 380,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 4,
      "department": "LIMA",
      "cases": 3598,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 4,
      "department": "LORETO",
      "cases": 234,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 4,
      "department": "MADRE DE DIOS",
      "cases": 67,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 4,
      "department": "MOQUEGUA",
      "cases": 149,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 4,
      "department": "PASCO",
      "cases": 110,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 4,
      "department": "PIURA",
      "cases": 566,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 4,
      "department": "PUNO",
      "cases": 391,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 4,
      "department": "SAN MARTIN",
      "cases": 523,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 4,
      "department": "TACNA",
      "cases": 225,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 4,
      "department": "TUMBES",
      "cases": 181,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 4,
      "department": "UCAYALI",
      "cases": 220,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 5,
      "department": "AMAZONAS",
      "cases": 156,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 5,
      "department": "ANCASH",
      "cases": 792,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 5,
      "department": "APURIMAC",
      "cases": 285,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 5,
      "department": "AREQUIPA",
      "cases": 1472,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 5,
      "department": "AYACUCHO",
      "cases": 453,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 5,
      "department": "CAJAMARCA",
      "cases": 284,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 5,
      "department": "CALLAO",
      "cases": 342,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 5,
      "department": "CUSCO",
      "cases": 925,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 5,
      "department": "HUANCAVELICA",
      "cases": 219,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 5,
      "department": "HUANUCO",
      "cases": 464,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 5,
      "department": "ICA",
      "cases": 461,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 5,
      "department": "JUNIN",
      "cases": 697,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 5,
      "department": "LA LIBERTAD",
      "cases": 797,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 5,
      "department": "LAMBAYEQUE",
      "cases": 383,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 5,
      "department": "LIMA",
      "cases": 3979,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 5,
      "department": "LORETO",
      "cases": 261,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 5,
      "department": "MADRE DE DIOS",
      "cases": 99,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 5,
      "department": "MOQUEGUA",
      "cases": 168,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 5,
      "department": "PASCO",
      "cases": 119,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 5,
      "department": "PIURA",
      "cases": 706,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 5,
      "department": "PUNO",
      "cases": 389,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 5,
      "department": "SAN MARTIN",
      "cases": 553,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 5,
      "department": "TACNA",
      "cases": 238,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 5,
      "department": "TUMBES",
      "cases": 213,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 5,
      "department": "UCAYALI",
      "cases": 177,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 6,
      "department": "AMAZONAS",
      "cases": 164,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 6,
      "department": "ANCASH",
      "cases": 826,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 6,
      "department": "APURIMAC",
      "cases": 262,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 6,
      "department": "AREQUIPA",
      "cases": 1413,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 6,
      "department": "AYACUCHO",
      "cases": 483,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 6,
      "department": "CAJAMARCA",
      "cases": 326,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 6,
      "department": "CALLAO",
      "cases": 344,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 6,
      "department": "CUSCO",
      "cases": 872,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 6,
      "department": "HUANCAVELICA",
      "cases": 253,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 6,
      "department": "HUANUCO",
      "cases": 450,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 6,
      "department": "ICA",
      "cases": 416,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 6,
      "department": "JUNIN",
      "cases": 669,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 6,
      "department": "LA LIBERTAD",
      "cases": 740,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 6,
      "department": "LAMBAYEQUE",
      "cases": 365,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 6,
      "department": "LIMA",
      "cases": 4315,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 6,
      "department": "LORETO",
      "cases": 236,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 6,
      "department": "MADRE DE DIOS",
      "cases": 99,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 6,
      "department": "MOQUEGUA",
      "cases": 146,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 6,
      "department": "PASCO",
      "cases": 132,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 6,
      "department": "PIURA",
      "cases": 575,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 6,
      "department": "PUNO",
      "cases": 470,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 6,
      "department": "SAN MARTIN",
      "cases": 550,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 6,
      "department": "TACNA",
      "cases": 233,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 6,
      "department": "TUMBES",
      "cases": 187,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 6,
      "department": "UCAYALI",
      "cases": 243,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 7,
      "department": "AMAZONAS",
      "cases": 179,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 7,
      "department": "ANCASH",
      "cases": 733,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 7,
      "department": "APURIMAC",
      "cases": 263,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 7,
      "department": "AREQUIPA",
      "cases": 1510,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 7,
      "department": "AYACUCHO",
      "cases": 440,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 7,
      "department": "CAJAMARCA",
      "cases": 293,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 7,
      "department": "CALLAO",
      "cases": 342,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 7,
      "department": "CUSCO",
      "cases": 860,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 7,
      "department": "HUANCAVELICA",
      "cases": 235,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 7,
      "department": "HUANUCO",
      "cases": 429,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 7,
      "department": "ICA",
      "cases": 517,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 7,
      "department": "JUNIN",
      "cases": 617,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 7,
      "department": "LA LIBERTAD",
      "cases": 707,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 7,
      "department": "LAMBAYEQUE",
      "cases": 342,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 7,
      "department": "LIMA",
      "cases": 4135,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 7,
      "department": "LORETO",
      "cases": 272,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 7,
      "department": "MADRE DE DIOS",
      "cases": 77,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 7,
      "department": "MOQUEGUA",
      "cases": 144,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 7,
      "department": "PASCO",
      "cases": 90,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 7,
      "department": "PIURA",
      "cases": 651,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 7,
      "department": "PUNO",
      "cases": 442,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 7,
      "department": "SAN MARTIN",
      "cases": 516,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 7,
      "department": "TACNA",
      "cases": 241,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 7,
      "department": "TUMBES",
      "cases": 141,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 7,
      "department": "UCAYALI",
      "cases": 261,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 8,
      "department": "AMAZONAS",
      "cases": 184,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 8,
      "department": "ANCASH",
      "cases": 751,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 8,
      "department": "APURIMAC",
      "cases": 276,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 8,
      "department": "AREQUIPA",
      "cases": 1515,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 8,
      "department": "AYACUCHO",
      "cases": 419,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 8,
      "department": "CAJAMARCA",
      "cases": 339,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 8,
      "department": "CALLAO",
      "cases": 336,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 8,
      "department": "CUSCO",
      "cases": 983,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 8,
      "department": "HUANCAVELICA",
      "cases": 247,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 8,
      "department": "HUANUCO",
      "cases": 396,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 8,
      "department": "ICA",
      "cases": 585,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 8,
      "department": "JUNIN",
      "cases": 617,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 8,
      "department": "LA LIBERTAD",
      "cases": 651,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 8,
      "department": "LAMBAYEQUE",
      "cases": 389,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 8,
      "department": "LIMA",
      "cases": 4271,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 8,
      "department": "LORETO",
      "cases": 293,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 8,
      "department": "MADRE DE DIOS",
      "cases": 118,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 8,
      "department": "MOQUEGUA",
      "cases": 142,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 8,
      "department": "PASCO",
      "cases": 124,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 8,
      "department": "PIURA",
      "cases": 671,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 8,
      "department": "PUNO",
      "cases": 389,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 8,
      "department": "SAN MARTIN",
      "cases": 635,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 8,
      "department": "TACNA",
      "cases": 198,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 8,
      "department": "TUMBES",
      "cases": 157,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 8,
      "department": "UCAYALI",
      "cases": 313,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 9,
      "department": "AMAZONAS",
      "cases": 168,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 9,
      "department": "ANCASH",
      "cases": 843,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 9,
      "department": "APURIMAC",
      "cases": 266,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 9,
      "department": "AREQUIPA",
      "cases": 1476,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 9,
      "department": "AYACUCHO",
      "cases": 451,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 9,
      "department": "CAJAMARCA",
      "cases": 358,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 9,
      "department": "CALLAO",
      "cases": 384,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 9,
      "department": "CUSCO",
      "cases": 971,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 9,
      "department": "HUANCAVELICA",
      "cases": 249,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 9,
      "department": "HUANUCO",
      "cases": 414,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 9,
      "department": "ICA",
      "cases": 599,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 9,
      "department": "JUNIN",
      "cases": 619,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 9,
      "department": "LA LIBERTAD",
      "cases": 664,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 9,
      "department": "LAMBAYEQUE",
      "cases": 335,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 9,
      "department": "LIMA",
      "cases": 3935,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 9,
      "department": "LORETO",
      "cases": 257,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 9,
      "department": "MADRE DE DIOS",
      "cases": 96,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 9,
      "department": "MOQUEGUA",
      "cases": 137,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 9,
      "department": "PASCO",
      "cases": 110,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 9,
      "department": "PIURA",
      "cases": 696,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 9,
      "department": "PUNO",
      "cases": 484,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 9,
      "department": "SAN MARTIN",
      "cases": 557,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 9,
      "department": "TACNA",
      "cases": 240,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 9,
      "department": "TUMBES",
      "cases": 171,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 9,
      "department": "UCAYALI",
      "cases": 271,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 10,
      "department": "AMAZONAS",
      "cases": 150,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 10,
      "department": "ANCASH",
      "cases": 754,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 10,
      "department": "APURIMAC",
      "cases": 245,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 10,
      "department": "AREQUIPA",
      "cases": 1599,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 10,
      "department": "AYACUCHO",
      "cases": 434,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 10,
      "department": "CAJAMARCA",
      "cases": 303,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 10,
      "department": "CALLAO",
      "cases": 337,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 10,
      "department": "CUSCO",
      "cases": 964,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 10,
      "department": "HUANCAVELICA",
      "cases": 214,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 10,
      "department": "HUANUCO",
      "cases": 406,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 10,
      "department": "ICA",
      "cases": 564,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 10,
      "department": "JUNIN",
      "cases": 526,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 10,
      "department": "LA LIBERTAD",
      "cases": 732,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 10,
      "department": "LAMBAYEQUE",
      "cases": 339,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 10,
      "department": "LIMA",
      "cases": 4091,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 10,
      "department": "LORETO",
      "cases": 266,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 10,
      "department": "MADRE DE DIOS",
      "cases": 119,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 10,
      "department": "MOQUEGUA",
      "cases": 149,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 10,
      "department": "PASCO",
      "cases": 124,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 10,
      "department": "PIURA",
      "cases": 628,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 10,
      "department": "PUNO",
      "cases": 425,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 10,
      "department": "SAN MARTIN",
      "cases": 610,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 10,
      "department": "TACNA",
      "cases": 241,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 10,
      "department": "TUMBES",
      "cases": 210,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 10,
      "department": "UCAYALI",
      "cases": 339,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 11,
      "department": "AMAZONAS",
      "cases": 123,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 11,
      "department": "ANCASH",
      "cases": 694,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 11,
      "department": "APURIMAC",
      "cases": 275,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 11,
      "department": "AREQUIPA",
      "cases": 1454,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 11,
      "department": "AYACUCHO",
      "cases": 445,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 11,
      "department": "CAJAMARCA",
      "cases": 364,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 11,
      "department": "CALLAO",
      "cases": 307,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 11,
      "department": "CUSCO",
      "cases": 941,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 11,
      "department": "HUANCAVELICA",
      "cases": 244,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 11,
      "department": "HUANUCO",
      "cases": 370,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 11,
      "department": "ICA",
      "cases": 529,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 11,
      "department": "JUNIN",
      "cases": 522,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 11,
      "department": "LA LIBERTAD",
      "cases": 631,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 11,
      "department": "LAMBAYEQUE",
      "cases": 291,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 11,
      "department": "LIMA",
      "cases": 3680,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 11,
      "department": "LORETO",
      "cases": 286,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 11,
      "department": "MADRE DE DIOS",
      "cases": 74,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 11,
      "department": "MOQUEGUA",
      "cases": 136,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 11,
      "department": "PASCO",
      "cases": 110,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 11,
      "department": "PIURA",
      "cases": 639,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 11,
      "department": "PUNO",
      "cases": 410,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 11,
      "department": "SAN MARTIN",
      "cases": 581,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 11,
      "department": "TACNA",
      "cases": 205,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 11,
      "department": "TUMBES",
      "cases": 158,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 11,
      "department": "UCAYALI",
      "cases": 211,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 12,
      "department": "AMAZONAS",
      "cases": 109,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 12,
      "department": "ANCASH",
      "cases": 578,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 12,
      "department": "APURIMAC",
      "cases": 262,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 12,
      "department": "AREQUIPA",
      "cases": 1307,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 12,
      "department": "AYACUCHO",
      "cases": 402,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 12,
      "department": "CAJAMARCA",
      "cases": 302,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 12,
      "department": "CALLAO",
      "cases": 209,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 12,
      "department": "CUSCO",
      "cases": 747,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 12,
      "department": "HUANCAVELICA",
      "cases": 200,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 12,
      "department": "HUANUCO",
      "cases": 340,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 12,
      "department": "ICA",
      "cases": 480,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 12,
      "department": "JUNIN",
      "cases": 468,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 12,
      "department": "LA LIBERTAD",
      "cases": 521,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 12,
      "department": "LAMBAYEQUE",
      "cases": 230,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 12,
      "department": "LIMA",
      "cases": 3177,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 12,
      "department": "LORETO",
      "cases": 182,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 12,
      "department": "MADRE DE DIOS",
      "cases": 87,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 12,
      "department": "MOQUEGUA",
      "cases": 129,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 12,
      "department": "PASCO",
      "cases": 81,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 12,
      "department": "PIURA",
      "cases": 594,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 12,
      "department": "PUNO",
      "cases": 383,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 12,
      "department": "SAN MARTIN",
      "cases": 464,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 12,
      "department": "TACNA",
      "cases": 211,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 12,
      "department": "TUMBES",
      "cases": 119,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2023,
      "month": 12,
      "department": "UCAYALI",
      "cases": 250,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 1,
      "department": "AMAZONAS",
      "cases": 154,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 1,
      "department": "ANCASH",
      "cases": 719,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 1,
      "department": "APURIMAC",
      "cases": 256,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 1,
      "department": "AREQUIPA",
      "cases": 1423,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 1,
      "department": "AYACUCHO",
      "cases": 379,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 1,
      "department": "CAJAMARCA",
      "cases": 331,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 1,
      "department": "CALLAO",
      "cases": 307,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 1,
      "department": "CUSCO",
      "cases": 898,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 1,
      "department": "HUANCAVELICA",
      "cases": 188,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 1,
      "department": "HUANUCO",
      "cases": 384,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 1,
      "department": "ICA",
      "cases": 519,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 1,
      "department": "JUNIN",
      "cases": 530,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 1,
      "department": "LA LIBERTAD",
      "cases": 681,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 1,
      "department": "LAMBAYEQUE",
      "cases": 309,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 1,
      "department": "LIMA",
      "cases": 3749,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 1,
      "department": "LORETO",
      "cases": 246,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 1,
      "department": "MADRE DE DIOS",
      "cases": 82,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 1,
      "department": "MOQUEGUA",
      "cases": 112,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 1,
      "department": "PASCO",
      "cases": 83,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 1,
      "department": "PIURA",
      "cases": 611,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 1,
      "department": "PUNO",
      "cases": 453,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 1,
      "department": "SAN MARTIN",
      "cases": 570,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 1,
      "department": "TACNA",
      "cases": 224,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 1,
      "department": "TUMBES",
      "cases": 157,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 1,
      "department": "UCAYALI",
      "cases": 275,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 2,
      "department": "AMAZONAS",
      "cases": 143,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 2,
      "department": "ANCASH",
      "cases": 705,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 2,
      "department": "APURIMAC",
      "cases": 222,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 2,
      "department": "AREQUIPA",
      "cases": 1296,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 2,
      "department": "AYACUCHO",
      "cases": 356,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 2,
      "department": "CAJAMARCA",
      "cases": 332,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 2,
      "department": "CALLAO",
      "cases": 285,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 2,
      "department": "CUSCO",
      "cases": 881,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 2,
      "department": "HUANCAVELICA",
      "cases": 175,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 2,
      "department": "HUANUCO",
      "cases": 367,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 2,
      "department": "ICA",
      "cases": 474,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 2,
      "department": "JUNIN",
      "cases": 479,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 2,
      "department": "LA LIBERTAD",
      "cases": 684,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 2,
      "department": "LAMBAYEQUE",
      "cases": 291,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 2,
      "department": "LIMA",
      "cases": 3568,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 2,
      "department": "LORETO",
      "cases": 242,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 2,
      "department": "MADRE DE DIOS",
      "cases": 63,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 2,
      "department": "MOQUEGUA",
      "cases": 137,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 2,
      "department": "PASCO",
      "cases": 85,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 2,
      "department": "PIURA",
      "cases": 629,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 2,
      "department": "PUNO",
      "cases": 399,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 2,
      "department": "SAN MARTIN",
      "cases": 526,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 2,
      "department": "TACNA",
      "cases": 187,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 2,
      "department": "TUMBES",
      "cases": 148,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 2,
      "department": "UCAYALI",
      "cases": 237,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 3,
      "department": "AMAZONAS",
      "cases": 143,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 3,
      "department": "ANCASH",
      "cases": 737,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 3,
      "department": "APURIMAC",
      "cases": 234,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 3,
      "department": "AREQUIPA",
      "cases": 1305,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 3,
      "department": "AYACUCHO",
      "cases": 425,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 3,
      "department": "CAJAMARCA",
      "cases": 341,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 3,
      "department": "CALLAO",
      "cases": 306,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 3,
      "department": "CUSCO",
      "cases": 851,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 3,
      "department": "HUANCAVELICA",
      "cases": 198,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 3,
      "department": "HUANUCO",
      "cases": 386,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 3,
      "department": "ICA",
      "cases": 469,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 3,
      "department": "JUNIN",
      "cases": 466,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 3,
      "department": "LA LIBERTAD",
      "cases": 589,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 3,
      "department": "LAMBAYEQUE",
      "cases": 298,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 3,
      "department": "LIMA",
      "cases": 3465,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 3,
      "department": "LORETO",
      "cases": 239,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 3,
      "department": "MADRE DE DIOS",
      "cases": 81,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 3,
      "department": "MOQUEGUA",
      "cases": 135,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 3,
      "department": "PASCO",
      "cases": 90,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 3,
      "department": "PIURA",
      "cases": 633,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 3,
      "department": "PUNO",
      "cases": 409,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 3,
      "department": "SAN MARTIN",
      "cases": 564,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 3,
      "department": "TACNA",
      "cases": 223,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 3,
      "department": "TUMBES",
      "cases": 159,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 3,
      "department": "UCAYALI",
      "cases": 263,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 4,
      "department": "AMAZONAS",
      "cases": 167,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 4,
      "department": "ANCASH",
      "cases": 784,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 4,
      "department": "APURIMAC",
      "cases": 250,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 4,
      "department": "AREQUIPA",
      "cases": 1515,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 4,
      "department": "AYACUCHO",
      "cases": 466,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 4,
      "department": "CAJAMARCA",
      "cases": 379,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 4,
      "department": "CALLAO",
      "cases": 299,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 4,
      "department": "CUSCO",
      "cases": 952,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 4,
      "department": "HUANCAVELICA",
      "cases": 178,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 4,
      "department": "HUANUCO",
      "cases": 453,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 4,
      "department": "ICA",
      "cases": 517,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 4,
      "department": "JUNIN",
      "cases": 580,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 4,
      "department": "LA LIBERTAD",
      "cases": 764,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 4,
      "department": "LAMBAYEQUE",
      "cases": 294,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 4,
      "department": "LIMA",
      "cases": 3923,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 4,
      "department": "LORETO",
      "cases": 275,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 4,
      "department": "MADRE DE DIOS",
      "cases": 151,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 4,
      "department": "MOQUEGUA",
      "cases": 151,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 4,
      "department": "PASCO",
      "cases": 124,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 4,
      "department": "PIURA",
      "cases": 684,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 4,
      "department": "PUNO",
      "cases": 467,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 4,
      "department": "SAN MARTIN",
      "cases": 689,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 4,
      "department": "TACNA",
      "cases": 230,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 4,
      "department": "TUMBES",
      "cases": 196,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 4,
      "department": "UCAYALI",
      "cases": 278,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 5,
      "department": "AMAZONAS",
      "cases": 175,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 5,
      "department": "ANCASH",
      "cases": 755,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 5,
      "department": "APURIMAC",
      "cases": 222,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 5,
      "department": "AREQUIPA",
      "cases": 1417,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 5,
      "department": "AYACUCHO",
      "cases": 448,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 5,
      "department": "CAJAMARCA",
      "cases": 373,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 5,
      "department": "CALLAO",
      "cases": 330,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 5,
      "department": "CUSCO",
      "cases": 947,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 5,
      "department": "HUANCAVELICA",
      "cases": 333,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 5,
      "department": "HUANUCO",
      "cases": 473,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 5,
      "department": "ICA",
      "cases": 511,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 5,
      "department": "JUNIN",
      "cases": 568,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 5,
      "department": "LA LIBERTAD",
      "cases": 668,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 5,
      "department": "LAMBAYEQUE",
      "cases": 271,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 5,
      "department": "LIMA",
      "cases": 3695,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 5,
      "department": "LORETO",
      "cases": 265,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 5,
      "department": "MADRE DE DIOS",
      "cases": 128,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 5,
      "department": "MOQUEGUA",
      "cases": 156,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 5,
      "department": "PASCO",
      "cases": 117,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 5,
      "department": "PIURA",
      "cases": 600,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 5,
      "department": "PUNO",
      "cases": 463,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 5,
      "department": "SAN MARTIN",
      "cases": 675,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 5,
      "department": "TACNA",
      "cases": 266,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 5,
      "department": "TUMBES",
      "cases": 164,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 5,
      "department": "UCAYALI",
      "cases": 276,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 6,
      "department": "AMAZONAS",
      "cases": 192,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 6,
      "department": "ANCASH",
      "cases": 708,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 6,
      "department": "APURIMAC",
      "cases": 262,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 6,
      "department": "AREQUIPA",
      "cases": 1195,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 6,
      "department": "AYACUCHO",
      "cases": 464,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 6,
      "department": "CAJAMARCA",
      "cases": 363,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 6,
      "department": "CALLAO",
      "cases": 304,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 6,
      "department": "CUSCO",
      "cases": 876,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 6,
      "department": "HUANCAVELICA",
      "cases": 249,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 6,
      "department": "HUANUCO",
      "cases": 426,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 6,
      "department": "ICA",
      "cases": 505,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 6,
      "department": "JUNIN",
      "cases": 553,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 6,
      "department": "LA LIBERTAD",
      "cases": 715,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 6,
      "department": "LAMBAYEQUE",
      "cases": 292,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 6,
      "department": "LIMA",
      "cases": 3365,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 6,
      "department": "LORETO",
      "cases": 302,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 6,
      "department": "MADRE DE DIOS",
      "cases": 106,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 6,
      "department": "MOQUEGUA",
      "cases": 160,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 6,
      "department": "PASCO",
      "cases": 128,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 6,
      "department": "PIURA",
      "cases": 563,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 6,
      "department": "PUNO",
      "cases": 417,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 6,
      "department": "SAN MARTIN",
      "cases": 573,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 6,
      "department": "TACNA",
      "cases": 265,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 6,
      "department": "TUMBES",
      "cases": 150,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 6,
      "department": "UCAYALI",
      "cases": 199,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 7,
      "department": "AMAZONAS",
      "cases": 202,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 7,
      "department": "ANCASH",
      "cases": 705,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 7,
      "department": "APURIMAC",
      "cases": 295,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 7,
      "department": "AREQUIPA",
      "cases": 1339,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 7,
      "department": "AYACUCHO",
      "cases": 450,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 7,
      "department": "CAJAMARCA",
      "cases": 378,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 7,
      "department": "CALLAO",
      "cases": 324,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 7,
      "department": "CUSCO",
      "cases": 965,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 7,
      "department": "HUANCAVELICA",
      "cases": 259,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 7,
      "department": "HUANUCO",
      "cases": 461,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 7,
      "department": "ICA",
      "cases": 520,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 7,
      "department": "JUNIN",
      "cases": 561,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 7,
      "department": "LA LIBERTAD",
      "cases": 686,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 7,
      "department": "LAMBAYEQUE",
      "cases": 302,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 7,
      "department": "LIMA",
      "cases": 3480,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 7,
      "department": "LORETO",
      "cases": 302,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 7,
      "department": "MADRE DE DIOS",
      "cases": 142,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 7,
      "department": "MOQUEGUA",
      "cases": 155,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 7,
      "department": "PASCO",
      "cases": 111,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 7,
      "department": "PIURA",
      "cases": 589,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 7,
      "department": "PUNO",
      "cases": 448,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 7,
      "department": "SAN MARTIN",
      "cases": 559,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 7,
      "department": "TACNA",
      "cases": 253,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 7,
      "department": "TUMBES",
      "cases": 137,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 7,
      "department": "UCAYALI",
      "cases": 214,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 8,
      "department": "AMAZONAS",
      "cases": 173,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 8,
      "department": "ANCASH",
      "cases": 709,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 8,
      "department": "APURIMAC",
      "cases": 304,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 8,
      "department": "AREQUIPA",
      "cases": 1287,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 8,
      "department": "AYACUCHO",
      "cases": 425,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 8,
      "department": "CAJAMARCA",
      "cases": 366,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 8,
      "department": "CALLAO",
      "cases": 311,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 8,
      "department": "CUSCO",
      "cases": 881,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 8,
      "department": "HUANCAVELICA",
      "cases": 233,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 8,
      "department": "HUANUCO",
      "cases": 471,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 8,
      "department": "ICA",
      "cases": 492,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 8,
      "department": "JUNIN",
      "cases": 622,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 8,
      "department": "LA LIBERTAD",
      "cases": 646,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 8,
      "department": "LAMBAYEQUE",
      "cases": 338,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 8,
      "department": "LIMA",
      "cases": 3605,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 8,
      "department": "LORETO",
      "cases": 328,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 8,
      "department": "MADRE DE DIOS",
      "cases": 119,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 8,
      "department": "MOQUEGUA",
      "cases": 140,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 8,
      "department": "PASCO",
      "cases": 118,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 8,
      "department": "PIURA",
      "cases": 657,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 8,
      "department": "PUNO",
      "cases": 477,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 8,
      "department": "SAN MARTIN",
      "cases": 718,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 8,
      "department": "TACNA",
      "cases": 279,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 8,
      "department": "TUMBES",
      "cases": 164,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 8,
      "department": "UCAYALI",
      "cases": 196,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 9,
      "department": "AMAZONAS",
      "cases": 185,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 9,
      "department": "ANCASH",
      "cases": 712,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 9,
      "department": "APURIMAC",
      "cases": 292,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 9,
      "department": "AREQUIPA",
      "cases": 1423,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 9,
      "department": "AYACUCHO",
      "cases": 478,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 9,
      "department": "CAJAMARCA",
      "cases": 358,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 9,
      "department": "CALLAO",
      "cases": 333,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 9,
      "department": "CUSCO",
      "cases": 971,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 9,
      "department": "HUANCAVELICA",
      "cases": 236,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 9,
      "department": "HUANUCO",
      "cases": 557,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 9,
      "department": "ICA",
      "cases": 565,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 9,
      "department": "JUNIN",
      "cases": 605,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 9,
      "department": "LA LIBERTAD",
      "cases": 741,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 9,
      "department": "LAMBAYEQUE",
      "cases": 315,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 9,
      "department": "LIMA",
      "cases": 3829,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 9,
      "department": "LORETO",
      "cases": 338,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 9,
      "department": "MADRE DE DIOS",
      "cases": 128,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 9,
      "department": "MOQUEGUA",
      "cases": 143,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 9,
      "department": "PASCO",
      "cases": 128,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 9,
      "department": "PIURA",
      "cases": 638,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 9,
      "department": "PUNO",
      "cases": 424,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 9,
      "department": "SAN MARTIN",
      "cases": 637,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 9,
      "department": "TACNA",
      "cases": 253,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 9,
      "department": "TUMBES",
      "cases": 151,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 9,
      "department": "UCAYALI",
      "cases": 267,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 10,
      "department": "AMAZONAS",
      "cases": 186,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 10,
      "department": "ANCASH",
      "cases": 741,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 10,
      "department": "APURIMAC",
      "cases": 273,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 10,
      "department": "AREQUIPA",
      "cases": 1329,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 10,
      "department": "AYACUCHO",
      "cases": 501,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 10,
      "department": "CAJAMARCA",
      "cases": 468,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 10,
      "department": "CALLAO",
      "cases": 403,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 10,
      "department": "CUSCO",
      "cases": 1047,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 10,
      "department": "HUANCAVELICA",
      "cases": 246,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 10,
      "department": "HUANUCO",
      "cases": 536,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 10,
      "department": "ICA",
      "cases": 636,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 10,
      "department": "JUNIN",
      "cases": 725,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 10,
      "department": "LA LIBERTAD",
      "cases": 766,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 10,
      "department": "LAMBAYEQUE",
      "cases": 410,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 10,
      "department": "LIMA",
      "cases": 3900,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 10,
      "department": "LORETO",
      "cases": 341,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 10,
      "department": "MADRE DE DIOS",
      "cases": 170,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 10,
      "department": "MOQUEGUA",
      "cases": 135,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 10,
      "department": "PASCO",
      "cases": 132,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 10,
      "department": "PIURA",
      "cases": 671,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 10,
      "department": "PUNO",
      "cases": 455,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 10,
      "department": "SAN MARTIN",
      "cases": 714,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 10,
      "department": "TACNA",
      "cases": 285,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 10,
      "department": "TUMBES",
      "cases": 187,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 10,
      "department": "UCAYALI",
      "cases": 225,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 11,
      "department": "AMAZONAS",
      "cases": 158,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 11,
      "department": "ANCASH",
      "cases": 739,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 11,
      "department": "APURIMAC",
      "cases": 273,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 11,
      "department": "AREQUIPA",
      "cases": 1436,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 11,
      "department": "AYACUCHO",
      "cases": 446,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 11,
      "department": "CAJAMARCA",
      "cases": 390,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 11,
      "department": "CALLAO",
      "cases": 447,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 11,
      "department": "CUSCO",
      "cases": 921,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 11,
      "department": "HUANCAVELICA",
      "cases": 259,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 11,
      "department": "HUANUCO",
      "cases": 465,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 11,
      "department": "ICA",
      "cases": 655,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 11,
      "department": "JUNIN",
      "cases": 680,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 11,
      "department": "LA LIBERTAD",
      "cases": 705,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 11,
      "department": "LAMBAYEQUE",
      "cases": 347,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 11,
      "department": "LIMA",
      "cases": 3712,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 11,
      "department": "LORETO",
      "cases": 330,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 11,
      "department": "MADRE DE DIOS",
      "cases": 135,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 11,
      "department": "MOQUEGUA",
      "cases": 132,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 11,
      "department": "PASCO",
      "cases": 131,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 11,
      "department": "PIURA",
      "cases": 630,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 11,
      "department": "PUNO",
      "cases": 409,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 11,
      "department": "SAN MARTIN",
      "cases": 607,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 11,
      "department": "TACNA",
      "cases": 309,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 11,
      "department": "TUMBES",
      "cases": 232,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 11,
      "department": "UCAYALI",
      "cases": 228,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 12,
      "department": "AMAZONAS",
      "cases": 181,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 12,
      "department": "ANCASH",
      "cases": 610,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 12,
      "department": "APURIMAC",
      "cases": 277,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 12,
      "department": "AREQUIPA",
      "cases": 1235,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 12,
      "department": "AYACUCHO",
      "cases": 467,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 12,
      "department": "CAJAMARCA",
      "cases": 338,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 12,
      "department": "CALLAO",
      "cases": 365,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 12,
      "department": "CUSCO",
      "cases": 782,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 12,
      "department": "HUANCAVELICA",
      "cases": 267,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 12,
      "department": "HUANUCO",
      "cases": 478,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 12,
      "department": "ICA",
      "cases": 564,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 12,
      "department": "JUNIN",
      "cases": 616,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 12,
      "department": "LA LIBERTAD",
      "cases": 744,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 12,
      "department": "LAMBAYEQUE",
      "cases": 298,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 12,
      "department": "LIMA",
      "cases": 3678,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 12,
      "department": "LORETO",
      "cases": 287,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 12,
      "department": "MADRE DE DIOS",
      "cases": 98,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 12,
      "department": "MOQUEGUA",
      "cases": 108,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 12,
      "department": "PASCO",
      "cases": 109,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 12,
      "department": "PIURA",
      "cases": 624,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 12,
      "department": "PUNO",
      "cases": 359,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 12,
      "department": "SAN MARTIN",
      "cases": 562,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 12,
      "department": "TACNA",
      "cases": 249,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 12,
      "department": "TUMBES",
      "cases": 177,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2024,
      "month": 12,
      "department": "UCAYALI",
      "cases": 204,
      "source": "Registro CEMF agregado de los archivos SPSS de 2023 y 2024"
    },
    {
      "year": 2025,
      "month": 1,
      "department": "AMAZONAS",
      "cases": 147,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 1,
      "department": "ANCASH",
      "cases": 670,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 1,
      "department": "APURIMAC",
      "cases": 285,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 1,
      "department": "AREQUIPA",
      "cases": 1278,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 1,
      "department": "AYACUCHO",
      "cases": 444,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 1,
      "department": "CAJAMARCA",
      "cases": 338,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 1,
      "department": "CALLAO",
      "cases": 363,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 1,
      "department": "CUSCO",
      "cases": 936,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 1,
      "department": "HUANCAVELICA",
      "cases": 169,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 1,
      "department": "HUANUCO",
      "cases": 451,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 1,
      "department": "ICA",
      "cases": 659,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 1,
      "department": "JUNIN",
      "cases": 654,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 1,
      "department": "LA LIBERTAD",
      "cases": 704,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 1,
      "department": "LAMBAYEQUE",
      "cases": 358,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 1,
      "department": "LIMA",
      "cases": 4242,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 1,
      "department": "LORETO",
      "cases": 273,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 1,
      "department": "MADRE DE DIOS",
      "cases": 132,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 1,
      "department": "MOQUEGUA",
      "cases": 172,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 1,
      "department": "PASCO",
      "cases": 117,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 1,
      "department": "PIURA",
      "cases": 661,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 1,
      "department": "PUNO",
      "cases": 417,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 1,
      "department": "SAN MARTIN",
      "cases": 645,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 1,
      "department": "TACNA",
      "cases": 239,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 1,
      "department": "TUMBES",
      "cases": 175,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 1,
      "department": "UCAYALI",
      "cases": 194,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 2,
      "department": "AMAZONAS",
      "cases": 147,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 2,
      "department": "ANCASH",
      "cases": 681,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 2,
      "department": "APURIMAC",
      "cases": 247,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 2,
      "department": "AREQUIPA",
      "cases": 1203,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 2,
      "department": "AYACUCHO",
      "cases": 408,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 2,
      "department": "CAJAMARCA",
      "cases": 326,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 2,
      "department": "CALLAO",
      "cases": 354,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 2,
      "department": "CUSCO",
      "cases": 858,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 2,
      "department": "HUANCAVELICA",
      "cases": 197,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 2,
      "department": "HUANUCO",
      "cases": 432,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 2,
      "department": "ICA",
      "cases": 590,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 2,
      "department": "JUNIN",
      "cases": 547,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 2,
      "department": "LA LIBERTAD",
      "cases": 737,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 2,
      "department": "LAMBAYEQUE",
      "cases": 392,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 2,
      "department": "LIMA",
      "cases": 3798,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 2,
      "department": "LORETO",
      "cases": 298,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 2,
      "department": "MADRE DE DIOS",
      "cases": 115,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 2,
      "department": "MOQUEGUA",
      "cases": 140,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 2,
      "department": "PASCO",
      "cases": 103,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 2,
      "department": "PIURA",
      "cases": 613,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 2,
      "department": "PUNO",
      "cases": 322,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 2,
      "department": "SAN MARTIN",
      "cases": 505,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 2,
      "department": "TACNA",
      "cases": 232,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 2,
      "department": "TUMBES",
      "cases": 186,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 2,
      "department": "UCAYALI",
      "cases": 185,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 3,
      "department": "AMAZONAS",
      "cases": 197,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 3,
      "department": "ANCASH",
      "cases": 699,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 3,
      "department": "APURIMAC",
      "cases": 242,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 3,
      "department": "AREQUIPA",
      "cases": 1323,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 3,
      "department": "AYACUCHO",
      "cases": 531,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 3,
      "department": "CAJAMARCA",
      "cases": 351,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 3,
      "department": "CALLAO",
      "cases": 366,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 3,
      "department": "CUSCO",
      "cases": 951,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 3,
      "department": "HUANCAVELICA",
      "cases": 236,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 3,
      "department": "HUANUCO",
      "cases": 496,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 3,
      "department": "ICA",
      "cases": 594,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 3,
      "department": "JUNIN",
      "cases": 619,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 3,
      "department": "LA LIBERTAD",
      "cases": 764,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 3,
      "department": "LAMBAYEQUE",
      "cases": 377,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 3,
      "department": "LIMA",
      "cases": 3847,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 3,
      "department": "LORETO",
      "cases": 305,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 3,
      "department": "MADRE DE DIOS",
      "cases": 121,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 3,
      "department": "MOQUEGUA",
      "cases": 162,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 3,
      "department": "PASCO",
      "cases": 119,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 3,
      "department": "PIURA",
      "cases": 666,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 3,
      "department": "PUNO",
      "cases": 421,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 3,
      "department": "SAN MARTIN",
      "cases": 568,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 3,
      "department": "TACNA",
      "cases": 275,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 3,
      "department": "TUMBES",
      "cases": 204,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 3,
      "department": "UCAYALI",
      "cases": 257,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 4,
      "department": "AMAZONAS",
      "cases": 188,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 4,
      "department": "ANCASH",
      "cases": 719,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 4,
      "department": "APURIMAC",
      "cases": 241,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 4,
      "department": "AREQUIPA",
      "cases": 1356,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 4,
      "department": "AYACUCHO",
      "cases": 497,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 4,
      "department": "CAJAMARCA",
      "cases": 346,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 4,
      "department": "CALLAO",
      "cases": 385,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 4,
      "department": "CUSCO",
      "cases": 939,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 4,
      "department": "HUANCAVELICA",
      "cases": 238,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 4,
      "department": "HUANUCO",
      "cases": 508,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 4,
      "department": "ICA",
      "cases": 578,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 4,
      "department": "JUNIN",
      "cases": 640,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 4,
      "department": "LA LIBERTAD",
      "cases": 751,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 4,
      "department": "LAMBAYEQUE",
      "cases": 337,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 4,
      "department": "LIMA",
      "cases": 3804,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 4,
      "department": "LORETO",
      "cases": 298,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 4,
      "department": "MADRE DE DIOS",
      "cases": 104,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 4,
      "department": "MOQUEGUA",
      "cases": 149,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 4,
      "department": "PASCO",
      "cases": 121,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 4,
      "department": "PIURA",
      "cases": 644,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 4,
      "department": "PUNO",
      "cases": 421,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 4,
      "department": "SAN MARTIN",
      "cases": 588,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 4,
      "department": "TACNA",
      "cases": 272,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 4,
      "department": "TUMBES",
      "cases": 199,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 4,
      "department": "UCAYALI",
      "cases": 223,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 5,
      "department": "AMAZONAS",
      "cases": 195,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 5,
      "department": "ANCASH",
      "cases": 697,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 5,
      "department": "APURIMAC",
      "cases": 280,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 5,
      "department": "AREQUIPA",
      "cases": 1447,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 5,
      "department": "AYACUCHO",
      "cases": 512,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 5,
      "department": "CAJAMARCA",
      "cases": 373,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 5,
      "department": "CALLAO",
      "cases": 379,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 5,
      "department": "CUSCO",
      "cases": 932,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 5,
      "department": "HUANCAVELICA",
      "cases": 231,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 5,
      "department": "HUANUCO",
      "cases": 455,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 5,
      "department": "ICA",
      "cases": 560,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 5,
      "department": "JUNIN",
      "cases": 564,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 5,
      "department": "LA LIBERTAD",
      "cases": 738,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 5,
      "department": "LAMBAYEQUE",
      "cases": 323,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 5,
      "department": "LIMA",
      "cases": 3479,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 5,
      "department": "LORETO",
      "cases": 329,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 5,
      "department": "MADRE DE DIOS",
      "cases": 165,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 5,
      "department": "MOQUEGUA",
      "cases": 150,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 5,
      "department": "PASCO",
      "cases": 124,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 5,
      "department": "PIURA",
      "cases": 616,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 5,
      "department": "PUNO",
      "cases": 437,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 5,
      "department": "SAN MARTIN",
      "cases": 538,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 5,
      "department": "TACNA",
      "cases": 243,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 5,
      "department": "TUMBES",
      "cases": 195,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 5,
      "department": "UCAYALI",
      "cases": 194,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 6,
      "department": "AMAZONAS",
      "cases": 173,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 6,
      "department": "ANCASH",
      "cases": 728,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 6,
      "department": "APURIMAC",
      "cases": 274,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 6,
      "department": "AREQUIPA",
      "cases": 1408,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 6,
      "department": "AYACUCHO",
      "cases": 497,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 6,
      "department": "CAJAMARCA",
      "cases": 332,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 6,
      "department": "CALLAO",
      "cases": 364,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 6,
      "department": "CUSCO",
      "cases": 911,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 6,
      "department": "HUANCAVELICA",
      "cases": 242,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 6,
      "department": "HUANUCO",
      "cases": 491,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 6,
      "department": "ICA",
      "cases": 569,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 6,
      "department": "JUNIN",
      "cases": 607,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 6,
      "department": "LA LIBERTAD",
      "cases": 798,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 6,
      "department": "LAMBAYEQUE",
      "cases": 327,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 6,
      "department": "LIMA",
      "cases": 3620,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 6,
      "department": "LORETO",
      "cases": 346,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 6,
      "department": "MADRE DE DIOS",
      "cases": 128,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 6,
      "department": "MOQUEGUA",
      "cases": 158,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 6,
      "department": "PASCO",
      "cases": 124,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 6,
      "department": "PIURA",
      "cases": 637,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 6,
      "department": "PUNO",
      "cases": 412,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 6,
      "department": "SAN MARTIN",
      "cases": 551,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 6,
      "department": "TACNA",
      "cases": 282,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 6,
      "department": "TUMBES",
      "cases": 192,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 6,
      "department": "UCAYALI",
      "cases": 230,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 7,
      "department": "AMAZONAS",
      "cases": 164,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 7,
      "department": "ANCASH",
      "cases": 676,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 7,
      "department": "APURIMAC",
      "cases": 272,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 7,
      "department": "AREQUIPA",
      "cases": 1337,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 7,
      "department": "AYACUCHO",
      "cases": 461,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 7,
      "department": "CAJAMARCA",
      "cases": 351,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 7,
      "department": "CALLAO",
      "cases": 360,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 7,
      "department": "CUSCO",
      "cases": 885,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 7,
      "department": "HUANCAVELICA",
      "cases": 223,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 7,
      "department": "HUANUCO",
      "cases": 455,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 7,
      "department": "ICA",
      "cases": 520,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 7,
      "department": "JUNIN",
      "cases": 600,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 7,
      "department": "LA LIBERTAD",
      "cases": 725,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 7,
      "department": "LAMBAYEQUE",
      "cases": 330,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 7,
      "department": "LIMA",
      "cases": 3533,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 7,
      "department": "LORETO",
      "cases": 338,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 7,
      "department": "MADRE DE DIOS",
      "cases": 111,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 7,
      "department": "MOQUEGUA",
      "cases": 123,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 7,
      "department": "PASCO",
      "cases": 120,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 7,
      "department": "PIURA",
      "cases": 590,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 7,
      "department": "PUNO",
      "cases": 401,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 7,
      "department": "SAN MARTIN",
      "cases": 586,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 7,
      "department": "TACNA",
      "cases": 243,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 7,
      "department": "TUMBES",
      "cases": 165,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 7,
      "department": "UCAYALI",
      "cases": 216,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 8,
      "department": "AMAZONAS",
      "cases": 218,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 8,
      "department": "ANCASH",
      "cases": 681,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 8,
      "department": "APURIMAC",
      "cases": 277,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 8,
      "department": "AREQUIPA",
      "cases": 1216,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 8,
      "department": "AYACUCHO",
      "cases": 520,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 8,
      "department": "CAJAMARCA",
      "cases": 363,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 8,
      "department": "CALLAO",
      "cases": 348,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 8,
      "department": "CUSCO",
      "cases": 901,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 8,
      "department": "HUANCAVELICA",
      "cases": 212,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 8,
      "department": "HUANUCO",
      "cases": 463,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 8,
      "department": "ICA",
      "cases": 520,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 8,
      "department": "JUNIN",
      "cases": 624,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 8,
      "department": "LA LIBERTAD",
      "cases": 695,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 8,
      "department": "LAMBAYEQUE",
      "cases": 315,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 8,
      "department": "LIMA",
      "cases": 3604,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 8,
      "department": "LORETO",
      "cases": 292,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 8,
      "department": "MADRE DE DIOS",
      "cases": 132,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 8,
      "department": "MOQUEGUA",
      "cases": 135,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 8,
      "department": "PASCO",
      "cases": 116,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 8,
      "department": "PIURA",
      "cases": 635,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 8,
      "department": "PUNO",
      "cases": 401,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 8,
      "department": "SAN MARTIN",
      "cases": 541,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 8,
      "department": "TACNA",
      "cases": 238,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 8,
      "department": "TUMBES",
      "cases": 126,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 8,
      "department": "UCAYALI",
      "cases": 245,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 9,
      "department": "AMAZONAS",
      "cases": 196,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 9,
      "department": "ANCASH",
      "cases": 696,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 9,
      "department": "APURIMAC",
      "cases": 265,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 9,
      "department": "AREQUIPA",
      "cases": 1361,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 9,
      "department": "AYACUCHO",
      "cases": 484,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 9,
      "department": "CAJAMARCA",
      "cases": 357,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 9,
      "department": "CALLAO",
      "cases": 384,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 9,
      "department": "CUSCO",
      "cases": 1018,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 9,
      "department": "HUANCAVELICA",
      "cases": 256,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 9,
      "department": "HUANUCO",
      "cases": 476,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 9,
      "department": "ICA",
      "cases": 563,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 9,
      "department": "JUNIN",
      "cases": 625,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 9,
      "department": "LA LIBERTAD",
      "cases": 773,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 9,
      "department": "LAMBAYEQUE",
      "cases": 345,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 9,
      "department": "LIMA",
      "cases": 3907,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 9,
      "department": "LORETO",
      "cases": 290,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 9,
      "department": "MADRE DE DIOS",
      "cases": 131,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 9,
      "department": "MOQUEGUA",
      "cases": 136,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 9,
      "department": "PASCO",
      "cases": 114,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 9,
      "department": "PIURA",
      "cases": 631,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 9,
      "department": "PUNO",
      "cases": 469,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 9,
      "department": "SAN MARTIN",
      "cases": 614,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 9,
      "department": "TACNA",
      "cases": 260,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 9,
      "department": "TUMBES",
      "cases": 182,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 9,
      "department": "UCAYALI",
      "cases": 222,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 10,
      "department": "AMAZONAS",
      "cases": 239,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 10,
      "department": "ANCASH",
      "cases": 634,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 10,
      "department": "APURIMAC",
      "cases": 297,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 10,
      "department": "AREQUIPA",
      "cases": 1531,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 10,
      "department": "AYACUCHO",
      "cases": 517,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 10,
      "department": "CAJAMARCA",
      "cases": 351,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 10,
      "department": "CALLAO",
      "cases": 381,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 10,
      "department": "CUSCO",
      "cases": 958,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 10,
      "department": "HUANCAVELICA",
      "cases": 222,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 10,
      "department": "HUANUCO",
      "cases": 513,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 10,
      "department": "ICA",
      "cases": 512,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 10,
      "department": "JUNIN",
      "cases": 640,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 10,
      "department": "LA LIBERTAD",
      "cases": 712,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 10,
      "department": "LAMBAYEQUE",
      "cases": 280,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 10,
      "department": "LIMA",
      "cases": 3677,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 10,
      "department": "LORETO",
      "cases": 279,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 10,
      "department": "MADRE DE DIOS",
      "cases": 127,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 10,
      "department": "MOQUEGUA",
      "cases": 150,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 10,
      "department": "PASCO",
      "cases": 139,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 10,
      "department": "PIURA",
      "cases": 605,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 10,
      "department": "PUNO",
      "cases": 473,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 10,
      "department": "SAN MARTIN",
      "cases": 615,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 10,
      "department": "TACNA",
      "cases": 258,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 10,
      "department": "TUMBES",
      "cases": 192,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 10,
      "department": "UCAYALI",
      "cases": 227,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 11,
      "department": "AMAZONAS",
      "cases": 192,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 11,
      "department": "ANCASH",
      "cases": 725,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 11,
      "department": "APURIMAC",
      "cases": 259,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 11,
      "department": "AREQUIPA",
      "cases": 1367,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 11,
      "department": "AYACUCHO",
      "cases": 523,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 11,
      "department": "CAJAMARCA",
      "cases": 330,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 11,
      "department": "CALLAO",
      "cases": 369,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 11,
      "department": "CUSCO",
      "cases": 956,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 11,
      "department": "HUANCAVELICA",
      "cases": 237,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 11,
      "department": "HUANUCO",
      "cases": 453,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 11,
      "department": "ICA",
      "cases": 539,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 11,
      "department": "JUNIN",
      "cases": 563,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 11,
      "department": "LA LIBERTAD",
      "cases": 715,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 11,
      "department": "LAMBAYEQUE",
      "cases": 316,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 11,
      "department": "LIMA",
      "cases": 3710,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 11,
      "department": "LORETO",
      "cases": 251,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 11,
      "department": "MADRE DE DIOS",
      "cases": 96,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 11,
      "department": "MOQUEGUA",
      "cases": 158,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 11,
      "department": "PASCO",
      "cases": 131,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 11,
      "department": "PIURA",
      "cases": 620,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 11,
      "department": "PUNO",
      "cases": 432,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 11,
      "department": "SAN MARTIN",
      "cases": 584,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 11,
      "department": "TACNA",
      "cases": 244,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 11,
      "department": "TUMBES",
      "cases": 167,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 11,
      "department": "UCAYALI",
      "cases": 199,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 12,
      "department": "AMAZONAS",
      "cases": 195,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 12,
      "department": "ANCASH",
      "cases": 588,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 12,
      "department": "APURIMAC",
      "cases": 238,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 12,
      "department": "AREQUIPA",
      "cases": 1186,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 12,
      "department": "AYACUCHO",
      "cases": 545,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 12,
      "department": "CAJAMARCA",
      "cases": 308,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 12,
      "department": "CALLAO",
      "cases": 390,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 12,
      "department": "CUSCO",
      "cases": 836,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 12,
      "department": "HUANCAVELICA",
      "cases": 211,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 12,
      "department": "HUANUCO",
      "cases": 466,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 12,
      "department": "ICA",
      "cases": 472,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 12,
      "department": "JUNIN",
      "cases": 529,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 12,
      "department": "LA LIBERTAD",
      "cases": 596,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 12,
      "department": "LAMBAYEQUE",
      "cases": 258,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 12,
      "department": "LIMA",
      "cases": 3005,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 12,
      "department": "LORETO",
      "cases": 215,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 12,
      "department": "MADRE DE DIOS",
      "cases": 103,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 12,
      "department": "MOQUEGUA",
      "cases": 139,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 12,
      "department": "PASCO",
      "cases": 122,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 12,
      "department": "PIURA",
      "cases": 549,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 12,
      "department": "PUNO",
      "cases": 360,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 12,
      "department": "SAN MARTIN",
      "cases": 501,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 12,
      "department": "TACNA",
      "cases": 238,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 12,
      "department": "TUMBES",
      "cases": 155,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2025,
      "month": 12,
      "department": "UCAYALI",
      "cases": 175,
      "source": "Warmi Ñan / MIMP, microdatos 2025 agregados"
    },
    {
      "year": 2026,
      "month": 1,
      "department": "AMAZONAS",
      "cases": 197,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 1,
      "department": "ANCASH",
      "cases": 633,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 1,
      "department": "APURIMAC",
      "cases": 243,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 1,
      "department": "AREQUIPA",
      "cases": 1292,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 1,
      "department": "AYACUCHO",
      "cases": 456,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 1,
      "department": "CAJAMARCA",
      "cases": 318,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 1,
      "department": "CALLAO",
      "cases": 415,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 1,
      "department": "CUSCO",
      "cases": 898,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 1,
      "department": "HUANCAVELICA",
      "cases": 206,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 1,
      "department": "HUANUCO",
      "cases": 502,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 1,
      "department": "ICA",
      "cases": 575,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 1,
      "department": "JUNIN",
      "cases": 579,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 1,
      "department": "LA LIBERTAD",
      "cases": 656,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 1,
      "department": "LAMBAYEQUE",
      "cases": 340,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 1,
      "department": "LIMA",
      "cases": 3715,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 1,
      "department": "LORETO",
      "cases": 257,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 1,
      "department": "MADRE DE DIOS",
      "cases": 97,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 1,
      "department": "MOQUEGUA",
      "cases": 133,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 1,
      "department": "PASCO",
      "cases": 118,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 1,
      "department": "PIURA",
      "cases": 615,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 1,
      "department": "PUNO",
      "cases": 372,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 1,
      "department": "SAN MARTIN",
      "cases": 502,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 1,
      "department": "TACNA",
      "cases": 265,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 1,
      "department": "TUMBES",
      "cases": 140,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 1,
      "department": "UCAYALI",
      "cases": 162,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 2,
      "department": "AMAZONAS",
      "cases": 179,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 2,
      "department": "ANCASH",
      "cases": 551,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 2,
      "department": "APURIMAC",
      "cases": 241,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 2,
      "department": "AREQUIPA",
      "cases": 1207,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 2,
      "department": "AYACUCHO",
      "cases": 468,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 2,
      "department": "CAJAMARCA",
      "cases": 322,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 2,
      "department": "CALLAO",
      "cases": 432,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 2,
      "department": "CUSCO",
      "cases": 848,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 2,
      "department": "HUANCAVELICA",
      "cases": 181,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 2,
      "department": "HUANUCO",
      "cases": 465,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 2,
      "department": "ICA",
      "cases": 548,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 2,
      "department": "JUNIN",
      "cases": 562,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 2,
      "department": "LA LIBERTAD",
      "cases": 663,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 2,
      "department": "LAMBAYEQUE",
      "cases": 350,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 2,
      "department": "LIMA",
      "cases": 3720,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 2,
      "department": "LORETO",
      "cases": 248,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 2,
      "department": "MADRE DE DIOS",
      "cases": 126,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 2,
      "department": "MOQUEGUA",
      "cases": 137,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 2,
      "department": "PASCO",
      "cases": 107,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 2,
      "department": "PIURA",
      "cases": 623,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 2,
      "department": "PUNO",
      "cases": 368,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 2,
      "department": "SAN MARTIN",
      "cases": 523,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 2,
      "department": "TACNA",
      "cases": 261,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 2,
      "department": "TUMBES",
      "cases": 178,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 2,
      "department": "UCAYALI",
      "cases": 214,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 3,
      "department": "AMAZONAS",
      "cases": 228,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 3,
      "department": "ANCASH",
      "cases": 701,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 3,
      "department": "APURIMAC",
      "cases": 257,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 3,
      "department": "AREQUIPA",
      "cases": 1408,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 3,
      "department": "AYACUCHO",
      "cases": 513,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 3,
      "department": "CAJAMARCA",
      "cases": 387,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 3,
      "department": "CALLAO",
      "cases": 450,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 3,
      "department": "CUSCO",
      "cases": 936,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 3,
      "department": "HUANCAVELICA",
      "cases": 198,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 3,
      "department": "HUANUCO",
      "cases": 517,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 3,
      "department": "ICA",
      "cases": 578,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 3,
      "department": "JUNIN",
      "cases": 572,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 3,
      "department": "LA LIBERTAD",
      "cases": 753,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 3,
      "department": "LAMBAYEQUE",
      "cases": 379,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 3,
      "department": "LIMA",
      "cases": 4296,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 3,
      "department": "LORETO",
      "cases": 286,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 3,
      "department": "MADRE DE DIOS",
      "cases": 149,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 3,
      "department": "MOQUEGUA",
      "cases": 161,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 3,
      "department": "PASCO",
      "cases": 109,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 3,
      "department": "PIURA",
      "cases": 670,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 3,
      "department": "PUNO",
      "cases": 415,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 3,
      "department": "SAN MARTIN",
      "cases": 599,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 3,
      "department": "TACNA",
      "cases": 287,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 3,
      "department": "TUMBES",
      "cases": 177,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 3,
      "department": "UCAYALI",
      "cases": 231,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 4,
      "department": "AMAZONAS",
      "cases": 210,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 4,
      "department": "ANCASH",
      "cases": 676,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 4,
      "department": "APURIMAC",
      "cases": 258,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 4,
      "department": "AREQUIPA",
      "cases": 1472,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 4,
      "department": "AYACUCHO",
      "cases": 557,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 4,
      "department": "CAJAMARCA",
      "cases": 391,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 4,
      "department": "CALLAO",
      "cases": 414,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 4,
      "department": "CUSCO",
      "cases": 942,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 4,
      "department": "HUANCAVELICA",
      "cases": 208,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 4,
      "department": "HUANUCO",
      "cases": 483,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 4,
      "department": "ICA",
      "cases": 581,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 4,
      "department": "JUNIN",
      "cases": 584,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 4,
      "department": "LA LIBERTAD",
      "cases": 735,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 4,
      "department": "LAMBAYEQUE",
      "cases": 386,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 4,
      "department": "LIMA",
      "cases": 4227,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 4,
      "department": "LORETO",
      "cases": 245,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 4,
      "department": "MADRE DE DIOS",
      "cases": 136,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 4,
      "department": "MOQUEGUA",
      "cases": 133,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 4,
      "department": "PASCO",
      "cases": 131,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 4,
      "department": "PIURA",
      "cases": 672,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 4,
      "department": "PUNO",
      "cases": 389,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 4,
      "department": "SAN MARTIN",
      "cases": 619,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 4,
      "department": "TACNA",
      "cases": 276,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 4,
      "department": "TUMBES",
      "cases": 180,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 4,
      "department": "UCAYALI",
      "cases": 215,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 5,
      "department": "AMAZONAS",
      "cases": 227,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 5,
      "department": "ANCASH",
      "cases": 723,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 5,
      "department": "APURIMAC",
      "cases": 235,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 5,
      "department": "AREQUIPA",
      "cases": 1383,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 5,
      "department": "AYACUCHO",
      "cases": 523,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 5,
      "department": "CAJAMARCA",
      "cases": 428,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 5,
      "department": "CALLAO",
      "cases": 477,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 5,
      "department": "CUSCO",
      "cases": 969,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 5,
      "department": "HUANCAVELICA",
      "cases": 200,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 5,
      "department": "HUANUCO",
      "cases": 460,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 5,
      "department": "ICA",
      "cases": 597,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 5,
      "department": "JUNIN",
      "cases": 593,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 5,
      "department": "LA LIBERTAD",
      "cases": 833,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 5,
      "department": "LAMBAYEQUE",
      "cases": 413,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 5,
      "department": "LIMA",
      "cases": 4208,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 5,
      "department": "LORETO",
      "cases": 260,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 5,
      "department": "MADRE DE DIOS",
      "cases": 140,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 5,
      "department": "MOQUEGUA",
      "cases": 141,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 5,
      "department": "PASCO",
      "cases": 131,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 5,
      "department": "PIURA",
      "cases": 631,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 5,
      "department": "PUNO",
      "cases": 428,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 5,
      "department": "SAN MARTIN",
      "cases": 562,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 5,
      "department": "TACNA",
      "cases": 308,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 5,
      "department": "TUMBES",
      "cases": 201,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 5,
      "department": "UCAYALI",
      "cases": 288,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 6,
      "department": "AMAZONAS",
      "cases": 270,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 6,
      "department": "ANCASH",
      "cases": 730,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 6,
      "department": "APURIMAC",
      "cases": 230,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 6,
      "department": "AREQUIPA",
      "cases": 1469,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 6,
      "department": "AYACUCHO",
      "cases": 541,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 6,
      "department": "CAJAMARCA",
      "cases": 404,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 6,
      "department": "CALLAO",
      "cases": 470,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 6,
      "department": "CUSCO",
      "cases": 1004,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 6,
      "department": "HUANCAVELICA",
      "cases": 189,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 6,
      "department": "HUANUCO",
      "cases": 478,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 6,
      "department": "ICA",
      "cases": 590,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 6,
      "department": "JUNIN",
      "cases": 654,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 6,
      "department": "LA LIBERTAD",
      "cases": 883,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 6,
      "department": "LAMBAYEQUE",
      "cases": 414,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 6,
      "department": "LIMA",
      "cases": 4502,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 6,
      "department": "LORETO",
      "cases": 281,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 6,
      "department": "MADRE DE DIOS",
      "cases": 125,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 6,
      "department": "MOQUEGUA",
      "cases": 166,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 6,
      "department": "PASCO",
      "cases": 122,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 6,
      "department": "PIURA",
      "cases": 698,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 6,
      "department": "PUNO",
      "cases": 464,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 6,
      "department": "SAN MARTIN",
      "cases": 583,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 6,
      "department": "TACNA",
      "cases": 280,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 6,
      "department": "TUMBES",
      "cases": 183,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 6,
      "department": "UCAYALI",
      "cases": 215,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 7,
      "department": "AMAZONAS",
      "cases": 235,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 7,
      "department": "ANCASH",
      "cases": 699,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 7,
      "department": "APURIMAC",
      "cases": 275,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 7,
      "department": "AREQUIPA",
      "cases": 1398,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 7,
      "department": "AYACUCHO",
      "cases": 540,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 7,
      "department": "CAJAMARCA",
      "cases": 423,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 7,
      "department": "CALLAO",
      "cases": 448,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 7,
      "department": "CUSCO",
      "cases": 959,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 7,
      "department": "HUANCAVELICA",
      "cases": 217,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 7,
      "department": "HUANUCO",
      "cases": 492,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 7,
      "department": "ICA",
      "cases": 557,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 7,
      "department": "JUNIN",
      "cases": 622,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 7,
      "department": "LA LIBERTAD",
      "cases": 858,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 7,
      "department": "LAMBAYEQUE",
      "cases": 413,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 7,
      "department": "LIMA",
      "cases": 4277,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 7,
      "department": "LORETO",
      "cases": 304,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 7,
      "department": "MADRE DE DIOS",
      "cases": 118,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 7,
      "department": "MOQUEGUA",
      "cases": 174,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 7,
      "department": "PASCO",
      "cases": 130,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 7,
      "department": "PIURA",
      "cases": 669,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 7,
      "department": "PUNO",
      "cases": 409,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 7,
      "department": "SAN MARTIN",
      "cases": 533,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 7,
      "department": "TACNA",
      "cases": 254,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 7,
      "department": "TUMBES",
      "cases": 180,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 7,
      "department": "UCAYALI",
      "cases": 291,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 8,
      "department": "AMAZONAS",
      "cases": 227,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 8,
      "department": "ANCASH",
      "cases": 676,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 8,
      "department": "APURIMAC",
      "cases": 243,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 8,
      "department": "AREQUIPA",
      "cases": 1494,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 8,
      "department": "AYACUCHO",
      "cases": 572,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 8,
      "department": "CAJAMARCA",
      "cases": 400,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 8,
      "department": "CALLAO",
      "cases": 486,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 8,
      "department": "CUSCO",
      "cases": 975,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 8,
      "department": "HUANCAVELICA",
      "cases": 204,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 8,
      "department": "HUANUCO",
      "cases": 505,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 8,
      "department": "ICA",
      "cases": 520,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 8,
      "department": "JUNIN",
      "cases": 582,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 8,
      "department": "LA LIBERTAD",
      "cases": 994,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 8,
      "department": "LAMBAYEQUE",
      "cases": 386,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 8,
      "department": "LIMA",
      "cases": 4425,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 8,
      "department": "LORETO",
      "cases": 328,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 8,
      "department": "MADRE DE DIOS",
      "cases": 129,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 8,
      "department": "MOQUEGUA",
      "cases": 139,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 8,
      "department": "PASCO",
      "cases": 130,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 8,
      "department": "PIURA",
      "cases": 709,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 8,
      "department": "PUNO",
      "cases": 404,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 8,
      "department": "SAN MARTIN",
      "cases": 612,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 8,
      "department": "TACNA",
      "cases": 247,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 8,
      "department": "TUMBES",
      "cases": 178,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 8,
      "department": "UCAYALI",
      "cases": 247,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 9,
      "department": "AMAZONAS",
      "cases": 248,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 9,
      "department": "ANCASH",
      "cases": 701,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 9,
      "department": "APURIMAC",
      "cases": 268,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 9,
      "department": "AREQUIPA",
      "cases": 1540,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 9,
      "department": "AYACUCHO",
      "cases": 598,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 9,
      "department": "CAJAMARCA",
      "cases": 418,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 9,
      "department": "CALLAO",
      "cases": 529,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 9,
      "department": "CUSCO",
      "cases": 1037,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 9,
      "department": "HUANCAVELICA",
      "cases": 219,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 9,
      "department": "HUANUCO",
      "cases": 511,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 9,
      "department": "ICA",
      "cases": 565,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 9,
      "department": "JUNIN",
      "cases": 578,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 9,
      "department": "LA LIBERTAD",
      "cases": 994,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 9,
      "department": "LAMBAYEQUE",
      "cases": 458,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 9,
      "department": "LIMA",
      "cases": 4665,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 9,
      "department": "LORETO",
      "cases": 314,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 9,
      "department": "MADRE DE DIOS",
      "cases": 122,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 9,
      "department": "MOQUEGUA",
      "cases": 161,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 9,
      "department": "PASCO",
      "cases": 147,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 9,
      "department": "PIURA",
      "cases": 633,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 9,
      "department": "PUNO",
      "cases": 435,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 9,
      "department": "SAN MARTIN",
      "cases": 609,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 9,
      "department": "TACNA",
      "cases": 233,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 9,
      "department": "TUMBES",
      "cases": 161,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 9,
      "department": "UCAYALI",
      "cases": 284,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 10,
      "department": "AMAZONAS",
      "cases": 269,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 10,
      "department": "ANCASH",
      "cases": 704,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 10,
      "department": "APURIMAC",
      "cases": 283,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 10,
      "department": "AREQUIPA",
      "cases": 1529,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 10,
      "department": "AYACUCHO",
      "cases": 571,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 10,
      "department": "CAJAMARCA",
      "cases": 423,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 10,
      "department": "CALLAO",
      "cases": 488,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 10,
      "department": "CUSCO",
      "cases": 962,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 10,
      "department": "HUANCAVELICA",
      "cases": 237,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 10,
      "department": "HUANUCO",
      "cases": 530,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 10,
      "department": "ICA",
      "cases": 588,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 10,
      "department": "JUNIN",
      "cases": 587,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 10,
      "department": "LA LIBERTAD",
      "cases": 1049,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 10,
      "department": "LAMBAYEQUE",
      "cases": 417,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 10,
      "department": "LIMA",
      "cases": 4708,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 10,
      "department": "LORETO",
      "cases": 256,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 10,
      "department": "MADRE DE DIOS",
      "cases": 98,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 10,
      "department": "MOQUEGUA",
      "cases": 138,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 10,
      "department": "PASCO",
      "cases": 133,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 10,
      "department": "PIURA",
      "cases": 626,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 10,
      "department": "PUNO",
      "cases": 397,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 10,
      "department": "SAN MARTIN",
      "cases": 608,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 10,
      "department": "TACNA",
      "cases": 283,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 10,
      "department": "TUMBES",
      "cases": 186,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    },
    {
      "year": 2026,
      "month": 10,
      "department": "UCAYALI",
      "cases": 256,
      "source": "Warmi Ñan / MIMP, cuadro 2.7, preliminar"
    }
  ]
};
