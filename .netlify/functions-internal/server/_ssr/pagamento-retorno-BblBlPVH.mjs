import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { _ as Route$h, C as Card, B as Button } from "./router-D5PWipGq.mjs";
import { P as PaymentTestModeBanner, d as getPaymentStatus, g as getStripeEnvironment } from "./stripe-Bmwbf6Am.mjs";
import "../_libs/sonner.mjs";
import "./index.mjs";
import "../_libs/seroval.mjs";
import "../_libs/lovable.dev__mcp-js.mjs";
import "../_libs/zod-to-json-schema.mjs";
import "../_libs/modelcontextprotocol__server.mjs";
import "../_libs/stripe__stripe-js.mjs";
import { t as CircleCheck, ak as Clock3, ah as ShieldAlert, al as Mail } from "../_libs/lucide-react.mjs";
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
function PaymentReturnPage() {
  const {
    session_id: sessionId,
    status_token: statusToken
  } = Route$h.useSearch();
  const [status, setStatus] = reactExports.useState(sessionId && statusToken ? "pending" : "failed");
  reactExports.useEffect(() => {
    if (!sessionId || !statusToken) return;
    let active = true;
    let attempts = 0;
    const check = async () => {
      const result = await getPaymentStatus({
        data: {
          sessionId,
          statusToken,
          environment: getStripeEnvironment()
        }
      });
      if (!active) return;
      setStatus(result.status);
      attempts += 1;
      if (result.status === "pending" && attempts < 40) window.setTimeout(check, 3e3);
    };
    check().catch(() => setStatus("pending"));
    return () => {
      active = false;
    };
  }, [sessionId, statusToken]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PaymentTestModeBanner, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto flex max-w-xl px-6 py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "w-full rounded-lg border-border/70 bg-card/70 p-8 text-center shadow-[var(--shadow-panel)]", children: [
      status === "paid" ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "mx-auto h-12 w-12 text-brand" }) : status === "pending" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Clock3, { className: "mx-auto h-12 w-12 text-brand" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldAlert, { className: "mx-auto h-12 w-12 text-destructive" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-5 text-3xl font-semibold text-foreground", children: status === "paid" ? "Pagamento confirmado" : status === "pending" ? "Aguardando confirmação" : status === "expired" ? "Pagamento expirado" : "Pagamento não concluído" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-sm leading-7 text-muted-foreground", children: status === "paid" ? "Seu acesso foi ativado automaticamente." : status === "pending" ? "Esta página será atualizada assim que o cartão ou PIX for confirmado." : "Volte ao plano escolhido para iniciar uma nova tentativa." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex items-start gap-3 rounded-md border border-border bg-muted/50 p-4 text-left text-sm text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "mt-0.5 h-4 w-4 shrink-0 text-brand" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Enviaremos o código de acesso ao e-mail usado no pagamento. Métodos em processamento podem levar alguns minutos." })
      ] }),
      (!sessionId || !statusToken) && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-sm text-destructive", children: "Não foi possível identificar esta sessão de pagamento." }),
      (status === "failed" || status === "expired") && /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, className: "mt-7 w-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/pagamento", search: {
        plano: "anual"
      }, children: "Tentar novamente" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, className: status === "failed" || status === "expired" ? "mt-3 w-full" : "mt-7 w-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/login", search: {
        code: "",
        email: "",
        expired: ""
      }, children: "Entrar na plataforma" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, variant: "outline", className: "mt-3 w-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", children: "Voltar para a página inicial" }) })
    ] }) })
  ] });
}
export {
  PaymentReturnPage as component
};
