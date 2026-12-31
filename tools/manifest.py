#!/usr/bin/env python3
"""Manifest episode AveniaSTD: buat, validasi, hash berkas.

Kontrak: docs/ARTIFACT.md. Satu manifest.json pusat kebenaran per episode.
Pakai:
  manifest.py create --channel jaritangan --episode ep01 --slug contoh \
      --title "Judul" --width 1920 --height 1080 --out manifest.json
  manifest.py validate manifest.json
  manifest.py hash berkas.mp4
Kode keluar nonzero bila validasi gagal.
"""
import argparse, hashlib, json, re, sys
from pathlib import Path

SHA_RE = re.compile(r"^[0-9a-f]{64}$")

def sha256_file(p):
    h = hashlib.sha256()
    with open(p, "rb") as f:
        for blok in iter(lambda: f.read(1 << 20), b""):
            h.update(blok)
    return h.hexdigest()

def create(a):
    m = {
        "channel": a.channel, "episode": a.episode, "slug": a.slug, "title": a.title,
        "master_spec": {"width": a.width, "height": a.height, "fps": a.fps,
                        "codec": "h264", "profile": "high", "audio_sr": 48000,
                        "timescale_note": "catatan profil, bukan gerbang gabung"},
        "timeline": {"path": "00_plan/TIMELINE.json", "sha256": None},
        "scene_spec": {"path": "00_plan/scene-spec.json", "sha256": None},
        "audio": {"vo": None, "mix": None},
        "chunks": [], "qc_gates": {}, "assets": [],
        "beban_biaya": {}, "publish": {},
        "cek_versi": {"waktu": None, "tabel": [], "catatan": "jalankan tools/cek-versi.py sebelum render penuh"},
    }
    out = Path(a.out)
    tmp = out.with_suffix(".tmp.json")
    tmp.write_text(json.dumps(m, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    tmp.replace(out)  # penulisan atomik
    print(f"manifest dibuat: {out}")
    return 0

def validate(path):
    p = Path(path)
    try:
        m = json.loads(p.read_text(encoding="utf-8"))
    except Exception as e:
        print(f"GAGAL MANIFEST: tidak terbaca: {e}"); return 1
    masalah = []
    for k in ["channel", "episode", "slug", "title", "master_spec", "timeline",
              "scene_spec", "audio", "chunks", "qc_gates", "assets",
              "beban_biaya", "publish"]:
        if k not in m: masalah.append(f"kunci wajib hilang: {k}")
    ms = m.get("master_spec") or {}
    for k in ["width", "height", "fps"]:
        if not isinstance(ms.get(k), int) or ms[k] <= 0:
            masalah.append(f"master_spec.{k} tidak valid: {ms.get(k)!r}")
    for lap in ["timeline", "scene_spec"]:
        ref = m.get(lap) or {}
        sha = ref.get("sha256")
        if sha is not None and not SHA_RE.match(str(sha)):
            masalah.append(f"{lap}.sha256 bukan sha256: {sha!r}")
        berkas = p.parent / str(ref.get("path", ""))
        if sha and berkas.is_file() and sha256_file(berkas) != sha:
            masalah.append(f"{lap}: hash tidak cocok dengan berkas {berkas}")
    for i, c in enumerate(m.get("chunks") or []):
        for k in ["id", "engine", "start", "end", "expected_frames", "path",
                  "input_hash", "output_sha256", "status"]:
            if k not in c: masalah.append(f"chunks[{i}] kunci hilang: {k}")
        if c.get("engine") not in ("raea", "hyperframes"):
            masalah.append(f"chunks[{i}] engine={c.get('engine')!r}, wajib raea|hyperframes")
        if c.get("output_sha256") and not SHA_RE.match(str(c["output_sha256"])):
            masalah.append(f"chunks[{i}].output_sha256 bukan sha256")
    for i, a in enumerate(m.get("assets") or []):
        if not a.get("source") or not a.get("license"):
            masalah.append(f"assets[{i}] tanpa source/license: {a.get('path')}")
    if masalah:
        for x in masalah: print(f"GAGAL MANIFEST: {x}")
        return 1
    print(f"LULUS MANIFEST: {p} kanal={m['channel']} episode={m['episode']} "
          f"chunks={len(m['chunks'])} assets={len(m['assets'])}")
    return 0

def main():
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)
    c = sub.add_parser("create")
    c.add_argument("--channel", required=True); c.add_argument("--episode", required=True)
    c.add_argument("--slug", required=True); c.add_argument("--title", required=True)
    c.add_argument("--width", type=int, default=1920); c.add_argument("--height", type=int, default=1080)
    c.add_argument("--fps", type=int, default=30); c.add_argument("--out", required=True)
    v = sub.add_parser("validate"); v.add_argument("manifest")
    h = sub.add_parser("hash"); h.add_argument("file")
    a = ap.parse_args()
    if a.cmd == "create": return create(a)
    if a.cmd == "validate": return validate(a.manifest)
    print(sha256_file(a.file)); return 0

if __name__ == "__main__":
    sys.exit(main())
