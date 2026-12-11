# OG POSTER — per-platform first-frame behavior (PHASE 70 SK5 / OG6, standing)

The master ships with N=1 (default, owner knob 1..3) OG-poster frames prepended at the head
(`components/og-poster-frame/`), so the poster doubles as the video's first frame.

## Poster assets (export set)
| File | Size | Purpose |
|---|---|---|
| `poster_720x1280.png` | 720x1280 | the head frame itself (master resolution, lossless) |
| `poster_720x1280.jpg` | 720x1280 | chat/app share card |
| `poster_1080x1920.jpg` | 1080x1920 | hi-res 9:16 (stories/shorts cover upload) |
| `poster_1200x630.jpg` | 1200x630 | web `og:image` / `twitter:image` (landscape recompose) |

## Per-platform behavior
- **Telegram** — chat previews and link cards auto-pick the FIRST frame of an mp4 when no
  custom preview is set; with N=1 the card shows the designed poster, not a random frame.
- **WhatsApp** — same: first video frame becomes the inline thumbnail. The 41.7ms head pad
  is imperceptible during playback (no visible flash: frame 1 continues the same scene).
- **X / Twitter** — in-feed video cards grab an early frame; the poster lands there. For
  LINK shares attach `poster_1200x630.jpg` via `twitter:image` meta.
- **YouTube (web)** — the player does NOT read the first frame as the thumbnail: upload the
  poster separately (use `poster_1080x1920.jpg` for Shorts, `poster_1200x630.jpg` for the
  site link card). The head pad does not affect YT processing (1 frame < min scene length).
- **Instagram / TikTok** — cover selection is manual in-app; upload the poster JPG as the
  cover frame. The head pad does not shift captions: burned captions and SRT are both
  offset by the same N/24s.
- **Web embedding** — scrapers need meta tags pointing at the 1200x630 JPG:
```html
<meta property="og:image" content="https://example.com/poster_1200x630.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="https://example.com/poster_1200x630.jpg">
```

## Sync contract (must hold whenever N changes)
- video: +N frames at head; audio: +exactly round(48000/N... i.e. 2000*N) silence samples.
- captions: SRT/VTT cues shifted by +N/24s so they keep matching the delivered file
  (content and captions move together -> cue-sync vs file unchanged by construction).
- loudness re-measured POST-AAC on the final master (window -14 +/-0.5 / TP <= -1.5 must
  hold; the pad can shift AAC encoder state -> apply the alimiter TP fix if needed).
