"""Calcula el contraste WCAG de las combinaciones principales del dashboard."""

from __future__ import annotations

import argparse
import json
from pathlib import Path


DEFAULT_OUTPUT = Path(__file__).with_name("contrast_audit.json")
TARGET = 4.5
COLOR_PAIRS = {
    "texto sobre fondo": ("#162033", "#f7f8fc"),
    "texto sobre superficie": ("#162033", "#ffffff"),
    "texto secundario sobre superficie": ("#4c596d", "#ffffff"),
    "botón principal": ("#ffffff", "#8b1e5a"),
    "botón principal hover": ("#ffffff", "#6f1547"),
    "encabezado histórico": ("#ffffff", "#314b8c"),
    "encabezado de pronóstico": ("#ffffff", "#54275e"),
    "indicador de capacidad": ("#ffffff", "#006b72"),
    "variación positiva": ("#a12b3a", "#ffffff"),
    "etiqueta simulada": ("#764300", "#fff1d6"),
    "etiqueta real": ("#20376f", "#e8edf8"),
    "etiqueta pronóstico": ("#54275e", "#f1e8f4"),
    "etiqueta contextual": ("#424b5c", "#eceff4"),
}


def normalize(hex_color: str) -> str:
    value = hex_color.removeprefix("#")
    if len(value) == 3:
        value = "".join(character * 2 for character in value)
    if len(value) != 6:
        raise ValueError(f"Color hexadecimal inválido: {hex_color}")
    return value


def luminance(hex_color: str) -> float:
    value = normalize(hex_color)
    channels = [int(value[index:index + 2], 16) / 255 for index in (0, 2, 4)]
    linear = [
        channel / 12.92
        if channel <= 0.04045
        else ((channel + 0.055) / 1.055) ** 2.4
        for channel in channels
    ]
    return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2]


def contrast(foreground: str, background: str) -> float:
    lighter, darker = sorted(
        (luminance(foreground), luminance(background)), reverse=True
    )
    return (lighter + 0.05) / (darker + 0.05)


def audit() -> dict[str, object]:
    checks = [
        {
            "use": use,
            "foreground": foreground,
            "background": background,
            "ratio": round(contrast(foreground, background), 2),
            "target": TARGET,
            "passes_aa_normal_text": contrast(foreground, background) >= TARGET,
        }
        for use, (foreground, background) in COLOR_PAIRS.items()
    ]
    return {
        "standard": "WCAG 2.x AA para texto normal",
        "checks": checks,
        "passed": all(item["passes_aa_normal_text"] for item in checks),
        "minimum_ratio": min(item["ratio"] for item in checks),
        "limitations": [
            "Evalúa combinaciones declaradas; no sustituye la inspección de estados, degradados o superposiciones en navegador.",
            "El tamaño, peso y antialiasing final deben confirmarse visualmente.",
        ],
    }


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=DEFAULT_OUTPUT)
    args = parser.parse_args()
    result = audit()
    if not result["passed"]:
        raise SystemExit(json.dumps(result, ensure_ascii=False, indent=2))
    args.output.write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
