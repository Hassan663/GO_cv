// Vercel Serverless Function — proxies requests to the Anthropic API.
// Keeps your API key secret on the server (never exposed to the browser).
// Set ANTHROPIC_API_KEY in your Vercel project's Environment Variables.

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed. Use POST." });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error:
        "ANTHROPIC_API_KEY is not set. Add it in Vercel → Settings → Environment Variables (or in a local .env for `vercel dev`).",
    });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
    console.log("[api/anthropic] →", body && body.model, "max_tokens:", body && body.max_tokens);

    const upstream = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify(body),
    });

    // Forward the upstream status and body verbatim so the browser sees the real error.
    const raw = await upstream.text();
    if (!upstream.ok) console.error("[api/anthropic] upstream", upstream.status, raw);
    res.status(upstream.status);
    res.setHeader(
      "Content-Type",
      upstream.headers.get("content-type") || "application/json"
    );
    return res.send(raw);
  } catch (err) {
    const message = String(err && err.message ? err.message : err);
    console.error("[api/anthropic] proxy error:", message);
    return res
      .status(502)
      .json({ error: "Proxy request to Anthropic failed: " + message });
  }
}
