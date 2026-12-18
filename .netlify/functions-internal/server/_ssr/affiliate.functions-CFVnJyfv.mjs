import { c as createServerRpc } from "./createServerRpc-wV0Vk4NU.mjs";
import { c as createServerFn, f as deleteCookie, j as setCookie, d as getCookie } from "./index.mjs";
import { randomBytes, scryptSync, createHmac, timingSafeEqual } from "node:crypto";
import { supabaseAdmin } from "./client.server-BMj2q4-x.mjs";
import "../_libs/seroval.mjs";
import "../_libs/react.mjs";
import { o as objectType, a0 as stringType, a1 as numberType } from "../_libs/zod.mjs";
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
const db = () => supabaseAdmin;
const COOKIE = "dtflexpro-affiliate-session";
const MAX_AGE = 60 * 60 * 24 * 30;
function getSecret() {
  const s = process.env.SESSION_SECRET;
  if (!s) throw new Error("SESSION_SECRET não configurado");
  return s;
}
function sign(payload) {
  return createHmac("sha256", getSecret()).update(payload).digest("base64url");
}
function safeEq(a, b) {
  const A = Buffer.from(a);
  const B = Buffer.from(b);
  if (A.length !== B.length) return false;
  return timingSafeEqual(A, B);
}
function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}
function verifyPassword(password, stored) {
  const [salt, hash] = stored.split(":");
  if (!salt || !hash) return false;
  const calc = scryptSync(password, salt, 64).toString("hex");
  return safeEq(calc, hash);
}
function readSession() {
  const c = getCookie(COOKIE);
  if (!c) return null;
  const [payload, sig] = c.split(".");
  if (!payload || !sig || !safeEq(sig, sign(payload))) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (Date.now() > data.exp) return null;
    return data;
  } catch {
    return null;
  }
}
function writeSession(affiliateId) {
  const exp = Date.now() + MAX_AGE * 1e3;
  const payload = Buffer.from(JSON.stringify({
    affiliateId,
    exp
  })).toString("base64url");
  setCookie(COOKIE, `${payload}.${sign(payload)}`, {
    httpOnly: true,
    sameSite: "none",
    secure: true,
    path: "/",
    maxAge: MAX_AGE
  });
}
async function requireAffiliate() {
  const s = readSession();
  if (!s) throw new Error("não autenticado");
  const {
    data
  } = await db().from("affiliates").select("*").eq("id", s.affiliateId).maybeSingle();
  if (!data || data.status !== "active") throw new Error("não autenticado");
  return data;
}
function slugify(input) {
  return input.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 32);
}
const RESERVED_SLUGS = /* @__PURE__ */ new Set(["admin", "app", "login", "afiliado", "afiliados", "r", "api", "auth", "logout", "register", "signup", "checkout", "dashboard", "painel", "lovable", "validate-access-code", "verify-admin"]);
async function uniqueSlug(base) {
  let slug = slugify(base) || `aff-${randomBytes(3).toString("hex")}`;
  if (RESERVED_SLUGS.has(slug)) slug = `${slug}-1`;
  for (let i = 0; i < 10; i++) {
    const candidate = i === 0 ? slug : `${slug}-${i + 1}`;
    const {
      data
    } = await db().from("affiliates").select("id").eq("slug", candidate).maybeSingle();
    if (!data) return candidate;
  }
  return `${slug}-${randomBytes(2).toString("hex")}`;
}
const signupSchema = objectType({
  email: stringType().trim().email().max(255),
  password: stringType().min(6).max(128),
  fullName: stringType().trim().min(2).max(120),
  preferredSlug: stringType().trim().max(32).optional(),
  pixKey: stringType().trim().max(200).optional(),
  whatsapp: stringType().trim().max(40).optional()
});
const signupAffiliate_createServerFn_handler = createServerRpc({
  id: "b7d38a039aedf65382181256120e8a26891fe9ca47a0b1c22e45b78f144ecc75",
  name: "signupAffiliate",
  filename: "src/lib/affiliate.functions.ts"
}, (opts) => signupAffiliate.__executeServer(opts));
const signupAffiliate = createServerFn({
  method: "POST"
}).inputValidator(signupSchema).handler(signupAffiliate_createServerFn_handler, async ({
  data
}) => {
  const email = data.email.toLowerCase();
  const {
    data: exists
  } = await db().from("affiliates").select("id").eq("email", email).maybeSingle();
  if (exists) throw new Error("Já existe um afiliado com esse e-mail.");
  const slug = await uniqueSlug(data.preferredSlug || data.fullName.split(" ")[0] || email.split("@")[0]);
  const password_hash = hashPassword(data.password);
  const {
    data: inserted,
    error
  } = await db().from("affiliates").insert({
    email,
    password_hash,
    full_name: data.fullName,
    slug,
    pix_key: data.pixKey || null,
    whatsapp: data.whatsapp || null
  }).select().single();
  if (error || !inserted) throw new Error("Não foi possível criar o cadastro.");
  writeSession(inserted.id);
  return {
    ok: true,
    slug: inserted.slug
  };
});
const loginSchema = objectType({
  email: stringType().trim().email().max(255),
  password: stringType().min(1).max(128)
});
const loginAffiliate_createServerFn_handler = createServerRpc({
  id: "74de52b800f3d9c056f1f54b066979d82353f668bed0e5c2456e8b0c878da9b8",
  name: "loginAffiliate",
  filename: "src/lib/affiliate.functions.ts"
}, (opts) => loginAffiliate.__executeServer(opts));
const loginAffiliate = createServerFn({
  method: "POST"
}).inputValidator(loginSchema).handler(loginAffiliate_createServerFn_handler, async ({
  data
}) => {
  const email = data.email.toLowerCase();
  const {
    data: row
  } = await db().from("affiliates").select("*").eq("email", email).maybeSingle();
  if (!row || row.status !== "active" || !verifyPassword(data.password, row.password_hash)) {
    throw new Error("E-mail ou senha incorretos.");
  }
  await db().from("affiliates").update({
    last_login_at: (/* @__PURE__ */ new Date()).toISOString()
  }).eq("id", row.id);
  writeSession(row.id);
  return {
    ok: true
  };
});
const logoutAffiliate_createServerFn_handler = createServerRpc({
  id: "c1375fbb6a25dffab7c4f29542fd4ac031712355c65058f3796429381f544e32",
  name: "logoutAffiliate",
  filename: "src/lib/affiliate.functions.ts"
}, (opts) => logoutAffiliate.__executeServer(opts));
const logoutAffiliate = createServerFn({
  method: "POST"
}).handler(logoutAffiliate_createServerFn_handler, async () => {
  deleteCookie(COOKIE, {
    path: "/"
  });
  return {
    ok: true
  };
});
const getAffiliateDashboard_createServerFn_handler = createServerRpc({
  id: "988f62272a7e3d03030f08da325dfca0bd5d6751ec70e734233372553ba0564b",
  name: "getAffiliateDashboard",
  filename: "src/lib/affiliate.functions.ts"
}, (opts) => getAffiliateDashboard.__executeServer(opts));
const getAffiliateDashboard = createServerFn({
  method: "GET"
}).handler(getAffiliateDashboard_createServerFn_handler, async () => {
  const s = readSession();
  if (!s) return {
    authenticated: false
  };
  const {
    data: aff
  } = await db().from("affiliates").select("*").eq("id", s.affiliateId).maybeSingle();
  if (!aff || aff.status !== "active") return {
    authenticated: false
  };
  const {
    data: sales
  } = await db().from("affiliate_sales").select("*").eq("affiliate_id", aff.id).order("created_at", {
    ascending: false
  });
  const list = sales ?? [];
  const activated = list.filter((s2) => s2.status === "activated" || s2.status === "paid");
  const paid = list.filter((s2) => s2.status === "paid");
  const totalActivated = activated.length;
  const commissionEarned = activated.reduce((acc, s2) => acc + (s2.commission_cents ?? 0), 0);
  const commissionPaid = paid.reduce((acc, s2) => acc + (s2.commission_cents ?? 0), 0);
  return {
    authenticated: true,
    affiliate: {
      id: aff.id,
      email: aff.email,
      full_name: aff.full_name,
      slug: aff.slug,
      pix_key: aff.pix_key,
      whatsapp: aff.whatsapp,
      commission_cents: aff.commission_cents,
      created_at: aff.created_at
    },
    sales: list,
    metrics: {
      totalSales: list.length,
      pending: list.filter((s2) => s2.status === "pending").length,
      activated: totalActivated,
      paid: paid.length,
      commissionEarnedCents: commissionEarned,
      commissionPaidCents: commissionPaid,
      commissionPendingCents: commissionEarned - commissionPaid
    }
  };
});
const saleSchema = objectType({
  customerEmail: stringType().trim().email().max(255),
  customerName: stringType().trim().min(2).max(120).optional(),
  customerWhatsapp: stringType().trim().max(40).optional(),
  pixProofNote: stringType().trim().max(500).optional()
});
const submitAffiliateSale_createServerFn_handler = createServerRpc({
  id: "4af7eb38892b02088cae0f2788c088d62d76137b922354f8a233bfdaee56480b",
  name: "submitAffiliateSale",
  filename: "src/lib/affiliate.functions.ts"
}, (opts) => submitAffiliateSale.__executeServer(opts));
const submitAffiliateSale = createServerFn({
  method: "POST"
}).inputValidator(saleSchema).handler(submitAffiliateSale_createServerFn_handler, async ({
  data
}) => {
  const aff = await requireAffiliate();
  const {
    data: row,
    error
  } = await db().from("affiliate_sales").insert({
    affiliate_id: aff.id,
    customer_email: data.customerEmail.toLowerCase(),
    customer_name: data.customerName || null,
    customer_whatsapp: data.customerWhatsapp || null,
    pix_proof_note: data.pixProofNote || null,
    plan_code: "anual",
    amount_cents: 14700,
    commission_cents: aff.commission_cents ?? 4e3,
    status: "pending"
  }).select().single();
  if (error || !row) throw new Error("Não foi possível registrar a venda.");
  return {
    ok: true,
    sale: row
  };
});
const updateAffiliateProfile_createServerFn_handler = createServerRpc({
  id: "a6102f3d7653a67eb229b4cd69e8f95dff832f11909306a673b4e6dffd629d05",
  name: "updateAffiliateProfile",
  filename: "src/lib/affiliate.functions.ts"
}, (opts) => updateAffiliateProfile.__executeServer(opts));
const updateAffiliateProfile = createServerFn({
  method: "POST"
}).inputValidator(objectType({
  pixKey: stringType().trim().max(200).optional(),
  whatsapp: stringType().trim().max(40).optional()
})).handler(updateAffiliateProfile_createServerFn_handler, async ({
  data
}) => {
  const aff = await requireAffiliate();
  await db().from("affiliates").update({
    pix_key: data.pixKey ?? null,
    whatsapp: data.whatsapp ?? null
  }).eq("id", aff.id);
  return {
    ok: true
  };
});
function getAdminCookie() {
  return getCookie("dtflexpro-admin-session");
}
function readAdmin() {
  const c = getAdminCookie();
  if (!c) return null;
  const [payload, sig] = c.split(".");
  if (!payload || !sig || !safeEq(sig, sign(payload))) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (!data.authenticated || Date.now() > data.expiresAt) return null;
    return {
      authenticated: true
    };
  } catch {
    return null;
  }
}
function requireAdmin() {
  const s = readAdmin();
  if (!s?.authenticated) throw new Error("Credenciais inválidas");
}
const getAffiliateAdminData_createServerFn_handler = createServerRpc({
  id: "d15b1140503ae904288588bac53fd4298da5a33d436b6234169ca43679205e3e",
  name: "getAffiliateAdminData",
  filename: "src/lib/affiliate.functions.ts"
}, (opts) => getAffiliateAdminData.__executeServer(opts));
const getAffiliateAdminData = createServerFn({
  method: "GET"
}).handler(getAffiliateAdminData_createServerFn_handler, async () => {
  requireAdmin();
  const [{
    data: affiliates
  }, {
    data: sales
  }] = await Promise.all([db().from("affiliates").select("*").order("created_at", {
    ascending: false
  }), db().from("affiliate_sales").select("*, affiliates(email, full_name, slug, pix_key, whatsapp)").order("created_at", {
    ascending: false
  }).limit(200)]);
  return {
    affiliates: (affiliates ?? []).map((a) => ({
      id: a.id,
      email: a.email,
      full_name: a.full_name,
      slug: a.slug,
      pix_key: a.pix_key,
      whatsapp: a.whatsapp,
      status: a.status,
      commission_cents: a.commission_cents,
      created_at: a.created_at,
      last_login_at: a.last_login_at
    })),
    sales: sales ?? []
  };
});
const activateSaleSchema = objectType({
  saleId: stringType().uuid(),
  deviceLimit: numberType().int().min(1).max(20).optional()
});
function generateAccessCode() {
  return randomBytes(6).toString("base64").replace(/[^A-Z0-9]/gi, "").toUpperCase().slice(0, 8);
}
async function sendProvisionalEmailForSale(email, code) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return;
  const html = `
    <div style="background:#ffffff;padding:32px;font-family:Arial,sans-serif;color:#111827">
      <div style="max-width:600px;margin:0 auto;border:1px solid #e5e7eb;border-radius:12px;padding:32px">
        <p style="font-size:12px;letter-spacing:.24em;text-transform:uppercase;color:#6b7280;margin:0 0 12px">DTFlexPRO · Plano Anual</p>
        <h1 style="font-size:24px;line-height:1.3;margin:0 0 16px">Bem-vindo(a) ao DTFlexPRO</h1>
        <p style="font-size:15px;line-height:1.7;color:#374151">Sua compra foi confirmada. Use a senha provisória abaixo para entrar com o e-mail da compra.</p>
        <div style="margin:24px 0;padding:18px;border-radius:10px;background:#fef3c7;border:1px solid #fbbf24">
          <p style="font-size:13px;margin:0 0 8px;color:#92400e;text-transform:uppercase;letter-spacing:.12em">Senha provisória</p>
          <div style="font-family:monospace;font-size:26px;letter-spacing:.18em;color:#111827;text-align:center">${code}</div>
        </div>
        <p style="font-size:13px;color:#6b7280">Equipe DTFlexPRO</p>
      </div>
    </div>`;
  await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      from: "DTFlexPRO <onboarding@resend.dev>",
      to: [email],
      subject: "Bem-vindo(a) ao DTFlexPRO — Senha de acesso (Plano Anual)",
      html
    })
  }).catch(() => {
  });
}
const activateAffiliateSale_createServerFn_handler = createServerRpc({
  id: "5e3b996a9fbfc5bd684d3dff605a770f2e853e3f40ee66ddc95089e46b34dbd9",
  name: "activateAffiliateSale",
  filename: "src/lib/affiliate.functions.ts"
}, (opts) => activateAffiliateSale.__executeServer(opts));
const activateAffiliateSale = createServerFn({
  method: "POST"
}).inputValidator(activateSaleSchema).handler(activateAffiliateSale_createServerFn_handler, async ({
  data
}) => {
  requireAdmin();
  const {
    data: sale
  } = await db().from("affiliate_sales").select("*").eq("id", data.saleId).maybeSingle();
  if (!sale) throw new Error("Venda não encontrada");
  if (sale.status === "activated" || sale.status === "paid") {
    return {
      ok: true,
      alreadyActivated: true
    };
  }
  const accessCode = generateAccessCode();
  const expiresAt = new Date(Date.now() + 365 * 24 * 60 * 60 * 1e3).toISOString();
  const {
    data: access,
    error: aerr
  } = await db().from("user_access").insert({
    email: sale.customer_email,
    access_code: accessCode,
    status: "active",
    expires_at: expiresAt,
    plan_code: "anual",
    device_limit: data.deviceLimit ?? 1
  }).select().single();
  if (aerr || !access) throw new Error("Não foi possível liberar o acesso.");
  await db().from("affiliate_sales").update({
    status: "paid",
    user_access_id: access.id,
    activated_at: (/* @__PURE__ */ new Date()).toISOString(),
    paid_at: (/* @__PURE__ */ new Date()).toISOString()
  }).eq("id", sale.id);
  await sendProvisionalEmailForSale(sale.customer_email, accessCode);
  return {
    ok: true,
    accessCode,
    email: sale.customer_email
  };
});
const markAffiliateSalePaid_createServerFn_handler = createServerRpc({
  id: "d88710b0f1c053eb07dcb40e4c9a6026d2e9ffa8cc21913765235a06d23396f3",
  name: "markAffiliateSalePaid",
  filename: "src/lib/affiliate.functions.ts"
}, (opts) => markAffiliateSalePaid.__executeServer(opts));
const markAffiliateSalePaid = createServerFn({
  method: "POST"
}).inputValidator(objectType({
  saleId: stringType().uuid(),
  note: stringType().max(500).optional()
})).handler(markAffiliateSalePaid_createServerFn_handler, async ({
  data
}) => {
  requireAdmin();
  await db().from("affiliate_sales").update({
    status: "paid",
    paid_at: (/* @__PURE__ */ new Date()).toISOString(),
    admin_note: data.note ?? null
  }).eq("id", data.saleId);
  return {
    ok: true
  };
});
const deleteAffiliateSale_createServerFn_handler = createServerRpc({
  id: "8367ca7c981f4d64bb3683045d106e8e0f61d2f660f59c050a16ac7c59237975",
  name: "deleteAffiliateSale",
  filename: "src/lib/affiliate.functions.ts"
}, (opts) => deleteAffiliateSale.__executeServer(opts));
const deleteAffiliateSale = createServerFn({
  method: "POST"
}).inputValidator(objectType({
  saleId: stringType().uuid()
})).handler(deleteAffiliateSale_createServerFn_handler, async ({
  data
}) => {
  requireAdmin();
  await db().from("affiliate_sales").delete().eq("id", data.saleId);
  return {
    ok: true
  };
});
const lookupAffiliateBySlug_createServerFn_handler = createServerRpc({
  id: "d7f7c0cfd3d0870a0d2570a8a9a211b5d5ec61ac27f9c5bd16894e4faedca0d1",
  name: "lookupAffiliateBySlug",
  filename: "src/lib/affiliate.functions.ts"
}, (opts) => lookupAffiliateBySlug.__executeServer(opts));
const lookupAffiliateBySlug = createServerFn({
  method: "GET"
}).inputValidator(objectType({
  slug: stringType().trim().min(1).max(40)
})).handler(lookupAffiliateBySlug_createServerFn_handler, async ({
  data
}) => {
  const {
    data: row
  } = await db().from("affiliates").select("slug, full_name, status, whatsapp").eq("slug", data.slug.toLowerCase()).maybeSingle();
  if (!row || row.status !== "active") return {
    found: false
  };
  return {
    found: true,
    slug: row.slug,
    fullName: row.full_name,
    whatsapp: row.whatsapp ?? null
  };
});
export {
  activateAffiliateSale_createServerFn_handler,
  deleteAffiliateSale_createServerFn_handler,
  getAffiliateAdminData_createServerFn_handler,
  getAffiliateDashboard_createServerFn_handler,
  loginAffiliate_createServerFn_handler,
  logoutAffiliate_createServerFn_handler,
  lookupAffiliateBySlug_createServerFn_handler,
  markAffiliateSalePaid_createServerFn_handler,
  signupAffiliate_createServerFn_handler,
  submitAffiliateSale_createServerFn_handler,
  updateAffiliateProfile_createServerFn_handler
};
