import { c as createServerRpc } from "./createServerRpc-wV0Vk4NU.mjs";
import { c as createServerFn, d as getCookie } from "./index.mjs";
import { randomBytes, createHmac, timingSafeEqual } from "node:crypto";
import { supabaseAdmin } from "./client.server-BMj2q4-x.mjs";
import "../_libs/seroval.mjs";
import "../_libs/react.mjs";
import { o as objectType, a0 as stringType, $ as enumType } from "../_libs/zod.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "node:stream";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "async_hooks";
import "stream";
import "crypto";
import "../_libs/isbot.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
const db = supabaseAdmin;
const BUCKET = "halftone-uploads";
const HALFTONE_CHECKOUT_HREF = "https://checkout.infinitepay.io/alexsander-63468735-b77/0pSavbkf8O";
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
function genOrderCode() {
  const raw = randomBytes(4).toString("hex").toUpperCase();
  return `HF-${raw}`;
}
function decodeBase64(input) {
  const cleaned = input.includes(",") ? input.split(",")[1] : input;
  return Buffer.from(cleaned, "base64");
}
function safeFileName(name) {
  return name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 80);
}
const createHalftoneOrder_createServerFn_handler = createServerRpc({
  id: "b49b9d936f84a64da7622e2c1a3b46a35eaeae8561e6c8ff0a8c1f1292408918",
  name: "createHalftoneOrder",
  filename: "src/lib/halftone-orders.functions.ts"
}, (opts) => createHalftoneOrder.__executeServer(opts));
const createHalftoneOrder = createServerFn({
  method: "POST"
}).inputValidator(createSchema).handler(createHalftoneOrder_createServerFn_handler, async ({
  data
}) => {
  const order_code = genOrderCode();
  const ext = data.image_mime === "image/png" ? "png" : data.image_mime === "image/webp" ? "webp" : "jpg";
  const path = `${order_code}/${Date.now()}-${safeFileName(data.image_name)}.${ext}`;
  const bytes = decodeBase64(data.image_base64);
  if (bytes.byteLength > 20 * 1024 * 1024) {
    throw new Error("Imagem maior que 20MB.");
  }
  const {
    error: upErr
  } = await db.storage.from(BUCKET).upload(path, bytes, {
    contentType: data.image_mime,
    upsert: false
  });
  if (upErr) {
    throw new Error("Falha ao enviar imagem: " + upErr.message);
  }
  const {
    data: row,
    error: insErr
  } = await db.from("halftone_orders").insert({
    order_code,
    customer_name: data.customer_name,
    customer_phone: data.customer_phone,
    customer_email: data.customer_email.toLowerCase(),
    image_path: path,
    notes: data.notes || null,
    amount: 5,
    payment_status: "pending",
    delivery_status: "aguardando_pagamento"
  }).select("id, order_code").single();
  if (insErr) {
    await db.storage.from(BUCKET).remove([path]).catch(() => {
    });
    throw new Error("Falha ao registrar pedido.");
  }
  return {
    id: row.id,
    order_code: row.order_code,
    checkout_url: HALFTONE_CHECKOUT_HREF
  };
});
const getOrderSchema = objectType({
  order_code: stringType().trim().min(3).max(20)
});
const getHalftoneOrderPublic_createServerFn_handler = createServerRpc({
  id: "41a008723b2aac3ba99828b27b2ed1420dd7e75ca1957514f041bd9dbf90b25d",
  name: "getHalftoneOrderPublic",
  filename: "src/lib/halftone-orders.functions.ts"
}, (opts) => getHalftoneOrderPublic.__executeServer(opts));
const getHalftoneOrderPublic = createServerFn({
  method: "GET"
}).inputValidator(getOrderSchema).handler(getHalftoneOrderPublic_createServerFn_handler, async ({
  data
}) => {
  const {
    data: row
  } = await db.from("halftone_orders").select("id, order_code, customer_name, customer_phone, payment_status, delivery_status, created_at").eq("order_code", data.order_code.toUpperCase()).maybeSingle();
  if (!row) throw new Error("Pedido não encontrado.");
  return row;
});
function readAdminAuthenticated() {
  const cookie = getCookie("dtflexpro-admin-session");
  if (!cookie) return false;
  const secret = process.env.SESSION_SECRET;
  if (!secret) return false;
  const [payload, signature] = cookie.split(".");
  if (!payload || !signature) return false;
  try {
    const expected = createHmac("sha256", secret).update(payload).digest("hex");
    const a = Buffer.from(signature);
    const b = Buffer.from(expected);
    if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
    const decoded = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (!decoded?.authenticated) return false;
    if (decoded.expiresAt && decoded.expiresAt < Date.now()) return false;
    return true;
  } catch {
    return false;
  }
}
async function requireAdmin() {
  if (!readAdminAuthenticated()) throw new Error("Não autorizado");
}
const listHalftoneOrders_createServerFn_handler = createServerRpc({
  id: "09ea58cb9e7fe01a8a4ba4cb18c221cf7a7806a8e7fd2bb28b94472ce38de5d3",
  name: "listHalftoneOrders",
  filename: "src/lib/halftone-orders.functions.ts"
}, (opts) => listHalftoneOrders.__executeServer(opts));
const listHalftoneOrders = createServerFn({
  method: "GET"
}).handler(listHalftoneOrders_createServerFn_handler, async () => {
  await requireAdmin();
  const {
    data
  } = await db.from("halftone_orders").select("id, order_code, customer_name, customer_phone, customer_email, notes, amount, payment_status, delivery_status, image_path, infinitepay_transaction_id, paid_at, delivered_at, created_at").order("created_at", {
    ascending: false
  }).limit(500);
  return {
    orders: data ?? []
  };
});
const orderIdSchema = objectType({
  id: stringType().uuid()
});
const getHalftoneImageUrl_createServerFn_handler = createServerRpc({
  id: "59c8443a8061a9f5a040767a8f0d0825dcc48cd18fc30c0c8c8eca1238f3c52d",
  name: "getHalftoneImageUrl",
  filename: "src/lib/halftone-orders.functions.ts"
}, (opts) => getHalftoneImageUrl.__executeServer(opts));
const getHalftoneImageUrl = createServerFn({
  method: "POST"
}).inputValidator(orderIdSchema).handler(getHalftoneImageUrl_createServerFn_handler, async ({
  data
}) => {
  await requireAdmin();
  const {
    data: row
  } = await db.from("halftone_orders").select("image_path").eq("id", data.id).maybeSingle();
  if (!row?.image_path) throw new Error("Pedido sem imagem.");
  const {
    data: signed,
    error
  } = await db.storage.from(BUCKET).createSignedUrl(row.image_path, 60 * 60 * 24);
  if (error || !signed?.signedUrl) throw new Error("Falha ao gerar link.");
  return {
    url: signed.signedUrl
  };
});
const markHalftoneOrderDelivered_createServerFn_handler = createServerRpc({
  id: "76a996686307c5bf899125c41fb9f4115d72f4993076aad5f11103b5ce85e00c",
  name: "markHalftoneOrderDelivered",
  filename: "src/lib/halftone-orders.functions.ts"
}, (opts) => markHalftoneOrderDelivered.__executeServer(opts));
const markHalftoneOrderDelivered = createServerFn({
  method: "POST"
}).inputValidator(orderIdSchema).handler(markHalftoneOrderDelivered_createServerFn_handler, async ({
  data
}) => {
  await requireAdmin();
  await db.from("halftone_orders").update({
    delivery_status: "enviado",
    delivered_at: (/* @__PURE__ */ new Date()).toISOString()
  }).eq("id", data.id);
  return {
    ok: true
  };
});
const markHalftoneOrderPaidManual_createServerFn_handler = createServerRpc({
  id: "da0f0675de77f82e14e250fce3fe9235c8cb2bfecc353f958f61c9d39730c43e",
  name: "markHalftoneOrderPaidManual",
  filename: "src/lib/halftone-orders.functions.ts"
}, (opts) => markHalftoneOrderPaidManual.__executeServer(opts));
const markHalftoneOrderPaidManual = createServerFn({
  method: "POST"
}).inputValidator(orderIdSchema).handler(markHalftoneOrderPaidManual_createServerFn_handler, async ({
  data
}) => {
  await requireAdmin();
  await db.from("halftone_orders").update({
    payment_status: "paid",
    delivery_status: "aguardando_envio",
    paid_at: (/* @__PURE__ */ new Date()).toISOString()
  }).eq("id", data.id);
  return {
    ok: true
  };
});
const deleteHalftoneOrder_createServerFn_handler = createServerRpc({
  id: "da489fc11d403c964a1afba2d63242a4e23116d3cb1f3e8ea27b1876616469cd",
  name: "deleteHalftoneOrder",
  filename: "src/lib/halftone-orders.functions.ts"
}, (opts) => deleteHalftoneOrder.__executeServer(opts));
const deleteHalftoneOrder = createServerFn({
  method: "POST"
}).inputValidator(orderIdSchema).handler(deleteHalftoneOrder_createServerFn_handler, async ({
  data
}) => {
  await requireAdmin();
  const {
    data: row
  } = await db.from("halftone_orders").select("image_path").eq("id", data.id).maybeSingle();
  if (row?.image_path) {
    await db.storage.from(BUCKET).remove([row.image_path]).catch(() => {
    });
  }
  await db.from("halftone_orders").delete().eq("id", data.id);
  return {
    ok: true
  };
});
export {
  createHalftoneOrder_createServerFn_handler,
  deleteHalftoneOrder_createServerFn_handler,
  getHalftoneImageUrl_createServerFn_handler,
  getHalftoneOrderPublic_createServerFn_handler,
  listHalftoneOrders_createServerFn_handler,
  markHalftoneOrderDelivered_createServerFn_handler,
  markHalftoneOrderPaidManual_createServerFn_handler
};
