#!/usr/bin/env python3
"""Gerbang cek versi sebelum render (keputusan Adryan 31 Des 2026,
satu mesin HyperFrames 1 Jan 2027).

Melaporkan versi terpasang lawan terbaru. Hanya melapor: tidak pernah
memperbarui, memasang, atau mengganti pin (tidak pernah memakai npx --yes).
Keputusan update milik pengguna; update terjadwal tengah malam tetap berlaku.

Yang diperiksa:
- HyperFrames (prefix deterministik/lokal/global) lawan rilis npm terbaru & pin
- skill yang dipakai episode itu lawan commit terbaru repo
- 5 modul skill resmi GSAP (skills/_bersama/gsap-*/SUMBER.md) lawan upstream
- Node, ffmpeg, Chromium lawan batas minimum HyperFrames & rilis stabil terbaru

Pakai:
  python3 tools/cek-versi.py --format format-2 --brief 00_plan/brief.json
  python3 tools/cek-versi.py --format format-5 --engine hyperframes \
      --brief 00_plan/brief.json [--skill skills/_bersama/katalog-transisi/SKILL.md ...]
  python3 tools/cek-versi.py ... --json [--write-brief] [--write-manifest manifest.json]
  python3 tools/cek-versi.py --self-test

Kode keluar: 0 tidak ada masalah (SAMA atau hanya TIDAK DIKETAHUI tanpa --strict),
1 ada TERTINGGAL / DI BAWAH MINIMUM / TIDAK TERPASANG (atau TIDAK DIKETAHUI bila --strict),
2 masukan tidak terbaca.
"""
from __future__ import annotations

import argparse
import json
import os
import re
import shutil
import subprocess
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path
from typing import Any

_TOOLS_DIR = str(Path(__file__).resolve().parent)
if _TOOLS_DIR not in sys.path:
    sys.path.insert(0, _TOOLS_DIR)
import _common

ROOT = Path(__file__).resolve().parent.parent
UA = "avenia-cek-versi"

# Batas minimum HyperFrames (sama dengan tools/setup-hyperframes.sh)
MIN = {"node": (22, 19, 0), "ffmpeg": (5, 0, 0), "chromium": (120, 0, 0)}
CHROME_FOR_TESTING_URL = (
    "https://googlechromelabs.github.io/chrome-for-testing/last-known-good-versions.json"
)
# Skill yang dipakai tiap format bila --skill tidak diberikan
FORMAT_SKILL = {
    "format-1": ["styles/format-1/skills/animasi-karakter-bergerak/SKILL.md"],
    "format-2": ["styles/format-2/skills/poster-editorial-kinetik/SKILL.md"],
    "format-4": ["styles/format-4/skills/infografis-data-kinetik/SKILL.md"],
    "format-5": ["styles/format-5/skills/dunia-3d-realistis/SKILL.md"],
}
SHARED_SKILL = "skills/_bersama/katalog-transisi/SKILL.md"
GSAP_UPSTREAM_URL = "https://api.github.com/repos/greensock/gsap-skills/commits?per_page=1"
PROBLEM_STATUSES = {"TERTINGGAL", "DI BAWAH MINIMUM", "TIDAK TERPASANG"}


def ambil(url: str, timeout: int = 12) -> bytes | None:
    """HTTP GET -> bytes. None bila gagal (jaringan/mati)."""
    headers = {"User-Agent": UA}
    if url.startswith("https://api.github.com/"):
        headers["Accept"] = "application/vnd.github+json"
        token = os.environ.get("GITHUB_TOKEN") or os.environ.get("GH_TOKEN") or ""
        if token.strip():
            headers["Authorization"] = f"Bearer {token.strip()}"
    try:
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return resp.read()
    except Exception:
        return None


def ambil_json(url: str, timeout: int = 12) -> Any:
    b = ambil(url, timeout)
    if not b:
        return None
    try:
        return json.loads(b)
    except Exception:
        return None


def ver(s: Any) -> tuple[int, ...] | None:
    """'0.10.85' / 'v0.3.1' / '8.0' / 'Chromium 156.0.8078.159' -> tuple int."""
    if not s:
        return None
    m = re.search(r"(\d+)\.(\d+)(?:\.(\d+))?(?:\.(\d+))?", str(s))
    if not m:
        return None
    p1, p2, p3, p4 = m.groups()
    if p4 is not None:
        return (int(p1), int(p2), int(p3 or 0), int(p4))
    return (int(p1), int(p2), int(p3 or 0))


def cmp_ver(a: tuple[int, ...], b: tuple[int, ...]) -> int:
    n = max(len(a), len(b))
    ap = a + (0,) * (n - len(a))
    bp = b + (0,) * (n - len(b))
    return (ap > bp) - (ap < bp)


def fmt(v: tuple[int, ...] | None) -> str:
    return ".".join(str(x) for x in v) if v else "-"


def _is_ancestor(older: str, newer: str) -> bool:
    try:
        out = subprocess.run(
            ["git", "-C", str(ROOT), "merge-base", "--is-ancestor", older, newer],
            capture_output=True,
            timeout=10,
        )
        return out.returncode == 0
    except Exception:
        return False


def banding_commit(lokal: str | None, repo: str | None) -> str:
    """Bandingkan SHA commit lokal vs upstream/remote."""
    if not lokal or not repo:
        return "TIDAK DIKETAHUI"
    a, b = lokal.strip().lower(), repo.strip().lower()
    if a == b or b.startswith(a[:7]) or a.startswith(b[:7]):
        return "SAMA"
    if _is_ancestor(b, a):
        return "SAMA"
    return "TERTINGGAL"


def banding(terpasang: Any, terbaru: Any) -> str:
    """SAMA / TERTINGGAL / TIDAK DIKETAHUI."""
    a, b = ver(terpasang), ver(terbaru)
    if a is None or b is None:
        return "TIDAK DIKETAHUI"
    return "SAMA" if cmp_ver(a, b) >= 0 else "TERTINGGAL"


def baca_pin(nama: str) -> str | None:
    """Pin versi dari tools/setup-<nama>.sh, None bila tidak ada."""
    p = ROOT / "tools" / f"setup-{nama}.sh"
    if not p.is_file():
        return None
    m = re.search(
        r'^\s*([A-Z_]+_VERSION)="([^"]+)"',
        p.read_text(encoding="utf-8"),
        re.M,
    )
    return m.group(2) if m else None


def _baca_pkg_version(pkg_json: Path) -> str | None:
    if not pkg_json.is_file():
        return None
    try:
        v = json.loads(pkg_json.read_text(encoding="utf-8")).get("version")
        return str(v) if v else None
    except Exception:
        return None


def versi_hyperframes() -> str | None:
    """Deteksi versi HyperFrames secara murni read-only (tanpa npx --yes)."""
    hf_home = Path(
        os.environ.get("HYPERFRAMES_HOME") or (Path.home() / ".local/share/avenia-hyperframes")
    )
    for pkg in (
        hf_home / "node_modules/hyperframes/package.json",
        ROOT / "node_modules/hyperframes/package.json",
    ):
        v = _baca_pkg_version(pkg)
        if v:
            return v

    bin_path = shutil.which("hyperframes")
    if bin_path:
        try:
            out = subprocess.run(
                [bin_path, "--version"],
                capture_output=True,
                text=True,
                timeout=15,
            )
            m = re.search(r"(\d+\.\d+\.\d+)", (out.stdout or "") + (out.stderr or ""))
            if m:
                return m.group(1)
        except Exception:
            pass

    npm_bin = shutil.which("npm")
    if npm_bin:
        try:
            out = subprocess.run(
                [npm_bin, "root", "-g"],
                capture_output=True,
                text=True,
                timeout=5,
            )
            if out.returncode == 0 and out.stdout.strip():
                v = _baca_pkg_version(Path(out.stdout.strip()) / "hyperframes/package.json")
                if v:
                    return v
        except Exception:
            pass
    return None


def versi_node() -> str | None:
    try:
        out = subprocess.run(["node", "-v"], capture_output=True, text=True, timeout=10)
        return (out.stdout or "").strip().lstrip("v") or None
    except Exception:
        return None


def versi_ffmpeg() -> str | None:
    try:
        out = subprocess.run(["ffmpeg", "-version"], capture_output=True, text=True, timeout=10)
        m = re.search(r"ffmpeg version (\S+)", out.stdout or "")
        return m.group(1) if m else None
    except Exception:
        return None


def versi_chromium() -> str | None:
    candidates: list[str] = []
    for env_key in ("CHROME_PATH", "PUPPETEER_EXECUTABLE_PATH"):
        val = os.environ.get(env_key, "").strip()
        if val:
            candidates.append(val)
    candidates.extend(["chromium", "chromium-browser", "google-chrome"])
    for c in candidates:
        try:
            out = subprocess.run([c, "--version"], capture_output=True, text=True, timeout=10)
            m = re.search(r"(\d+\.\d+\.\d+(?:\.\d+)?)", (out.stdout or "") + (out.stderr or ""))
            if m:
                return m.group(1)
        except Exception:
            continue
    return None


def terbaru_hyperframes() -> str | None:
    d = ambil_json("https://registry.npmjs.org/hyperframes/latest")
    return d.get("version") if isinstance(d, dict) else None


def terbaru_chromium() -> str | None:
    d = ambil_json(CHROME_FOR_TESTING_URL)
    if isinstance(d, dict):
        stable = (d.get("channels") or {}).get("Stable") or {}
        if isinstance(stable, dict) and stable.get("version"):
            return str(stable["version"])
    return None


def terbaru_ffmpeg() -> str | None:
    b = ambil("https://ffmpeg.org/releases/")
    if not b:
        return None
    vers = re.findall(r"ffmpeg-(\d+\.\d+(?:\.\d+)?)\.tar\.xz", b.decode("utf-8", "replace"))
    if not vers:
        return None
    return max(vers, key=lambda s: ver(s) or (0,))


def terbaru_skill(rel: str) -> str | None:
    """Commit terbaru repo untuk path skill; None bila gagal/404."""
    clean_rel = rel.lstrip("./")
    q = urllib.parse.quote(clean_rel, safe="/")
    d = ambil_json(f"https://api.github.com/repos/aryarifki/AveniaSTD/commits?path={q}&per_page=1")
    if isinstance(d, list) and d and isinstance(d[0], dict) and d[0].get("sha"):
        return str(d[0]["sha"])[:12]
    return None


def skill_lokal(rel: str) -> tuple[str | None, bool]:
    """Kembalikan (sha_40_char, ada_modifikasi_lokal)."""
    clean_rel = rel.lstrip("./")
    p = ROOT / clean_rel
    if not p.is_file():
        return None, False
    sha: str | None = None
    dirty = False
    try:
        out = subprocess.run(
            ["git", "-C", str(ROOT), "log", "-1", "--format=%H", "--", clean_rel],
            capture_output=True,
            text=True,
            timeout=10,
        )
        sha = (out.stdout or "").strip() or None
        st = subprocess.run(
            ["git", "-C", str(ROOT), "status", "--porcelain", "--", clean_rel],
            capture_output=True,
            text=True,
            timeout=10,
        )
        dirty = bool((st.stdout or "").strip())
    except Exception:
        pass
    return sha, dirty


def baca_gsap_sumber() -> list[tuple[str, str]]:
    """Ambil daftar (nama_modul, commit_sha) dari skills/_bersama/gsap-*/SUMBER.md."""
    base = ROOT / "skills" / "_bersama"
    if not base.is_dir():
        return []
    hasil: list[tuple[str, str]] = []
    for p in sorted(base.glob("gsap-*/SUMBER.md")):
        try:
            teks = p.read_text(encoding="utf-8")
        except OSError:
            continue
        m = re.search(r"Commit sumber:\s*`?([0-9a-f]{7,40})`?", teks, re.I)
        if m:
            hasil.append((p.parent.name, m.group(1).lower()))
    return hasil


def terbaru_gsap_repo() -> str | None:
    d = ambil_json(GSAP_UPSTREAM_URL)
    if isinstance(d, list) and d and isinstance(d[0], dict) and d[0].get("sha"):
        return str(d[0]["sha"])[:12]
    return None


def _hitung_status_agregat(baris: list[tuple[str, str, str, str, str]]) -> str:
    statuses = {r[3] for r in baris}
    if "DI BAWAH MINIMUM" in statuses:
        return "DI BAWAH MINIMUM"
    if "TIDAK TERPASANG" in statuses:
        return "TIDAK TERPASANG"
    if "TERTINGGAL" in statuses:
        return "TERTINGGAL"
    if "TIDAK DIKETAHUI" in statuses:
        return "TIDAK DIKETAHUI"
    return "SAMA"


def _evaluasi_biner(
    nama: str,
    terpasang: str | None,
    terbaru: str | None,
    batas: tuple[int, ...],
) -> tuple[str, str, str, str, str]:
    vt = ver(terpasang)
    cat = f"min {fmt(batas)}"
    if not terpasang:
        return (nama, "tidak terpasang", terbaru or "-", "TIDAK TERPASANG", cat)
    if vt is None:
        return (nama, terpasang, terbaru or "-", "TIDAK DIKETAHUI", f"{cat} (format non-semver)")
    if cmp_ver(vt, batas) < 0:
        return (nama, terpasang, terbaru or "-", "DI BAWAH MINIMUM", cat)
    if terbaru and ver(terbaru):
        return (nama, terpasang, terbaru, banding(terpasang, terbaru), f"{cat} (ok)")
    return (nama, terpasang, terbaru or "-", "TIDAK DIKETAHUI", f"{cat} (ok)")


def jalankan(args: Any) -> int:
    brief_data: dict[str, Any] | None = None
    brief_path = Path(args.brief) if getattr(args, "brief", None) else None
    if brief_path is not None:
        if not brief_path.is_file():
            print(f"GAGAL: brief tidak terbaca: {brief_path}")
            return 2
        try:
            brief_data = json.loads(brief_path.read_text(encoding="utf-8"))
            if not isinstance(brief_data, dict):
                print(f"GAGAL: brief bukan objek JSON: {brief_path}")
                return 2
        except Exception as e:  # noqa: BLE001
            print(f"GAGAL: brief JSON tidak valid: {e}")
            return 2

    fmt_name = getattr(args, "format", None) or (
        brief_data.get("format") if isinstance(brief_data, dict) else None
    )
    raw_skill = getattr(args, "skill", None)
    if raw_skill:
        skill = [s for s in raw_skill if s]
    else:
        fmt_list = FORMAT_SKILL.get(fmt_name or "", [])
        skill = ([fmt_list[0]] if fmt_list else []) + [SHARED_SKILL]

    baris: list[tuple[str, str, str, str, str]] = []
    pin_hf = baca_pin("hyperframes")

    t_hf = versi_hyperframes()
    u_hf = terbaru_hyperframes()
    if not t_hf:
        st_hf = "TIDAK TERPASANG"
        cat_hf = (
            f"pin {pin_hf}; jalankan bash tools/setup-hyperframes.sh"
            if pin_hf
            else "tanpa pin; jalankan bash tools/setup-hyperframes.sh"
        )
    else:
        st_hf = banding(t_hf, u_hf)
        notes = [f"pin {pin_hf}" if pin_hf else "tanpa pin"]
        if pin_hf and ver(t_hf) and ver(pin_hf) and cmp_ver(ver(t_hf), ver(pin_hf)) != 0:
            notes.append(f"drift dari pin {pin_hf}")
        cat_hf = "; ".join(notes)
    baris.append(("hyperframes", t_hf or "tidak terpasang", u_hf or "-", st_hf, cat_hf))

    for s in skill:
        lokal_sha, dirty = skill_lokal(s)
        repo_sha = terbaru_skill(s)
        st_s = banding_commit(lokal_sha, repo_sha)
        lokal_short = lokal_sha[:12] if lokal_sha else "-"
        cat_parts = ["commit repo"]
        if lokal_sha and repo_sha and st_s == "SAMA" and not repo_sha.lower().startswith(lokal_sha[:7].lower()):
            cat_parts.append("lokal lebih baru")
        if dirty:
            cat_parts.append("modifikasi lokal")
        baris.append((f"skill {Path(s).parent.name}", lokal_short, repo_sha or "-", st_s, "; ".join(cat_parts)))

    gsap_items = baca_gsap_sumber()
    if gsap_items:
        shas = {sha[:12] for _, sha in gsap_items}
        lokal_gsap = next(iter(shas)) if len(shas) == 1 else f"campur({len(shas)})"
        repo_gsap = terbaru_gsap_repo()
        if len(shas) == 1:
            st_g = banding_commit(gsap_items[0][1], repo_gsap)
        else:
            st_g = "TIDAK DIKETAHUI"
        baris.append(
            (
                f"skill gsap ({len(gsap_items)} modul)",
                lokal_gsap,
                repo_gsap or "-",
                st_g,
                "greensock/gsap-skills",
            )
        )

    baris.append(_evaluasi_biner("node", versi_node(), _terbaru_node(), MIN["node"]))
    baris.append(_evaluasi_biner("ffmpeg", versi_ffmpeg(), terbaru_ffmpeg(), MIN["ffmpeg"]))
    baris.append(_evaluasi_biner("chromium", versi_chromium(), terbaru_chromium(), MIN["chromium"]))

    status_agregat = _hitung_status_agregat(baris)
    payload: dict[str, Any] = {
        "waktu": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "tabel": [
            dict(zip(["alat", "terpasang", "terbaru", "status", "catatan"], r))
            for r in baris
        ],
        "status": status_agregat,
        "catatan": "hanya laporan; pin dihormati, update keputusan pengguna",
    }

    if getattr(args, "write_brief", False):
        if brief_path is None or brief_data is None:
            print("GAGAL: --write-brief butuh --brief <path>")
            return 2
        brief_data["cek_versi"] = payload
        _common.atomic_write_json(brief_path, brief_data)

    wm = getattr(args, "write_manifest", None)
    if wm:
        wm_path = Path(wm)
        if not wm_path.is_file():
            print(f"GAGAL: manifest tidak terbaca: {wm_path}")
            return 2
        try:
            m_data = json.loads(wm_path.read_text(encoding="utf-8"))
            if not isinstance(m_data, dict):
                print(f"GAGAL: manifest bukan objek JSON: {wm_path}")
                return 2
        except Exception as e:  # noqa: BLE001
            print(f"GAGAL: manifest JSON tidak valid: {e}")
            return 2
        m_data["cek_versi"] = payload
        _common.atomic_write_json(wm_path, m_data)

    strict = bool(getattr(args, "strict", False))
    bermasalah = [r[0] for r in baris if r[3] in PROBLEM_STATUSES]
    tidak_diketahui = [r[0] for r in baris if r[3] == "TIDAK DIKETAHUI"]
    exit_code = 1 if (bermasalah or (strict and tidak_diketahui)) else 0

    if getattr(args, "json", False):
        print(json.dumps(payload, indent=2, ensure_ascii=False))
        return exit_code

    head = ("ALAT", "TERPASANG", "TERBARU", "STATUS", "CATATAN")
    w = [max(len(str(r[i])) for r in baris + [head]) for i in range(5)]
    print(" | ".join(str(h).ljust(w[i]) for i, h in enumerate(head)))
    print("-+-".join("-" * x for x in w))
    for r in baris:
        print(" | ".join(str(x).ljust(w[i]) for i, x in enumerate(r)))

    if bermasalah:
        print(f"\nSTATUS {status_agregat}: {', '.join(bermasalah)}")
        print(
            "Keputusan update milik pengguna. Alat ini tidak memperbarui apa pun; "
            "pin versi dihormati."
        )
    elif tidak_diketahui:
        print(f"\nSTATUS TIDAK DIKETAHUI: {', '.join(tidak_diketahui)}")
        print("Periksa koneksi jaringan atau format versi biner lokal.")
    else:
        print("\nSEMUA SAMA / tidak ada versi tertinggal.")
    return exit_code


def _terbaru_node() -> str | None:
    d = ambil_json("https://nodejs.org/dist/index.json")
    if isinstance(d, list) and d:
        lts = [x for x in d if isinstance(x, dict) and x.get("lts")]
        if lts and lts[0].get("version"):
            return str(lts[0]["version"]).lstrip("v")
    return None


def self_test() -> int:
    """Uji nyata tanpa jaringan: pin dinamis, parsing, offline non-semver, tanpa npx --yes."""
    assert ver("v0.3.1") == (0, 3, 1)
    assert ver("8.0") == (8, 0, 0)
    assert ver("Chromium 156.0.8078.159") == (156, 0, 8078, 159)
    assert cmp_ver(ver("156.0.8078.159"), (120, 0, 0)) > 0
    assert banding("0.10.84", "0.10.84") == "SAMA"
    assert banding("0.10.84", "0.10.85") == "TERTINGGAL"
    assert banding("0.10.90", "0.10.84") == "SAMA"
    assert banding(None, "0.10.84") == "TIDAK DIKETAHUI"
    row_missing = _evaluasi_biner("ffmpeg", None, None, MIN["ffmpeg"])
    assert row_missing[3] == "TIDAK TERPASANG"
    row_nonsemver = _evaluasi_biner("ffmpeg", "N-118234-gabcdef", None, MIN["ffmpeg"])
    assert row_nonsemver[3] == "TIDAK DIKETAHUI"
    pin = baca_pin("hyperframes")
    assert pin and ver(pin) is not None, f"pin hyperframes tidak valid: {pin!r}"
    src = Path(__file__).read_text(encoding="utf-8")
    runtime_src = src.split("def self_test", 1)[0]
    forbidden_cmd = '["npx", ' + '"--yes"'
    assert forbidden_cmd not in runtime_src, "cek-versi.py tidak boleh memanggil npx --yes"
    print(f"LULUS self-test: parsing, offline non-semver, tanpa npx --yes, pin hyperframes={pin}")
    return 0


def main() -> int:
    ap = argparse.ArgumentParser(
        description="Gerbang cek versi sebelum render (hanya melapor)"
    )
    ap.add_argument("--format", help="format-N, mis. format-2")
    ap.add_argument(
        "--engine",
        choices=["hyperframes"],
        default="hyperframes",
        help="mesin render episode (hyperframes)",
    )
    ap.add_argument("--brief", help="00_plan/brief.json episode")
    ap.add_argument("--skill", action="append", help="path skill episode (boleh berulang)")
    ap.add_argument(
        "--write-brief",
        action="store_true",
        help="simpan hasil cek_versi ke berkas --brief secara atomik",
    )
    ap.add_argument(
        "--write-manifest",
        help="simpan hasil cek_versi ke manifest.json ini secara atomik",
    )
    ap.add_argument(
        "--strict",
        action="store_true",
        help="keluar 1 bila ada status TIDAK DIKETAHUI",
    )
    ap.add_argument("--self-test", action="store_true", help="uji tanpa jaringan")
    ap.add_argument("--json", action="store_true", help="keluaran JSON untuk brief/manifest")
    a = ap.parse_args()
    if a.self_test:
        return self_test()
    if a.format or a.skill or a.brief or a.write_manifest:
        return jalankan(a)
    ap.print_help()
    return 2


if __name__ == "__main__":
    raise SystemExit(main())
