// vq-keepalive — Cloudflare Worker cron, har 5 min sab health URLs ping.
// Koi secret nahi, public route nahi (fetch = 404, workers.dev disabled).
const URLS = [
  "https://autodm.visionquantech.com/health",
  "https://8791-agrhkyb7gxguftr7v7x7dm6rl4.instabox.tech/health",
  "https://n8n.visionquantech.com/healthz",
  "https://core.visionquantech.com/healthz",
  "https://media.visionquantech.com/health",
  "https://pdf.visionquantech.com/health",
  "https://video.visionquantech.com/health",
  "https://vision.visionquantech.com/health",
  "https://tts.visionquantech.com/health",
  "https://outreach.visionquantech.com/api/health",
  "https://openclaw.visionquantech.com/",
];

async function pingAll() {
  const results = await Promise.allSettled(
    URLS.map(async (url) => {
      const res = await fetch(url, {
        method: "GET",
        headers: { "user-agent": "vq-keepalive-cron/1.0" },
        signal: AbortSignal.timeout(20000),
      });
      await res.arrayBuffer().catch(() => {});
      return `${res.status} ${url}`;
    })
  );
  for (const r of results) {
    console.log(r.status === "fulfilled" ? r.value : `FAIL ${r.reason}`);
  }
}

export default {
  async scheduled(event, env, ctx) {
    ctx.waitUntil(pingAll());
  },
  async fetch() {
    return new Response("not found", { status: 404 });
  },
};
