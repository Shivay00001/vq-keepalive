# vq-keepalive

Keep-alive ping layers for VisionQuantech services (₹0):

1. **Cloudflare Worker cron** (`worker.js`) — har 5 min 11 health URLs ping. workers.dev disabled, fetch 404, koi secret nahi.
2. **GitHub Actions** (`.github/workflows/keepalive.yml`) — har 10 min wahi list curl. Note: schedule sirf default branch pe chalta hai; repo 60 din inactive raha toh GitHub schedule auto-disable kar sakta hai — kabhi-kabhi ek commit/push karte rehna.

Health URLs: autodm, InstaBox direct, n8n, core, media, pdf, video, vision, tts, outreach, openclaw (sab `.visionquantech.com` health endpoints).
