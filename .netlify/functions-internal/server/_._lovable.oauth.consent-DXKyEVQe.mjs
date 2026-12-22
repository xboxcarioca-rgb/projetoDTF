import { r as reactExports, j as jsxRuntimeExports } from "./_libs/react.mjs";
import { a0 as Route$6, C as Card, B as Button, a1 as oauthApi } from "./_ssr/router--LMxCWsG.mjs";
import "./_libs/sonner.mjs";
import "./_ssr/index.mjs";
import "./_libs/seroval.mjs";
import "./_libs/lovable.dev__mcp-js.mjs";
import "./_libs/zod-to-json-schema.mjs";
import "./_libs/modelcontextprotocol__server.mjs";
import { an as Bot, am as Check, a2 as ShieldCheck } from "./_libs/lucide-react.mjs";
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
function ConsentPage() {
  const details = Route$6.useLoaderData();
  const {
    authorization_id
  } = Route$6.useSearch();
  const [busy, setBusy] = reactExports.useState(false);
  const [error, setError] = reactExports.useState(null);
  const clientName = details?.client.name ?? "Agente";
  async function decide(approve) {
    setBusy(true);
    setError(null);
    const result = approve ? await oauthApi().approveAuthorization(authorization_id) : await oauthApi().denyAuthorization(authorization_id);
    if (result.error) {
      setBusy(false);
      setError(result.error.message);
      return;
    }
    const target = result.data?.redirect_url;
    if (!target) {
      setBusy(false);
      setError("A conexão não informou para onde retornar.");
      return;
    }
    window.location.href = target;
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex min-h-screen items-center justify-center bg-background px-6 py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "w-full max-w-lg rounded-lg border-border bg-card p-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Bot, { className: "h-10 w-10 text-primary" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "mt-5 text-2xl font-semibold", children: [
      "Conectar ",
      clientName,
      " ao DTFLEXPRO"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-2 text-sm leading-6 text-muted-foreground", children: [
      clientName,
      " poderá chamar as ferramentas habilitadas usando sua conta."
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 space-y-3 border-y border-border py-5 text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "flex gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-5 w-5 text-primary" }),
        " Consultar seu plano e validade do acesso"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "flex gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-5 w-5 text-primary" }),
        " Consultar sua assinatura e próxima renovação"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "flex gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-5 w-5 text-primary" }),
        " As permissões e proteções da sua conta continuam valendo"
      ] })
    ] }),
    error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { role: "alert", className: "mt-4 text-sm text-destructive", children: error }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 grid gap-3 sm:grid-cols-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", disabled: busy, onClick: () => decide(false), children: "Cancelar conexão" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { disabled: busy, onClick: () => decide(true), children: busy ? "Conectando…" : "Permitir conexão" })
    ] })
  ] }) });
}
export {
  ConsentPage as component
};
