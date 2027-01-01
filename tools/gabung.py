#!/usr/bin/env python3
"""Gabung chunk render HyperFrames dari manifest, verifikasi hash dulu.

Urutan chunk dari manifest chunks[], bukan glob nama berkas. Tiap chunk
output_sha256 diverifikasi; satu saja tidak cocok, gabung berhenti.
Stream-copy ffmpeg concat; codec/width/height/fps antar-chunk wajib sama
(diperiksa ffprobe bila ada). timescale bukan gerbang.

Pakai: gabung.py --manifest styles/format-N/artifacts/<ep>/manifest.json --out master.mp4
"""
import argparse, hashlib, json, shutil, subprocess, sys, tempfile
from pathlib import Path

def sha256_file(p):
    h = hashlib.sha256()
    with open(p, "rb") as f:
        for blok in iter(lambda: f.read(1 << 20), b""):
            h.update(blok)
    return h.hexdigest()

def probe(p):
    if not shutil.which("ffprobe"):
        return None
    r = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0",
                        "-show_entries", "stream=codec_name,width,height,r_frame_rate",
                        "-of", "csv=p=0", str(p)], capture_output=True, text=True)
    return r.stdout.strip() if r.returncode == 0 else None

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--manifest", required=True)
    ap.add_argument("--out", required=True)
    a = ap.parse_args()
    mp = Path(a.manifest)
    m = json.loads(mp.read_text(encoding="utf-8"))
    chunks = m.get("chunks") or []
    if not chunks:
        print("GAGAL GABUNG: manifest tidak punya chunks"); return 1
    berkas = []
    for c in chunks:
        p = mp.parent / c["path"]
        if not p.is_file():
            print(f"GAGAL GABUNG: chunk {c['id']} tidak ada: {p}"); return 1
        if c.get("output_sha256") and sha256_file(p) != c["output_sha256"]:
            print(f"GAGAL GABUNG: chunk {c['id']} hash tidak cocok"); return 1
        berkas.append(p)
    spek = [probe(p) for p in berkas]
    if all(spek) and len(set(spek)) != 1:
        print(f"GAGAL GABUNG: spek chunk tidak identik: {spek}"); return 1
    if not shutil.which("ffmpeg"):
        print("GAGAL GABUNG: ffmpeg tidak ada"); return 1
    with tempfile.NamedTemporaryFile("w", suffix=".txt", delete=False) as f:
        for p in berkas:
            f.write(f"file '{p.resolve()}'\n")
        daftar = f.name
    r = subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0",
                        "-i", daftar, "-c", "copy", a.out],
                       capture_output=True, text=True)
    if r.returncode != 0:
        print(f"GAGAL GABUNG: ffmpeg: {r.stderr.strip()[:500]}"); return 1
    print(f"LULUS GABUNG: {len(berkas)} chunk -> {a.out} sha256={sha256_file(a.out)}")
    return 0

if __name__ == "__main__":
    sys.exit(main())
