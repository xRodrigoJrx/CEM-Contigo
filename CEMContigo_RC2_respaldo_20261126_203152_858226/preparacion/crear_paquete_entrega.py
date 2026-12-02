"""Crea y verifica un ZIP de entrega a partir del manifiesto SHA-256."""

from __future__ import annotations

import argparse
import csv
import hashlib
import json
import zipfile
from pathlib import Path, PurePosixPath


ROOT = Path(__file__).resolve().parents[1]
MANIFEST = ROOT / "originales" / "MANIFIESTO_SHA256.csv"
ARCHIVE_ROOT = "CEMContigo_RC2"
DEFAULT_OUTPUT = ROOT.parents[1] / "CEMContigo_Grupo8_RC2_COMPLETO.zip"
REQUIRED_DATALAKE = {
    "2.1.1 BdD_CEM_Casos_9.csv",
    "4.1.1.xlsx",
    "BD Registro de Casos - Año 2025 SDP.csv",
    "DATASET_Viol_Cont_Muj_Ene 2018 a Jul 2026.csv",
    "UBIGEO 2022_1891 distritos (1).xlsx",
    "proy_03_4.xlsx",
}


def digest_bytes(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def digest_file(path: Path) -> str:
    sha = hashlib.sha256()
    with path.open("rb") as handle:
        for block in iter(lambda: handle.read(1024 * 1024), b""):
            sha.update(block)
    return sha.hexdigest()


def load_and_validate_manifest() -> list[dict[str, str]]:
    with MANIFEST.open(encoding="utf-8-sig", newline="") as handle:
        rows = list(csv.DictReader(handle))
    if not rows:
        raise ValueError("El manifiesto está vacío")

    seen: set[str] = set()
    for row in rows:
        relative = row["ruta"]
        pure = PurePosixPath(relative)
        if pure.is_absolute() or ".." in pure.parts or relative in seen:
            raise ValueError(f"Ruta inválida o duplicada en el manifiesto: {relative}")
        if (
            ".git" in pure.parts
            or pure.parts[:2] in {("analysis", "processed"), ("analysis", "models")}
            or (pure.parts[:2] == ("source", "raw") and relative != "source/raw/README.md")
        ):
            raise ValueError(f"Archivo no publicable registrado en el manifiesto: {relative}")
        seen.add(relative)
        path = ROOT / pure
        if not path.is_file():
            raise FileNotFoundError(f"Falta el archivo registrado: {relative}")
        if path.stat().st_size != int(row["bytes"]):
            raise ValueError(f"Tamaño distinto al manifiesto: {relative}")
        if digest_file(path) != row["sha256"]:
            raise ValueError(f"SHA-256 distinto al manifiesto: {relative}")
    datalake_names = {
        PurePosixPath(row["ruta"]).name
        for row in rows
        if PurePosixPath(row["ruta"]).parts[:1] == ("DataLake",)
    }
    missing_datalake = REQUIRED_DATALAKE - datalake_names
    if missing_datalake:
        raise ValueError(f"Faltan fuentes obligatorias del DataLake: {sorted(missing_datalake)}")
    return rows


def create_archive(
    output: Path,
    rows: list[dict[str, str]],
    compression_level: int,
) -> None:
    output.parent.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(
        output,
        "w",
        compression=zipfile.ZIP_DEFLATED,
        compresslevel=compression_level,
    ) as archive:
        for row in rows:
            relative = row["ruta"]
            archive.write(ROOT / relative, f"{ARCHIVE_ROOT}/{relative}")
        archive.write(
            MANIFEST,
            f"{ARCHIVE_ROOT}/{MANIFEST.relative_to(ROOT).as_posix()}",
        )


def verify_archive(output: Path, rows: list[dict[str, str]]) -> None:
    manifest_relative = MANIFEST.relative_to(ROOT).as_posix()
    expected = {
        f"{ARCHIVE_ROOT}/{row['ruta']}" for row in rows
    } | {f"{ARCHIVE_ROOT}/{manifest_relative}"}
    with zipfile.ZipFile(output) as archive:
        names = set(archive.namelist())
        if names != expected:
            missing = sorted(expected - names)
            unexpected = sorted(names - expected)
            raise ValueError(f"Contenido ZIP distinto. Faltan={missing}; sobran={unexpected}")
        damaged = archive.testzip()
        if damaged:
            raise ValueError(f"Entrada ZIP dañada: {damaged}")
        for row in rows:
            name = f"{ARCHIVE_ROOT}/{row['ruta']}"
            if digest_bytes(archive.read(name)) != row["sha256"]:
                raise ValueError(f"SHA-256 interno distinto: {row['ruta']}")


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=DEFAULT_OUTPUT)
    parser.add_argument("--compression-level", type=int, choices=range(10), default=9)
    args = parser.parse_args()
    output = args.output.resolve()
    if output == ROOT or ROOT in output.parents:
        raise SystemExit("El ZIP debe crearse fuera de la raíz del proyecto")

    rows = load_and_validate_manifest()
    create_archive(output, rows, args.compression_level)
    verify_archive(output, rows)
    result = {
        "archive": str(output),
        "files": len(rows) + 1,
        "bytes": output.stat().st_size,
        "sha256": digest_file(output),
        "compression_level": args.compression_level,
        "manifest_validated": True,
        "archive_validated": True,
        "private_internal_package": True,
        "microdata_included": True,
        "datalake_files": len(REQUIRED_DATALAKE),
    }
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
