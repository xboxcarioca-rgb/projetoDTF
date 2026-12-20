import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { V as Route$m, C as Card, B as Button } from "./router-BPY96wmU.mjs";
import { c as confirmPurchase, P as PaymentTestModeBanner } from "./stripe-BX3fZzpF.mjs";
import { S as StripeEmbeddedCheckout } from "./StripeEmbeddedCheckout-DFzD9nBL.mjs";
import "../_libs/sonner.mjs";
import "./index.mjs";
import "../_libs/seroval.mjs";
import "../_libs/lovable.dev__mcp-js.mjs";
import "../_libs/zod-to-json-schema.mjs";
import "../_libs/modelcontextprotocol__server.mjs";
import "../_libs/stripe__stripe-js.mjs";
import "../_libs/stripe__react-stripe-js.mjs";
import { L as LoaderCircle, ah as ShieldAlert, t as CircleCheck } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "async_hooks";
import "stream";
import "crypto";
import "node:stream";
import "../_libs/isbot.mjs";
import "../_libs/use-webmcp-tool.mjs";
import "../_libs/radix-ui__react-slot.mjs";
import "../_libs/radix-ui__react-compose-refs.mjs";
import "../_libs/class-variance-authority.mjs";
import "../_libs/clsx.mjs";
import "../_libs/tailwind-merge.mjs";
import "../_libs/radix-ui__react-label.mjs";
import "../_libs/radix-ui__react-primitive.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
import "./client-Cw6Pc8wk.mjs";
import "./client.server-BMj2q4-x.mjs";
import "./payment-catalog-BI02nIC1.mjs";
import "../_libs/lovable.dev__email-js.mjs";
import "../_libs/zod.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "../_libs/jose.mjs";
import "../_libs/modelcontextprotocol__sdk.mjs";
import "../_libs/modelcontextprotocol__core.mjs";
import "../_libs/prop-types.mjs";
function ConfirmPurchasePage() {
  const {
    token
  } = Route$m.useSearch();
  const [state, setState] = reactExports.useState(null);
  const [error, setError] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (!token) {
      setError("Link de confirmação inválido");
      return;
    }
    confirmPurchase({
      data: {
        token
      }
    }).then((result) => {
      if (!result.ok) setError(result.error);
      else setState({
        email: result.email,
        priceId: result.priceId
      });
    }).catch(() => setError("Não foi possível confirmar esta compra"));
  }, [token]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PaymentTestModeBanner, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-3xl px-6 py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "rounded-lg border-border bg-card p-6 md:p-8", children: [
      !state && !error && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-5 w-5 animate-spin text-brand" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Confirmando sua solicitação…" })
      ] }),
      error && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldAlert, { className: "mx-auto h-10 w-10 text-destructive" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-4 text-2xl font-semibold", children: "Não foi possível confirmar" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-muted-foreground", children: error }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, className: "mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", children: "Voltar ao início" }) })
      ] }),
      state && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6 flex items-start gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "mt-1 h-6 w-6 text-brand" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-semibold", children: "E-mail confirmado" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Continue abaixo para concluir o pagamento." })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StripeEmbeddedCheckout, { priceId: state.priceId, customerEmail: state.email, confirmationToken: token })
      ] })
    ] }) })
  ] });
}
export {
  ConfirmPurchasePage as component
};
