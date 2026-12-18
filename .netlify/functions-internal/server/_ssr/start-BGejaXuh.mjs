import { b as createMiddleware, s as setResponseHeader } from "./index.mjs";
import { s as supabase } from "./client-Cw6Pc8wk.mjs";
import "../_libs/seroval.mjs";
import "../_libs/react.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "node:stream";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "async_hooks";
import "stream";
import "crypto";
import "../_libs/isbot.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
function dedupeSerializationAdapters(deduped, serializationAdapters) {
  for (let i = 0, len = serializationAdapters.length; i < len; i++) {
    const current = serializationAdapters[i];
    if (!deduped.has(current)) {
      deduped.add(current);
      if (current.extends) dedupeSerializationAdapters(deduped, current.extends);
    }
  }
}
var createStart = (getOptions) => {
  return {
    getOptions: async () => {
      const options = await getOptions();
      if (options.serializationAdapters) {
        const deduped = /* @__PURE__ */ new Set();
        dedupeSerializationAdapters(deduped, options.serializationAdapters);
        options.serializationAdapters = Array.from(deduped);
      }
      return options;
    },
    createMiddleware
  };
};
const attachSupabaseAuth = createMiddleware({ type: "function" }).client(
  async ({ next }) => {
    const { data } = await supabase.auth.getSession();
    const token = data.session?.access_token;
    return next({
      headers: token ? { Authorization: `Bearer ${token}` } : {}
    });
  }
);
const AI_SCRAPER_UA_PATTERN = /\b(GPTBot|ChatGPT-User|OAI-SearchBot|Google-Extended|ClaudeBot|anthropic-ai|CCBot|Bytespider|PerplexityBot|Meta-ExternalAgent|Amazonbot|cohere-ai|Diffbot|ImagesiftBot|Omgilibot|curl|wget|python-requests|python-urllib|httpx|aiohttp|Go-http-client|libwww-perl|Scrapy|HTTrack|SiteSucker|WebCopier)\b/i;
const securityHeaders = createMiddleware().server(async ({ next, request }) => {
  const userAgent = request?.headers?.get("user-agent") ?? "";
  if (AI_SCRAPER_UA_PATTERN.test(userAgent)) {
    return new Response("Forbidden", {
      status: 403,
      headers: {
        "content-type": "text/plain; charset=utf-8",
        "x-robots-tag": "noindex, nofollow, noarchive, nosnippet, noimageindex"
      }
    });
  }
  const csp = [
    "default-src 'self'",
    // React + Vite runtime + libs shadcn + ONNX/imgly workers precisam de inline/eval/blob.
    "script-src 'self' 'unsafe-inline' 'unsafe-eval' https: blob:",
    "style-src 'self' 'unsafe-inline' https: data:",
    "img-src 'self' data: blob: https:",
    "font-src 'self' data: https:",
    "media-src 'self' data: blob: https:",
    "connect-src 'self' https: wss: data: blob:",
    // Ferramentas embutidas (photoroom, visioncortex, checkout infinitepay, etc.).
    "frame-src 'self' https:",
    "worker-src 'self' blob:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self' https:",
    // Anti-clickjacking — substitui X-Frame-Options com granularidade moderna.
    "frame-ancestors 'self'",
    "upgrade-insecure-requests"
  ].join("; ");
  const headers = {
    "content-security-policy": csp,
    "x-content-type-options": "nosniff",
    "referrer-policy": "strict-origin-when-cross-origin",
    "x-frame-options": "SAMEORIGIN",
    "x-robots-tag": "noindex, nofollow, noarchive, nosnippet, noimageindex",
    "cache-control": "no-cache, no-store, must-revalidate",
    "pragma": "no-cache",
    "x-dns-prefetch-control": "off",
    "x-permitted-cross-domain-policies": "none",
    "cross-origin-opener-policy": "same-origin",
    "cross-origin-resource-policy": "same-site",
    "strict-transport-security": "max-age=63072000; includeSubDomains; preload",
    "permissions-policy": [
      "camera=()",
      "microphone=()",
      "geolocation=()",
      'payment=(self "https://js.stripe.com" "https://hooks.stripe.com")',
      "usb=()",
      "magnetometer=()",
      "gyroscope=()",
      "accelerometer=()",
      "interest-cohort=()"
    ].join(", ")
  };
  for (const [k, v] of Object.entries(headers)) setResponseHeader(k, v);
  return next();
});
const startInstance = createStart(() => ({
  requestMiddleware: [securityHeaders],
  functionMiddleware: [attachSupabaseAuth]
}));
export {
  startInstance
};
