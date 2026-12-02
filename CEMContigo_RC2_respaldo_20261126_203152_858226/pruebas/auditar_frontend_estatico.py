"""Auditoría estructural del HTML que no sustituye una prueba visual en navegador."""

from __future__ import annotations

import argparse
import json
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse


ROOT = Path(__file__).resolve().parents[1]
APP = ROOT / "aplicacion"
HTML_PATH = APP / "index.html"
DEFAULT_OUTPUT = Path(__file__).with_name("frontend_static_audit.json")


class StructureParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.ids: list[str] = []
        self.tag_counts: Counter[str] = Counter()
        self.document_language = ""
        self.skip_targets: list[str] = []
        self.label_for: set[str] = set()
        self.controls: list[dict[str, object]] = []
        self.local_references: list[str] = []
        self.remote_runtime_references: list[str] = []
        self.navigation_targets: list[str] = []
        self.jump_targets: list[str] = []
        self.scripts: list[str] = []
        self._label_depth = 0
        self._button_stack: list[dict[str, object]] = []
        self.buttons: list[dict[str, object]] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        values = {key: value or "" for key, value in attrs}
        self.tag_counts[tag] += 1
        if tag == "html":
            self.document_language = values.get("lang", "")
        if tag == "a" and "skip-link" in values.get("class", "").split():
            target = values.get("href", "")
            if target.startswith("#"):
                self.skip_targets.append(target[1:])
        if values.get("id"):
            self.ids.append(values["id"])
        if tag == "label":
            self._label_depth += 1
            if values.get("for"):
                self.label_for.add(values["for"])
        if tag in {"input", "select", "textarea"} and values.get("type") != "hidden":
            self.controls.append(
                {
                    "tag": tag,
                    "id": values.get("id"),
                    "nested_label": self._label_depth > 0,
                    "aria_label": values.get("aria-label") or values.get("aria-labelledby"),
                }
            )
        if tag == "button":
            self._button_stack.append(
                {
                    "text": "",
                    "aria_label": values.get("aria-label") or values.get("aria-labelledby"),
                }
            )
        if values.get("data-view"):
            self.navigation_targets.append(values["data-view"])
        if values.get("data-jump"):
            self.jump_targets.append(values["data-jump"])

        reference = ""
        if tag == "script" and values.get("src"):
            reference = values["src"]
            self.scripts.append(reference)
        elif tag == "link" and values.get("href"):
            reference = values["href"]
        if reference:
            parsed = urlparse(reference)
            if parsed.scheme in {"http", "https"} or reference.startswith("//"):
                self.remote_runtime_references.append(reference)
            elif not parsed.scheme and not reference.startswith("#"):
                self.local_references.append(reference)

    def handle_endtag(self, tag: str) -> None:
        if tag == "label" and self._label_depth:
            self._label_depth -= 1
        if tag == "button" and self._button_stack:
            self.buttons.append(self._button_stack.pop())

    def handle_data(self, data: str) -> None:
        if self._button_stack:
            self._button_stack[-1]["text"] = str(self._button_stack[-1]["text"]) + data


def audit() -> dict[str, object]:
    parser = StructureParser()
    parser.feed(HTML_PATH.read_text(encoding="utf-8"))
    duplicates = sorted(key for key, count in Counter(parser.ids).items() if count > 1)
    unlabeled_controls = [
        control
        for control in parser.controls
        if not control["nested_label"]
        and not control["aria_label"]
        and control["id"] not in parser.label_for
    ]
    unnamed_buttons = [
        button for button in parser.buttons
        if not str(button["text"]).strip() and not button["aria_label"]
    ]
    missing_references = sorted(
        reference for reference in parser.local_references
        if not (APP / reference.split("?", 1)[0]).is_file()
    )
    ids = set(parser.ids)
    missing_skip_targets = sorted(set(parser.skip_targets) - ids)
    missing_targets = sorted(
        (set(parser.navigation_targets) | set(parser.jump_targets)) - ids
    )
    expected_script_order = [
        "peru_departamentos.js",
        "datos.js",
        "consultor.js",
        "app.js",
    ]
    result = {
        "html": HTML_PATH.relative_to(ROOT).as_posix(),
        "document_language": parser.document_language,
        "landmarks": {
            "main": parser.tag_counts["main"],
            "nav": parser.tag_counts["nav"],
            "h1": parser.tag_counts["h1"],
        },
        "skip_targets": parser.skip_targets,
        "missing_skip_targets": missing_skip_targets,
        "ids": len(parser.ids),
        "duplicate_ids": duplicates,
        "controls": len(parser.controls),
        "unlabeled_controls": unlabeled_controls,
        "buttons": len(parser.buttons),
        "unnamed_buttons": unnamed_buttons,
        "remote_runtime_references": parser.remote_runtime_references,
        "missing_local_references": missing_references,
        "missing_navigation_targets": missing_targets,
        "scripts": parser.scripts,
        "script_order_matches": parser.scripts == expected_script_order,
        "limitations": [
            "No evalúa diseño visual, contraste calculado, consola, descargas ni comportamiento responsive.",
            "Debe complementarse con una prueba en navegador cuando el entorno la permita.",
        ],
    }
    return result


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=DEFAULT_OUTPUT)
    args = parser.parse_args()
    result = audit()
    blockers = [
        result["duplicate_ids"],
        result["unlabeled_controls"],
        result["unnamed_buttons"],
        result["remote_runtime_references"],
        result["missing_local_references"],
        result["missing_navigation_targets"],
        result["missing_skip_targets"],
    ]
    semantic_blocker = (
        result["document_language"] != "es"
        or result["landmarks"] != {"main": 1, "nav": 1, "h1": 1}
        or not result["skip_targets"]
    )
    if any(blockers) or semantic_blocker or not result["script_order_matches"]:
        raise SystemExit(json.dumps(result, ensure_ascii=False, indent=2))
    args.output.write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
