#!/usr/bin/env python3
"""Preflight AveniaSTD — gerbang mekanis SEBELUM render RAEA.

Ditulis ulang dari daftar periksa Wealthnest + Vexy (docs/PREFLIGHT.md),
melawan scene spec JSON, bukan props Remotion / HTML HyperFrames.

Pakai: python3 tools/preflight.py <scene-spec.json>
       python3 tools/preflight.py <brief.json>   (brief terukur, ada kunci "spec")
Status per pemeriksaan: LULUS / GAGAL / TIDAK BISA DIPERIKSA.
Kode keluar: 0 = tidak ada GAGAL, 1 = ada GAGAL, 2 = masukan tidak terbaca.
"""
import json, re, sys
from collections import Counter
from pathlib import Path

hasil = []
def catat(status, kode, pesan): hasil.append((status, kode, pesan))
def lulus(k, p): catat("LULUS", k, p)
def gagal(k, p): catat("GAGAL", k, p)
def takbisa(k, p): catat("TIDAK BISA DIPERIKSA", k, p)

KATA_TERLARANG = [
    r"pasti\s+(cuan|untung|kaya)", r"dijamin\s+(untung|cuan|kaya|profit)",
    r"janji\s+(kaya|untung|cuan)", r"rekomendasi\s+(beli|jual|saham|produk)",
    r"sinyal\s+(beli|jual)", r"auto\s*cuan", r"cepat\s+kaya",
    r"tanpa\s+risiko", r"profit\s+pasti",
]
POLA_INTERNAL = [
    (re.compile(r"\bvideo\s*#\s*\d+", re.I), "nomor video internal"),
    (re.compile(r"(?<![\w#])#\d{1,2}(?![\w])"), "nomor internal #n"),
    (re.compile(r"\b(beat|segmen|adegan|chunk|scene-spec|manifest)\s*#?\s*\d*\b", re.I), "istilah produksi"),
    (re.compile(r"\b0[0-5]_(plan|audio|assets|chunks|qc|publish)\b", re.I), "label tahap artifact"),
    (re.compile(r"\bselanjutnya\b", re.I), "kata Selanjutnya di transisi"),
]
PANGGUNG_TERLARANG = {"daftar-poin", "bullet-list", "bullet", "ppt", "statis"}

def teks_layar(spec):
    for seg in spec.get("segments", []):
        for el in seg.get("elements", []):
            if el.get("type") == "text":
                yield seg.get("id", "?"), el

def periksa_brief(brief):
    """Brief terukur (workflow/01-riset-naskah/BRIEF-TERUKUR.md):
    angka persis yang bisa diaudit mesin sebelum render."""
    for kunci in ("channel", "account", "style", "hook_promise"):
        if not str(brief.get(kunci, "")).strip():
            gagal("BRIEF-IDENTITAS", f"{kunci} kosong")
    if not any(k == "BRIEF-IDENTITAS" for _, k, _ in hasil):
        lulus("BRIEF-IDENTITAS", "kanal/akun/gaya/janji hook terisi")

    spec = brief.get("spec") or {}
    durasi, fps = spec.get("duration_s"), spec.get("fps")
    sr = spec.get("audio_sample_rate")
    if not all(isinstance(v, (int, float)) and v > 0 for v in (durasi, fps)):
        gagal("BRIEF-FRAME", f"duration_s/fps tidak sah: {durasi}/{fps}")
    elif spec.get("frames") == durasi * fps:
        lulus("BRIEF-FRAME", f"{durasi} dtk x {fps} fps = tepat {spec['frames']} frame")
    else:
        gagal("BRIEF-FRAME", f"frames={spec.get('frames')} bukan {durasi}*{fps}={durasi * fps}")
    if not isinstance(sr, (int, float)) or not sr or not isinstance(durasi, (int, float)):
        takbisa("BRIEF-SAMPEL", "audio_sample_rate/duration_s tidak ada")
    elif spec.get("audio_samples") == durasi * sr:
        lulus("BRIEF-SAMPEL", f"{durasi} dtk x {sr} Hz = tepat {spec['audio_samples']} sampel")
    else:
        gagal("BRIEF-SAMPEL", f"audio_samples={spec.get('audio_samples')} bukan {durasi}*{sr}={durasi * sr}")
    if spec.get("width") and spec.get("height"):
        lulus("BRIEF-RESOLUSI", f"{spec['width']}x{spec['height']}")
    else:
        gagal("BRIEF-RESOLUSI", "width/height tidak ada")

    segs = brief.get("segments") or []
    masalah = []
    if not segs:
        masalah.append("segments kosong")
    else:
        if segs[0].get("start_s") != 0:
            masalah.append(f"segmen pertama mulai {segs[0].get('start_s')}, bukan 0")
        for a, b in zip(segs, segs[1:]):
            if a.get("end_s") != b.get("start_s"):
                masalah.append(f"celah/tumpang tindih {a.get('id')} akhir {a.get('end_s')} -> {b.get('id')} mulai {b.get('start_s')}")
        if isinstance(durasi, (int, float)) and segs[-1].get("end_s") != durasi:
            masalah.append(f"segmen terakhir akhir {segs[-1].get('end_s')}, bukan durasi {durasi}")
        for s in segs:
            if not (isinstance(s.get("start_s"), (int, float)) and isinstance(s.get("end_s"), (int, float))
                    and s["end_s"] > s["start_s"]):
                masalah.append(f"{s.get('id')}: rentang waktu tidak sah")
    if masalah: gagal("BRIEF-SEGMEN", "; ".join(masalah))
    else: lulus("BRIEF-SEGMEN", f"{len(segs)} segmen berurutan menutup 0-{durasi} dtk")

    tanpa_kata = [s.get("id", "?") for s in segs if not str(s.get("keyword", "")).strip()]
    if tanpa_kata: gagal("BRIEF-KATA-KUNCI", f"segmen tanpa kata kunci: {tanpa_kata}")
    else: lulus("BRIEF-KATA-KUNCI", "kata kunci terisi tiap segmen")
    tanpa_prinsip = [s.get("id", "?") for s in segs if not s.get("motion_principles")]
    if tanpa_prinsip: gagal("BRIEF-PRINSIP", f"segmen tanpa prinsip gerak: {tanpa_prinsip}")
    else: lulus("BRIEF-PRINSIP", "prinsip gerak disebut tiap segmen")
    tanpa_narasi = [s.get("id", "?") for s in segs if not str(s.get("narration", "")).strip()]
    if tanpa_narasi: gagal("BRIEF-NARASI", f"segmen tanpa kalimat narasi: {tanpa_narasi}")
    else: lulus("BRIEF-NARASI", "kalimat narasi terisi tiap segmen")

    if brief.get("forbidden"):
        lulus("BRIEF-LARANGAN", f"{len(brief['forbidden'])} larangan eksplisit")
    else:
        gagal("BRIEF-LARANGAN", "forbidden kosong, brief wajib menyebut larangan")
    aset = brief.get("assets")
    if aset is None:
        takbisa("BRIEF-ASET", "assets tidak ada di brief")
    else:
        buruk = [a.get("path", "?") for a in aset
                 if not str(a.get("source", "")).strip() or not str(a.get("license", "")).strip()]
        if buruk: gagal("BRIEF-ASET", f"aset tanpa source/license: {buruk}")
        else: lulus("BRIEF-ASET", f"{len(aset)} aset berlisensi tercatat")

def main():
    if len(sys.argv) != 2:
        print("pakai: preflight.py <scene-spec.json|brief.json>"); return 2
    try:
        spec = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    except Exception as e:
        print(f"TIDAK BISA DIPERIKSA MASUKAN: {e}"); return 2

    if "spec" in spec:  # brief terukur, bukan scene spec
        periksa_brief(spec)
        for status, kode, pesan in hasil:
            print(f"{status} {kode}: {pesan}")
        n_gagal = sum(1 for s, _, _ in hasil if s == "GAGAL")
        print(f"--- {len(hasil)} pemeriksaan brief, {n_gagal} GAGAL")
        return 1 if n_gagal else 0

    segs = spec.get("segments")
    if not segs:
        gagal("STRUKTUR", "segments kosong/tidak ada")
        segs = []

    # ZONA-AMAN + TEKS-KOSONG
    zona = spec.get("safe_zone")
    if not zona:
        takbisa("ZONA-AMAN", "safe_zone tidak ada di scene spec")
    else:
        buruk = []
        for sid, el in teks_layar(spec):
            x, y = el.get("x"), el.get("y")
            w, h = el.get("w", 0), el.get("h", 0)
            if x is None or y is None:
                buruk.append(f"{sid}: elemen tanpa x/y"); continue
            if x < zona["x_min"] or y < zona["y_min"] or x + w > zona["x_max"] or y + h > zona["y_max"]:
                buruk.append(f"{sid}: '{el.get('text','')[:40]}' di ({x},{y}) {w}x{h} keluar zona")
        if buruk: gagal("ZONA-AMAN", "; ".join(buruk))
        else: lulus("ZONA-AMAN", "semua elemen teks di dalam zona aman")
    kosong = [sid for sid, el in teks_layar(spec) if not str(el.get("text", "")).strip()]
    if kosong: gagal("TEKS-KOSONG", f"elemen teks kosong di segmen {kosong}")
    else: lulus("TEKS-KOSONG", "tidak ada elemen teks kosong")

    # KATA-TERLARANG + NOMOR-INTERNAL (teks layar + judul metadata)
    semua_teks = [(sid, str(el.get("text", ""))) for sid, el in teks_layar(spec)]
    judul = (spec.get("metadata") or {}).get("title", "")
    if judul: semua_teks.append(("metadata", judul))
    kena = []
    for sid, t in semua_teks:
        for pola in KATA_TERLARANG:
            if re.search(pola, t, re.I): kena.append(f"{sid}: /{pola}/ dalam '{t[:60]}'")
    if kena: gagal("KATA-TERLARANG", "; ".join(kena))
    else: lulus("KATA-TERLARANG", "tidak ada janji kaya/rekomendasi")
    kena = []
    for sid, t in semua_teks:
        if sid == "metadata": continue
        for pola, nama in POLA_INTERNAL:
            if pola.search(t): kena.append(f"{sid}: {nama} dalam '{t[:60]}'")
    if kena: gagal("NOMOR-INTERNAL", "; ".join(kena))
    else: lulus("NOMOR-INTERNAL", "tidak ada label internal di teks layar")

    # SIDIK-JARI tata letak
    sidik = [s.get("layout_fingerprint") for s in segs]
    if any(not s for s in sidik):
        takbisa("SIDIK-JARI", "ada segmen tanpa layout_fingerprint")
    else:
        berurutan = [sidik[i] for i in range(1, len(sidik)) if sidik[i] == sidik[i-1]]
        sering = [k for k, v in Counter(sidik).items() if v > 2]
        if berurutan or sering:
            gagal("SIDIK-JARI", f"berulang berurutan={berurutan} dipakai>2x={sering}")
        else:
            lulus("SIDIK-JARI", f"{len(sidik)} segmen, pola tidak berulang")

    # KAMERA + PANGGUNG
    tanpa_kamera = [s.get("id", "?") for s in segs if not str(s.get("camera", "")).strip()]
    if tanpa_kamera: gagal("KAMERA", f"segmen tanpa gerakan kamera terdaftar: {tanpa_kamera}")
    else: lulus("KAMERA", "gerakan kamera terdaftar tiap segmen")
    panggung_buruk = [s.get("id", "?") for s in segs if str(s.get("stage", "")).lower() in PANGGUNG_TERLARANG]
    panggung_kosong = [s.get("id", "?") for s in segs if not str(s.get("stage", "")).strip()]
    if panggung_buruk: gagal("PANGGUNG", f"daftar poin/statis sebagai panggung utama: {panggung_buruk}")
    elif panggung_kosong: takbisa("PANGGUNG", f"segmen tanpa stage: {panggung_kosong}")
    else: lulus("PANGGUNG", "panggung ilustrasi/animasi terdaftar tiap segmen")

    # BEAT-ALIGNMENT
    beat_buruk, ada_beat = [], False
    for s in segs:
        waktu = []
        for b in s.get("beats", []):
            ada_beat = True
            if b.get("source") != "alignment":
                beat_buruk.append(f"{s.get('id','?')}: beat source={b.get('source')!r} bukan alignment")
            if isinstance(b.get("t"), (int, float)): waktu.append(b["t"])
        if waktu != sorted(waktu):
            beat_buruk.append(f"{s.get('id','?')}: waktu beat tidak menaik {waktu}")
    if not ada_beat: takbisa("BEAT-ALIGNMENT", "tidak ada beats di scene spec")
    elif beat_buruk: gagal("BEAT-ALIGNMENT", "; ".join(beat_buruk))
    else: lulus("BEAT-ALIGNMENT", "beat dari alignment, waktu menaik")

    # LISENSI aset
    aset = spec.get("assets")
    if aset is None:
        takbisa("LISENSI", "assets tidak ada di scene spec")
    else:
        buruk = [a.get("path", "?") for a in aset
                 if not str(a.get("source", "")).strip() or not str(a.get("license", "")).strip()]
        if buruk: gagal("LISENSI", f"aset tanpa source/license: {buruk}")
        else: lulus("LISENSI", f"{len(aset)} aset berlisensi tercatat")

    # HASHTAG
    meta = spec.get("metadata") or {}
    if "hashtags" not in meta:
        takbisa("HASHTAG", "metadata.hashtags tidak ada")
    elif 3 <= len(meta["hashtags"]) <= 5:
        lulus("HASHTAG", f"{len(meta['hashtags'])} hashtag tertarget")
    else:
        gagal("HASHTAG", f"{len(meta['hashtags'])} hashtag, wajib 3-5")

    for status, kode, pesan in hasil:
        print(f"{status} {kode}: {pesan}")
    n_gagal = sum(1 for s, _, _ in hasil if s == "GAGAL")
    print(f"--- {len(hasil)} pemeriksaan, {n_gagal} GAGAL")
    return 1 if n_gagal else 0

if __name__ == "__main__":
    sys.exit(main())
