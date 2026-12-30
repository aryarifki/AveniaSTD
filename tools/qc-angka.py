#!/usr/bin/env python3
"""Gerbang angka QC AveniaSTD — verifikasi master lawan brief terukur.

Prinsip diadaptasi dari verifikasi terukur code2video-nano (Apache 2.0):
master tidak cukup "kelihatan benar", angkanya harus persis brief.
Memeriksa resolusi, fps, jumlah frame persis, durasi, sample rate dan
jumlah sampel audio, peak dan RMS audio, lalu mengekstrak keyframe pada
tengah tiap segmen brief untuk diperiksa mata.

Pakai: python3 tools/qc-angka.py <master> <brief.json> [--out-dir DIR]
Status per pemeriksaan: LULUS / GAGAL / TIDAK BISA DIPERIKSA.
Kode keluar: 0 = tidak ada GAGAL, 1 = ada GAGAL, 2 = masukan tidak terbaca.
"""
import argparse, json, re, subprocess, sys
from fractions import Fraction
from pathlib import Path

hasil = []
def catat(status, kode, pesan): hasil.append((status, kode, pesan))
def lulus(k, p): catat("LULUS", k, p)
def gagal(k, p): catat("GAGAL", k, p)
def takbisa(k, p): catat("TIDAK BISA DIPERIKSA", k, p)

def jalan(cmd):
    return subprocess.run(cmd, capture_output=True, text=True)

def probe(master):
    r = jalan(["ffprobe", "-v", "error", "-count_frames",
               "-show_entries", "stream=codec_type,width,height,avg_frame_rate,"
               "sample_rate,channels,nb_read_frames,duration",
               "-show_entries", "format=duration", "-of", "json", str(master)])
    if r.returncode != 0:
        return None, r.stderr.strip()[:300]
    return json.loads(r.stdout), ""

def sampel_audio(master, channels):
    """Jumlah sampel per kanal: decode PCM s16le, hitung byte."""
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", str(master),
                        "-map", "0:a:0", "-f", "s16le", "-"],
                       capture_output=True)
    if r.returncode != 0 or not channels:
        return None
    return len(r.stdout) // (2 * channels)

def peak_rms(master):
    r = jalan(["ffmpeg", "-i", str(master), "-map", "0:a:0",
               "-af", "volumedetect", "-f", "null", "-"])
    teks = r.stderr
    peak = re.search(r"max_volume:\s*(-?[\d.]+) dB", teks)
    rms = re.search(r"mean_volume:\s*(-?[\d.]+) dB", teks)
    return (float(peak.group(1)) if peak else None,
            float(rms.group(1)) if rms else None)

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("master")
    ap.add_argument("brief")
    ap.add_argument("--out-dir", default="qc-keyframes",
                    help="folder keyframe segmen (bawaan qc-keyframes)")
    args = ap.parse_args()
    master = Path(args.master)
    try:
        brief = json.loads(Path(args.brief).read_text(encoding="utf-8"))
        spec = brief["spec"]
    except Exception as e:
        print(f"TIDAK BISA DIPERIKSA MASUKAN: brief tidak terbaca: {e}")
        return 2
    if not master.exists():
        print(f"TIDAK BISA DIPERIKSA MASUKAN: master tidak ada: {master}")
        return 2
    data, err = probe(master)
    if data is None:
        print(f"TIDAK BISA DIPERIKSA MASUKAN: ffprobe gagal: {err}")
        return 2

    streams = data.get("streams", [])
    video = next((s for s in streams if s["codec_type"] == "video"), None)
    audio = next((s for s in streams if s["codec_type"] == "audio"), None)
    ver = brief.get("verification") or {}

    if video is None:
        gagal("QC-VIDEO", "tidak ada stream video")
    else:
        if (video.get("width"), video.get("height")) == (spec.get("width"), spec.get("height")):
            lulus("QC-RESOLUSI", f"{video['width']}x{video['height']} sesuai brief")
        else:
            gagal("QC-RESOLUSI", f"{video.get('width')}x{video.get('height')} bukan {spec.get('width')}x{spec.get('height')}")
        fps_nyata = float(Fraction(video.get("avg_frame_rate", "0/1")))
        if abs(fps_nyata - spec.get("fps", -1)) < 0.01:
            lulus("QC-FPS", f"{fps_nyata:g} fps sesuai brief")
        else:
            gagal("QC-FPS", f"{fps_nyata:g} fps bukan {spec.get('fps')}")
        frame = int(video.get("nb_read_frames", 0))
        if frame == spec.get("frames"):
            lulus("QC-FRAME", f"tepat {frame} frame")
        else:
            gagal("QC-FRAME", f"{frame} frame, brief menuntut tepat {spec.get('frames')}")
        durasi = float(data.get("format", {}).get("duration", 0))
        toleransi = 1.0 / spec["fps"] if spec.get("fps") else 0.05
        if abs(durasi - spec.get("duration_s", -1)) <= toleransi:
            lulus("QC-DURASI", f"{durasi:.3f} dtk, target {spec['duration_s']} dtk")
        else:
            gagal("QC-DURASI", f"{durasi:.3f} dtk, target {spec.get('duration_s')} dtk")

    if audio is None:
        gagal("QC-AUDIO", "tidak ada stream audio, brief menuntut audio")
    else:
        sr = int(audio.get("sample_rate", 0))
        if sr == spec.get("audio_sample_rate"):
            lulus("QC-SAMPLE-RATE", f"{sr} Hz sesuai brief")
        else:
            gagal("QC-SAMPLE-RATE", f"{sr} Hz bukan {spec.get('audio_sample_rate')}")
        n = sampel_audio(master, int(audio.get("channels", 0)))
        tol = int(ver.get("toleransi_sampel", 2048))
        if n is None:
            takbisa("QC-SAMPEL", "decode audio gagal")
        elif abs(n - spec.get("audio_samples", -1)) <= tol:
            lulus("QC-SAMPEL", f"{n} sampel per kanal, target {spec['audio_samples']} (toleransi {tol})")
        else:
            gagal("QC-SAMPEL", f"{n} sampel per kanal, target tepat {spec.get('audio_samples')} (toleransi {tol})")
        peak, rms = peak_rms(master)
        peak_maks = float(ver.get("peak_max_db", -0.5))
        if peak is None:
            takbisa("QC-PEAK", "volumedetect tidak memberi max_volume")
        elif peak <= peak_maks:
            lulus("QC-PEAK", f"peak {peak:.1f} dB, batas {peak_maks} dB")
        else:
            gagal("QC-PEAK", f"peak {peak:.1f} dB melewati batas {peak_maks} dB")
        rms_min, rms_maks = float(ver.get("rms_min_db", -50)), float(ver.get("rms_max_db", -6))
        if rms is None:
            takbisa("QC-RMS", "volumedetect tidak memberi mean_volume")
        elif rms_min <= rms <= rms_maks:
            lulus("QC-RMS", f"RMS {rms:.1f} dB di antara {rms_min} dan {rms_maks} dB")
        else:
            gagal("QC-RMS", f"RMS {rms:.1f} dB di luar {rms_min}..{rms_maks} dB")

    # Keyframe tengah tiap segmen brief
    out = Path(args.out_dir)
    segs = brief.get("segments") or []
    if not segs:
        takbisa("QC-KEYFRAME", "brief tanpa segments")
    else:
        out.mkdir(parents=True, exist_ok=True)
        dibuat, gagal_kf = [], []
        for s in segs:
            tengah = (float(s["start_s"]) + float(s["end_s"])) / 2
            berkas = out / f"keyframe-{s.get('id', '?')}-{tengah:g}s.jpg"
            r = jalan(["ffmpeg", "-y", "-v", "error", "-ss", str(tengah),
                       "-i", str(master), "-frames:v", "1", str(berkas)])
            if r.returncode == 0 and berkas.exists() and berkas.stat().st_size > 0:
                dibuat.append(berkas.name)
            else:
                gagal_kf.append(s.get("id", "?"))
        if gagal_kf:
            gagal("QC-KEYFRAME", f"gagal ekstrak segmen {gagal_kf}")
        else:
            lulus("QC-KEYFRAME", f"{len(dibuat)} keyframe di {out}/: {', '.join(dibuat)}")

    for status, kode, pesan in hasil:
        print(f"{status} {kode}: {pesan}")
    n_gagal = sum(1 for s, _, _ in hasil if s == "GAGAL")
    print(f"--- {len(hasil)} pemeriksaan angka, {n_gagal} GAGAL")
    return 1 if n_gagal else 0

if __name__ == "__main__":
    sys.exit(main())
