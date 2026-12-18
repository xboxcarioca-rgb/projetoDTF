import { c as createServerRpc } from "./createServerRpc-wV0Vk4NU.mjs";
import { c as createServerFn } from "./index.mjs";
import { createStripeClient, getStripeErrorMessage } from "./stripe.server-Bvyq6DCq.mjs";
import { a as allowedPaymentOrigin, P as PAYMENT_CATALOG, p as paymentEnvironmentForOrigin } from "./payment-catalog-BI02nIC1.mjs";
import "../_libs/seroval.mjs";
import "../_libs/react.mjs";
import "../_libs/stripe.mjs";
import { $ as enumType, o as objectType, a0 as stringType } from "../_libs/zod.mjs";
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
import "events";
import "http";
import "https";
import "os";
const priceIdSchema = enumType(["dtflexpro_mensal", "dtflexpro_anual", "dtflexpro_mensal_pix", "dtflexpro_anual_pix"]);
const checkoutSchema = objectType({
  priceId: priceIdSchema,
  customerEmail: stringType().trim().email().max(255),
  origin: stringType().url().max(2e3),
  environment: enumType(["sandbox", "live"]),
  confirmationToken: stringType().min(32).max(256).optional()
});
async function sha256(value) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}
function randomToken() {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}
function trustedEnvironment(requested, origin) {
  const expected = paymentEnvironmentForOrigin(origin);
  if (!expected) throw new Error("Endereço de pagamento inválido");
  if (requested !== expected) throw new Error("Ambiente de pagamento inválido");
  return expected;
}
async function privilegedDb() {
  const {
    supabaseAdmin
  } = await import("./client.server-BMj2q4-x.mjs");
  return supabaseAdmin;
}
async function claimExistingAccountConfirmation(options) {
  const db = await privilegedDb();
  const {
    data: account
  } = await db.from("user_access").select("id, status").eq("email", options.email).order("created_at", {
    ascending: false
  }).limit(1).maybeSingle();
  if (!account) return;
  if (account.status === "deleted" || account.status === "revoked") {
    throw new Error("Esta conta precisa ser liberada pelo administrador antes de uma nova compra");
  }
  if (!options.token) throw new Error("Confirme a compra pelo link enviado ao seu e-mail");
  const tokenHash = await sha256(options.token);
  const {
    data: confirmation
  } = await db.from("purchase_confirmations").update({
    status: "consumed",
    consumed_at: (/* @__PURE__ */ new Date()).toISOString(),
    checkout_claimed_at: (/* @__PURE__ */ new Date()).toISOString()
  }).eq("token_hash", tokenHash).eq("email", options.email).eq("price_id", options.priceId).eq("environment", options.environment).eq("status", "confirmed").is("consumed_at", null).gt("expires_at", (/* @__PURE__ */ new Date()).toISOString()).select("id").maybeSingle();
  if (!confirmation) {
    throw new Error("A confirmação expirou ou já foi utilizada");
  }
  return confirmation.id;
}
async function releaseConfirmationClaim(id) {
  if (!id) return;
  const db = await privilegedDb();
  await db.from("purchase_confirmations").update({
    status: "confirmed",
    consumed_at: null,
    checkout_claimed_at: null
  }).eq("id", id).eq("status", "consumed");
}
async function assertPixAllowed(email, environment) {
  const db = await privilegedDb();
  const {
    data
  } = await db.from("access_subscriptions").select("id").eq("email", email).eq("environment", environment).in("status", ["active", "trialing", "past_due"]).or(`current_period_end.is.null,current_period_end.gt.${(/* @__PURE__ */ new Date()).toISOString()}`).limit(1);
  if (data?.length) throw new Error("Sua assinatura no cartão já está vigente. Gerencie ou cancele a assinatura antes de comprar por PIX.");
}
const preparePurchase_createServerFn_handler = createServerRpc({
  id: "b85a58712ba0517e46faf39773d8a67bf356db74f7c537d3cfe63ce236626e88",
  name: "preparePurchase",
  filename: "src/lib/payments.functions.ts"
}, (opts) => preparePurchase.__executeServer(opts));
const preparePurchase = createServerFn({
  method: "POST"
}).inputValidator((input) => objectType({
  email: stringType().trim().email().max(255),
  priceId: priceIdSchema,
  origin: stringType().url().max(2e3),
  environment: enumType(["sandbox", "live"])
}).parse(input)).handler(preparePurchase_createServerFn_handler, async ({
  data
}) => {
  const email = data.email.toLowerCase();
  const origin = allowedPaymentOrigin(data.origin);
  if (!origin) return {
    ok: false,
    error: "Endereço de retorno inválido"
  };
  const environment = trustedEnvironment(data.environment, origin);
  const db = await privilegedDb();
  const {
    data: account
  } = await db.from("user_access").select("id").eq("email", email).limit(1).maybeSingle();
  if (!account) return {
    ok: true,
    ready: true
  };
  const token = randomToken();
  const tokenHash = await sha256(token);
  const expiresAt = new Date(Date.now() + 30 * 60 * 1e3).toISOString();
  await db.from("purchase_confirmations").insert({
    email,
    token_hash: tokenHash,
    price_id: data.priceId,
    payment_method: data.priceId.endsWith("_pix") ? "pix" : "card",
    environment,
    expires_at: expiresAt
  });
  const apiKey = process.env["RESEND_API_KEY"];
  if (!apiKey) return {
    ok: false,
    error: "Não foi possível enviar a confirmação agora"
  };
  const plan = PAYMENT_CATALOG[data.priceId];
  const confirmUrl = `${origin}/confirmar-compra?token=${encodeURIComponent(token)}`;
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      from: "DTFLEXPRO <onboarding@resend.dev>",
      to: [email],
      subject: "Confirme sua compra DTFLEXPRO",
      html: `<div style="font-family:Arial,sans-serif;padding:32px;color:#111827"><h1>Confirme sua compra</h1><p>Recebemos uma solicitação para renovar ou alterar o acesso associado a este e-mail.</p><p><strong>${plan.planCode === "anual" ? "Plano Anual" : "Plano Mensal"} · ${data.priceId.endsWith("_pix") ? "PIX" : "Cartão"}</strong></p><a href="${confirmUrl}" style="display:inline-block;background:#111827;color:#fff;padding:14px 20px;border-radius:8px;text-decoration:none">Confirmar e continuar</a><p>Este link expira em 30 minutos. Ignore esta mensagem se você não solicitou a compra.</p></div>`
    })
  });
  if (!response.ok) return {
    ok: false,
    error: "Não foi possível enviar a confirmação agora"
  };
  return {
    ok: true,
    ready: false,
    confirmationRequired: true
  };
});
const confirmPurchase_createServerFn_handler = createServerRpc({
  id: "b58039bceb27f7c6ad06ffb971c48cc621bf5ca91524b78262c2a578fdce39cc",
  name: "confirmPurchase",
  filename: "src/lib/payments.functions.ts"
}, (opts) => confirmPurchase.__executeServer(opts));
const confirmPurchase = createServerFn({
  method: "POST"
}).inputValidator((input) => objectType({
  token: stringType().min(32).max(256)
}).parse(input)).handler(confirmPurchase_createServerFn_handler, async ({
  data
}) => {
  const db = await privilegedDb();
  const tokenHash = await sha256(data.token);
  const {
    data: row
  } = await db.from("purchase_confirmations").select("id, email, price_id, payment_method, environment, expires_at, consumed_at, status").eq("token_hash", tokenHash).maybeSingle();
  if (!row || row.consumed_at || row.status !== "pending" || new Date(row.expires_at).getTime() <= Date.now()) {
    return {
      ok: false,
      error: "Este link expirou ou já foi utilizado"
    };
  }
  await db.from("purchase_confirmations").update({
    status: "confirmed",
    confirmed_at: (/* @__PURE__ */ new Date()).toISOString()
  }).eq("id", row.id);
  return {
    ok: true,
    email: row.email,
    priceId: row.price_id,
    environment: row.environment
  };
});
async function authenticatedSubscription(environment) {
  const {
    getAuthenticatedAccess
  } = await import("./access-guard.server-BCiAOUgT.mjs");
  const {
    accessId
  } = await getAuthenticatedAccess();
  const {
    supabaseAdmin
  } = await import("./client.server-BMj2q4-x.mjs");
  const {
    data
  } = await supabaseAdmin.from("access_subscriptions").select("stripe_subscription_id, stripe_customer_id, price_id, status, current_period_end, cancel_at_period_end, scheduled_price_id").eq("access_id", accessId).eq("environment", environment).order("created_at", {
    ascending: false
  }).limit(1).maybeSingle();
  return {
    accessId,
    subscription: data,
    db: supabaseAdmin
  };
}
async function resolveOrCreateCustomer(stripe, email) {
  const existing = await stripe.customers.list({
    email,
    limit: 1
  });
  if (existing.data[0]) return existing.data[0].id;
  const created = await stripe.customers.create({
    email,
    metadata: {
      accessEmail: email
    }
  });
  return created.id;
}
const createCheckoutSession_createServerFn_handler = createServerRpc({
  id: "66545541b4f603513f22269c2e805052b8ffd80d88e6e5213e9879ef24190623",
  name: "createCheckoutSession",
  filename: "src/lib/payments.functions.ts"
}, (opts) => createCheckoutSession.__executeServer(opts));
const createCheckoutSession = createServerFn({
  method: "POST"
}).inputValidator((input) => checkoutSchema.parse(input)).handler(createCheckoutSession_createServerFn_handler, async ({
  data
}) => {
  let confirmationId;
  try {
    const origin = allowedPaymentOrigin(data.origin);
    if (!origin) throw new Error("Endereço de retorno inválido");
    const environment = trustedEnvironment(data.environment, origin);
    const email = data.customerEmail.toLowerCase();
    const catalog = PAYMENT_CATALOG[data.priceId];
    confirmationId = await claimExistingAccountConfirmation({
      email,
      priceId: data.priceId,
      environment,
      token: data.confirmationToken
    });
    const stripe = createStripeClient(environment);
    const prices = await stripe.prices.list({
      lookup_keys: [data.priceId],
      active: true,
      limit: 1
    });
    const stripePrice = prices.data[0];
    if (!stripePrice) throw new Error("Plano não encontrado");
    const isPix = data.priceId.endsWith("_pix");
    if (isPix) await assertPixAllowed(email, environment);
    if (isPix && stripePrice.type !== "one_time") throw new Error("Preço PIX inválido");
    if (!isPix && stripePrice.type !== "recurring") throw new Error("Assinatura inválida");
    if (stripePrice.unit_amount !== catalog.amount || stripePrice.currency.toLowerCase() !== catalog.currency) {
      throw new Error("O valor configurado no pagamento não corresponde ao plano escolhido");
    }
    const isAnnual = catalog.planCode === "anual";
    const customerId = await resolveOrCreateCustomer(stripe, email);
    const statusToken = randomToken();
    const statusTokenHash = await sha256(statusToken);
    const session = await stripe.checkout.sessions.create({
      line_items: [{
        price: stripePrice.id,
        quantity: 1
      }],
      mode: isPix ? "payment" : "subscription",
      ui_mode: "embedded_page",
      return_url: `${origin}/pagamento-retorno?session_id={CHECKOUT_SESSION_ID}&status_token=${encodeURIComponent(statusToken)}`,
      customer: customerId,
      ...isPix && {
        payment_method_types: ["pix"],
        payment_intent_data: {
          description: isAnnual ? "DTFLEXPRO — acesso anual via PIX" : "DTFLEXPRO — acesso mensal via PIX"
        }
      },
      metadata: {
        accessEmail: email,
        planCode: catalog.planCode,
        paymentKind: isPix ? "pix" : "subscription",
        accessDays: String(catalog.accessDays),
        managed_payments: "false",
        statusTokenHash
      },
      ...!isPix && {
        subscription_data: {
          metadata: {
            accessEmail: email,
            planCode: catalog.planCode
          }
        }
      }
    });
    if (!session.client_secret) throw new Error("O pagamento não pôde ser iniciado");
    return {
      clientSecret: session.client_secret
    };
  } catch (error) {
    await releaseConfirmationClaim(confirmationId);
    return {
      error: getStripeErrorMessage(error)
    };
  }
});
const createCustomerPortalSession_createServerFn_handler = createServerRpc({
  id: "de7e68dcb199efcc9eb648e9bbd139c3f2bde7b49c463819964d0e1c7d4aef70",
  name: "createCustomerPortalSession",
  filename: "src/lib/payments.functions.ts"
}, (opts) => createCustomerPortalSession.__executeServer(opts));
const createCustomerPortalSession = createServerFn({
  method: "POST"
}).inputValidator((input) => objectType({
  origin: stringType().url().max(2e3),
  environment: enumType(["sandbox", "live"])
}).parse(input)).handler(createCustomerPortalSession_createServerFn_handler, async ({
  data
}) => {
  try {
    const origin = allowedPaymentOrigin(data.origin);
    if (!origin) return {
      error: "Endereço de retorno inválido"
    };
    const environment = trustedEnvironment(data.environment, origin);
    const {
      subscription
    } = await authenticatedSubscription(environment);
    if (!subscription?.stripe_customer_id) return {
      error: "Nenhuma assinatura ativa foi encontrada"
    };
    const stripe = createStripeClient(environment);
    const portal = await stripe.billingPortal.sessions.create({
      customer: subscription.stripe_customer_id,
      return_url: `${origin}/app`
    });
    return {
      url: portal.url
    };
  } catch (error) {
    return {
      error: getStripeErrorMessage(error)
    };
  }
});
const getSubscriptionOverview_createServerFn_handler = createServerRpc({
  id: "7adda9a01ff308f999d611ca5128e99a14d9267b99742dc8a82df1d5d7dc9d52",
  name: "getSubscriptionOverview",
  filename: "src/lib/payments.functions.ts"
}, (opts) => getSubscriptionOverview.__executeServer(opts));
const getSubscriptionOverview = createServerFn({
  method: "GET"
}).inputValidator((input) => objectType({
  environment: enumType(["sandbox", "live"])
}).parse(input)).handler(getSubscriptionOverview_createServerFn_handler, async ({
  data
}) => {
  try {
    const {
      subscription
    } = await authenticatedSubscription(data.environment);
    if (!subscription) return {
      subscription: null
    };
    return {
      subscription: {
        priceId: subscription.price_id,
        status: subscription.status,
        currentPeriodEnd: subscription.current_period_end,
        cancelAtPeriodEnd: Boolean(subscription.cancel_at_period_end),
        scheduledPriceId: subscription.scheduled_price_id
      }
    };
  } catch {
    return {
      subscription: null
    };
  }
});
const getPaymentStatus_createServerFn_handler = createServerRpc({
  id: "ee7a02d8a787efa65045fa0510deef5d6e8a80137b7b123a377c37f3e9617381",
  name: "getPaymentStatus",
  filename: "src/lib/payments.functions.ts"
}, (opts) => getPaymentStatus.__executeServer(opts));
const getPaymentStatus = createServerFn({
  method: "GET"
}).inputValidator((input) => objectType({
  sessionId: stringType().min(8).max(255),
  statusToken: stringType().min(32).max(256),
  environment: enumType(["sandbox", "live"])
}).parse(input)).handler(getPaymentStatus_createServerFn_handler, async ({
  data
}) => {
  const db = await privilegedDb();
  const statusTokenHash = await sha256(data.statusToken);
  const {
    data: payment
  } = await db.from("payments").select("status, payment_kind, price_id, failure_reason").eq("stripe_session_id", data.sessionId).eq("environment", data.environment).eq("status_token_hash", statusTokenHash).maybeSingle();
  if (!payment) return {
    status: "pending"
  };
  return {
    status: payment.status,
    paymentKind: payment.payment_kind,
    priceId: payment.price_id,
    message: payment.failure_reason ? "O pagamento não foi concluído. Tente novamente." : null
  };
});
const scheduleSubscriptionPlanChange_createServerFn_handler = createServerRpc({
  id: "191802a28c650ea1605fd724556f7df89b8445ea7003dda57ca245532e6db30d",
  name: "scheduleSubscriptionPlanChange",
  filename: "src/lib/payments.functions.ts"
}, (opts) => scheduleSubscriptionPlanChange.__executeServer(opts));
const scheduleSubscriptionPlanChange = createServerFn({
  method: "POST"
}).inputValidator((input) => objectType({
  priceId: enumType(["dtflexpro_mensal", "dtflexpro_anual"]),
  environment: enumType(["sandbox", "live"])
}).parse(input)).handler(scheduleSubscriptionPlanChange_createServerFn_handler, async ({
  data
}) => {
  try {
    const env = data.environment;
    const {
      subscription,
      db
    } = await authenticatedSubscription(env);
    if (!subscription?.stripe_subscription_id) return {
      error: "Nenhuma assinatura ativa foi encontrada"
    };
    if (subscription.price_id === data.priceId) return {
      error: "Este já é o seu plano atual"
    };
    const stripe = createStripeClient(env);
    const prices = await stripe.prices.list({
      lookup_keys: [data.priceId],
      active: true,
      limit: 1
    });
    const nextPrice = prices.data[0];
    if (!nextPrice) return {
      error: "O plano escolhido não foi encontrado"
    };
    const current = await stripe.subscriptions.retrieve(subscription.stripe_subscription_id);
    const item = current.items.data[0];
    if (!item) return {
      error: "A assinatura não possui um plano válido"
    };
    const currentEnd = item.current_period_end;
    if (!currentEnd) return {
      error: "A data de renovação não foi encontrada"
    };
    let scheduleId = typeof current.schedule === "string" ? current.schedule : current.schedule?.id;
    if (!scheduleId) {
      const schedule = await stripe.subscriptionSchedules.create({
        from_subscription: current.id
      });
      scheduleId = schedule.id;
    }
    await stripe.subscriptionSchedules.update(scheduleId, {
      end_behavior: "release",
      phases: [{
        items: [{
          price: item.price.id,
          quantity: item.quantity ?? 1
        }],
        start_date: current.start_date,
        end_date: currentEnd,
        proration_behavior: "none"
      }, {
        items: [{
          price: nextPrice.id,
          quantity: item.quantity ?? 1
        }],
        start_date: currentEnd,
        proration_behavior: "none"
      }],
      metadata: {
        accessEmail: current.metadata.accessEmail ?? "",
        pendingPlanCode: data.priceId === "dtflexpro_anual" ? "anual" : "mensal"
      }
    });
    await db.from("access_subscriptions").update({
      scheduled_price_id: data.priceId
    }).eq("stripe_subscription_id", current.id).eq("environment", env);
    return {
      ok: true
    };
  } catch (error) {
    return {
      error: getStripeErrorMessage(error)
    };
  }
});
export {
  confirmPurchase_createServerFn_handler,
  createCheckoutSession_createServerFn_handler,
  createCustomerPortalSession_createServerFn_handler,
  getPaymentStatus_createServerFn_handler,
  getSubscriptionOverview_createServerFn_handler,
  preparePurchase_createServerFn_handler,
  scheduleSubscriptionPlanChange_createServerFn_handler
};
