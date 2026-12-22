import { d as createSsrRpc } from "./router--LMxCWsG.mjs";
import { c as createServerFn } from "./index.mjs";
import { o as objectType, a0 as stringType, $ as enumType } from "../_libs/zod.mjs";
const createSchema = objectType({
  customer_name: stringType().trim().min(2).max(80),
  customer_phone: stringType().trim().min(10).max(20).regex(/^[\d\s()+-]+$/),
  customer_email: stringType().trim().email().max(255),
  notes: stringType().trim().max(500).optional().default(""),
  image_base64: stringType().min(20).max(28e6),
  // ~20MB base64
  image_mime: enumType(["image/png", "image/jpeg", "image/webp"]),
  image_name: stringType().trim().min(1).max(200)
});
const createHalftoneOrder = createServerFn({
  method: "POST"
}).inputValidator(createSchema).handler(createSsrRpc("b49b9d936f84a64da7622e2c1a3b46a35eaeae8561e6c8ff0a8c1f1292408918"));
const getOrderSchema = objectType({
  order_code: stringType().trim().min(3).max(20)
});
createServerFn({
  method: "GET"
}).inputValidator(getOrderSchema).handler(createSsrRpc("41a008723b2aac3ba99828b27b2ed1420dd7e75ca1957514f041bd9dbf90b25d"));
const listHalftoneOrders = createServerFn({
  method: "GET"
}).handler(createSsrRpc("09ea58cb9e7fe01a8a4ba4cb18c221cf7a7806a8e7fd2bb28b94472ce38de5d3"));
const orderIdSchema = objectType({
  id: stringType().uuid()
});
const getHalftoneImageUrl = createServerFn({
  method: "POST"
}).inputValidator(orderIdSchema).handler(createSsrRpc("59c8443a8061a9f5a040767a8f0d0825dcc48cd18fc30c0c8c8eca1238f3c52d"));
const markHalftoneOrderDelivered = createServerFn({
  method: "POST"
}).inputValidator(orderIdSchema).handler(createSsrRpc("76a996686307c5bf899125c41fb9f4115d72f4993076aad5f11103b5ce85e00c"));
const markHalftoneOrderPaidManual = createServerFn({
  method: "POST"
}).inputValidator(orderIdSchema).handler(createSsrRpc("da0f0675de77f82e14e250fce3fe9235c8cb2bfecc353f958f61c9d39730c43e"));
const deleteHalftoneOrder = createServerFn({
  method: "POST"
}).inputValidator(orderIdSchema).handler(createSsrRpc("da489fc11d403c964a1afba2d63242a4e23116d3cb1f3e8ea27b1876616469cd"));
export {
  markHalftoneOrderPaidManual as a,
  createHalftoneOrder as c,
  deleteHalftoneOrder as d,
  getHalftoneImageUrl as g,
  listHalftoneOrders as l,
  markHalftoneOrderDelivered as m
};
