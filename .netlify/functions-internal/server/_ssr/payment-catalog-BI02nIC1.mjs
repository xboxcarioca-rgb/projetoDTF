const PAYMENT_CATALOG = {
  dtflexpro_mensal: { amount: 4700, currency: "brl", recurring: true, planCode: "mensal", accessDays: 30 },
  dtflexpro_anual: { amount: 14700, currency: "brl", recurring: true, planCode: "anual", accessDays: 365 },
  dtflexpro_mensal_pix: { amount: 4700, currency: "brl", recurring: false, planCode: "mensal", accessDays: 30 },
  dtflexpro_anual_pix: { amount: 14700, currency: "brl", recurring: false, planCode: "anual", accessDays: 365 }
};
function getBuildPaymentEnvironment() {
  const token = "pk_live_51UQT0BIC6MKvl8h6fXj2sY5IXkPxbib6HWF4nrxNnSZhaKmaeGSUBD0giiTBt2bMw8pxA0UcYmwPPa12bcbq3IjW00CZOeciUR";
  if (token?.startsWith("pk_test_")) return "sandbox";
  if (token?.startsWith("pk_live_")) return "live";
  throw new Error("Os pagamentos ainda não estão configurados para esta versão.");
}
function paymentPriceId(plan, method) {
  if (plan === "anual") return method === "pix" ? "dtflexpro_anual_pix" : "dtflexpro_anual";
  return method === "pix" ? "dtflexpro_mensal_pix" : "dtflexpro_mensal";
}
const LIVE_PAYMENT_HOSTS = /* @__PURE__ */ new Set(["dtflexpro.com", "www.dtflexpro.com", "dtflex.lovable.app"]);
const SANDBOX_PAYMENT_HOSTS = /* @__PURE__ */ new Set([
  "localhost",
  "id-preview--a7fd8d4e-d446-4b6e-a7ae-aab9c3c7e970.lovable.app"
]);
function paymentEnvironmentForOrigin(value) {
  try {
    const url = new URL(value);
    if (LIVE_PAYMENT_HOSTS.has(url.hostname)) return "live";
    if (SANDBOX_PAYMENT_HOSTS.has(url.hostname)) return "sandbox";
    return null;
  } catch {
    return null;
  }
}
function allowedPaymentOrigin(value) {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.hostname !== "localhost") return null;
    if (!paymentEnvironmentForOrigin(value)) return null;
    return url.origin;
  } catch {
    return null;
  }
}
export {
  PAYMENT_CATALOG as P,
  allowedPaymentOrigin as a,
  paymentPriceId as b,
  getBuildPaymentEnvironment as g,
  paymentEnvironmentForOrigin as p
};
