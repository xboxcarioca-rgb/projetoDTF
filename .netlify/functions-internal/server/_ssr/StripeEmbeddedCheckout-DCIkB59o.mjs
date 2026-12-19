import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { E as EmbeddedCheckoutProvider, a as EmbeddedCheckout } from "../_libs/stripe__react-stripe-js.mjs";
import { a as createCheckoutSession, g as getStripeEnvironment, b as getStripe } from "./stripe-Dbycyl4f.mjs";
function friendlyError(message) {
  if (/LIVE_API_KEY|not configured|go-live/i.test(message)) {
    return "Os pagamentos reais ainda estão sendo liberados pela operadora. Fale com a gente no WhatsApp para concluir sua compra.";
  }
  return `Não foi possível abrir o pagamento: ${message}`;
}
function StripeEmbeddedCheckout({
  priceId,
  customerEmail,
  confirmationToken
}) {
  const [clientSecret, setClientSecret] = reactExports.useState(null);
  const [error, setError] = reactExports.useState(null);
  reactExports.useEffect(() => {
    let cancelled = false;
    setClientSecret(null);
    setError(null);
    (async () => {
      try {
        const result = await createCheckoutSession({
          data: {
            priceId,
            customerEmail,
            origin: window.location.origin,
            environment: getStripeEnvironment(),
            confirmationToken
          }
        });
        if (cancelled) return;
        if ("error" in result) setError(friendlyError(result.error));
        else if (!result.clientSecret) setError(friendlyError("sem resposta da operadora"));
        else setClientSecret(result.clientSecret);
      } catch (e) {
        if (!cancelled) setError(friendlyError(e instanceof Error ? e.message : String(e)));
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [confirmationToken, customerEmail, priceId]);
  const options = reactExports.useMemo(() => clientSecret ? { clientSecret } : null, [clientSecret]);
  if (error) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg border border-destructive/40 bg-destructive/10 p-6 text-sm text-foreground", children: error });
  }
  if (!options) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[200px] rounded-lg bg-card p-6 text-sm text-muted-foreground", children: "Carregando pagamento…" });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[620px] overflow-hidden rounded-lg bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsx(EmbeddedCheckoutProvider, { stripe: getStripe(), options, children: /* @__PURE__ */ jsxRuntimeExports.jsx(EmbeddedCheckout, {}) }, options.clientSecret) });
}
export {
  StripeEmbeddedCheckout as S
};
