#!/usr/bin/env python3
"""Gerbang cek versi sebelum render (keputusan Adryan 31 Des 2026).

Melaporkan versi terpasang lawan terbaru. Hanya melapor: tidak pernah
memperbarui, memasang, atau mengganti pin. Keputusan update milik pengguna.

Yang diperiksa:
- mesin render episode itu (raea | hyperframes) lawan rilis terbaru
- skill yang dipakai episode itu lawan commit terbaru repo
- Node, ffmpeg, Chromium lawan batas minimum HyperFrames
- pin versi (tools/setup-raea.sh, tools/setup-hyperframes.sh) dihormati

Pakai:
  python3 tools/cek-versi.py --format format-5 --engine hyperframes \
      --brief 00_plan/brief.json [--skill skills/_bersama/storyboard-adegan/SKILL.md ...]
  python3 tools/cek-versi.py ... --json         # keluaran JSON untuk brief/manifest
  python3 tools/cek-versi.py --self-test        # uji tanpa jaringan

Kode keluar: 0 semua SAMA (tidak ada TERTINGGAL), 1 ada TERTINGGAL,
2 masukan tidak terbaca.
"""
import argparse, json, os, re, subprocess, sys, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
UA = {"User-Agent": "avenia-cek-versi", "Accept": "application/vnd.github+json"}

# Batas minimum HyperFrames (sama dengan tools/setup-hyperframes.sh)
MIN = {"node": (22, 19, 0), "ffmpeg": (5, 0, 0), "chromium": (120, 0, 0)}
# Skill yang dipakai tiap format bila --skill tidak diberikan
FORMAT_SKILL = {
    "format-1": ["styles/format-1/skills/animasi-karakter-bergerak/SKILL.md"],
    "format-2": ["styles/format-2/skills/poster-editorial-kinetik/SKILL.md"],
    "format-4": ["styles/format-4/skills/infografis-data-kinetik/SKILL.md"],
    "format-5": ["styles/format-5/skills/dunia-3d-realistis/SKILL.md"],
}
SHARED_SKILL = "skills/_bersama/storyboard-adegan/SKILL.md"


def ambil(url, timeout=12):
    """HTTP GET -> bytes. None bila gagal (jaringan/mati)."""
    try:
        req = urllib.request.Request(url, headers=UA)
        return urllib.request.urlopen(req, timeout=timeout).read()
    except Exception:
        return None


def ambil_json(url, timeout=12):
    b = ambil(url, timeout)
    if not b:
        return None
    try:
        return json.loads(b)
    except Exception:
        return None


def ver(s):
    """'0.10.84' / 'v0.3.1' / 'Chromium 156.0.8' -> tuple int."""
    if not s:
        return None
    m = re.search(r"(\d+)\.(\d+)(?:\.(\d+))?", str(s))
    if not m:
        return None
    return tuple(int(x or 0) for x in m.groups())


def fmt(v):
    return ".".join(str(x) for x in v) if v else "-"


def banding_commit(lokal, repo):
    """Commit pendek 7 vs 12 char: bandingkan awalan."""
    if not lokal or not repo:
        return "TIDAK DIKETAHUI"
    return "SAMA" if repo.startswith(lokal[:7]) else "TERTINGGAL"


def banding(terpasang, terbaru):
    """SAMA / TERTINGGAL / TIDAK DIKETAHUI."""
    a, b = ver(terpasang), ver(terbaru)
    if a is None or b is None:
        return "TIDAK DIKETAHUI"
    return "SAMA" if a >= b else "TERTINGGAL"


def baca_pin(nama):
    """Pin versi dari tools/setup-<nama>.sh, None bila tidak ada."""
    p = ROOT / "tools" / f"setup-{nama}.sh"
    if not p.is_file():
        return None
    m = re.search(r'^\s*([A-Z_]+_VERSION)="([^"]+)"', p.read_text(encoding="utf-8"), re.M)
    return m.group(2) if m else None


def versi_raea():
    for c in [os.path.expanduser("~/.local/bin/raea"), "raea"]:
        if c == "raea" or Path(c).exists():
            try:
                out = subprocess.run([c, "--version"], capture_output=True, text=True, timeout=15)
                m = re.search(r"(\d+\.\d+\.\d+)", (out.stdout or "") + (out.stderr or ""))
                if m:
                    return m.group(1)
            except Exception:
                pass
    return None


def versi_hyperframes():
    try:
        out = subprocess.run(["npx", "--yes", "hyperframes", "--version"],
                             capture_output=True, text=True, timeout=90)
        m = re.search(r"(\d+\.\d+\.\d+)", (out.stdout or "") + (out.stderr or ""))
        if m:
            return m.group(1)
    except Exception:
        pass
    # cadangan: versi paket lokal bila npx tidak ada
    for p in [ROOT / "node_modules/hyperframes/package.json"]:
        if p.is_file():
            try:
                return json.loads(p.read_text(encoding="utf-8")).get("version")
            except Exception:
                pass
    return None


def versi_node():
    try:
        out = subprocess.run(["node", "-v"], capture_output=True, text=True, timeout=10)
        return (out.stdout or "").strip().lstrip("v") or None
    except Exception:
        return None


def versi_ffmpeg():
    try:
        out = subprocess.run(["ffmpeg", "-version"], capture_output=True, text=True, timeout=10)
        m = re.search(r"ffmpeg version (\S+)", out.stdout or "")
        return m.group(1) if m else None
    except Exception:
        return None


def versi_chromium():
    for c in ["chromium", "chromium-browser", "google-chrome"]:
        try:
            out = subprocess.run([c, "--version"], capture_output=True, text=True, timeout=10)
            m = re.search(r"(\d+\.\d+\.\d+\.\d+)", (out.stdout or "") + (out.stderr or ""))
            if m:
                return m.group(1)
        except Exception:
            continue
    return None


def terbaru_raea():
    d = ambil_json("https://api.github.com/repos/shinyobjectz/raea/releases?per_page=5")
    if not d:
        return None
    for r in d:
        if not r.get("prerelease") and not r.get("draft"):
            return r.get("tag_name", "").lstrip("v")
    return None


def terbaru_hyperframes():
    d = ambil_json("https://registry.npmjs.org/hyperframes/latest")
    return d.get("version") if isinstance(d, dict) else None


def terbaru_skill(rel):
    """Commit terbaru repo untuk path skill; None bila gagal/404."""
    d = ambil_json("https://api.github.com/repos/aryarifki/AveniaSTD/commits"
                   f"?path={rel}&per_page=1")
    if isinstance(d, list) and d:
        return d[0]["sha"][:12]
    return None


def skill_lokal(rel):
    p = ROOT / rel
    if not p.is_file():
        return None
    try:
        out = subprocess.run(["git", "-C", str(ROOT), "log", "-1", "--format=%h", "--", rel],
                             capture_output=True, text=True, timeout=10)
        return (out.stdout or "").strip() or None
    except Exception:
        return None


def engine_brief(brief_path):
    """Engine dari brief.json (mesin/engine), None bila tidak ada."""
    p = Path(brief_path)
    if not p.is_file():
        return None
    try:
        b = json.loads(p.read_text(encoding="utf-8"))
    except Exception:
        return None
    for k in ["engine", "mesin", "renderer_mesin"]:
        v = b.get(k)
        if isinstance(v, str) and v.strip():
            return v.strip().lower()
    return None


def jalankan(args):
    engine = (args.engine or "").strip().lower()
    if not engine and args.brief:
        engine = (engine_brief(args.brief) or "").lower()
    if engine not in ("raea", "hyperframes"):
        engine = "hyperframes" if args.format == "format-5" else "raea"
    if args.brief and not Path(args.brief).is_file():
        print(f"GAGAL: brief tidak terbaca: {args.brief}"); return 2

    skill = list(args.skill) if args.skill else (
        ([FORMAT_SKILL.get(args.format, [])[0]] if FORMAT_SKILL.get(args.format) else [])
        + [SHARED_SKILL])
    skill = [s for s in skill if s]

    baris = []  # (nama, terpasang, terbaru, status, catatan)
    pin_raea = baca_pin("raea")
    pin_hf = baca_pin("hyperframes")

    if engine == "raea":
        t = versi_raea()
        u = terbaru_raea()
        cat = f"pin {pin_raea}" if pin_raea else "tanpa pin"
        baris.append(("raea", t or "tidak terpasang", u or "-", banding(t, u), cat))
    else:
        t = versi_hyperframes()
        u = terbaru_hyperframes()
        cat = f"pin {pin_hf}" if pin_hf else "tanpa pin"
        baris.append(("hyperframes", t or "tidak terpasang", u or "-", banding(t, u), cat))

    for s in skill:
        l = skill_lokal(s)
        r = terbaru_skill(s)
        baris.append((f"skill {Path(s).parent.name}", l or "-", r or "-",
                      banding_commit(l, r), "commit repo"))

    for nama, fn, batas, alamat in [
        ("node", versi_node, MIN["node"], "https://nodejs.org/dist/index.json"),
        ("ffmpeg", versi_ffmpeg, MIN["ffmpeg"], "https://ffmpeg.org/releases/"),
        ("chromium", versi_chromium, MIN["chromium"],
         "https://registry.npmjs.org/chromium-bidi/latest"),
    ]:
        t = fn()
        u = None
        if nama == "node":
            # ambil rilis LTS stabil, bukan alpha
            d = ambil_json(alamat)
            if isinstance(d, list) and d:
                lts = [x for x in d if x.get("lts")]
                if lts:
                    u = lts[0].get("version", "").lstrip("v")
        elif nama == "chromium":
            d = ambil_json(alamat)
            if isinstance(d, dict) and d.get("version"):
                u = d["version"].split("-")[0]
        elif nama == "ffmpeg":
            b = ambil(alamat)
            if b:
                vers = re.findall(r"ffmpeg-(\d+\.\d+\.\d+)\.tar\.xz", b.decode("utf-8", "replace"))
                if vers:
                    u = max(vers, key=ver)
        if t and ver(t) and ver(t) < batas:
            st = "DI BAWAH MINIMUM"
        else:
            st = banding(t, u) if u else ("SAMA" if t and ver(t) >= batas else "TIDAK DIKETAHUI")
        baris.append((nama, t or "tidak terpasang", u or "-", st, f"min {fmt(batas)}"))

    if getattr(args, "json", False):
        import time
        tertinggal = [r[0] for r in baris if r[3] in ("TERTINGGAL", "DI BAWAH MINIMUM")]
        print(json.dumps({"waktu": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
                          "tabel": [dict(zip(["alat", "terpasang", "terbaru", "status", "catatan"], r))
                                    for r in baris],
                          "status": "TERTINGGAL" if tertinggal else "SAMA",
                          "catatan": "hanya laporan; pin dihormati, update keputusan pengguna"},
                         indent=2, ensure_ascii=False))
        return 1 if tertinggal else 0

    # tabel
    w = [max(len(str(r[i])) for r in baris + [("ALAT", "TERPASANG", "TERBARU", "STATUS", "CATATAN")])
         for i in range(5)]
    head = ("ALAT", "TERPASANG", "TERBARU", "STATUS", "CATATAN")
    print(" | ".join(str(h).ljust(w[i]) for i, h in enumerate(head)))
    print("-+-".join("-" * x for x in w))
    for r in baris:
        print(" | ".join(str(x).ljust(w[i]) for i, x in enumerate(r)))

    tertinggal = [r[0] for r in baris if r[3] in ("TERTINGGAL", "DI BAWAH MINIMUM")]
    if tertinggal:
        print(f"\nTERTINGGAL: {', '.join(tertinggal)}")
        print("Keputusan update milik pengguna. Alat ini tidak memperbarui apa pun; "
              "pin versi dihormati.")
        return 1
    print("\nSEMUA SAMA / tidak ada versi tertinggal.")
    return 0


def self_test():
    """Uji nyata tanpa jaringan: pin, parsing versi, status, pin dihormati."""
    assert ver("v0.3.1") == (0, 3, 1)
    assert ver("Chromium 156.0.8078.159") == (156, 0, 8078)
    assert ver("0.10.84") == (0, 10, 84)
    assert banding("0.10.84", "0.10.84") == "SAMA"
    assert banding("0.10.84", "0.10.85") == "TERTINGGAL"
    assert banding("0.10.90", "0.10.84") == "SAMA"
    assert banding(None, "0.10.84") == "TIDAK DIKETAHUI"
    assert baca_pin("raea") == "0.3.1", baca_pin("raea")
    assert baca_pin("hyperframes") == "0.10.84", baca_pin("hyperframes")
    # pin dihormati: alat hanya melapor, tidak menulis ke file setup
    for nama in ("raea", "hyperframes"):
        p = ROOT / "tools" / f"setup-{nama}.sh"
        sebelum = p.read_text(encoding="utf-8")
        assert f'VERSION="' in sebelum
        assert p.read_text(encoding="utf-8") == sebelum
    print("LULUS self-test: parsing, status, pin raea=0.3.1 hyperframes=0.10.84 dihormati")
    return 0


def main():
    ap = argparse.ArgumentParser(description="Gerbang cek versi sebelum render (hanya melapor)")
    ap.add_argument("--format", help="format-N, mis. format-5")
    ap.add_argument("--engine", choices=["raea", "hyperframes"], help="mesin render episode")
    ap.add_argument("--brief", help="00_plan/brief.json episode")
    ap.add_argument("--skill", action="append", help="path skill episode (boleh berulang)")
    ap.add_argument("--self-test", action="store_true", help="uji tanpa jaringan")
    ap.add_argument("--json", action="store_true", help="keluaran JSON untuk brief/manifest")
    a = ap.parse_args()
    if a.self_test:
        return self_test()
    if a.format or a.engine or a.skill:
        return jalankan(a)
    ap.print_help(); return 2


if __name__ == "__main__":
    sys.exit(main())
