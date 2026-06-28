import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

// Dev-only middleware: lets `npm run dev` ALONE serve the AI proxy at /api/anthropic
// using ANTHROPIC_API_KEY from your local .env — no `vercel dev`, no second server.
// In production the exact same route is served by the serverless function in
// api/anthropic.js. This plugin only runs in the Vite dev server, so it has no
// effect on `vite build` / the deployed app.
function anthropicDevApi(env) {
  return {
    name: "anthropic-dev-api",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use("/api/anthropic", async (req, res) => {
        res.setHeader("Content-Type", "application/json");
        if (req.method === "OPTIONS") { res.statusCode = 200; return res.end(); }
        if (req.method !== "POST") {
          res.statusCode = 405;
          return res.end(JSON.stringify({ error: "Method not allowed. Use POST." }));
        }

        const apiKey = env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_API_KEY;
        if (!apiKey) {
          res.statusCode = 500;
          return res.end(JSON.stringify({
            error: "ANTHROPIC_API_KEY is not set. Copy .env.example to .env, add your key, then restart `npm run dev`.",
          }));
        }

        try {
          let raw = "";
          for await (const chunk of req) raw += chunk;
          try {
            const parsed = JSON.parse(raw);
            console.log("[dev /api/anthropic] →", parsed && parsed.model, "max_tokens:", parsed && parsed.max_tokens);
          } catch (_) {}

          const upstream = await fetch("https://api.anthropic.com/v1/messages", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "x-api-key": apiKey,
              "anthropic-version": "2023-06-01",
            },
            body: raw,
          });

          // Forward the upstream status and body verbatim so the browser sees the real error.
          const text = await upstream.text();
          if (!upstream.ok) console.error("[dev /api/anthropic] upstream", upstream.status, text);
          res.statusCode = upstream.status;
          res.setHeader("Content-Type", upstream.headers.get("content-type") || "application/json");
          return res.end(text);
        } catch (err) {
          const message = String(err && err.message ? err.message : err);
          console.error("[dev /api/anthropic] error:", message);
          res.statusCode = 502;
          return res.end(JSON.stringify({ error: "Proxy request to Anthropic failed: " + message }));
        }
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Load .env (all keys, no VITE_ prefix needed) so the dev proxy can read the API key.
  const env = loadEnv(mode, process.cwd(), "");
  return {
    plugins: [react(), anthropicDevApi(env)],
    server: { port: 3000 },
  };
});
