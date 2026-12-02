from __future__ import annotations

import csv
import hashlib
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "originales" / "MANIFIESTO_SHA256.csv"
EXCLUDED_PARTS = {".git", ".venv", "__pycache__"}


def is_deliverable(path: Path) -> bool:
    relative = path.relative_to(ROOT)
    if EXCLUDED_PARTS.intersection(relative.parts):
        return False
    return relative.parts[:2] not in {
        ("analysis", "processed"),
        ("analysis", "models"),
        ("source", "raw"),
    } or relative.as_posix() == "source/raw/README.md"


def digest(path: Path) -> str:
    sha = hashlib.sha256()
    with path.open("rb") as handle:
        for block in iter(lambda: handle.read(1024 * 1024), b""):
            sha.update(block)
    return sha.hexdigest()


def main() -> None:
    paths = [
        path
        for path in ROOT.rglob("*")
        if path.is_file()
        and path != OUTPUT
        and is_deliverable(path)
    ]
    with OUTPUT.open("w", encoding="utf-8-sig", newline="") as handle:
        writer = csv.writer(handle, lineterminator="\n")
        writer.writerow(("ruta", "bytes", "sha256"))
        for path in sorted(paths, key=lambda item: item.relative_to(ROOT).as_posix().casefold()):
            writer.writerow(
                (
                    path.relative_to(ROOT).as_posix(),
                    path.stat().st_size,
                    digest(path),
                )
            )
    print(f"Manifiesto actualizado: {OUTPUT}")


if __name__ == "__main__":
    main()

