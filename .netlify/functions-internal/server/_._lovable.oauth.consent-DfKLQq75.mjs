import { j as jsxRuntimeExports } from "./_libs/react.mjs";
import { C as Card } from "./_ssr/router-CiGpnuHW.mjs";
import "./_libs/sonner.mjs";
import "./_ssr/index.mjs";
import "./_libs/seroval.mjs";
import "./_libs/lovable.dev__mcp-js.mjs";
import "./_libs/zod-to-json-schema.mjs";
import "./_libs/modelcontextprotocol__server.mjs";
import { Y as X } from "./_libs/lucide-react.mjs";
import "./_libs/tanstack__react-router.mjs";
import "./_libs/tanstack__router-core.mjs";
import "./_libs/tanstack__history.mjs";
import "./_libs/cookie-es.mjs";
import "./_libs/seroval-plugins.mjs";
import "./_libs/react-dom.mjs";
import "util";
import "async_hooks";
import "stream";
import "crypto";
import "node:stream";
import "./_libs/isbot.mjs";
import "./_libs/use-webmcp-tool.mjs";
import "./_libs/radix-ui__react-slot.mjs";
import "./_libs/radix-ui__react-compose-refs.mjs";
import "./_libs/class-variance-authority.mjs";
import "./_libs/clsx.mjs";
import "./_libs/tailwind-merge.mjs";
import "./_libs/radix-ui__react-label.mjs";
import "./_libs/radix-ui__react-primitive.mjs";
import "./_libs/supabase__supabase-js.mjs";
import "./_libs/supabase__postgrest-js.mjs";
import "./_libs/supabase__realtime-js.mjs";
import "./_libs/supabase__phoenix.mjs";
import "./_libs/supabase__storage-js.mjs";
import "./_libs/iceberg-js.mjs";
import "./_libs/supabase__auth-js.mjs";
import "tslib";
import "./_libs/supabase__functions-js.mjs";
import "./_ssr/client-Cw6Pc8wk.mjs";
import "./_ssr/client.server-BMj2q4-x.mjs";
import "./_ssr/payment-catalog-BI02nIC1.mjs";
import "./_libs/lovable.dev__email-js.mjs";
import "./_libs/zod.mjs";
import "node:async_hooks";
import "./_libs/h3-v2.mjs";
import "./_libs/rou3.mjs";
import "./_libs/srvx.mjs";
import "./_libs/jose.mjs";
import "./_libs/modelcontextprotocol__sdk.mjs";
import "./_libs/modelcontextprotocol__core.mjs";
function ConsentError({
  message
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex min-h-screen items-center justify-center bg-background px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "w-full max-w-lg p-8 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "mx-auto h-10 w-10 text-destructive" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-4 text-2xl font-semibold", children: "Conexão indisponível" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-muted-foreground", children: message })
  ] }) });
}
const SplitErrorComponent = ({
  error
}) => /* @__PURE__ */ jsxRuntimeExports.jsx(ConsentError, { message: error instanceof Error ? error.message : "Não foi possível abrir esta conexão." });
export {
  SplitErrorComponent as errorComponent
};
