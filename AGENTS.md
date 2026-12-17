O enquadramento A2/A3/A4 confirmado no upload é a fonte única para o PNG final; não reenquadrar pelo Alpha depois de aplicar a retícula, pois isso perde o zoom e o recorte escolhidos.A limpeza de exportação do motor (DTFCleanPngCanvas) só pode descartar sujeira mínima; nunca manter apenas o maior bloco, pois textos e elementos separados são arte.

- Library file classification lives in a browser-safe helper and uses file/ancestor names for halftone labels and Drive image dimensions at 300 DPI before explicit paper labels; ratios alone cannot distinguish A-series sizes.
- Normalize final halftone PNG coverage through the shared png-alpha-cleanup helper after resizing and text composition in both canvas serializers; this prevents resampling from reintroducing semitransparent residues without changing framing.
- Folder covers rotate only while visible, preload before replacement, and select cached image candidates through the authenticated Drive endpoint with validated descendant paths; this avoids blank covers and preserves library access boundaries.
- Payment subscriptions map to the custom `user_access` identity through `access_subscriptions`, not Auth users; the product uses email-and-code access rather than managed authentication.
- PIX prices are one-time payments that extend custom access by 30 days or 365 days; only card prices create renewable subscriptions.
- Keep payment product definitions in `src/lib/payment-catalog.ts` and validate provider prices server-side, so UI, checkout, and entitlements cannot drift.
- Plan purchases grant access only through signature-verified public provider webhooks (Stripe payments webhook, Kiwify webhook) writing the same `user_access`/`payments` records idempotently; standalone service sales must never grant plan access.
- Bridge the custom email-and-code identity into managed OAuth only after a successful access-code validation; MCP tools then authorize by the verified token email and RLS.
- Payment webhook events remain retryable until entitlement processing completes; email delivery is best-effort and never rolls back a paid entitlement.
- Device limits use durable per-device session rows shared by browser and desktop activation; IP addresses are audit signals only.
- Keep the animated shirt tool client-only and modular (scene, controls, export), using the converted uploaded asset; preserve available source clips and never represent rotation as recovered walking when its external Alembic cache is absent.
- Generate shirt videos from the rendered WebGL canvas with browser-supported codecs and a separate ready-to-download action to preserve mobile user activation; custom backgrounds stay local to the browser.
- Keep static mockup assets, available views and artwork placement in the browser-safe mockup catalog; photographic uploads render untinted, while transparent garment assets share preview/export tinting.

- The public print showcase uses only bundled low-resolution preview copies (owner-approved library samples plus labelled demo prints); never link public pages to the live Drive library or invent download statistics.
- Every route sets staticData.sitemap (true for public marketing pages, false or noindex for login, checkout, private and API routes); the sitemap is derived from the router so new pages must make an explicit search decision.
- Colored-shirt halftone lives in `public/dtflex-tool/colored-shirt.js`: the fabric color is only a contrast reference (OKLab adaptation on a temporary copy before the 45° grid), never a removal key; only the PNG alpha or an explicit ✖ color rule may make art transparent. Black/white shirt paths must not call it.
