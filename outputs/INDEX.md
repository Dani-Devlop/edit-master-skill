# OUTPUTS ARCHIVE — INDEX

Standing protocol A1-A8 (A1-A6 from Phase 60-R3; A7 cleanup + A8 engine-provenance ledger from Phase 63): every shipped master is archived here,
cap 4 FIFO (A2), size check >95MB triggers crf21 720p archive re-encode (A3),
push is followed by a NO-CI verify + badge audit + secret scan (A4), report
goes to Telegram (A5). outputs/ archive = source ladder L0.

Schema: {file, sha256, date, genre preset, variant, loudness, TG msg id, source ref, owner verdict}

| file | sha256 | date | genre preset | variant | loudness | TG msg id | source ref | owner verdict |
|---|---|---|---|---|---|---|---|---|
| v60_yt_podcast_master.mp4 | bd3e1a637a2225fa800d3b4075416257d02e1d2bfe40174a00a8b02ca9073704 | 2026-12-05 | v37-clean podcast | A | -14.5/-1.7 | TG 1051 | attached 2-cam interview | PENDING |
| v63_hybrid_master.mp4 | 811ab93a3e810cab3283a7f9ca66cabe4c12c9fe5dfc56d5bba67b8cfeb47524 | 2026-12-08 | v63 hybrid (podcast-clean + F23 3D) | A | -14.5/-1.6 | TG 1082 | v60 source + Phase 62 nits | hybrid Remotion+Blender |
