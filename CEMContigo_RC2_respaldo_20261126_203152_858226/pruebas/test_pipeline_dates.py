from __future__ import annotations

import unittest
from pathlib import Path

import pandas as pd

from preparacion.pipeline_completo_referencia import parse_entry_dates


EXPECTED_MONTHLY_TOTALS = {
    1: 14_723,
    2: 13_616,
    3: 14_691,
    4: 14_546,
    5: 14_156,
    6: 14_401,
    7: 13_785,
    8: 13_818,
    9: 14_755,
    10: 14_529,
    11: 14_136,
    12: 12_380,
}


class EntryDateParsingTests(unittest.TestCase):
    def test_month_day_year_is_parsed_explicitly(self) -> None:
        values = pd.Series(["1/2/2025", "1/13/2025", "12/31/2025"])
        parsed = parse_entry_dates(values)
        self.assertEqual(
            [value.strftime("%Y-%m-%d") for value in parsed],
            ["2025-01-02", "2025-01-13", "2025-12-31"],
        )

    def test_invalid_or_ambiguous_variants_are_not_silently_reinterpreted(self) -> None:
        values = pd.Series(["31/12/2025", "2025-12-31", "not-a-date"])
        self.assertEqual(int(parse_entry_dates(values).isna().sum()), 3)

    def test_full_2025_source_has_expected_dates_and_monthly_totals(self) -> None:
        raw_dir = Path(__file__).resolve().parents[1] / "DataLake"
        path = raw_dir / "BD Registro de Casos - Año 2025 SDP.csv"
        frame = pd.read_csv(path, usecols=["FECHA_INGRESO"], dtype="string")
        parsed = parse_entry_dates(frame["FECHA_INGRESO"])

        self.assertEqual(len(frame), 169_536)
        self.assertEqual(int(parsed.isna().sum()), 0)
        self.assertEqual(set(parsed.dt.year.unique()), {2025})
        self.assertEqual(parsed.dt.month.value_counts().sort_index().to_dict(), EXPECTED_MONTHLY_TOTALS)

        legacy = pd.to_datetime(frame["FECHA_INGRESO"], dayfirst=True, errors="coerce")
        self.assertEqual(int(legacy.isna().sum()), 100_371)


if __name__ == "__main__":
    unittest.main()
