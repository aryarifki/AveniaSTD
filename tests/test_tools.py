"""Suite uji offline (stdlib unittest) untuk seluruh alat di AveniaSTD/tools/."""
from __future__ import annotations

import argparse
import base64
import importlib.util
import io
import json
import os
import struct
import subprocess
import sys
import tempfile
import unittest
import wave
from pathlib import Path
from unittest import mock

REPO_ROOT = Path(__file__).resolve().parent.parent
TOOLS_DIR = REPO_ROOT / "tools"


def _load_tool(name: str, filename: str):
    path = TOOLS_DIR / filename
    spec = importlib.util.spec_from_file_location(name, path)
    assert spec and spec.loader
    mod = importlib.util.module_from_spec(spec)
    sys.modules[name] = mod
    spec.loader.exec_module(mod)
    return mod


def _make_wav_bytes(pcm: bytes, sample_rate: int = 24000, channels: int = 1) -> bytes:
    buf = io.BytesIO()
    with wave.open(buf, "wb") as wf:
        wf.setnchannels(channels)
        wf.setsampwidth(2)
        wf.setframerate(sample_rate)
        wf.writeframes(pcm)
    return buf.getvalue()


def _tone_pcm(duration_s: float, sample_rate: int = 24000, amp: int = 8000) -> bytes:
    n = int(duration_s * sample_rate)
    return struct.pack(f"<{n}h", *([amp, -amp] * (n // 2 + 1))[:n])


def _silence_pcm(duration_s: float, sample_rate: int = 24000) -> bytes:
    n = int(duration_s * sample_rate)
    return b"\x00\x00" * n


class TestCommon(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.common = _load_tool("avenia_common", "_common.py")

    def test_strict_type_helpers(self) -> None:
        self.assertTrue(self.common.is_strict_int(10))
        self.assertFalse(self.common.is_strict_int(True))
        self.assertFalse(self.common.is_strict_int(10.0))
        self.assertTrue(self.common.is_strict_num(10.5))
        self.assertFalse(self.common.is_strict_num(False))
        self.assertFalse(self.common.is_strict_num(float("nan")))
        self.assertFalse(self.common.is_strict_num(float("inf")))
        self.assertTrue(self.common.non_empty_str("ok"))
        self.assertFalse(self.common.non_empty_str("   "))
        self.assertFalse(self.common.non_empty_str(None))

    def test_atomic_write_and_sha256(self) -> None:
        with tempfile.TemporaryDirectory() as d:
            p = Path(d) / "sub" / "data.json"
            self.common.atomic_write_json(p, {"halo": "dunia"})
            self.assertEqual(json.loads(p.read_text(encoding="utf-8")), {"halo": "dunia"})
            self.assertEqual(len(self.common.sha256_file(p)), 64)
            # pastikan tidak ada sisa file .tmp
            self.assertEqual([f.name for f in p.parent.iterdir()], ["data.json"])

    def test_safe_resolve_under_and_publish_path(self) -> None:
        with tempfile.TemporaryDirectory() as d:
            base = Path(d)
            ok = self.common.safe_resolve_under(base, "03_chunks/c1.mp4")
            self.assertEqual(ok, (base / "03_chunks/c1.mp4").resolve())
            with self.assertRaises(ValueError):
                self.common.safe_resolve_under(base, "../luar.mp4")
            with self.assertRaises(ValueError):
                self.common.safe_resolve_under(base, "/etc/passwd")
            with self.assertRaises(ValueError):
                self.common.safe_resolve_under(base, "")
            self.assertTrue(self.common.is_publish_path(base / "05_publish" / "master.mp4"))
            self.assertFalse(self.common.is_publish_path(base / "03_chunks" / "c1.mp4"))


class TestVoGemini(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.vg = _load_tool("avenia_vo_gemini", "vo-gemini.py")

    def test_build_request_uses_speech_metadata_not_text(self) -> None:
        body = self.vg.build_request_body(
            "gemini-3.8-flash-tts", "Orus", "Kalimat bersih.", "Nada tenang tegas."
        )
        content = body["input"][0]["content"][0]
        self.assertEqual(content["text"], "Kalimat bersih.")
        self.assertNotIn("DIRECTOR'S NOTES", content["text"])
        self.assertEqual(
            content["annotations"],
            [{"type": "speech_metadata", "style": "Nada tenang tegas."}],
        )
        self.assertEqual(body["response_format"], {"type": "audio", "mime_type": "audio/wav"})
        self.assertEqual(body["generation_config"], {"speech_config": [{"voice": "Orus"}]})

    def test_extract_audio_from_interactions_response(self) -> None:
        wav_bytes = _make_wav_bytes(_tone_pcm(0.1))
        b64 = base64.b64encode(wav_bytes).decode()
        resp = {
            "status": "completed",
            "steps": [
                {"type": "model_output", "content": [{"type": "text", "text": "ok"}]},
                {
                    "type": "model_output",
                    "content": [{"type": "audio", "data": b64, "mime_type": "audio/wav"}],
                },
            ],
        }
        raw, mime = self.vg.extract_audio_from_response(resp)
        self.assertEqual(raw, wav_bytes)
        self.assertEqual(mime, "audio/wav")

        with self.assertRaises(RuntimeError):
            self.vg.extract_audio_from_response({"status": "failed", "error": {"message": "boom"}})
        with self.assertRaises(RuntimeError):
            self.vg.extract_audio_from_response({"status": "completed", "steps": []})

    def test_no_double_riff_header_and_raw_pcm_wrapped(self) -> None:
        with tempfile.TemporaryDirectory() as d:
            td = Path(d)
            pcm = _tone_pcm(0.2)
            wav_in = _make_wav_bytes(pcm, sample_rate=24000)
            out1 = td / "from_wav.wav"
            info1 = self.vg.save_audio_wav(wav_in, "audio/wav", out1)
            b1 = out1.read_bytes()
            self.assertEqual(b1.count(b"RIFF"), 1)
            self.assertAlmostEqual(info1["duration_s"], 0.2, places=2)

            out2 = td / "from_pcm.wav"
            info2 = self.vg.save_audio_wav(pcm, "audio/l16;rate=24000", out2)
            b2 = out2.read_bytes()
            self.assertEqual(b2.count(b"RIFF"), 1)
            self.assertEqual(info2["sample_rate"], 24000)
            self.assertAlmostEqual(info2["duration_s"], 0.2, places=2)

            # helper wav_wrap juga aman terhadap RIFF
            out3 = td / "wrap_safe.wav"
            self.vg.wav_wrap(wav_in, out3)
            self.assertEqual(out3.read_bytes().count(b"RIFF"), 1)

    def test_read_script_case_insensitive_frontmatter_paragraphs(self) -> None:
        with tempfile.TemporaryDirectory() as d:
            md = Path(d) / "naskah.md"
            md.write_text(
                "---\ntitle: Uji\n---\n# Judul\n\n## Metadata\nKanal: jaritangan\n\n"
                "## Teks Narasi\nParagraf satu   dengan spasi.\n\nParagraf dua.\n\n## Catatan\nAbaikan.\n",
                encoding="utf-8",
            )
            self.assertEqual(
                self.vg.read_script(md), "Paragraf satu dengan spasi.\n\nParagraf dua."
            )

            fb = Path(d) / "fallback.md"
            fb.write_text(
                "# Header\n| col | val |\n|---|---|\n> - **Teks** `kode`.\n",
                encoding="utf-8",
            )
            self.assertEqual(self.vg.read_script(fb), "Teks kode.")

    def test_analyze_pcm_detects_pause_gaps(self) -> None:
        pcm = (
            _silence_pcm(0.3)
            + _tone_pcm(0.5)
            + _silence_pcm(0.92)
            + _tone_pcm(0.5)
            + _silence_pcm(0.3)
        )
        info = self.vg.analyze_pcm(pcm, sample_rate=24000)
        self.assertEqual(len(info["pause_gaps_s"]), 1)
        self.assertAlmostEqual(info["pause_median_s"], 0.92, delta=0.05)

    def test_parse_http_error_and_commented_key_ignored(self) -> None:
        err_json = json.dumps(
            {"error": {"status": "INVALID_ARGUMENT", "message": "pesan jelas"}}
        ).encode()
        parsed = self.vg.parse_http_error(400, err_json)
        self.assertIn("INVALID_ARGUMENT", parsed)
        self.assertIn("pesan jelas", parsed)

        with tempfile.TemporaryDirectory() as d:
            fake_home = Path(d)
            (fake_home / "telegram_bot.py").write_text(
                '# GEMINI_API_KEY = "SALAH_KOMENTAR"\nGEMINI_API_KEY = "KUNCI_VALID"\n',
                encoding="utf-8",
            )
            with mock.patch.dict(os.environ, {"GEMINI_API_KEY": "", "GOOGLE_API_KEY": ""}):
                with mock.patch.object(Path, "home", return_value=fake_home):
                    self.assertEqual(self.vg.get_api_key(), "KUNCI_VALID")

    def test_cli_qris_dry_run_style_file_and_model_reject(self) -> None:
        with tempfile.TemporaryDirectory() as d:
            td = Path(d)
            qris_txt = td / "qris.txt"
            qris_txt.write_text("Bayar pakai QRIS sekarang.", encoding="utf-8")
            r_qris = subprocess.run(
                [sys.executable, str(TOOLS_DIR / "vo-gemini.py"), str(qris_txt), "--dry-run"],
                capture_output=True,
                text=True,
            )
            self.assertEqual(r_qris.returncode, 2)

            style_f = td / "style.txt"
            style_f.write_text("Nada hangat dan tenang.", encoding="utf-8")
            status_f = td / "status.json"
            r_ok = subprocess.run(
                [
                    sys.executable,
                    str(TOOLS_DIR / "vo-gemini.py"),
                    str(qris_txt),
                    "--allow-qris",
                    "--style-file",
                    str(style_f),
                    "--dry-run",
                    "--json",
                    "--status-out",
                    str(status_f),
                ],
                capture_output=True,
                text=True,
            )
            self.assertEqual(r_ok.returncode, 0, r_ok.stderr)
            payload = json.loads(r_ok.stdout)
            self.assertEqual(payload["status"], "DRY_RUN_OK")
            self.assertEqual(
                payload["payload"]["input"][0]["content"][0]["annotations"][0]["style"],
                "Nada hangat dan tenang.",
            )
            self.assertTrue(status_f.is_file())

            r_bad_model = subprocess.run(
                [
                    sys.executable,
                    str(TOOLS_DIR / "vo-gemini.py"),
                    str(qris_txt),
                    "--model",
                    "gemini-2.5-flash-preview-tts",
                ],
                capture_output=True,
                text=True,
            )
            self.assertEqual(r_bad_model.returncode, 2)


class TestPreflight(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.pf = _load_tool("avenia_preflight", "preflight.py")

    def _valid_brief(self, dur_s: float = 4.1) -> dict:
        frames = round(dur_s * 30)
        samples = round(dur_s * 48000)
        return {
            "format": "format-2",
            "channel": "jaritangan",
            "account": "instagram-jaritangan.studio",
            "style": "poster-kinetik",
            "hook_promise": "Kenali bocor halus di dompet harian.",
            "spec": {
                "width": 1080,
                "height": 1920,
                "fps": 30,
                "duration_s": dur_s,
                "frames": frames,
                "audio_sample_rate": 48000,
                "audio_samples": samples,
            },
            "render_env": {
                "engine": "hyperframes",
                "mesin": "vm-antigravity",
                "renderer": "swiftshader",
            },
            "segments": [
                {
                    "id": "b1",
                    "start_s": 0,
                    "end_s": dur_s,
                    "narration": "Uang kecil sering keluar tanpa terasa.",
                    "keyword": "BOCOR",
                    "motion_principles": ["staging"],
                }
            ],
            "daftar_transisi": [],
            "daftar_detail": [{"segment": "b1", "item": "struk belanja 5 baris"}],
            "forbidden": ["tanpa janji kaya"],
            "assets": [{"path": "native", "source": "sendiri", "license": "milik sendiri"}],
        }

    def _valid_scene_spec(self) -> dict:
        return {
            "metadata": {
                "format": "format-2",
                "channel": "jaritangan",
                "title": "Bocor halus harian",
                "cover_slot": {"frame": 10, "cover_text": "BOCOR HALUS"},
            },
            "canvas": {"width": 1080, "height": 1920, "fps": 30, "total_frames": 120, "total_samples": 192000},
            "safe_zone": {"x_min": 80, "x_max": 1000, "y_min": 200, "y_max": 1600},
            "assets": [{"path": "native", "source": "sendiri", "license": "milik sendiri"}],
            "segments": [
                {
                    "id": "b1",
                    "in_frame": 0,
                    "out_frame": 60,
                    "in_sample": 0,
                    "out_sample": 96000,
                    "stage": "struk_stage",
                    "layout_fingerprint": "A:kiri:dolly",
                    "camera": {"move": "dolly_in"},
                    "illustration": {"hold_ratio": 0.65, "blur_during_hold_px": 0},
                    "transition_out": {"type": "spill_wipe", "duration_frames": 10},
                    "beats": [
                        {"t": 0.0, "source": "alignment"},
                        {"t": 1.5, "source": "alignment"},
                    ],
                    "elements": [{"type": "text", "text": "bocor halus", "x": 100, "y": 300, "w": 400, "h": 80}],
                },
                {
                    "id": "b2",
                    "in_frame": 60,
                    "out_frame": 120,
                    "in_sample": 96000,
                    "out_sample": 192000,
                    "stage": "dompet_stage",
                    "layout_fingerprint": "B:kanan:pan",
                    "camera": {"move": "pan_up"},
                    "illustration": {"hold_ratio": 0.7, "blur_during_hold_px": 0},
                    "beats": [{"t": 2.1, "source": "alignment"}],
                    "elements": [{"type": "text", "text": "catat tiap hari", "x": 100, "y": 300, "w": 400, "h": 80}],
                },
            ],
        }

    def test_decimal_precision_all_tenths(self) -> None:
        for tenths in range(10, 601):
            dur = tenths / 10.0
            rep = self.pf.periksa_brief(self._valid_brief(dur))
            self.assertEqual(rep.n_gagal, 0, f"dur={dur} gagal: {rep.entries}")

    def test_null_and_empty_dict_rejected(self) -> None:
        brief = {
            "format": None,
            "channel": None,
            "account": None,
            "style": None,
            "hook_promise": None,
            "spec": {"width": True, "height": 1920, "fps": 30, "duration_s": 1, "frames": 30, "audio_sample_rate": 48000, "audio_samples": 48000},
            "segments": [{"id": "b1", "start_s": 0, "end_s": 1, "keyword": None, "motion_principles": [], "narration": None}],
            "forbidden": ["   "],
            "assets": [{"path": None, "source": None, "license": None}],
        }
        rep_b = self.pf.periksa_brief(brief)
        failed_codes = {k for s, k, _ in rep_b.entries if s == "GAGAL"}
        for expected in (
            "BRIEF-IDENTITAS",
            "BRIEF-RESOLUSI",
            "BRIEF-KATA-KUNCI",
            "BRIEF-PRINSIP",
            "BRIEF-NARASI",
            "BRIEF-LARANGAN",
            "BRIEF-ASET",
            "BRIEF-TRANSISI",
            "BRIEF-DETAIL",
        ):
            self.assertIn(expected, failed_codes)

        ss = {
            "segments": [
                {
                    "id": "b1",
                    "camera": {},
                    "stage": None,
                    "illustration": {"hold_ratio": 0.4, "blur_during_hold_px": 2},
                    "beats": [{"t": None, "source": "alignment"}],
                    "elements": [{"type": "text", "text": None}],
                }
            ]
        }
        rep_s = self.pf.periksa_scene_spec(ss)
        failed_s = {k for s, k, _ in rep_s.entries if s == "GAGAL"}
        for expected in ("TEKS-KOSONG", "KAMERA", "HOLD-BLUR", "BEAT-ALIGNMENT"):
            self.assertIn(expected, failed_s)
        self.assertEqual(rep_s.exit_code(strict=True), 1)

    def test_cross_segment_beat_and_interval_and_cli_modes(self) -> None:
        ss = self._valid_scene_spec()
        rep_ok = self.pf.periksa_scene_spec(ss)
        self.assertEqual(rep_ok.n_gagal, 0, rep_ok.entries)
        self.assertEqual(rep_ok.n_takbisa, 0, rep_ok.entries)

        ss["segments"][1]["beats"][0]["t"] = 0.5  # mundur lintas segmen
        ss["segments"][1]["in_frame"] = 61  # celah frame
        rep_bad = self.pf.periksa_scene_spec(ss)
        bad_codes = {k for s, k, _ in rep_bad.entries if s == "GAGAL"}
        self.assertIn("BEAT-ALIGNMENT", bad_codes)
        self.assertIn("INTERVAL-FRAME", bad_codes)

        with tempfile.TemporaryDirectory() as d:
            td = Path(d)
            bp = td / "brief.json"
            sp = td / "scene-spec.json"
            brief_2 = self._valid_brief(4.0)
            brief_2["segments"] = [
                {
                    "id": "b1",
                    "start_s": 0,
                    "end_s": 2,
                    "narration": "Uang kecil sering keluar tanpa terasa.",
                    "keyword": "BOCOR",
                    "motion_principles": ["staging"],
                },
                {
                    "id": "b2",
                    "start_s": 2,
                    "end_s": 4,
                    "narration": "Catat pengeluaran harianmu.",
                    "keyword": "CATAT",
                    "motion_principles": ["timing"],
                },
            ]
            brief_2["daftar_transisi"] = [
                {"dari": "b1", "ke": "b2", "type": "spill_wipe", "duration_frames": 10}
            ]
            bp.write_text(json.dumps(brief_2), encoding="utf-8")
            sp.write_text(json.dumps(self._valid_scene_spec()), encoding="utf-8")
            r = subprocess.run(
                [sys.executable, str(TOOLS_DIR / "preflight.py"), "--brief", str(bp), "--scene-spec", str(sp), "--strict", "--json"],
                capture_output=True,
                text=True,
            )
            self.assertEqual(r.returncode, 0, r.stdout)
            self.assertEqual(json.loads(r.stdout)["status"], "LULUS")

            arr = td / "arr.json"
            arr.write_text('["spec"]', encoding="utf-8")
            r2 = subprocess.run(
                [sys.executable, str(TOOLS_DIR / "preflight.py"), str(arr)],
                capture_output=True,
                text=True,
            )
            self.assertEqual(r2.returncode, 2)


class TestGabung(unittest.TestCase):
    def _write_chunk(self, path: Path, content: bytes = b"chunk") -> str:
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(content)
        return _load_tool("avenia_common", "_common.py").sha256_file(path)

    def test_missing_manifest_and_strict_chunk_validation(self) -> None:
        with tempfile.TemporaryDirectory() as d:
            td = Path(d)
            r_miss = subprocess.run(
                [sys.executable, str(TOOLS_DIR / "gabung.py"), "--manifest", str(td / "no.json"), "--out", str(td / "out.mp4")],
                capture_output=True,
                text=True,
            )
            self.assertEqual(r_miss.returncode, 2)

            c1 = td / "03_chunks" / "c1.mp4"
            h1 = self._write_chunk(c1)

            # Tanpa output_sha256
            m = td / "m.json"
            m.write_text(json.dumps({"chunks": [{"id": "c1", "engine": "hyperframes", "status": "done", "path": "03_chunks/c1.mp4"}]}))
            r_nohash = subprocess.run(
                [sys.executable, str(TOOLS_DIR / "gabung.py"), "--manifest", str(m), "--out", str(td / "out.mp4"), "--skip-probe"],
                capture_output=True,
                text=True,
            )
            self.assertEqual(r_nohash.returncode, 1)

            # Status failed
            m.write_text(json.dumps({"chunks": [{"id": "c1", "engine": "hyperframes", "status": "failed", "path": "03_chunks/c1.mp4", "output_sha256": h1}]}))
            r_fail = subprocess.run(
                [sys.executable, str(TOOLS_DIR / "gabung.py"), "--manifest", str(m), "--out", str(td / "out.mp4"), "--skip-probe"],
                capture_output=True,
                text=True,
            )
            self.assertEqual(r_fail.returncode, 1)

            # Path traversal
            m.write_text(json.dumps({"chunks": [{"id": "c1", "engine": "hyperframes", "status": "done", "path": "../outside.mp4", "output_sha256": h1}]}))
            r_trav = subprocess.run(
                [sys.executable, str(TOOLS_DIR / "gabung.py"), "--manifest", str(m), "--out", str(td / "out.mp4"), "--skip-probe"],
                capture_output=True,
                text=True,
            )
            self.assertEqual(r_trav.returncode, 1)

            # Valid dry-run --json
            m.write_text(json.dumps({"chunks": [{"id": "c1", "engine": "hyperframes", "status": "done", "path": "03_chunks/c1.mp4", "output_sha256": h1}]}))
            r_ok = subprocess.run(
                [sys.executable, str(TOOLS_DIR / "gabung.py"), "--manifest", str(m), "--out", str(td / "out.mp4"), "--skip-probe", "--dry-run", "--json"],
                capture_output=True,
                text=True,
            )
            self.assertEqual(r_ok.returncode, 0, r_ok.stdout)
            self.assertEqual(json.loads(r_ok.stdout)["status"], "DRY_RUN_OK")

            # Proteksi overwrite 05_publish
            pub = td / "05_publish" / "master.mp4"
            pub.parent.mkdir(parents=True, exist_ok=True)
            pub.write_bytes(b"existing")
            r_pub = subprocess.run(
                [sys.executable, str(TOOLS_DIR / "gabung.py"), "--manifest", str(m), "--out", str(pub), "--skip-probe"],
                capture_output=True,
                text=True,
            )
            self.assertEqual(r_pub.returncode, 1)
            self.assertIn("05_publish", r_pub.stdout)

    def test_probe_bypass_closed_and_escape_concat(self) -> None:
        gb = _load_tool("avenia_gabung", "gabung.py")
        self.assertEqual(gb._escape_concat_path(Path("/tmp/a'b.mp4")), "/tmp/a'\\''b.mp4")

        with tempfile.TemporaryDirectory() as d:
            td = Path(d)
            c1 = td / "c1.mp4"
            c2 = td / "c2.mp4"
            h1 = self._write_chunk(c1, b"1")
            h2 = self._write_chunk(c2, b"2")
            m = td / "manifest.json"
            m.write_text(
                json.dumps(
                    {
                        "master_spec": {"width": 1080, "height": 1920, "fps": 30, "codec": "h264"},
                        "chunks": [
                            {"id": "c1", "engine": "hyperframes", "status": "done", "path": "c1.mp4", "output_sha256": h1},
                            {"id": "c2", "engine": "hyperframes", "status": "done", "path": "c2.mp4", "output_sha256": h2},
                        ],
                    }
                )
            )
            # 1 dari 2 probe gagal -> wajib gagal (tidak boleh bypass all(spek))
            with mock.patch.object(sys, "argv", ["gabung.py", "--manifest", str(m), "--out", str(td / "out.mp4"), "--dry-run"]):
                with mock.patch.object(gb.shutil, "which", return_value="/usr/bin/ffprobe"):
                    with mock.patch.object(
                        gb,
                        "probe_chunk",
                        side_effect=[
                            {"video_sig": ("h264", "High", "yuv420p", 1080, 1920, "30/1"), "audio_sig": None, "codec_name": "h264", "width": 1080, "height": 1920, "fps": 30.0, "nb_frames": 30},
                            None,
                        ],
                    ):
                        self.assertEqual(gb.main(), 1)


class TestCekVersi(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.cv = _load_tool("avenia_cek_versi", "cek-versi.py")

    def test_self_test_and_offline_non_semver(self) -> None:
        self.assertEqual(self.cv.self_test(), 0)
        self.assertEqual(self.cv.ver("8.0"), (8, 0, 0))
        self.assertEqual(self.cv.ver("156.0.8078.159"), (156, 0, 8078, 159))

        with mock.patch.object(self.cv, "ambil", return_value=None):
            with mock.patch.object(self.cv, "versi_hyperframes", return_value=None):
                with mock.patch.object(self.cv, "versi_node", return_value="22.22.0"):
                    with mock.patch.object(self.cv, "versi_ffmpeg", return_value="N-118234-gabcdef"):
                        with mock.patch.object(self.cv, "versi_chromium", return_value=None):
                            buf = io.StringIO()
                            args = argparse.Namespace(
                                format="format-2",
                                engine="hyperframes",
                                brief=None,
                                skill=None,
                                json=True,
                                write_brief=False,
                                write_manifest=None,
                                strict=False,
                            )
                            with mock.patch.object(sys, "stdout", buf):
                                rc = self.cv.jalankan(args)
                            self.assertEqual(rc, 1)
                            data = json.loads(buf.getvalue())
                            self.assertNotEqual(data["status"], "SAMA")
                            self.assertEqual(data["status"], "TIDAK TERPASANG")

    def test_chromium_source_ffmpeg_regex_gsap_and_write_files(self) -> None:
        cft_json = json.dumps({"channels": {"Stable": {"version": "156.0.8078.99"}}}).encode()
        ff_html = b'<a href="ffmpeg-8.0.tar.xz">8.0</a><a href="ffmpeg-7.1.2.tar.xz">7.1.2</a>'
        with mock.patch.object(self.cv, "ambil", side_effect=lambda u, timeout=12: cft_json if "chrome-for-testing" in u else ff_html):
            self.assertEqual(self.cv.terbaru_chromium(), "156.0.8078.99")
            self.assertEqual(self.cv.terbaru_ffmpeg(), "8.0")
        gsap = self.cv.baca_gsap_sumber()
        self.assertEqual(len(gsap), 5)

        with tempfile.TemporaryDirectory() as d:
            td = Path(d)
            bp = td / "brief.json"
            mp = td / "manifest.json"
            bp.write_text(json.dumps({"format": "format-2"}), encoding="utf-8")
            mp.write_text(json.dumps({"format": "format-2"}), encoding="utf-8")
            with mock.patch.object(self.cv, "ambil", return_value=None):
                with mock.patch.object(self.cv, "versi_hyperframes", return_value="0.10.85"):
                    with mock.patch.object(self.cv, "versi_node", return_value="22.22.0"):
                        with mock.patch.object(self.cv, "versi_ffmpeg", return_value="6.1.1"):
                            with mock.patch.object(self.cv, "versi_chromium", return_value="135.0.0.0"):
                                args = argparse.Namespace(
                                    format=None,
                                    engine="hyperframes",
                                    brief=str(bp),
                                    skill=None,
                                    json=True,
                                    write_brief=True,
                                    write_manifest=str(mp),
                                    strict=False,
                                )
                                with mock.patch.object(sys, "stdout", io.StringIO()):
                                    rc = self.cv.jalankan(args)
                                self.assertEqual(rc, 0)
            self.assertIn("cek_versi", json.loads(bp.read_text(encoding="utf-8")))
            self.assertIn("cek_versi", json.loads(mp.read_text(encoding="utf-8")))

    def test_versi_hyperframes_never_calls_npx_yes(self) -> None:
        with tempfile.TemporaryDirectory() as d:
            with mock.patch.dict(os.environ, {"HYPERFRAMES_HOME": d}):
                with mock.patch.object(self.cv.shutil, "which", return_value=None):
                    with mock.patch.object(self.cv.subprocess, "run") as mrun:
                        self.assertIsNone(self.cv.versi_hyperframes())
                        for call in mrun.call_args_list:
                            self.assertNotIn("--yes", call.args[0])


class TestManifest(unittest.TestCase):
    def test_create_defaults_validate_and_subcommands(self) -> None:
        with tempfile.TemporaryDirectory() as d:
            td = Path(d)
            mp = td / "manifest.json"
            r1 = subprocess.run(
                [
                    sys.executable,
                    str(TOOLS_DIR / "manifest.py"),
                    "create",
                    "--format",
                    "format-2",
                    "--channel",
                    "jaritangan",
                    "--episode",
                    "ep01",
                    "--slug",
                    "uji",
                    "--title",
                    "Uji Vertikal",
                    "--init-dirs",
                    "--out",
                    str(mp),
                ],
                capture_output=True,
                text=True,
            )
            self.assertEqual(r1.returncode, 0, r1.stderr)
            m = json.loads(mp.read_text(encoding="utf-8"))
            self.assertEqual((m["master_spec"]["width"], m["master_spec"]["height"]), (1080, 1920))
            self.assertEqual(m["format"], "format-2")
            self.assertEqual(m["cek_versi"]["status"], "BELUM_DIJALANKAN")
            self.assertTrue((td / "05_publish").is_dir())

            # Tolak overwrite tanpa --force
            r_ow = subprocess.run(
                [sys.executable, str(TOOLS_DIR / "manifest.py"), "create", "--channel", "jaritangan", "--episode", "ep01", "--slug", "uji", "--title", "Baru", "--out", str(mp)],
                capture_output=True,
                text=True,
            )
            self.assertEqual(r_ow.returncode, 1)

            # Subcommand update atomik
            c1 = td / "03_chunks" / "c1.mp4"
            c1.write_bytes(b"video-data")
            vo = td / "01_audio" / "vo.wav"
            vo.write_bytes(_make_wav_bytes(_tone_pcm(0.1)))
            cvf = td / "cv.json"
            cvf.write_text(json.dumps({"waktu": "2027-01-02T00:00:00Z", "status": "SAMA", "tabel": []}))

            self.assertEqual(
                subprocess.run([sys.executable, str(TOOLS_DIR / "manifest.py"), "set-cek-versi", str(mp), str(cvf)], capture_output=True).returncode,
                0,
            )
            self.assertEqual(
                subprocess.run([sys.executable, str(TOOLS_DIR / "manifest.py"), "add-chunk", str(mp), "--id", "c1", "--start", "0", "--end", "10", "--expected-frames", "300", "--path", "03_chunks/c1.mp4", "--input-hash", "a" * 64], capture_output=True).returncode,
                0,
            )
            self.assertEqual(
                subprocess.run([sys.executable, str(TOOLS_DIR / "manifest.py"), "add-asset", str(mp), "--path", "native", "--source", "sendiri", "--license", "milik sendiri"], capture_output=True).returncode,
                0,
            )
            self.assertEqual(
                subprocess.run([sys.executable, str(TOOLS_DIR / "manifest.py"), "set-qc", str(mp), "--gate", "QC-FRAME", "--status", "LULUS", "--value", "300"], capture_output=True).returncode,
                0,
            )
            self.assertEqual(
                subprocess.run([sys.executable, str(TOOLS_DIR / "manifest.py"), "set-audio", str(mp), "--role", "vo", "--path", "01_audio/vo.wav", "--model", "gemini-3.8-flash-tts", "--voice", "Orus"], capture_output=True).returncode,
                0,
            )

            rv = subprocess.run(
                [sys.executable, str(TOOLS_DIR / "manifest.py"), "validate", str(mp), "--verify-files", "--json"],
                capture_output=True,
                text=True,
            )
            self.assertEqual(rv.returncode, 0, rv.stdout)
            self.assertEqual(json.loads(rv.stdout)["status"], "LULUS")

            # Validasi menolak bool, file hilang dengan sha256, dan asset tanpa path
            bad = json.loads(mp.read_text(encoding="utf-8"))
            bad["master_spec"]["width"] = True
            bad["timeline"] = {"path": "00_plan/TIDAK_ADA.json", "sha256": "b" * 64}
            bad["assets"].append({"source": "s", "license": "MIT"})
            bp = td / "bad.json"
            bp.write_text(json.dumps(bad), encoding="utf-8")
            self.assertEqual(
                subprocess.run([sys.executable, str(TOOLS_DIR / "manifest.py"), "validate", str(bp)], capture_output=True).returncode,
                1,
            )

            # Non-dict JSON & hash hilang -> exit 2
            lp = td / "list.json"
            lp.write_text("[]", encoding="utf-8")
            self.assertEqual(
                subprocess.run([sys.executable, str(TOOLS_DIR / "manifest.py"), "validate", str(lp)], capture_output=True).returncode,
                2,
            )
            self.assertEqual(
                subprocess.run([sys.executable, str(TOOLS_DIR / "manifest.py"), "hash", str(td / "hilang.mp4")], capture_output=True).returncode,
                2,
            )


class TestQcAngka(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.qc = _load_tool("avenia_qc_angka", "qc-angka.py")

    def test_missing_binaries_exit_2(self) -> None:
        with tempfile.TemporaryDirectory() as d:
            td = Path(d)
            m = td / "master.mp4"
            m.write_bytes(b"x")
            b = td / "brief.json"
            b.write_text(json.dumps({"spec": {"width": 1080, "height": 1920, "fps": 30, "duration_s": 2, "frames": 60}}))
            with mock.patch.object(self.qc.shutil, "which", return_value=None):
                with mock.patch.object(sys, "argv", ["qc-angka.py", str(m), str(b)]):
                    self.assertEqual(self.qc.main(), 2)

    def test_safe_parsers(self) -> None:
        self.assertIsNone(self.qc.safe_fps("0/0"))
        self.assertIsNone(self.qc.safe_fps("N/A"))
        self.assertEqual(self.qc.safe_fps("30/1"), 30.0)
        self.assertIsNone(self.qc.safe_int("N/A"))
        self.assertIsNone(self.qc.safe_int(True))
        self.assertIsNone(self.qc.safe_float(None))
        self.assertEqual(self.qc._sanitize_id("../b1/foo"), "b1_foo")

    def test_mocked_full_qc_with_strips_and_inf_db(self) -> None:
        with tempfile.TemporaryDirectory() as d:
            td = Path(d)
            master = td / "master.mp4"
            master.write_bytes(b"mp4-dummy")
            brief = td / "brief.json"
            brief.write_text(
                json.dumps(
                    {
                        "spec": {
                            "width": 1080,
                            "height": 1920,
                            "fps": 30,
                            "duration_s": 2.0,
                            "frames": 60,
                            "audio_sample_rate": 48000,
                            "audio_samples": 96000,
                        },
                        "segments": [
                            {"id": "b1/uji", "start_s": 0.0, "end_s": 1.0},
                            {"id": "b2", "start_s": 1.0, "end_s": 2.0},
                        ],
                        "daftar_transisi": [
                            {"dari": "b1/uji", "ke": "b2", "type": "wipe", "duration_frames": 4}
                        ],
                    }
                ),
                encoding="utf-8",
            )
            probe_data = {
                "streams": [
                    {
                        "codec_type": "video",
                        "codec_name": "h264",
                        "pix_fmt": "yuv420p",
                        "width": 1080,
                        "height": 1920,
                        "avg_frame_rate": "30/1",
                        "nb_read_frames": "60",
                    },
                    {"codec_type": "audio", "sample_rate": "48000", "channels": 2},
                ],
                "format": {"duration": "2.000"},
            }

            def fake_extract(_m, _t, target: Path) -> bool:
                target.write_bytes(b"\xff\xd8\xff\xe0")
                return True

            out_dir = td / "kf"
            buf = io.StringIO()
            with mock.patch.object(self.qc.shutil, "which", return_value="/usr/bin/ffmpeg"):
                with mock.patch.object(self.qc, "probe", return_value=(probe_data, "")):
                    with mock.patch.object(self.qc, "sampel_audio", return_value=96000):
                        with mock.patch.object(self.qc, "peak_rms", return_value=(-3.2, -18.5)):
                            with mock.patch.object(self.qc, "_extract_frame", side_effect=fake_extract):
                                with mock.patch.object(
                                    sys,
                                    "argv",
                                    ["qc-angka.py", str(master), str(brief), "--out-dir", str(out_dir), "--strict", "--json"],
                                ):
                                    with mock.patch.object(sys, "stdout", buf):
                                        rc = self.qc.main()
            self.assertEqual(rc, 0, buf.getvalue())
            res = json.loads(buf.getvalue())
            self.assertEqual(res["status"], "LULUS")
            codes = {c["kode"]: c["status"] for c in res["checks"]}
            self.assertEqual(codes["QC-CODEC"], "LULUS")
            self.assertEqual(codes["QC-KEYFRAME"], "LULUS")
            self.assertEqual(codes["QC-TRANSISI-STRIP"], "LULUS")
            self.assertTrue((out_dir / "keyframe-b1_uji-0.5s.jpg").is_file())
            self.assertEqual(len(list((out_dir / "transitions" / "b1_uji_ke_b2").glob("frame_*.jpg"))), 4)

            # Test -inf dB parsing
            with mock.patch.object(
                self.qc,
                "jalan",
                return_value=subprocess.CompletedProcess(
                    [], 0, "", "max_volume: -inf dB\nmean_volume: -inf dB\n"
                ),
            ):
                p, r = self.qc.peak_rms(master)
                self.assertEqual(p, float("-inf"))
                self.assertEqual(r, float("-inf"))

            # Test --allow-no-audio
            probe_no_audio = {"streams": [probe_data["streams"][0]], "format": {"duration": "2.000"}}
            with mock.patch.object(self.qc.shutil, "which", return_value="/usr/bin/ffmpeg"):
                with mock.patch.object(self.qc, "probe", return_value=(probe_no_audio, "")):
                    with mock.patch.object(self.qc, "_extract_frame", side_effect=fake_extract):
                        with mock.patch.object(
                            sys,
                            "argv",
                            ["qc-angka.py", str(master), str(brief), "--out-dir", str(out_dir), "--allow-no-audio", "--no-transition-strips"],
                        ):
                            with mock.patch.object(sys, "stdout", io.StringIO()):
                                self.assertEqual(self.qc.main(), 0)


class TestSetupHyperframes(unittest.TestCase):
    def test_script_syntax_pin_and_sigpipe_fix(self) -> None:
        script = TOOLS_DIR / "setup-hyperframes.sh"
        content = script.read_text(encoding="utf-8")
        self.assertIn('HYPERFRAMES_VERSION="0.10.85"', content)
        self.assertNotIn("ffmpeg -version | head -1", content)
        r = subprocess.run(["bash", "-n", str(script)], capture_output=True, text=True)
        self.assertEqual(r.returncode, 0, r.stderr)
        rh = subprocess.run(["bash", str(script), "--help"], capture_output=True, text=True)
        self.assertEqual(rh.returncode, 0, rh.stderr)


if __name__ == "__main__":
    unittest.main()
