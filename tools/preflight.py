#!/usr/bin/env python3
"""Preflight AveniaSTD — gerbang mekanis SEBELUM render HyperFrames.

Daftar periksa docs/PREFLIGHT.md dan kontrak-scene-spec.md, melawan
scene spec JSON (00_plan/scene-spec.json) dan brief terukur (00_plan/brief.json).

Pakai:
  python3 tools/preflight.py <scene-spec.json>
  python3 tools/preflight.py <brief.json>
  python3 tools/preflight.py --brief 00_plan/brief.json --scene-spec 00_plan/scene-spec.json
  python3 tools/preflight.py <file.json> [--type auto|brief|scene-spec] [--strict] [--json]

Status per pemeriksaan: LULUS / GAGAL / TIDAK BISA DIPERIKSA.
Kode keluar: 0 = tidak ada GAGAL (dan tidak ada TIDAK BISA DIPERIKSA bila --strict),
1 = ada GAGAL (atau TIDAK BISA DIPERIKSA bila --strict), 2 = masukan tidak terbaca.
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from collections import Counter
from decimal import Decimal, InvalidOperation
from pathlib import Path
from typing import Any, Iterator

_TOOLS_DIR = str(Path(__file__).resolve().parent)
if _TOOLS_DIR not in sys.path:
    sys.path.insert(0, _TOOLS_DIR)
import _common

KATA_TERLARANG = [
    r"pasti\s+(cuan|untung|kaya)",
    r"dijamin\s+(untung|cuan|kaya|profit)",
    r"garansi\s+(untung|cuan|profit|kaya)",
    r"janji\s+(kaya|untung|cuan)",
    r"rekomendasi\s+(beli|jual|saham|produk|investasi)",
    r"sinyal\s+(beli|jual)",
    r"auto\s*cuan",
    r"cepat\s+kaya",
    r"(tanpa|bebas|nol|0%)\s+risiko",
    r"anti\s+rugi",
    r"100%\s+(untung|cuan|aman|profit)",
    r"profit\s+pasti",
]
POLA_INTERNAL = [
    (re.compile(r"\bvideo\s*#\s*\d+", re.I), "nomor video internal"),
    (re.compile(r"(?<![\w#])#\d{1,3}(?![\w])"), "nomor internal #n"),
    (
        re.compile(r"\b(beat|segmen|adegan|chunk|scene-spec|manifest)\s*#?\s*\d*\b", re.I),
        "istilah produksi",
    ),
    (re.compile(r"\b0[0-5]_(plan|audio|assets|chunks|qc|publish)\b", re.I), "label tahap artifact"),
    (re.compile(r"\bselanjutnya\b", re.I), "kata Selanjutnya di transisi"),
]
PANGGUNG_TERLARANG = {"daftar-poin", "bullet-list", "bullet", "ppt", "statis"}
MIN_HOLD_RATIO = Decimal("0.55")
TIME_EPS = Decimal("1e-6")


def _to_decimal(v: Any) -> Decimal | None:
    if not _common.is_strict_num(v):
        return None
    try:
        return Decimal(str(v))
    except InvalidOperation:
        return None


def _valid_camera(cam: Any) -> bool:
    if _common.non_empty_str(cam):
        return True
    if isinstance(cam, dict):
        return _common.non_empty_str(cam.get("move"))
    return False


def _teks_layar(spec: dict[str, Any]) -> Iterator[tuple[str, dict[str, Any]]]:
    for seg in spec.get("segments") or []:
        if not isinstance(seg, dict):
            continue
        sid = str(seg.get("id", "?"))
        for el in seg.get("elements") or []:
            if isinstance(el, dict) and el.get("type") == "text":
                yield sid, el


def _cek_kata_terlarang(teks_items: list[tuple[str, str]]) -> list[str]:
    kena: list[str] = []
    for sid, t in teks_items:
        for pola in KATA_TERLARANG:
            if re.search(pola, t, re.I):
                kena.append(f"{sid}: /{pola}/ dalam '{t[:60]}'")
    return kena


def _cek_pola_internal(teks_items: list[tuple[str, str]]) -> list[str]:
    kena: list[str] = []
    for sid, t in teks_items:
        for pola, nama in POLA_INTERNAL:
            if pola.search(t):
                kena.append(f"{sid}: {nama} dalam '{t[:60]}'")
    return kena


def periksa_brief(brief: dict[str, Any], rep: _common.Report | None = None) -> _common.Report:
    """Audit brief terukur (workflow/01-riset-naskah/BRIEF-TERUKUR.md)."""
    if rep is None:
        rep = _common.Report()

    identitas_kurang = [
        kunci
        for kunci in ("format", "channel", "account", "style", "hook_promise")
        if not _common.non_empty_str(brief.get(kunci))
    ]
    if identitas_kurang:
        for kunci in identitas_kurang:
            rep.gagal("BRIEF-IDENTITAS", f"{kunci} kosong/tidak valid")
    else:
        rep.lulus("BRIEF-IDENTITAS", "format/kanal/akun/gaya/janji hook terisi")

    spec = brief.get("spec")
    if not isinstance(spec, dict):
        rep.gagal("BRIEF-FRAME", "kunci spec bukan objek")
        rep.takbisa("BRIEF-SAMPEL", "kunci spec tidak valid")
        rep.gagal("BRIEF-RESOLUSI", "kunci spec tidak valid")
        durasi_d: Decimal | None = None
    else:
        durasi_d = _to_decimal(spec.get("duration_s"))
        fps_d = _to_decimal(spec.get("fps"))
        sr_d = _to_decimal(spec.get("audio_sample_rate"))
        frames = spec.get("frames")
        samples = spec.get("audio_samples")

        if durasi_d is None or fps_d is None or durasi_d <= 0 or fps_d <= 0:
            rep.gagal(
                "BRIEF-FRAME",
                f"duration_s/fps tidak sah: {spec.get('duration_s')!r}/{spec.get('fps')!r}",
            )
        elif not _common.is_strict_int(frames):
            rep.gagal("BRIEF-FRAME", f"frames harus int bulat: {frames!r}")
        else:
            expected_frames = durasi_d * fps_d
            if Decimal(frames) == expected_frames:
                rep.lulus(
                    "BRIEF-FRAME",
                    f"{spec['duration_s']} dtk x {spec['fps']} fps = tepat {frames} frame",
                )
            else:
                rep.gagal(
                    "BRIEF-FRAME",
                    f"frames={frames} bukan {spec['duration_s']}*{spec['fps']}={expected_frames}",
                )

        if durasi_d is None or sr_d is None or durasi_d <= 0 or sr_d <= 0:
            rep.takbisa("BRIEF-SAMPEL", "audio_sample_rate/duration_s tidak ada atau tidak sah")
        elif not _common.is_strict_int(samples):
            rep.gagal("BRIEF-SAMPEL", f"audio_samples harus int bulat: {samples!r}")
        else:
            expected_samples = durasi_d * sr_d
            if Decimal(samples) == expected_samples:
                rep.lulus(
                    "BRIEF-SAMPEL",
                    f"{spec['duration_s']} dtk x {spec['audio_sample_rate']} Hz = tepat {samples} sampel",
                )
            else:
                rep.gagal(
                    "BRIEF-SAMPEL",
                    f"audio_samples={samples} bukan {spec['duration_s']}*{spec['audio_sample_rate']}={expected_samples}",
                )

        w, h = spec.get("width"), spec.get("height")
        if _common.is_strict_int(w) and w > 0 and _common.is_strict_int(h) and h > 0:
            rep.lulus("BRIEF-RESOLUSI", f"{w}x{h}")
        else:
            rep.gagal("BRIEF-RESOLUSI", f"width/height tidak valid: {w!r}x{h!r}")

    segs_raw = brief.get("segments")
    if not isinstance(segs_raw, list) or not segs_raw:
        rep.gagal("BRIEF-SEGMEN", "segments kosong/tidak valid")
        rep.takbisa("BRIEF-KATA-KUNCI", "segments kosong")
        rep.takbisa("BRIEF-PRINSIP", "segments kosong")
        rep.takbisa("BRIEF-NARASI", "segments kosong")
        segs: list[dict[str, Any]] = []
    else:
        segs = [s for s in segs_raw if isinstance(s, dict)]
        masalah_seg: list[str] = []
        if len(segs) != len(segs_raw):
            masalah_seg.append("ada elemen segments bukan objek")
        if segs:
            s0 = _to_decimal(segs[0].get("start_s"))
            if s0 is None or abs(s0) > TIME_EPS:
                masalah_seg.append(f"segmen pertama mulai {segs[0].get('start_s')!r}, bukan 0")
            for a, b in zip(segs, segs[1:]):
                ae, bs = _to_decimal(a.get("end_s")), _to_decimal(b.get("start_s"))
                if ae is None or bs is None or abs(ae - bs) > TIME_EPS:
                    masalah_seg.append(
                        f"celah/tumpang tindih {a.get('id')} akhir {a.get('end_s')!r} -> "
                        f"{b.get('id')} mulai {b.get('start_s')!r}"
                    )
            if durasi_d is not None:
                slast = _to_decimal(segs[-1].get("end_s"))
                if slast is None or abs(slast - durasi_d) > TIME_EPS:
                    masalah_seg.append(
                        f"segmen terakhir akhir {segs[-1].get('end_s')!r}, bukan durasi {durasi_d}"
                    )
            for s in segs:
                st, en = _to_decimal(s.get("start_s")), _to_decimal(s.get("end_s"))
                if st is None or en is None or en <= st:
                    masalah_seg.append(f"{s.get('id', '?')}: rentang waktu tidak sah")
        if masalah_seg:
            rep.gagal("BRIEF-SEGMEN", "; ".join(masalah_seg))
        else:
            dur_txt = str(durasi_d) if durasi_d is not None else "?"
            rep.lulus("BRIEF-SEGMEN", f"{len(segs)} segmen berurutan menutup 0-{dur_txt} dtk")

        tanpa_kata = [s.get("id", "?") for s in segs if not _common.non_empty_str(s.get("keyword"))]
        if tanpa_kata:
            rep.gagal("BRIEF-KATA-KUNCI", f"segmen tanpa kata kunci: {tanpa_kata}")
        else:
            rep.lulus("BRIEF-KATA-KUNCI", "kata kunci terisi tiap segmen")

        tanpa_prinsip = []
        for s in segs:
            mp = s.get("motion_principles")
            if isinstance(mp, list):
                ok = any(_common.non_empty_str(x) for x in mp)
            else:
                ok = _common.non_empty_str(mp)
            if not ok:
                tanpa_prinsip.append(s.get("id", "?"))
        if tanpa_prinsip:
            rep.gagal("BRIEF-PRINSIP", f"segmen tanpa prinsip gerak: {tanpa_prinsip}")
        else:
            rep.lulus("BRIEF-PRINSIP", "prinsip gerak disebut tiap segmen")

        tanpa_narasi = [
            s.get("id", "?") for s in segs if not _common.non_empty_str(s.get("narration"))
        ]
        if tanpa_narasi:
            rep.gagal("BRIEF-NARASI", f"segmen tanpa kalimat narasi: {tanpa_narasi}")
        else:
            rep.lulus("BRIEF-NARASI", "kalimat narasi terisi tiap segmen")

    # KATA-TERLARANG di brief
    teks_brief: list[tuple[str, str]] = []
    if _common.non_empty_str(brief.get("hook_promise")):
        teks_brief.append(("hook_promise", brief["hook_promise"]))
    for s in segs:
        sid = str(s.get("id", "?"))
        if _common.non_empty_str(s.get("narration")):
            teks_brief.append((sid, s["narration"]))
        if _common.non_empty_str(s.get("keyword")):
            teks_brief.append((sid, s["keyword"]))
    kena = _cek_kata_terlarang(teks_brief)
    if kena:
        rep.gagal("KATA-TERLARANG", "; ".join(kena))
    else:
        rep.lulus("KATA-TERLARANG", "tidak ada janji kaya/rekomendasi di brief")

    # Gerbang pilot 1 Jan 2027: daftar_transisi, daftar_detail, render_env
    if "daftar_transisi" not in brief or not isinstance(brief.get("daftar_transisi"), list):
        rep.gagal("BRIEF-TRANSISI", "daftar_transisi wajib berupa list")
    else:
        dt = brief["daftar_transisi"]
        bad_t = []
        for idx, t in enumerate(dt):
            if (
                not isinstance(t, dict)
                or not _common.non_empty_str(t.get("dari"))
                or not _common.non_empty_str(t.get("ke"))
                or not _common.non_empty_str(t.get("type"))
            ):
                bad_t.append(idx)
        if bad_t:
            rep.gagal("BRIEF-TRANSISI", f"entri daftar_transisi tidak lengkap di indeks {bad_t}")
        elif len(segs) > 1 and len(dt) < len(segs) - 1:
            rep.gagal(
                "BRIEF-TRANSISI",
                f"daftar_transisi={len(dt)} kurang dari {len(segs) - 1} batas antar-segmen",
            )
        else:
            rep.lulus("BRIEF-TRANSISI", f"{len(dt)} transisi tercatat eksplisit")

    if "daftar_detail" not in brief or not isinstance(brief.get("daftar_detail"), list) or not brief["daftar_detail"]:
        rep.gagal("BRIEF-DETAIL", "daftar_detail wajib list tidak kosong")
    else:
        dd = brief["daftar_detail"]
        bad_d = []
        for idx, d in enumerate(dd):
            if _common.non_empty_str(d):
                continue
            if isinstance(d, dict) and _common.non_empty_str(d.get("item")):
                continue
            bad_d.append(idx)
        if bad_d:
            rep.gagal("BRIEF-DETAIL", f"entri daftar_detail kosong/tidak valid di indeks {bad_d}")
        else:
            rep.lulus("BRIEF-DETAIL", f"{len(dd)} detail tercatat eksplisit")

    renv = brief.get("render_env")
    if renv is None:
        rep.takbisa("BRIEF-RENDER-ENV", "render_env tidak ada di brief")
    elif not isinstance(renv, dict):
        rep.gagal("BRIEF-RENDER-ENV", "render_env bukan objek")
    else:
        err_r = []
        if renv.get("engine") != "hyperframes":
            err_r.append(f"engine={renv.get('engine')!r} (wajib hyperframes)")
        if not _common.non_empty_str(renv.get("mesin")):
            err_r.append("mesin kosong")
        if not _common.non_empty_str(renv.get("renderer")):
            err_r.append("renderer kosong")
        if err_r:
            rep.gagal("BRIEF-RENDER-ENV", "; ".join(err_r))
        else:
            rep.lulus(
                "BRIEF-RENDER-ENV",
                f"engine=hyperframes mesin={renv['mesin']} renderer={renv['renderer']}",
            )

    forbidden = brief.get("forbidden")
    if isinstance(forbidden, list) and any(_common.non_empty_str(x) for x in forbidden):
        rep.lulus("BRIEF-LARANGAN", f"{len(forbidden)} larangan eksplisit")
    else:
        rep.gagal("BRIEF-LARANGAN", "forbidden kosong, brief wajib menyebut larangan")

    aset = brief.get("assets")
    if aset is None:
        rep.takbisa("BRIEF-ASET", "assets tidak ada di brief")
    elif not isinstance(aset, list):
        rep.gagal("BRIEF-ASET", "assets bukan list")
    elif not aset:
        rep.takbisa("BRIEF-ASET", "daftar assets kosong")
    else:
        buruk = []
        for idx, a in enumerate(aset):
            if (
                not isinstance(a, dict)
                or not _common.non_empty_str(a.get("path"))
                or not _common.non_empty_str(a.get("source"))
                or not _common.non_empty_str(a.get("license"))
            ):
                label = a.get("path", f"#{idx}") if isinstance(a, dict) else f"#{idx}"
                buruk.append(label)
        if buruk:
            rep.gagal("BRIEF-ASET", f"aset tanpa path/source/license: {buruk}")
        else:
            rep.lulus("BRIEF-ASET", f"{len(aset)} aset berlisensi tercatat")

    return rep


def periksa_scene_spec(spec: dict[str, Any], rep: _common.Report | None = None) -> _common.Report:
    """Audit scene-spec.json sesuai docs/PREFLIGHT.md dan kontrak-scene-spec.md."""
    if rep is None:
        rep = _common.Report()

    segs_raw = spec.get("segments")
    if not isinstance(segs_raw, list) or not segs_raw:
        rep.gagal("STRUKTUR", "segments kosong/tidak ada")
        segs: list[dict[str, Any]] = []
    else:
        segs = [s for s in segs_raw if isinstance(s, dict)]
        if len(segs) != len(segs_raw):
            rep.gagal("STRUKTUR", "ada elemen segments bukan objek")

    # ZONA-AMAN
    zona = spec.get("safe_zone")
    if not zona:
        rep.takbisa("ZONA-AMAN", "safe_zone tidak ada di scene spec")
    elif not isinstance(zona, dict) or not all(
        _common.is_strict_num(zona.get(k)) for k in ("x_min", "x_max", "y_min", "y_max")
    ) or not (zona["x_min"] < zona["x_max"] and zona["y_min"] < zona["y_max"]):
        rep.gagal("ZONA-AMAN", f"safe_zone tidak lengkap/tidak valid: {zona!r}")
    elif not segs:
        rep.takbisa("ZONA-AMAN", "segments kosong")
    else:
        buruk_zona: list[str] = []
        for s in segs:
            sid = str(s.get("id", "?"))
            for el in s.get("elements") or []:
                if not isinstance(el, dict):
                    continue
                is_text = el.get("type") == "text"
                has_box = all(k in el for k in ("x", "y", "w", "h"))
                if not is_text and not has_box:
                    continue
                x, y = el.get("x"), el.get("y")
                w = el.get("w", 0) if is_text else el.get("w")
                h = el.get("h", 0) if is_text else el.get("h")
                if (
                    not _common.is_strict_num(x)
                    or not _common.is_strict_num(y)
                    or not _common.is_strict_num(w)
                    or not _common.is_strict_num(h)
                    or w < 0
                    or h < 0
                ):
                    buruk_zona.append(f"{sid}: elemen tanpa x/y/w/h valid")
                    continue
                if (
                    x < zona["x_min"]
                    or y < zona["y_min"]
                    or x + w > zona["x_max"]
                    or y + h > zona["y_max"]
                ):
                    lbl = str(el.get("text", el.get("type", "?")))[:40]
                    buruk_zona.append(f"{sid}: '{lbl}' di ({x},{y}) {w}x{h} keluar zona")
        if buruk_zona:
            rep.gagal("ZONA-AMAN", "; ".join(buruk_zona))
        else:
            rep.lulus("ZONA-AMAN", "semua elemen berkoordinat di dalam zona aman")

    # TEKS-KOSONG
    if not segs:
        rep.takbisa("TEKS-KOSONG", "segments kosong")
    else:
        kosong = [sid for sid, el in _teks_layar(spec) if not _common.non_empty_str(el.get("text"))]
        if kosong:
            rep.gagal("TEKS-KOSONG", f"elemen teks kosong di segmen {kosong}")
        else:
            rep.lulus("TEKS-KOSONG", "tidak ada elemen teks kosong")

    # KATA-TERLARANG + NOMOR-INTERNAL
    teks_layar_list = [
        (sid, el["text"])
        for sid, el in _teks_layar(spec)
        if _common.non_empty_str(el.get("text"))
    ]
    meta = spec.get("metadata") if isinstance(spec.get("metadata"), dict) else {}
    cover_slot = meta.get("cover_slot") if isinstance(meta.get("cover_slot"), dict) else {}
    teks_internal_check = list(teks_layar_list)
    if _common.non_empty_str(cover_slot.get("cover_text")):
        teks_internal_check.append(("cover_slot", cover_slot["cover_text"]))

    teks_terlarang_check = list(teks_internal_check)
    if _common.non_empty_str(meta.get("title")):
        teks_terlarang_check.append(("metadata", meta["title"]))

    kena = _cek_kata_terlarang(teks_terlarang_check)
    if kena:
        rep.gagal("KATA-TERLARANG", "; ".join(kena))
    else:
        rep.lulus("KATA-TERLARANG", "tidak ada janji kaya/rekomendasi")

    kena_int = _cek_pola_internal(teks_internal_check)
    if kena_int:
        rep.gagal("NOMOR-INTERNAL", "; ".join(kena_int))
    else:
        rep.lulus("NOMOR-INTERNAL", "tidak ada label internal di teks layar")

    # SIDIK-JARI tata letak
    if not segs:
        rep.takbisa("SIDIK-JARI", "segments kosong")
    else:
        sidik = [s.get("layout_fingerprint") for s in segs]
        if any(not _common.non_empty_str(x) for x in sidik):
            rep.takbisa("SIDIK-JARI", "ada segmen tanpa layout_fingerprint")
        else:
            berurutan = [sidik[i] for i in range(1, len(sidik)) if sidik[i] == sidik[i - 1]]
            sering = [k for k, v in Counter(sidik).items() if v > 2]
            if berurutan or sering:
                rep.gagal("SIDIK-JARI", f"berulang berurutan={berurutan} dipakai>2x={sering}")
            else:
                rep.lulus("SIDIK-JARI", f"{len(sidik)} segmen, pola tidak berulang")

    # KAMERA + PANGGUNG
    if not segs:
        rep.takbisa("KAMERA", "segments kosong")
        rep.takbisa("PANGGUNG", "segments kosong")
    else:
        tanpa_kamera = [s.get("id", "?") for s in segs if not _valid_camera(s.get("camera"))]
        if tanpa_kamera:
            rep.gagal("KAMERA", f"segmen tanpa gerakan kamera valid: {tanpa_kamera}")
        else:
            rep.lulus("KAMERA", "gerakan kamera terdaftar tiap segmen")

        panggung_buruk = [
            s.get("id", "?")
            for s in segs
            if _common.non_empty_str(s.get("stage"))
            and s["stage"].strip().lower() in PANGGUNG_TERLARANG
        ]
        panggung_kosong = [s.get("id", "?") for s in segs if not _common.non_empty_str(s.get("stage"))]
        if panggung_buruk:
            rep.gagal("PANGGUNG", f"daftar poin/statis sebagai panggung utama: {panggung_buruk}")
        elif panggung_kosong:
            rep.takbisa("PANGGUNG", f"segmen tanpa stage: {panggung_kosong}")
        else:
            rep.lulus("PANGGUNG", "panggung ilustrasi/animasi terdaftar tiap segmen")

    # BEAT-ALIGNMENT (intrasegmen & lintas segmen)
    if not segs:
        rep.takbisa("BEAT-ALIGNMENT", "segments kosong")
    else:
        ada_beat = any(isinstance(s.get("beats"), list) and len(s["beats"]) > 0 for s in segs)
        if not ada_beat:
            rep.takbisa("BEAT-ALIGNMENT", "tidak ada beats di scene spec")
        else:
            beat_buruk: list[str] = []
            prev_global_t: Decimal | None = None
            for s in segs:
                sid = str(s.get("id", "?"))
                beats = s.get("beats")
                if not isinstance(beats, list) or not beats:
                    beat_buruk.append(f"{sid}: tidak punya beats")
                    continue
                prev_local_t: Decimal | None = None
                for idx, b in enumerate(beats):
                    if not isinstance(b, dict):
                        beat_buruk.append(f"{sid}[{idx}]: beat bukan objek")
                        continue
                    if b.get("source") != "alignment":
                        beat_buruk.append(
                            f"{sid}[{idx}]: beat source={b.get('source')!r} bukan alignment"
                        )
                    td = _to_decimal(b.get("t"))
                    if td is None:
                        beat_buruk.append(f"{sid}[{idx}]: waktu t hilang/tidak valid ({b.get('t')!r})")
                        continue
                    if prev_local_t is not None and td < prev_local_t:
                        beat_buruk.append(
                            f"{sid}[{idx}]: waktu beat mundur ({td} < {prev_local_t})"
                        )
                    if prev_global_t is not None and td < prev_global_t:
                        beat_buruk.append(
                            f"{sid}[{idx}]: waktu beat mundur lintas segmen ({td} < {prev_global_t})"
                        )
                    prev_local_t = td
                    prev_global_t = td
            if beat_buruk:
                rep.gagal("BEAT-ALIGNMENT", "; ".join(beat_buruk))
            else:
                rep.lulus("BEAT-ALIGNMENT", "beat dari alignment, waktu menaik lintas segmen")

    # Gerbang 1 Jan 2027: INTERVAL-FRAME / SAMPLE
    canvas = spec.get("canvas") if isinstance(spec.get("canvas"), dict) else {}
    has_frame_iv = any("in_frame" in s or "out_frame" in s for s in segs)
    has_sample_iv = any("in_sample" in s or "out_sample" in s for s in segs)
    if not segs or (not has_frame_iv and not has_sample_iv):
        rep.takbisa("INTERVAL-FRAME", "segmen belum mencantumkan in_frame/out_frame")
    else:
        err_iv: list[str] = []
        if has_frame_iv:
            if not _common.is_strict_int(segs[0].get("in_frame")) or segs[0]["in_frame"] != 0:
                err_iv.append(f"in_frame awal={segs[0].get('in_frame')!r}, bukan 0")
            for s in segs:
                inf, outf = s.get("in_frame"), s.get("out_frame")
                if not _common.is_strict_int(inf) or not _common.is_strict_int(outf) or outf <= inf:
                    err_iv.append(f"{s.get('id', '?')}: interval frame tidak valid [{inf!r}, {outf!r})")
            for a, b in zip(segs, segs[1:]):
                if a.get("out_frame") != b.get("in_frame"):
                    err_iv.append(
                        f"celah/tumpang tindih frame {a.get('id')}.out_frame={a.get('out_frame')!r} "
                        f"!= {b.get('id')}.in_frame={b.get('in_frame')!r}"
                    )
            tf = canvas.get("total_frames")
            if _common.is_strict_int(tf) and segs[-1].get("out_frame") != tf:
                err_iv.append(
                    f"out_frame akhir={segs[-1].get('out_frame')!r} != canvas.total_frames={tf}"
                )
        if has_sample_iv:
            if not _common.is_strict_int(segs[0].get("in_sample")) or segs[0]["in_sample"] != 0:
                err_iv.append(f"in_sample awal={segs[0].get('in_sample')!r}, bukan 0")
            for s in segs:
                ins, outs = s.get("in_sample"), s.get("out_sample")
                if not _common.is_strict_int(ins) or not _common.is_strict_int(outs) or outs <= ins:
                    err_iv.append(f"{s.get('id', '?')}: interval sample tidak valid [{ins!r}, {outs!r})")
            for a, b in zip(segs, segs[1:]):
                if a.get("out_sample") != b.get("in_sample"):
                    err_iv.append(
                        f"celah/tumpang tindih sample {a.get('id')}.out_sample={a.get('out_sample')!r} "
                        f"!= {b.get('id')}.in_sample={b.get('in_sample')!r}"
                    )
            ts = canvas.get("total_samples")
            if _common.is_strict_int(ts) and segs[-1].get("out_sample") != ts:
                err_iv.append(
                    f"out_sample akhir={segs[-1].get('out_sample')!r} != canvas.total_samples={ts}"
                )
        if err_iv:
            rep.gagal("INTERVAL-FRAME", "; ".join(err_iv))
        else:
            rep.lulus("INTERVAL-FRAME", "interval setengah terbuka kontinu dan cocok canvas")

    # Gerbang 1 Jan 2027: HOLD-BLUR
    illus_segs = [s for s in segs if isinstance(s.get("illustration"), dict)]
    if not illus_segs:
        rep.takbisa("HOLD-BLUR", "belum ada objek illustration di segmen")
    else:
        err_hb: list[str] = []
        for s in illus_segs:
            sid = str(s.get("id", "?"))
            il = s["illustration"]
            if "hold_ratio" in il:
                hr = _to_decimal(il.get("hold_ratio"))
                if hr is None or hr < MIN_HOLD_RATIO:
                    err_hb.append(f"{sid}: hold_ratio={il.get('hold_ratio')!r} < 0.55")
            if "blur_during_hold_px" in il:
                bp = _to_decimal(il.get("blur_during_hold_px"))
                if bp is None or bp != 0:
                    err_hb.append(f"{sid}: blur_during_hold_px={il.get('blur_during_hold_px')!r} != 0")
        if err_hb:
            rep.gagal("HOLD-BLUR", "; ".join(err_hb))
        else:
            rep.lulus("HOLD-BLUR", "hold_ratio >= 0.55 dan blur saat hold tepat 0px")

    # Gerbang 1 Jan 2027: TRANSISI-SPEC
    if len(segs) <= 1:
        rep.lulus("TRANSISI-SPEC", "hanya 1 segmen (tanpa transisi antar-segmen)")
    else:
        non_final = segs[:-1]
        missing_tr = []
        bad_tr = []
        for s in non_final:
            sid = str(s.get("id", "?"))
            tr = s.get("transition_out")
            if tr is None:
                missing_tr.append(sid)
            elif not isinstance(tr, dict):
                bad_tr.append(f"{sid}: transition_out bukan objek")
            else:
                if not _common.non_empty_str(tr.get("type")):
                    bad_tr.append(f"{sid}: transition_out.type kosong")
                df = tr.get("duration_frames")
                if not _common.is_strict_int(df) or df <= 0:
                    bad_tr.append(f"{sid}: transition_out.duration_frames={df!r} tidak valid")
        if bad_tr:
            rep.gagal("TRANSISI-SPEC", "; ".join(bad_tr))
        elif missing_tr:
            rep.takbisa("TRANSISI-SPEC", f"transition_out belum ada di segmen: {missing_tr}")
        else:
            rep.lulus("TRANSISI-SPEC", f"{len(non_final)} transition_out terdefinisi lengkap")

    # LISENSI aset
    aset = spec.get("assets")
    if aset is None:
        rep.takbisa("LISENSI", "assets tidak ada di scene spec")
    elif not isinstance(aset, list):
        rep.gagal("LISENSI", "assets bukan list")
    elif not aset:
        rep.takbisa("LISENSI", "daftar assets kosong")
    else:
        buruk = []
        for idx, a in enumerate(aset):
            if (
                not isinstance(a, dict)
                or not _common.non_empty_str(a.get("path"))
                or not _common.non_empty_str(a.get("source"))
                or not _common.non_empty_str(a.get("license"))
            ):
                label = a.get("path", f"#{idx}") if isinstance(a, dict) else f"#{idx}"
                buruk.append(label)
        if buruk:
            rep.gagal("LISENSI", f"aset tanpa path/source/license: {buruk}")
        else:
            rep.lulus("LISENSI", f"{len(aset)} aset berlisensi tercatat")

    return rep


def periksa_silang(brief: dict[str, Any], spec: dict[str, Any], rep: _common.Report) -> None:
    """Verifikasi konsistensi silang brief.json <-> scene-spec.json."""
    meta = spec.get("metadata") if isinstance(spec.get("metadata"), dict) else {}
    bspec = brief.get("spec") if isinstance(brief.get("spec"), dict) else {}
    canvas = spec.get("canvas") if isinstance(spec.get("canvas"), dict) else {}
    err: list[str] = []

    for key in ("format", "channel"):
        bv, sv = brief.get(key), meta.get(key)
        if _common.non_empty_str(bv) and _common.non_empty_str(sv) and bv != sv:
            err.append(f"{key} tidak cocok: brief={bv!r} vs scene-spec={sv!r}")

    b_segs = brief.get("segments") if isinstance(brief.get("segments"), list) else []
    s_segs = spec.get("segments") if isinstance(spec.get("segments"), list) else []
    if len(b_segs) != len(s_segs):
        err.append(f"jumlah segmen beda: brief={len(b_segs)} vs scene-spec={len(s_segs)}")

    bf, sf = bspec.get("frames"), canvas.get("total_frames")
    if _common.is_strict_int(bf) and _common.is_strict_int(sf) and bf != sf:
        err.append(f"total frame beda: brief.spec.frames={bf} vs canvas.total_frames={sf}")

    if err:
        rep.gagal("SILANG-BRIEF-SPEC", "; ".join(err))
    else:
        rep.lulus("SILANG-BRIEF-SPEC", "format/kanal/segmen/total frame cocok")


def _load_json_dict(path_str: str) -> dict[str, Any]:
    data = json.loads(Path(path_str).read_text(encoding="utf-8"))
    if not isinstance(data, dict):
        raise ValueError(f"root JSON harus objek, bukan {type(data).__name__}")
    return data


def main() -> int:
    ap = argparse.ArgumentParser(
        description="Gerbang preflight mekanis sebelum render HyperFrames."
    )
    ap.add_argument("file", nargs="?", help="berkas scene-spec.json atau brief.json")
    ap.add_argument(
        "--type",
        choices=["auto", "brief", "scene-spec"],
        default="auto",
        help="paksa mode pemeriksaan (default: auto lewat kunci 'spec')",
    )
    ap.add_argument("--brief", help="path brief.json untuk mode silang")
    ap.add_argument("--scene-spec", help="path scene-spec.json untuk mode silang")
    ap.add_argument(
        "--strict",
        action="store_true",
        help="perlakukan TIDAK BISA DIPERIKSA sebagai gagal (exit 1)",
    )
    ap.add_argument("--json", action="store_true", help="keluaran JSON")
    args = ap.parse_args()

    rep = _common.Report()
    label = "pemeriksaan"

    if args.brief or args.scene_spec:
        brief_obj = None
        spec_obj = None
        try:
            if args.brief:
                brief_obj = _load_json_dict(args.brief)
            if args.scene_spec:
                spec_obj = _load_json_dict(args.scene_spec)
        except Exception as e:  # noqa: BLE001
            print(f"TIDAK BISA DIPERIKSA MASUKAN: {e}")
            return 2
        if brief_obj is not None:
            periksa_brief(brief_obj, rep)
        if spec_obj is not None:
            periksa_scene_spec(spec_obj, rep)
        if brief_obj is not None and spec_obj is not None:
            periksa_silang(brief_obj, spec_obj, rep)
        label = "pemeriksaan gabungan"
    else:
        if not args.file:
            print("pakai: preflight.py <scene-spec.json|brief.json>")
            return 2
        try:
            data = _load_json_dict(args.file)
        except Exception as e:  # noqa: BLE001
            print(f"TIDAK BISA DIPERIKSA MASUKAN: {e}")
            return 2
        is_brief = (args.type == "brief") or (args.type == "auto" and "spec" in data)
        if is_brief:
            periksa_brief(data, rep)
            label = "pemeriksaan brief"
        else:
            periksa_scene_spec(data, rep)
            label = "pemeriksaan"

    if args.json:
        print(json.dumps(rep.to_dict(strict=args.strict), indent=2, ensure_ascii=False))
    else:
        for line in rep.format_lines(label):
            print(line)
    return rep.exit_code(strict=args.strict)


if __name__ == "__main__":
    raise SystemExit(main())
