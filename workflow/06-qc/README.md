# 06-qc — QC pasca-render

freezedetect, sweep teks/caption/label internal di frame, loudness, ukuran berkas, determinisme bila perlu. qc_gates di manifest diisi nilai ukur, tanpa lulus diam-diam. Keluaran 04_qc/QC_REPORT.md.

Wajib juga gerbang angka lawan brief terukur:
`python3 tools/qc-angka.py <master> 00_plan/brief.json --out-dir 04_qc/keyframes`
(resolusi, fps, frame persis, durasi, sampel audio, peak/RMS, keyframe
tiap segmen). Lihat docs/PREFLIGHT.md.
