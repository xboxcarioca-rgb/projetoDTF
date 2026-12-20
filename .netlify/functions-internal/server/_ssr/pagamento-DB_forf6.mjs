import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { Z as Route$i, p as pricingOptions, C as Card, L as Label, B as Button, I as Input } from "./router-B-WoqdGn.mjs";
import { P as PaymentTestModeBanner, p as preparePurchase, g as getStripeEnvironment } from "./stripe-DFzy7NN9.mjs";
import { S as StripeEmbeddedCheckout } from "./StripeEmbeddedCheckout-CWAUDyJU.mjs";
import { b as paymentPriceId } from "./payment-catalog-BI02nIC1.mjs";
import "../_libs/sonner.mjs";
import "./index.mjs";
import "../_libs/seroval.mjs";
import "../_libs/lovable.dev__mcp-js.mjs";
import "../_libs/zod-to-json-schema.mjs";
import "../_libs/modelcontextprotocol__server.mjs";
import "../_libs/stripe__stripe-js.mjs";
import "../_libs/stripe__react-stripe-js.mjs";
import { e as ArrowLeft, t as CircleCheck, ag as CreditCard, a7 as QrCode, aj as LockKeyhole } from "../_libs/lucide-react.mjs";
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
function PagamentoPage() {
  const {
    plano
  } = Route$i.useSearch();
  const plan = pricingOptions.find((option) => option.billing === plano) ?? pricingOptions[0];
  const [email, setEmail] = reactExports.useState("");
  const [checkoutEmail, setCheckoutEmail] = reactExports.useState(null);
  const [preparing, setPreparing] = reactExports.useState(false);
  const [confirmationSent, setConfirmationSent] = reactExports.useState(false);
  const [paymentMethod, setPaymentMethod] = reactExports.useState("cartao");
  const priceId = paymentPriceId(plano, paymentMethod === "pix" ? "pix" : "card");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PaymentTestModeBanner, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-3xl px-6 py-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "mb-6 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" }),
        " Voltar para a página inicial"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "rounded-lg border-border/70 bg-card/60 p-6 shadow-[var(--shadow-panel)] md:p-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-start justify-between gap-4 border-b border-border/70 pb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm uppercase tracking-[0.24em] text-brand", children: "Assinatura" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-2 text-3xl font-semibold", children: plan.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 max-w-xl text-sm leading-7 text-muted-foreground", children: plan.summary })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-3xl font-semibold text-brand", children: plan.price }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground", children: plan.cadence })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-3 py-6", children: plan.benefits.map((benefit) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 text-sm text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "mt-0.5 h-4 w-4 shrink-0 text-brand" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: benefit })
        ] }, benefit)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border/70 pt-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Forma de pagamento" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "button", variant: paymentMethod === "cartao" ? "default" : "outline", onClick: () => {
              setPaymentMethod("cartao");
              setCheckoutEmail(null);
            }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "h-4 w-4" }),
              " Cartão"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "button", variant: paymentMethod === "pix" ? "default" : "outline", onClick: () => {
              setPaymentMethod("pix");
              setCheckoutEmail(null);
            }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(QrCode, { className: "h-4 w-4" }),
              " PIX"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-xs leading-5 text-muted-foreground", children: paymentMethod === "pix" ? `PIX à vista: acesso por ${plano === "anual" ? "12 meses" : "30 dias"}, sem renovação automática.` : "O cartão renova automaticamente conforme o período escolhido." })
        ] }),
        !checkoutEmail ? /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { className: "mt-6 space-y-4 border-t border-border/70 pt-6", onSubmit: async (event) => {
          event.preventDefault();
          const value = email.trim().toLowerCase();
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return;
          setPreparing(true);
          setConfirmationSent(false);
          try {
            const result = await preparePurchase({
              data: {
                email: value,
                priceId,
                origin: window.location.origin,
                environment: getStripeEnvironment()
              }
            });
            if (!result.ok) {
              setConfirmationSent(false);
              return;
            }
            if (result.ready) setCheckoutEmail(value);
            else setConfirmationSent(true);
          } finally {
            setPreparing(false);
          }
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "payment-email", children: "E-mail para receber seu acesso" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "payment-email", type: "email", required: true, value: email, onChange: (event) => setEmail(event.target.value), autoComplete: "email" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "submit", size: "lg", className: "w-full", disabled: preparing, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LockKeyhole, { className: "h-4 w-4" }),
            " ",
            preparing ? "Verificando…" : "Continuar para o pagamento"
          ] }),
          confirmationSent && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "rounded-md border border-brand/30 bg-brand-muted p-3 text-sm text-foreground", children: "Enviamos um link de confirmação. Abra seu e-mail para continuar com segurança." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs leading-5 text-muted-foreground", children: "Use o mesmo e-mail no qual deseja receber seu código de acesso." })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border/70 pt-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 flex items-center justify-between gap-4 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "truncate text-muted-foreground", children: [
              "Acesso para: ",
              checkoutEmail
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "ghost", size: "sm", onClick: () => setCheckoutEmail(null), children: "Alterar" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StripeEmbeddedCheckout, { priceId, customerEmail: checkoutEmail })
        ] })
      ] })
    ] })
  ] });
}
export {
  PagamentoPage as component
};
