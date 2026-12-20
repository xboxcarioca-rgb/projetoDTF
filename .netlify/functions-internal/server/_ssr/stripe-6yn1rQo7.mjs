import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { d as createSsrRpc } from "./router-B333dPoi.mjs";
import { c as createServerFn } from "./index.mjs";
import { l as loadStripe } from "../_libs/stripe__stripe-js.mjs";
import { g as getBuildPaymentEnvironment } from "./payment-catalog-BI02nIC1.mjs";
import { o as objectType, a0 as stringType, $ as enumType } from "../_libs/zod.mjs";
const clientToken$1 = "pk_live_51UQT0BIC6MKvl8h6fXj2sY5IXkPxbib6HWF4nrxNnSZhaKmaeGSUBD0giiTBt2bMw8pxA0UcYmwPPa12bcbq3IjW00CZOeciUR";
function PaymentTestModeBanner() {
  if (clientToken$1.startsWith("pk_test_")) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full border-b border-brand/30 bg-brand-muted px-4 py-2 text-center text-sm text-foreground", children: "Modo de teste: nenhuma cobrança feita nesta página é real." });
  }
  return null;
}
const priceIdSchema = enumType(["dtflexpro_mensal", "dtflexpro_anual", "dtflexpro_mensal_pix", "dtflexpro_anual_pix"]);
const checkoutSchema = objectType({
  priceId: priceIdSchema,
  customerEmail: stringType().trim().email().max(255),
  origin: stringType().url().max(2e3),
  environment: enumType(["sandbox", "live"]),
  confirmationToken: stringType().min(32).max(256).optional()
});
const preparePurchase = createServerFn({
  method: "POST"
}).inputValidator((input) => objectType({
  email: stringType().trim().email().max(255),
  priceId: priceIdSchema,
  origin: stringType().url().max(2e3),
  environment: enumType(["sandbox", "live"])
}).parse(input)).handler(createSsrRpc("b85a58712ba0517e46faf39773d8a67bf356db74f7c537d3cfe63ce236626e88"));
const confirmPurchase = createServerFn({
  method: "POST"
}).inputValidator((input) => objectType({
  token: stringType().min(32).max(256)
}).parse(input)).handler(createSsrRpc("b58039bceb27f7c6ad06ffb971c48cc621bf5ca91524b78262c2a578fdce39cc"));
const createCheckoutSession = createServerFn({
  method: "POST"
}).inputValidator((input) => checkoutSchema.parse(input)).handler(createSsrRpc("66545541b4f603513f22269c2e805052b8ffd80d88e6e5213e9879ef24190623"));
createServerFn({
  method: "POST"
}).inputValidator((input) => objectType({
  origin: stringType().url().max(2e3),
  environment: enumType(["sandbox", "live"])
}).parse(input)).handler(createSsrRpc("de7e68dcb199efcc9eb648e9bbd139c3f2bde7b49c463819964d0e1c7d4aef70"));
createServerFn({
  method: "GET"
}).inputValidator((input) => objectType({
  environment: enumType(["sandbox", "live"])
}).parse(input)).handler(createSsrRpc("7adda9a01ff308f999d611ca5128e99a14d9267b99742dc8a82df1d5d7dc9d52"));
const getPaymentStatus = createServerFn({
  method: "GET"
}).inputValidator((input) => objectType({
  sessionId: stringType().min(8).max(255),
  statusToken: stringType().min(32).max(256),
  environment: enumType(["sandbox", "live"])
}).parse(input)).handler(createSsrRpc("ee7a02d8a787efa65045fa0510deef5d6e8a80137b7b123a377c37f3e9617381"));
createServerFn({
  method: "POST"
}).inputValidator((input) => objectType({
  priceId: enumType(["dtflexpro_mensal", "dtflexpro_anual"]),
  environment: enumType(["sandbox", "live"])
}).parse(input)).handler(createSsrRpc("191802a28c650ea1605fd724556f7df89b8445ea7003dda57ca245532e6db30d"));
const clientToken = "pk_live_51UQT0BIC6MKvl8h6fXj2sY5IXkPxbib6HWF4nrxNnSZhaKmaeGSUBD0giiTBt2bMw8pxA0UcYmwPPa12bcbq3IjW00CZOeciUR";
function paymentsEnvironment() {
  return getBuildPaymentEnvironment();
}
let stripePromise = null;
function getStripe() {
  if (!stripePromise) {
    paymentsEnvironment();
    stripePromise = loadStripe(clientToken);
  }
  return stripePromise;
}
function getStripeEnvironment() {
  return paymentsEnvironment();
}
export {
  PaymentTestModeBanner as P,
  createCheckoutSession as a,
  getStripe as b,
  confirmPurchase as c,
  getPaymentStatus as d,
  getStripeEnvironment as g,
  preparePurchase as p
};
