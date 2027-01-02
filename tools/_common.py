"""Utilitas stdlib bersama untuk seluruh skrip di AveniaSTD/tools/."""
from __future__ import annotations

import hashlib
import json
import math
import os
import tempfile
from pathlib import Path
from typing import Any


def sha256_file(path: str | Path) -> str:
    """Hitung SHA-256 berkas secara bertahap (potongan 1 MiB)."""
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for blok in iter(lambda: f.read(1 << 20), b""):
            h.update(blok)
    return h.hexdigest()


def atomic_write_bytes(path: str | Path, data: bytes) -> None:
    """Tulis bytes secara atomik (temp di direktori sama + fsync + replace)."""
    target = Path(path)
    target.parent.mkdir(parents=True, exist_ok=True)
    tmp_path: Path | None = None
    try:
        with tempfile.NamedTemporaryFile(
            mode="wb",
            dir=target.parent,
            prefix=f".{target.name}.",
            suffix=".tmp",
            delete=False,
        ) as f:
            tmp_path = Path(f.name)
            f.write(data)
            f.flush()
            os.fsync(f.fileno())
        os.replace(tmp_path, target)
    except Exception:
        if tmp_path is not None:
            try:
                tmp_path.unlink(missing_ok=True)
            except OSError:
                pass
        raise


def atomic_write_text(path: str | Path, text: str) -> None:
    """Tulis teks UTF-8 secara atomik."""
    atomic_write_bytes(path, text.encode("utf-8"))


def atomic_write_json(path: str | Path, obj: Any) -> None:
    """Tulis JSON UTF-8 rapi (indent=2, newline akhir) secara atomik."""
    atomic_write_text(path, json.dumps(obj, indent=2, ensure_ascii=False) + "\n")


def is_strict_int(v: Any) -> bool:
    """True hanya untuk int murni (menolak bool)."""
    return type(v) is int


def is_strict_num(v: Any) -> bool:
    """True hanya untuk int/float finit (menolak bool, NaN, Inf)."""
    return type(v) in (int, float) and math.isfinite(v)


def non_empty_str(v: Any) -> bool:
    """True hanya untuk str yang tidak kosong sesudah strip."""
    return isinstance(v, str) and bool(v.strip())


def safe_resolve_under(base_dir: str | Path, rel_path: Any) -> Path:
    """Resolve jalur relatif di bawah base_dir; tolak absolut dan traversal."""
    if not non_empty_str(rel_path):
        raise ValueError("path kosong atau bukan string")
    raw = Path(rel_path)
    if raw.is_absolute():
        raise ValueError(f"path absolut tidak diizinkan: {rel_path!r}")
    base = Path(base_dir).resolve()
    resolved = (base / raw).resolve()
    if not resolved.is_relative_to(base):
        raise ValueError(f"path keluar dari direktori induk: {rel_path!r}")
    return resolved


def is_publish_path(path: str | Path) -> bool:
    """True bila path berada di dalam folder immutable 05_publish."""
    return "05_publish" in Path(path).resolve().parts


class Report:
    """Penampung hasil pemeriksaan LULUS / GAGAL / TIDAK BISA DIPERIKSA."""

    def __init__(self) -> None:
        self.entries: list[tuple[str, str, str]] = []

    def catat(self, status: str, kode: str, pesan: str) -> None:
        self.entries.append((status, kode, pesan))

    def lulus(self, kode: str, pesan: str) -> None:
        self.catat("LULUS", kode, pesan)

    def gagal(self, kode: str, pesan: str) -> None:
        self.catat("GAGAL", kode, pesan)

    def takbisa(self, kode: str, pesan: str) -> None:
        self.catat("TIDAK BISA DIPERIKSA", kode, pesan)

    @property
    def n_gagal(self) -> int:
        return sum(1 for s, _, _ in self.entries if s == "GAGAL")

    @property
    def n_takbisa(self) -> int:
        return sum(1 for s, _, _ in self.entries if s == "TIDAK BISA DIPERIKSA")

    def exit_code(self, strict: bool = False) -> int:
        if self.n_gagal > 0:
            return 1
        if strict and self.n_takbisa > 0:
            return 1
        return 0

    def overall_status(self, strict: bool = False) -> str:
        if self.n_gagal > 0:
            return "GAGAL"
        if self.n_takbisa > 0:
            return "GAGAL" if strict else "TIDAK BISA DIPERIKSA"
        return "LULUS"

    def format_lines(self, summary_label: str) -> list[str]:
        lines = [f"{status} {kode}: {pesan}" for status, kode, pesan in self.entries]
        extra = f", {self.n_takbisa} TIDAK BISA DIPERIKSA" if self.n_takbisa else ""
        lines.append(
            f"--- {len(self.entries)} {summary_label}, {self.n_gagal} GAGAL{extra}"
        )
        return lines

    def to_dict(self, strict: bool = False) -> dict[str, Any]:
        return {
            "status": self.overall_status(strict=strict),
            "total": len(self.entries),
            "gagal": self.n_gagal,
            "tidak_bisa_diperiksa": self.n_takbisa,
            "checks": [
                {"status": s, "kode": k, "pesan": p} for s, k, p in self.entries
            ],
        }
