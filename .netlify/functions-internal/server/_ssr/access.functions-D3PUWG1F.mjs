import { c as createServerRpc } from "./createServerRpc-wV0Vk4NU.mjs";
import { c as createServerFn, e as getRequestIP, f as deleteCookie, h as getRequestHeader, u as useSession, i as clearSession, d as getCookie, j as setCookie, k as getRequestUrl } from "./index.mjs";
import { randomUUID, randomBytes, createHmac, timingSafeEqual } from "node:crypto";
import { supabaseAdmin } from "./client.server-BMj2q4-x.mjs";
import "../_libs/seroval.mjs";
import "../_libs/react.mjs";
import { o as objectType, a0 as stringType, a2 as booleanType, a1 as numberType, $ as enumType } from "../_libs/zod.mjs";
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
const genericAdminError = "Credenciais inválidas";
const genericAccessError = "Código inválido ou expirado";
const deviceConflictError = "Este acesso já está em uso em outro dispositivo. Apenas 1 dispositivo é permitido por conta. Entre em contato com a plataforma pelo WhatsApp.";
const adminPasswordSchema = objectType({
  password: stringType().trim().min(1).max(255)
});
const accessCodeSchema = objectType({
  email: stringType().trim().email().max(255),
  code: stringType().trim().min(6).max(32),
  deviceKey: stringType().trim().min(16).max(256).optional(),
  oauth: booleanType().optional()
});
const revokeSchema = objectType({
  accessId: stringType().uuid()
});
const deleteSchema = objectType({
  accessId: stringType().uuid()
});
const deviceLimitSchema = objectType({
  accessId: stringType().uuid(),
  deviceLimit: numberType().int().min(1).max(20)
});
const manualAccessSchema = objectType({
  email: stringType().trim().email().max(255),
  planCode: enumType(["mensal", "anual", "vitalicia"]),
  durationDays: numberType().int().min(1).max(36500).optional(),
  deviceLimit: numberType().int().min(1).max(20).optional()
});
const trialSignupSchema = objectType({
  email: stringType().trim().email().max(255),
  phone: stringType().trim().min(8).max(32),
  deviceFp: stringType().trim().min(8).max(2048)
});
const activateTrialSchema = objectType({
  accessId: stringType().uuid(),
  planCode: enumType(["mensal", "anual", "vitalicia"]),
  durationDays: numberType().int().min(1).max(36500).optional()
});
const provisionalAccessSchema = objectType({
  email: stringType().trim().email().max(255),
  planCode: enumType(["mensal", "anual", "vitalicia"]),
  deviceLimit: numberType().int().min(1).max(20).optional()
});
const adminCookieName = "dtflexpro-admin-session";
const adminSessionMaxAge = 60 * 60 * 8;
function getDb() {
  return supabaseAdmin;
}
function getSessionSecret() {
  const secret = process.env.SESSION_SECRET;
  if (!secret) {
    throw new Error("Configuração de sessão indisponível");
  }
  return secret;
}
function getAccessSessionConfig() {
  return {
    password: getSessionSecret(),
    name: "dtflexpro-access-session",
    // "Lembrar pra sempre nesse navegador" — sessão dura ~10 anos
    // (efetivamente até a pessoa limpar cookies / sair manualmente).
    maxAge: 60 * 60 * 24 * 365 * 10,
    cookie: {
      httpOnly: true,
      sameSite: "none",
      secure: true,
      path: "/"
    }
  };
}
function signAdminPayload(payload) {
  return createHmac("sha256", getSessionSecret()).update(payload).digest("base64url");
}
function readSignedAdminSession() {
  const cookie = getCookie(adminCookieName);
  if (!cookie) return null;
  const [payload, signature] = cookie.split(".");
  if (!payload || !signature || !safeEqual(signature, signAdminPayload(payload))) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (!data.authenticated || !data.loggedAt || Date.now() > data.expiresAt) return null;
    return {
      authenticated: true,
      loggedAt: data.loggedAt
    };
  } catch {
    return null;
  }
}
function writeSignedAdminSession() {
  const loggedAt = (/* @__PURE__ */ new Date()).toISOString();
  const payload = Buffer.from(JSON.stringify({
    authenticated: true,
    loggedAt,
    expiresAt: Date.now() + adminSessionMaxAge * 1e3
  })).toString("base64url");
  setCookie(adminCookieName, `${payload}.${signAdminPayload(payload)}`, {
    httpOnly: true,
    sameSite: "none",
    secure: true,
    path: "/",
    maxAge: adminSessionMaxAge
  });
  return {
    authenticated: true,
    loggedAt
  };
}
function normalizeEmail(email) {
  return email.trim().toLowerCase();
}
function normalizeCode(code) {
  return code.replace(/[^A-Za-z0-9]/g, "").toUpperCase();
}
function safeEqual(input, expected) {
  const a = Buffer.from(input);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}
function isConfiguredAdminPassword(input) {
  const expectedPassword = process.env.ADMIN_MASTER_PASSWORD;
  if (!expectedPassword) {
    throw new Error("ADMIN_MASTER_PASSWORD não configurado");
  }
  return safeEqual(input, expectedPassword);
}
function generateAccessCode() {
  return randomBytes(6).toString("base64").replace(/[^A-Z0-9]/gi, "").toUpperCase().slice(0, 8);
}
function deviceKeyHash(deviceKey) {
  return createHmac("sha256", getSessionSecret()).update(deviceKey).digest("hex");
}
async function sendAccessEmail({
  email,
  accessCode,
  expiresAt,
  planLabel: planLabel2
}) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("missing_resend_key");
  }
  const baseUrl = process.env.APP_URL ?? process.env.URL ?? new URL(getRequestUrl()).origin;
  const accessUrl = `${baseUrl}/login?email=${encodeURIComponent(email)}&code=${encodeURIComponent(accessCode)}`;
  await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      from: "DTFLEXPRO <onboarding@resend.dev>",
      to: [email],
      subject: "🔓 Seu acesso à plataforma está liberado!",
      html: `
        <div style="background:#ffffff;padding:32px;font-family:Arial,sans-serif;color:#111827">
          <div style="max-width:560px;margin:0 auto;border:1px solid #e5e7eb;border-radius:12px;padding:32px">
            <p style="font-size:12px;letter-spacing:.24em;text-transform:uppercase;color:#6b7280;margin:0 0 12px">DTFLEXPRO · ${planLabel2}</p>
            <h1 style="font-size:28px;line-height:1.2;margin:0 0 16px">Seu acesso à plataforma está liberado</h1>
            <p style="font-size:15px;line-height:1.7;color:#4b5563;margin:0 0 16px">Seu código de acesso já está ativo.</p>
            <div style="margin:24px 0;padding:20px;border-radius:10px;background:#111827;color:#f9fafb;text-align:center;font-family:monospace;font-size:30px;letter-spacing:.18em">${accessCode}</div>
            <p style="font-size:14px;line-height:1.7;color:#4b5563;margin:0 0 20px">Use esse código com o e-mail da compra para entrar na plataforma. Importante: o acesso é vinculado a 1 dispositivo por vez.</p>
            <a href="${accessUrl}" style="display:inline-block;background:#f2c94c;color:#111827;text-decoration:none;padding:14px 20px;border-radius:10px;font-weight:700">Acessar Plataforma</a>
            <p style="font-size:13px;line-height:1.7;color:#6b7280;margin:24px 0 0">Validade até: ${new Intl.DateTimeFormat("pt-BR", {
        dateStyle: "short",
        timeStyle: "short"
      }).format(new Date(expiresAt))}</p>
          </div>
        </div>
      `
    })
  });
}
async function logSecurity(eventType, success) {
  const db = getDb();
  const ip = getRequestIP({
    xForwardedFor: true
  }) ?? "unknown";
  const userAgent = getRequestHeader("user-agent") ?? "unknown";
  await db.from("security_logs").insert({
    event_type: eventType,
    ip,
    user_agent: userAgent,
    success
  });
}
async function logDeviceConflict(email, accessId) {
  const db = getDb();
  const ip = getRequestIP({
    xForwardedFor: true
  }) ?? "unknown";
  const userAgent = getRequestHeader("user-agent") ?? "unknown";
  await db.from("audit_logs").insert({
    event_type: "access_device_conflict",
    ip_address: ip,
    user_agent: userAgent,
    metadata: {
      email,
      access_id: accessId,
      attempted_at: (/* @__PURE__ */ new Date()).toISOString()
    }
  });
}
async function notifyOwnerOfConflict(email) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return;
  const ip = getRequestIP({
    xForwardedFor: true
  }) ?? "desconhecido";
  const userAgent = getRequestHeader("user-agent") ?? "desconhecido";
  const when = new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short"
  }).format(/* @__PURE__ */ new Date());
  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: "DTFLEXPRO <onboarding@resend.dev>",
        to: [email],
        subject: "⚠️ Tentativa de acesso em outro dispositivo",
        html: `
          <div style="background:#fff;padding:32px;font-family:Arial,sans-serif;color:#111827">
            <div style="max-width:560px;margin:0 auto;border:1px solid #e5e7eb;border-radius:12px;padding:32px">
              <h1 style="font-size:22px;margin:0 0 12px">Alguém tentou usar seu acesso em outro dispositivo</h1>
              <p style="font-size:14px;color:#4b5563;line-height:1.7">O acesso foi <strong>bloqueado</strong> automaticamente porque seu plano permite apenas 1 dispositivo.</p>
              <ul style="font-size:13px;color:#4b5563;line-height:1.8;padding-left:18px">
                <li>Quando: ${when}</li>
                <li>IP: ${ip}</li>
                <li>Dispositivo: ${userAgent}</li>
              </ul>
              <p style="font-size:13px;color:#6b7280;margin-top:16px">Se foi você, ignore este e-mail. Se não foi, fale com a DTFLEXPRO no WhatsApp.</p>
            </div>
          </div>
        `
      })
    });
  } catch {
  }
}
async function requireAdminSession() {
  const session = readSignedAdminSession();
  if (!session?.authenticated) {
    throw new Error(genericAdminError);
  }
  return session;
}
function planDurationDays(planCode) {
  if (planCode === "anual") return 365;
  if (planCode === "vitalicia") return 36500;
  return 30;
}
function planLabel(planCode) {
  if (planCode === "anual") return "Plano Anual";
  if (planCode === "vitalicia") return "Plano Vitalício";
  return "Plano Mensal";
}
function refreshedExpiresAt(row) {
  const current = row.expires_at ? new Date(row.expires_at).getTime() : 0;
  if (current > Date.now()) return row.expires_at;
  const days = planDurationDays(row.plan_code ?? "mensal");
  return new Date(Date.now() + days * 24 * 60 * 60 * 1e3).toISOString();
}
const getAdminSession_createServerFn_handler = createServerRpc({
  id: "94e5acd314ad1bf7479c4d219b01c38ebbd8e285d7ca56958748cc34aab1ddff",
  name: "getAdminSession",
  filename: "src/lib/access.functions.ts"
}, (opts) => getAdminSession.__executeServer(opts));
const getAdminSession = createServerFn({
  method: "GET"
}).handler(getAdminSession_createServerFn_handler, async () => {
  const session = readSignedAdminSession();
  return {
    authenticated: Boolean(session?.authenticated),
    loggedAt: session?.loggedAt ?? null
  };
});
const verifyAdminPassword_createServerFn_handler = createServerRpc({
  id: "7f37c1832de77245f1f763d9d6c225540193057106650b1ad2324df30be427ba",
  name: "verifyAdminPassword",
  filename: "src/lib/access.functions.ts"
}, (opts) => verifyAdminPassword.__executeServer(opts));
const verifyAdminPassword = createServerFn({
  method: "POST"
}).inputValidator(adminPasswordSchema).handler(verifyAdminPassword_createServerFn_handler, async ({
  data
}) => {
  const db = getDb();
  const ip = getRequestIP({
    xForwardedFor: true
  }) ?? "unknown";
  if (isConfiguredAdminPassword(data.password)) {
    writeSignedAdminSession();
    await logSecurity("admin_login_attempt", true);
    return {
      ok: true
    };
  }
  const oneHourAgo = new Date(Date.now() - 60 * 60 * 1e3).toISOString();
  const {
    count
  } = await db.from("security_logs").select("id", {
    count: "exact",
    head: true
  }).eq("event_type", "admin_login_attempt").eq("ip", ip).eq("success", false).gte("created_at", oneHourAgo);
  if ((count ?? 0) >= 5) {
    await logSecurity("admin_login_rate_limited", false);
    return {
      ok: false
    };
  }
  await logSecurity("admin_login_attempt", false);
  return {
    ok: false
  };
});
const logoutAdminSession_createServerFn_handler = createServerRpc({
  id: "a02348d73f89ce0c26a498bdc249a321fb0051be9f6395343e67c2115ed8b926",
  name: "logoutAdminSession",
  filename: "src/lib/access.functions.ts"
}, (opts) => logoutAdminSession.__executeServer(opts));
const logoutAdminSession = createServerFn({
  method: "POST"
}).handler(logoutAdminSession_createServerFn_handler, async () => {
  deleteCookie(adminCookieName, {
    path: "/"
  });
  return {
    ok: true
  };
});
const validateAccessCode_createServerFn_handler = createServerRpc({
  id: "d2326831423f9ef20d21698653d59a40922cffbfcd150bbb030d8429d4b00ee7",
  name: "validateAccessCode",
  filename: "src/lib/access.functions.ts"
}, (opts) => validateAccessCode.__executeServer(opts));
const validateAccessCode = createServerFn({
  method: "POST"
}).inputValidator(accessCodeSchema).handler(validateAccessCode_createServerFn_handler, async ({
  data
}) => {
  const db = getDb();
  const email = normalizeEmail(data.email);
  const code = normalizeCode(data.code);
  const ip = getRequestIP({
    xForwardedFor: true
  }) ?? "unknown";
  const fifteenMinutesAgo = new Date(Date.now() - 15 * 60 * 1e3).toISOString();
  const {
    count: recentFailures
  } = await db.from("security_logs").select("id", {
    count: "exact",
    head: true
  }).eq("event_type", `access_code_failure:${email}`).eq("ip", ip).eq("success", false).gte("created_at", fifteenMinutesAgo);
  if ((recentFailures ?? 0) >= 8) return {
    ok: false,
    error: "Muitas tentativas. Aguarde alguns minutos e tente novamente."
  };
  const {
    data: accessRow
  } = await db.from("user_access").select("id, email, access_code, expires_at, status, plan_code, device_limit, active_session_token, active_session_started_at, active_session_ip, active_session_user_agent").eq("email", email).eq("access_code", code).order("created_at", {
    ascending: false
  }).limit(1).maybeSingle();
  if (!accessRow) {
    await db.from("security_logs").insert({
      event_type: `access_code_failure:${email}`,
      ip,
      user_agent: getRequestHeader("user-agent") ?? "unknown",
      success: false
    });
    await logSecurity("access_code_validation", false);
    return {
      ok: false,
      error: genericAccessError
    };
  }
  if (accessRow.status === "deleted") {
    await logSecurity("access_code_deleted", false);
    return {
      ok: false,
      expired: true,
      error: "Sua conta foi encerrada. Vamos renovar? Entre em contato com o administrador pelo WhatsApp."
    };
  }
  if (accessRow.status === "revoked") {
    await logSecurity("access_code_revoked", false);
    return {
      ok: false,
      revoked: true,
      error: "Seu acesso foi revogado pelo administrador. Use a opção de reativação ou fale com o suporte."
    };
  }
  if (accessRow.expires_at && new Date(accessRow.expires_at).getTime() <= Date.now()) {
    await logSecurity("access_code_expired", false);
    return {
      ok: false,
      expired: true,
      error: "Seu acesso expirou. Entre em contato com o administrador pelo WhatsApp para renovar."
    };
  }
  const currentIp = getRequestIP({
    xForwardedFor: true
  }) ?? "unknown";
  const currentUa = getRequestHeader("user-agent") ?? "unknown";
  const deviceLimit = accessRow.device_limit ?? 1;
  const rawDeviceKey = data.deviceKey ?? `${currentUa}|legacy-browser`;
  const hashedDeviceKey = deviceKeyHash(rawDeviceKey);
  const {
    data: knownDevice
  } = await db.from("access_device_sessions").select("id").eq("access_id", accessRow.id).eq("device_key_hash", hashedDeviceKey).eq("device_type", "browser").maybeSingle();
  const {
    count: activeDevices
  } = await db.from("access_device_sessions").select("id", {
    count: "exact",
    head: true
  }).eq("access_id", accessRow.id).eq("active", true);
  if (!knownDevice && (activeDevices ?? 0) >= deviceLimit) {
    await logSecurity("access_device_conflict", false);
    await logDeviceConflict(email, accessRow.id);
    notifyOwnerOfConflict(email).catch(() => {
    });
    return {
      ok: false,
      error: deviceConflictError
    };
  }
  const sessionToken = randomUUID();
  let deviceSessionId;
  try {
    const {
      data: deviceSession,
      error: deviceError
    } = await db.from("access_device_sessions").upsert({
      access_id: accessRow.id,
      device_key_hash: hashedDeviceKey,
      device_type: "browser",
      label: currentUa.slice(0, 180),
      user_agent: currentUa,
      last_ip: currentIp,
      active: true,
      session_token_hash: deviceKeyHash(sessionToken),
      session_expires_at: accessRow.expires_at,
      last_seen_at: (/* @__PURE__ */ new Date()).toISOString(),
      revoked_at: null
    }, {
      onConflict: "access_id,device_key_hash,device_type"
    }).select("id").single();
    if (!deviceError && deviceSession?.id) {
      deviceSessionId = deviceSession.id;
    }
  } catch {
  }
  const expiresAt = refreshedExpiresAt(accessRow);
  const {
    error: updateError
  } = await db.from("user_access").update({
    status: "active",
    expires_at: expiresAt,
    active_session_token: sessionToken,
    active_session_started_at: (/* @__PURE__ */ new Date()).toISOString(),
    active_session_ip: currentIp,
    active_session_user_agent: currentUa
  }).eq("id", accessRow.id);
  if (updateError) {
    await logSecurity("access_code_validation", false);
    return {
      ok: false,
      error: genericAccessError
    };
  }
  const session = await useSession(getAccessSessionConfig());
  await session.update({
    authenticated: true,
    email,
    code,
    accessId: accessRow.id,
    sessionToken,
    expiresAt,
    ...deviceSessionId ? {
      deviceSessionId
    } : {}
  });
  await logSecurity("access_code_validation", true);
  if (data.oauth) {
    let link = await supabaseAdmin.auth.admin.generateLink({
      type: "magiclink",
      email
    });
    let oauthType = "magiclink";
    if (link.error) {
      const password = `${randomBytes(24).toString("hex")}A1!`;
      link = await supabaseAdmin.auth.admin.generateLink({
        type: "signup",
        email,
        password
      });
      oauthType = "signup";
    }
    const tokenHash = link.data?.properties?.hashed_token;
    if (link.error || !tokenHash) {
      await logSecurity("oauth_access_bridge", false);
      return {
        ok: false,
        error: "Não foi possível autorizar a integração agora."
      };
    }
    await logSecurity("oauth_access_bridge", true);
    return {
      ok: true,
      redirectTo: "/app",
      oauthTokenHash: tokenHash,
      oauthType
    };
  }
  return {
    ok: true,
    redirectTo: "/app"
  };
});
const getAccessSession_createServerFn_handler = createServerRpc({
  id: "a46d385830c3f5b0b7576b4cb2a901c74b17a7154b1b32a6f2ad8234d8a7d223",
  name: "getAccessSession",
  filename: "src/lib/access.functions.ts"
}, (opts) => getAccessSession.__executeServer(opts));
const getAccessSession = createServerFn({
  method: "GET"
}).handler(getAccessSession_createServerFn_handler, async () => {
  const session = await useSession(getAccessSessionConfig());
  const expiresAt = session.data?.expiresAt;
  const accessId = session.data?.accessId;
  const sessionToken = session.data?.sessionToken;
  const deviceSessionId = session.data?.deviceSessionId;
  const baseValid = Boolean(session.data?.authenticated && expiresAt);
  if (!baseValid || !accessId || !sessionToken) {
    return {
      authenticated: false,
      email: null,
      expiresAt: null
    };
  }
  const db = getDb();
  const {
    data: row
  } = await db.from("user_access").select("active_session_token, status, expires_at, is_trial").eq("id", accessId).maybeSingle();
  const {
    data: deviceSession
  } = deviceSessionId ? await db.from("access_device_sessions").select("active, session_token_hash, session_expires_at").eq("id", deviceSessionId).eq("access_id", accessId).maybeSingle() : {
    data: null
  };
  const legacySessionActive = row?.active_session_token === sessionToken;
  const durableSessionActive = deviceSession?.active && deviceSession.session_token_hash === deviceKeyHash(sessionToken) && (!deviceSession.session_expires_at || new Date(deviceSession.session_expires_at).getTime() > Date.now());
  const stillActive = row && row.status !== "deleted" && row.status !== "revoked" && (durableSessionActive || legacySessionActive);
  if (!stillActive) {
    await clearSession(getAccessSessionConfig());
    return {
      authenticated: false,
      email: null,
      expiresAt: null
    };
  }
  if (row?.expires_at && new Date(row.expires_at).getTime() <= Date.now()) {
    await clearSession(getAccessSessionConfig());
    return {
      authenticated: false,
      email: session.data?.email ?? null,
      expiresAt: row.expires_at,
      expired: true
    };
  }
  return {
    authenticated: true,
    email: session.data?.email ?? null,
    expiresAt: expiresAt ?? null,
    isTrial: Boolean(row?.is_trial)
  };
});
const logoutAccessSession_createServerFn_handler = createServerRpc({
  id: "3d68559b9bf9e0e416fd6b39fbc352a729fe0538ada96cd3847496c4147dae6e",
  name: "logoutAccessSession",
  filename: "src/lib/access.functions.ts"
}, (opts) => logoutAccessSession.__executeServer(opts));
const logoutAccessSession = createServerFn({
  method: "POST"
}).handler(logoutAccessSession_createServerFn_handler, async () => {
  const session = await useSession(getAccessSessionConfig());
  const accessId = session.data?.accessId;
  const sessionToken = session.data?.sessionToken;
  const deviceSessionId = session.data?.deviceSessionId;
  if (accessId && sessionToken) {
    const db = getDb();
    await db.from("user_access").update({
      active_session_token: null,
      active_session_started_at: null
    }).eq("id", accessId).eq("active_session_token", sessionToken);
  }
  if (deviceSessionId) {
    await getDb().from("access_device_sessions").update({
      active: false,
      revoked_at: (/* @__PURE__ */ new Date()).toISOString()
    }).eq("id", deviceSessionId);
  }
  await clearSession(getAccessSessionConfig());
  return {
    ok: true
  };
});
const getAdminDashboardData_createServerFn_handler = createServerRpc({
  id: "30cba8c5ab02cce507b709196ceb8f29231e2b04bc4591551beec9c920158986",
  name: "getAdminDashboardData",
  filename: "src/lib/access.functions.ts"
}, (opts) => getAdminDashboardData.__executeServer(opts));
const getAdminDashboardData = createServerFn({
  method: "GET"
}).handler(getAdminDashboardData_createServerFn_handler, async () => {
  await requireAdminSession();
  const db = getDb();
  let codesRes = await db.from("user_access").select("id, email, phone, access_code, status, expires_at, created_at, plan_code, device_limit, is_trial, trial_device_fp, active_session_token, active_session_started_at, active_session_ip, active_session_user_agent, last_activity_at, manual_expiry_override, payment_synced_expires_at").order("created_at", {
    ascending: false
  }).limit(400);
  if (codesRes.error) {
    codesRes = await db.from("user_access").select("id, email, phone, access_code, status, expires_at, created_at, plan_code, device_limit, is_trial, trial_device_fp, active_session_token, active_session_started_at, active_session_ip, active_session_user_agent, last_activity_at").order("created_at", {
      ascending: false
    }).limit(400);
  }
  let paymentsRes = await db.from("payments").select("id, email, stripe_session_id, amount, status, created_at, entitlement_status, email_delivery_status, email_delivery_error").order("created_at", {
    ascending: false
  }).limit(100);
  if (paymentsRes.error) {
    paymentsRes = await db.from("payments").select("id, email, stripe_session_id, amount, status, created_at").order("created_at", {
      ascending: false
    }).limit(100);
  }
  const [{
    data: logs
  }, {
    data: attempts
  }, {
    data: affiliateSales
  }] = await Promise.all([db.from("security_logs").select("id, event_type, ip, user_agent, success, created_at").order("created_at", {
    ascending: false
  }).limit(50), db.from("audit_logs").select("id, event_type, ip_address, user_agent, metadata, created_at").eq("event_type", "access_device_conflict").order("created_at", {
    ascending: false
  }).limit(50), db.from("affiliate_sales").select("id, affiliate_id, user_access_id, customer_email, status, commission_cents, affiliates(full_name, slug)").order("created_at", {
    ascending: false
  }).limit(200)]);
  const codes = codesRes.data;
  const payments = paymentsRes.data;
  const seenEmails = /* @__PURE__ */ new Set();
  const allCodes = (codes ?? []).filter((c) => {
    if (c.status === "deleted") return false;
    const key = String(c.email ?? "").trim().toLowerCase();
    if (seenEmails.has(key)) return false;
    seenEmails.add(key);
    return true;
  });
  const uniqueEmails = new Set(allCodes.map((c) => c.email));
  const monthly = {};
  const now = /* @__PURE__ */ new Date();
  for (let i = 11; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    monthly[key] = {
      mensal: 0,
      anual: 0,
      total: 0
    };
  }
  for (const c of allCodes) {
    const d = new Date(c.created_at);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    if (monthly[key]) {
      monthly[key].total += 1;
      if (c.plan_code === "anual") monthly[key].anual += 1;
      else if (c.plan_code === "mensal") monthly[key].mensal += 1;
    }
  }
  const affiliateSalesMap = {};
  for (const s of affiliateSales ?? []) {
    if (s.user_access_id) affiliateSalesMap[s.user_access_id] = s;
  }
  return {
    codes: allCodes.map((c) => ({
      ...c,
      affiliate_sale: affiliateSalesMap[c.id] || null
    })),
    payments: payments ?? [],
    logs: logs ?? [],
    deviceAttempts: (attempts ?? []).map((a) => ({
      id: a.id,
      email: a.metadata?.email ?? "-",
      ip: a.ip_address ?? "-",
      user_agent: a.user_agent ?? "-",
      created_at: a.created_at
    })),
    metrics: {
      totalCodes: allCodes.length,
      activeCodes: allCodes.filter((c) => c.status === "active").length,
      uniqueClients: uniqueEmails.size,
      monthly: Object.entries(monthly).map(([month, v]) => ({
        month,
        ...v
      }))
    }
  };
});
const setExpirySchema = objectType({
  accessId: stringType().uuid(),
  expiresAt: stringType().min(8).max(40),
  planCode: enumType(["mensal", "anual", "teste"]).optional()
});
const setAccessExpiry_createServerFn_handler = createServerRpc({
  id: "b105406e644aaeb6a295349ba05cac7fecaae97603ed7edef40e9b8248be7e67",
  name: "setAccessExpiry",
  filename: "src/lib/access.functions.ts"
}, (opts) => setAccessExpiry.__executeServer(opts));
const setAccessExpiry = createServerFn({
  method: "POST"
}).inputValidator(setExpirySchema).handler(setAccessExpiry_createServerFn_handler, async ({
  data
}) => {
  await requireAdminSession();
  const db = getDb();
  const parsed = new Date(data.expiresAt.length <= 10 ? `${data.expiresAt}T23:59:59` : data.expiresAt);
  if (Number.isNaN(parsed.getTime())) throw new Error("Data inválida");
  const update = {
    expires_at: parsed.toISOString(),
    status: "active",
    manual_expiry_override: true
  };
  if (data.planCode) {
    update.plan_code = data.planCode;
    update.is_trial = data.planCode === "teste";
  }
  let {
    error
  } = await db.from("user_access").update(update).eq("id", data.accessId);
  if (error && "manual_expiry_override" in update) {
    delete update.manual_expiry_override;
    const retry = await db.from("user_access").update(update).eq("id", data.accessId);
    error = retry.error;
  }
  if (error) throw new Error("Não foi possível atualizar a data de validade");
  await logSecurity("admin_set_expiry", true);
  return {
    ok: true,
    expiresAt: parsed.toISOString()
  };
});
const revokeAccess_createServerFn_handler = createServerRpc({
  id: "64bcbdef389c94837355292e082e9ac44d64fd872b6f520ed685421c8a6f8c90",
  name: "revokeAccess",
  filename: "src/lib/access.functions.ts"
}, (opts) => revokeAccess.__executeServer(opts));
const revokeAccess = createServerFn({
  method: "POST"
}).inputValidator(revokeSchema).handler(revokeAccess_createServerFn_handler, async ({
  data
}) => {
  await requireAdminSession();
  const db = getDb();
  const {
    data: row
  } = await db.from("user_access").select("email").eq("id", data.accessId).maybeSingle();
  const {
    error
  } = await db.from("user_access").update({
    status: "revoked",
    active_session_token: null,
    active_session_started_at: null
  }).eq(row?.email ? "email" : "id", row?.email ?? data.accessId);
  if (error) {
    throw new Error("Não foi possível revogar o acesso");
  }
  if (row?.email) {
    const {
      data: rows
    } = await db.from("user_access").select("id").eq("email", row.email);
    const ids = (rows ?? []).map((item) => item.id);
    if (ids.length) await db.from("access_device_sessions").update({
      active: false,
      revoked_at: (/* @__PURE__ */ new Date()).toISOString()
    }).in("access_id", ids);
  }
  await logSecurity("admin_revoke_access", true);
  return {
    ok: true
  };
});
const deleteAccess_createServerFn_handler = createServerRpc({
  id: "253443b78da90135d7fb3901fd9780e14dad9f09fc0034c0ba87a43559c56a21",
  name: "deleteAccess",
  filename: "src/lib/access.functions.ts"
}, (opts) => deleteAccess.__executeServer(opts));
const deleteAccess = createServerFn({
  method: "POST"
}).inputValidator(deleteSchema).handler(deleteAccess_createServerFn_handler, async ({
  data
}) => {
  await requireAdminSession();
  const db = getDb();
  const {
    data: row
  } = await db.from("user_access").select("email").eq("id", data.accessId).maybeSingle();
  const patch = {
    status: "deleted",
    active_session_token: null,
    active_session_started_at: null,
    active_session_ip: null,
    active_session_user_agent: null
  };
  const query = row?.email ? db.from("user_access").update(patch).eq("email", row.email) : db.from("user_access").update(patch).eq("id", data.accessId);
  const {
    error
  } = await query;
  if (error) throw new Error("Não foi possível excluir a conta");
  if (row?.email) {
    const {
      data: rows
    } = await db.from("user_access").select("id").eq("email", row.email);
    const ids = (rows ?? []).map((item) => item.id);
    if (ids.length) await db.from("access_device_sessions").update({
      active: false,
      revoked_at: (/* @__PURE__ */ new Date()).toISOString()
    }).in("access_id", ids);
  }
  await logSecurity("admin_delete_access", true);
  return {
    ok: true
  };
});
const updateDeviceLimit_createServerFn_handler = createServerRpc({
  id: "d3ec6af030918eb48ca63d5daffab9016dfaeaf9d5228251ba38f4b0623fa5ef",
  name: "updateDeviceLimit",
  filename: "src/lib/access.functions.ts"
}, (opts) => updateDeviceLimit.__executeServer(opts));
const updateDeviceLimit = createServerFn({
  method: "POST"
}).inputValidator(deviceLimitSchema).handler(updateDeviceLimit_createServerFn_handler, async ({
  data
}) => {
  await requireAdminSession();
  const db = getDb();
  const update = {
    device_limit: data.deviceLimit
  };
  if (data.deviceLimit > 1) {
    update.active_session_token = null;
    update.active_session_started_at = null;
  }
  const {
    error
  } = await db.from("user_access").update(update).eq("id", data.accessId);
  if (error) throw new Error("Não foi possível atualizar o limite de dispositivos");
  await logSecurity("admin_update_device_limit", true);
  return {
    ok: true
  };
});
const resetActiveSession_createServerFn_handler = createServerRpc({
  id: "ab942fcb3a007a5bdf778f8b1e0790e889bac576e17534d252ea29ada681952d",
  name: "resetActiveSession",
  filename: "src/lib/access.functions.ts"
}, (opts) => resetActiveSession.__executeServer(opts));
const resetActiveSession = createServerFn({
  method: "POST"
}).inputValidator(revokeSchema).handler(resetActiveSession_createServerFn_handler, async ({
  data
}) => {
  await requireAdminSession();
  const db = getDb();
  const {
    data: row
  } = await db.from("user_access").select("email").eq("id", data.accessId).maybeSingle();
  if (!row) throw new Error("Acesso não encontrado");
  const {
    error
  } = await db.from("user_access").update({
    active_session_token: null,
    active_session_started_at: null,
    active_session_ip: null,
    active_session_user_agent: null
  }).eq("email", row.email);
  if (error) throw new Error("Não foi possível liberar a sessão");
  const {
    data: rows
  } = await db.from("user_access").select("id").eq("email", row.email);
  const ids = (rows ?? []).map((item) => item.id);
  if (ids.length) await db.from("access_device_sessions").update({
    active: false,
    revoked_at: (/* @__PURE__ */ new Date()).toISOString()
  }).in("access_id", ids);
  await logSecurity("admin_reset_session", true);
  return {
    ok: true
  };
});
const regenerateAccessCode_createServerFn_handler = createServerRpc({
  id: "9de46db314c6cf0098a4ef9716f066cde8a74cb3f9ebeaadcf4638a663c4c865",
  name: "regenerateAccessCode",
  filename: "src/lib/access.functions.ts"
}, (opts) => regenerateAccessCode.__executeServer(opts));
const regenerateAccessCode = createServerFn({
  method: "POST"
}).inputValidator(revokeSchema).handler(regenerateAccessCode_createServerFn_handler, async ({
  data
}) => {
  await requireAdminSession();
  const db = getDb();
  const {
    data: row,
    error: readError
  } = await db.from("user_access").select("id, email, expires_at, plan_code, device_limit").eq("id", data.accessId).maybeSingle();
  if (readError || !row) {
    throw new Error("Conta não encontrada");
  }
  const newCode = generateAccessCode();
  const expiresAt = refreshedExpiresAt(row);
  const {
    error
  } = await db.from("user_access").update({
    access_code: newCode,
    status: "active",
    expires_at: expiresAt,
    active_session_token: null,
    active_session_started_at: null,
    active_session_ip: null,
    active_session_user_agent: null
  }).eq("id", data.accessId);
  if (error) {
    throw new Error("Não foi possível atualizar o código");
  }
  try {
    await sendAccessEmail({
      email: row.email,
      accessCode: newCode,
      expiresAt,
      planLabel: planLabel(row.plan_code ?? "mensal")
    });
  } catch {
    await logSecurity("regenerate_access_email_error", false);
  }
  await logSecurity("admin_regenerate_code", true);
  return {
    ok: true,
    accessCode: newCode
  };
});
const generateManualAccessCode_createServerFn_handler = createServerRpc({
  id: "36c2c49ef9055bcefe5f6d16fcba467247f8473f64198b1dace2854d027fc54d",
  name: "generateManualAccessCode",
  filename: "src/lib/access.functions.ts"
}, (opts) => generateManualAccessCode.__executeServer(opts));
const generateManualAccessCode = createServerFn({
  method: "POST"
}).inputValidator(manualAccessSchema).handler(generateManualAccessCode_createServerFn_handler, async ({
  data
}) => {
  await requireAdminSession();
  const db = getDb();
  const email = normalizeEmail(data.email);
  const accessCode = generateAccessCode();
  const days = data.durationDays ?? planDurationDays(data.planCode);
  const expiresAt = new Date(Date.now() + days * 24 * 60 * 60 * 1e3).toISOString();
  const {
    error
  } = await db.from("user_access").insert({
    email,
    access_code: accessCode,
    status: "active",
    expires_at: expiresAt,
    plan_code: data.planCode,
    device_limit: data.deviceLimit ?? 1
  });
  if (error) {
    throw new Error("Não foi possível gerar o código manual");
  }
  try {
    await sendAccessEmail({
      email,
      accessCode,
      expiresAt,
      planLabel: planLabel(data.planCode)
    });
  } catch {
    await logSecurity("manual_access_email_error", false);
  }
  await logSecurity("manual_access_generated", true);
  return {
    email,
    accessCode,
    expiresAt,
    planCode: data.planCode
  };
});
async function sendProvisionalEmail({
  email,
  provisionalPassword,
  planLabel: planName
}) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new Error("missing_resend_key");
  const html = `
    <div style="background:#ffffff;padding:32px;font-family:Arial,sans-serif;color:#111827">
      <div style="max-width:600px;margin:0 auto;border:1px solid #e5e7eb;border-radius:12px;padding:32px">
        <p style="font-size:12px;letter-spacing:.24em;text-transform:uppercase;color:#6b7280;margin:0 0 12px">DTFlexPRO · ${planName}</p>
        <h1 style="font-size:24px;line-height:1.3;margin:0 0 16px">Bem-vindo(a) ao DTFlexPRO</h1>
        <p style="font-size:15px;line-height:1.7;color:#374151;margin:0 0 14px">Olá,</p>
        <p style="font-size:15px;line-height:1.7;color:#374151;margin:0 0 14px">Muito obrigado por adquirir o nosso Sistema de Geração de Halftone Automático <strong>DTFlexPRO</strong>.</p>
        <p style="font-size:15px;line-height:1.7;color:#374151;margin:0 0 14px">Sua compra foi confirmada com sucesso e agora você tem acesso a uma solução avançada desenvolvida para automatizar a criação de efeitos halftone profissionais com máxima qualidade, precisão e velocidade para estampas DTF.</p>
        <p style="font-size:15px;line-height:1.7;color:#374151;margin:0 0 14px">O DTFlexPRO foi criado para facilitar seu fluxo de trabalho e elevar o nível das suas artes, entregando resultados profissionais de forma automática e inteligente.</p>
        <div style="margin:24px 0;padding:18px;border-radius:10px;background:#fef3c7;border:1px solid #fbbf24">
          <p style="font-size:13px;margin:0 0 8px;color:#92400e;text-transform:uppercase;letter-spacing:.12em">Senha provisória de acesso</p>
          <div style="font-family:monospace;font-size:26px;letter-spacing:.18em;color:#111827;text-align:center;margin:8px 0">${provisionalPassword}</div>
          <p style="font-size:12px;color:#92400e;margin:8px 0 0">Use esta senha junto com o e-mail da compra para entrar. Em seguida, nossa equipe enviará a sua senha definitiva conforme o plano contratado.</p>
        </div>
        <p style="font-size:14px;line-height:1.7;color:#4b5563;margin:0 0 14px"><strong>Importante:</strong> seu plano permite o uso em <strong>1 dispositivo</strong>. Acessos em outros dispositivos serão bloqueados automaticamente.</p>
        <p style="font-size:15px;line-height:1.7;color:#374151;margin:0 0 14px">Caso tenha qualquer dúvida, suporte técnico ou precise de ajuda durante o uso do sistema, nossa equipe estará pronta para ajudar você.</p>
        <p style="font-size:15px;line-height:1.7;color:#374151;margin:0 0 14px">Agradecemos pela confiança no DTFlexPRO e desejamos muito sucesso nas suas criações.</p>
        <p style="font-size:15px;line-height:1.7;color:#374151;margin:24px 0 0">Atenciosamente,<br/><strong>Equipe DTFlexPRO</strong></p>
      </div>
    </div>
  `;
  await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      from: "DTFlexPRO <onboarding@resend.dev>",
      to: [email],
      subject: "Bem-vindo(a) ao DTFlexPRO — Senha provisória de acesso",
      html
    })
  });
}
const registerProvisionalAccess_createServerFn_handler = createServerRpc({
  id: "2e9e9eafb7c02310a295e77a4b41a74020a56742f1bf485b27792323488b51da",
  name: "registerProvisionalAccess",
  filename: "src/lib/access.functions.ts"
}, (opts) => registerProvisionalAccess.__executeServer(opts));
const registerProvisionalAccess = createServerFn({
  method: "POST"
}).inputValidator(provisionalAccessSchema).handler(registerProvisionalAccess_createServerFn_handler, async ({
  data
}) => {
  await requireAdminSession();
  const db = getDb();
  const email = normalizeEmail(data.email);
  const provisionalPassword = generateAccessCode();
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1e3).toISOString();
  const {
    error
  } = await db.from("user_access").insert({
    email,
    access_code: provisionalPassword,
    status: "active",
    expires_at: expiresAt,
    plan_code: data.planCode,
    device_limit: data.deviceLimit ?? 1
  });
  if (error) {
    throw new Error("Não foi possível registrar a compra");
  }
  try {
    await sendProvisionalEmail({
      email,
      provisionalPassword,
      planLabel: planLabel(data.planCode)
    });
  } catch {
    await logSecurity("provisional_access_email_error", false);
  }
  await logSecurity("provisional_access_generated", true);
  return {
    email,
    provisionalPassword,
    expiresAt,
    planCode: data.planCode
  };
});
const releaseOwnDeviceSession_createServerFn_handler = createServerRpc({
  id: "41c6196eb35b15249fef5091c4cf8ebe91eb4a07e5db73d4aa0b7e9c68298320",
  name: "releaseOwnDeviceSession",
  filename: "src/lib/access.functions.ts"
}, (opts) => releaseOwnDeviceSession.__executeServer(opts));
const releaseOwnDeviceSession = createServerFn({
  method: "POST"
}).inputValidator(accessCodeSchema).handler(releaseOwnDeviceSession_createServerFn_handler, async ({
  data
}) => {
  const db = getDb();
  const email = normalizeEmail(data.email);
  const code = normalizeCode(data.code);
  const ip = getRequestIP({
    xForwardedFor: true
  }) ?? "unknown";
  const fifteenMinutesAgo = new Date(Date.now() - 15 * 60 * 1e3).toISOString();
  const {
    count: recentFailures
  } = await db.from("security_logs").select("id", {
    count: "exact",
    head: true
  }).eq("event_type", `device_release_failure:${email}`).eq("ip", ip).gte("created_at", fifteenMinutesAgo);
  if ((recentFailures ?? 0) >= 5) return {
    ok: false,
    error: "Muitas tentativas. Aguarde alguns minutos."
  };
  const {
    data: accessRow
  } = await db.from("user_access").select("id, device_limit, expires_at, plan_code, status").eq("email", email).eq("access_code", code).order("created_at", {
    ascending: false
  }).limit(1).maybeSingle();
  if (!accessRow) {
    await db.from("security_logs").insert({
      event_type: `device_release_failure:${email}`,
      ip,
      user_agent: getRequestHeader("user-agent") ?? "unknown",
      success: false
    });
    return {
      ok: false,
      error: genericAccessError
    };
  }
  if (accessRow.status === "deleted" || accessRow.status === "revoked") {
    return {
      ok: false,
      error: "Somente o administrador pode reativar este acesso."
    };
  }
  await db.from("user_access").update({
    status: "active",
    expires_at: refreshedExpiresAt(accessRow),
    active_session_token: null,
    active_session_started_at: null,
    active_session_ip: null,
    active_session_user_agent: null
  }).eq("id", accessRow.id);
  await db.from("access_device_sessions").update({
    active: false,
    revoked_at: (/* @__PURE__ */ new Date()).toISOString()
  }).eq("access_id", accessRow.id).eq("active", true);
  notifyOwnerOfConflict(email).catch(() => {
  });
  await logSecurity("access_self_release", true);
  return {
    ok: true
  };
});
const pingAccessSession_createServerFn_handler = createServerRpc({
  id: "66b78eed13fcab4aa9799bfc470dd3573239c2f854efa6ec133277aecbc84535",
  name: "pingAccessSession",
  filename: "src/lib/access.functions.ts"
}, (opts) => pingAccessSession.__executeServer(opts));
const pingAccessSession = createServerFn({
  method: "POST"
}).handler(pingAccessSession_createServerFn_handler, async () => {
  const session = await useSession(getAccessSessionConfig());
  const accessId = session.data?.accessId;
  const sessionToken = session.data?.sessionToken;
  const deviceSessionId = session.data?.deviceSessionId;
  if (!accessId || !sessionToken) return {
    ok: false
  };
  const db = getDb();
  await db.from("user_access").update({
    last_activity_at: (/* @__PURE__ */ new Date()).toISOString()
  }).eq("id", accessId).eq("active_session_token", sessionToken);
  if (deviceSessionId) {
    await db.from("access_device_sessions").update({
      last_seen_at: (/* @__PURE__ */ new Date()).toISOString()
    }).eq("id", deviceSessionId).eq("active", true);
  }
  return {
    ok: true
  };
});
const deviceWarningSchema = objectType({
  accessId: stringType().uuid(),
  kind: enumType(["warning", "allow", "remove", "add"]),
  customMessage: stringType().trim().max(2e3).optional()
});
const sendDeviceWarning_createServerFn_handler = createServerRpc({
  id: "c15909df5be23ebcf8ba7bf29d3ac8f77d241630222251ef3ac49dba649553e8",
  name: "sendDeviceWarning",
  filename: "src/lib/access.functions.ts"
}, (opts) => sendDeviceWarning.__executeServer(opts));
const sendDeviceWarning = createServerFn({
  method: "POST"
}).inputValidator(deviceWarningSchema).handler(sendDeviceWarning_createServerFn_handler, async ({
  data
}) => {
  await requireAdminSession();
  const db = getDb();
  const apiKey = process.env.RESEND_API_KEY;
  const {
    data: row
  } = await db.from("user_access").select("id, email, device_limit, expires_at, plan_code, active_session_ip, active_session_user_agent, active_session_started_at").eq("id", data.accessId).maybeSingle();
  if (!row) throw new Error("Acesso não encontrado");
  if (data.kind === "allow" || data.kind === "remove") {
    const renewedExpiresAt = refreshedExpiresAt(row);
    await db.from("user_access").update({
      active_session_token: null,
      active_session_started_at: null,
      active_session_ip: null,
      active_session_user_agent: null
    }).eq("email", row.email);
    await db.from("user_access").update({
      status: "active",
      expires_at: renewedExpiresAt
    }).eq("id", data.accessId);
  }
  const subjects = {
    warning: "⚠️ Aviso de uso de dispositivo - DTFLEXPRO",
    allow: "✅ Novo dispositivo liberado - DTFLEXPRO",
    remove: "🚫 Dispositivo removido - DTFLEXPRO",
    add: "➕ Slot de dispositivo adicionado - DTFLEXPRO"
  };
  const headlines = {
    warning: "Detectamos uso da sua conta em outro dispositivo",
    allow: "Liberamos o acesso para o seu novo dispositivo",
    remove: "Um dispositivo foi removido da sua conta",
    add: "Adicionamos um slot extra de dispositivo"
  };
  const bodies = {
    warning: "Identificamos uma tentativa de uso da sua conta em um dispositivo diferente do habitual. Se foi você, ignore este e-mail. Caso contrário, entre em contato com o suporte imediatamente.",
    allow: "O acesso ao seu novo dispositivo foi liberado pelo administrador. Você já pode entrar normalmente.",
    remove: "O dispositivo ativo foi removido pelo administrador. Para voltar a usar a plataforma, faça login novamente em um único dispositivo.",
    add: `O administrador aumentou o limite de dispositivos da sua conta. Limite atual: ${row.device_limit ?? 1}.`
  };
  if (apiKey) {
    try {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          from: "DTFLEXPRO <onboarding@resend.dev>",
          to: [row.email],
          subject: subjects[data.kind],
          html: `
              <div style="background:#fff;padding:32px;font-family:Arial,sans-serif;color:#111827">
                <div style="max-width:560px;margin:0 auto;border:1px solid #e5e7eb;border-radius:12px;padding:32px">
                  <h1 style="font-size:22px;margin:0 0 12px">${headlines[data.kind]}</h1>
                  <p style="font-size:14px;color:#4b5563;line-height:1.7">${bodies[data.kind]}</p>
                  ${data.customMessage ? `<p style="font-size:14px;color:#111827;line-height:1.7;margin-top:16px;padding:12px;border-left:3px solid #f2c94c;background:#fffbeb">${data.customMessage}</p>` : ""}
                  <p style="font-size:12px;color:#6b7280;margin-top:24px">Equipe DTFLEXPRO</p>
                </div>
              </div>
            `
        })
      });
    } catch {
    }
  }
  await db.from("audit_logs").insert({
    event_type: `admin_device_${data.kind}`,
    metadata: {
      email: row.email,
      access_id: row.id,
      custom: data.customMessage ?? null
    }
  });
  await logSecurity(`admin_device_${data.kind}`, true);
  return {
    ok: true
  };
});
async function sendTrialWelcomeEmail({
  email,
  accessCode,
  expiresAt
}) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return;
  const baseUrl = process.env.APP_URL ?? process.env.URL ?? new URL(getRequestUrl()).origin;
  const accessUrl = `${baseUrl}/login?email=${encodeURIComponent(email)}&code=${encodeURIComponent(accessCode)}`;
  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: "DTFLEXPRO <onboarding@resend.dev>",
        to: [email],
        subject: "🎁 Seu teste grátis de 7 dias no DTFLEXPRO",
        html: `
          <div style="background:#fff;padding:32px;font-family:Arial,sans-serif;color:#111827">
            <div style="max-width:560px;margin:0 auto;border:1px solid #e5e7eb;border-radius:12px;padding:32px">
              <p style="font-size:12px;letter-spacing:.24em;text-transform:uppercase;color:#6b7280;margin:0 0 12px">DTFLEXPRO · Teste grátis</p>
              <h1 style="font-size:26px;line-height:1.2;margin:0 0 16px">Você tem 7 dias grátis!</h1>
              <p style="font-size:15px;line-height:1.7;color:#4b5563;margin:0 0 16px">Aproveite todos os recursos da plataforma. Após 7 dias, escolha um plano para continuar usando.</p>
              <div style="margin:20px 0;padding:20px;border-radius:10px;background:#111827;color:#f9fafb;text-align:center;font-family:monospace;font-size:28px;letter-spacing:.18em">${accessCode}</div>
              <a href="${accessUrl}" style="display:inline-block;background:#f2c94c;color:#111827;text-decoration:none;padding:14px 20px;border-radius:10px;font-weight:700">Acessar Plataforma</a>
              <p style="font-size:12px;color:#6b7280;margin:20px 0 0">Válido até: ${new Intl.DateTimeFormat("pt-BR", {
          dateStyle: "short",
          timeStyle: "short"
        }).format(new Date(expiresAt))}</p>
            </div>
          </div>
        `
      })
    });
  } catch {
  }
}
const registerTrialAccess_createServerFn_handler = createServerRpc({
  id: "934a5d709896f5735851412a11d4c4588b0582627324d452b313347c47ea5a45",
  name: "registerTrialAccess",
  filename: "src/lib/access.functions.ts"
}, (opts) => registerTrialAccess.__executeServer(opts));
const registerTrialAccess = createServerFn({
  method: "POST"
}).inputValidator(trialSignupSchema).handler(registerTrialAccess_createServerFn_handler, async ({
  data
}) => {
  const db = getDb();
  const email = normalizeEmail(data.email);
  const phone = data.phone.replace(/[^\d+]/g, "");
  const currentIp = getRequestIP({
    xForwardedFor: true
  }) ?? "unknown";
  const currentUa = getRequestHeader("user-agent") ?? "unknown";
  const deviceFp = createHmac("sha256", getSessionSecret()).update(data.deviceFp).digest("hex").slice(0, 48);
  const {
    data: existingEmail
  } = await db.from("user_access").select("id, is_trial, status").eq("email", email).limit(1).maybeSingle();
  if (existingEmail) {
    return {
      ok: false,
      error: "Este e-mail já possui cadastro. Faça login ou use outro e-mail."
    };
  }
  const {
    data: existingFp
  } = await db.from("user_access").select("id").in("trial_device_fp", [deviceFp, createHmac("sha256", getSessionSecret()).update(`${data.deviceFp}|${currentIp}`).digest("hex").slice(0, 48)]).limit(1).maybeSingle();
  if (existingFp) {
    return {
      ok: false,
      error: "Este dispositivo já usou o teste grátis. Escolha um plano para continuar."
    };
  }
  const accessCode = generateAccessCode();
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1e3).toISOString();
  const sessionToken = randomUUID();
  const {
    data: inserted,
    error
  } = await db.from("user_access").insert({
    email,
    phone,
    access_code: accessCode,
    status: "active",
    expires_at: expiresAt,
    plan_code: "trial",
    device_limit: 1,
    is_trial: true,
    trial_device_fp: deviceFp,
    active_session_token: sessionToken,
    active_session_started_at: (/* @__PURE__ */ new Date()).toISOString(),
    active_session_ip: currentIp,
    active_session_user_agent: currentUa
  }).select("id").single();
  if (error || !inserted) {
    await logSecurity("trial_signup_error", false);
    if (error?.code === "23505") {
      return {
        ok: false,
        error: "Este dispositivo ou e-mail já foi cadastrado."
      };
    }
    return {
      ok: false,
      error: "Não foi possível criar seu teste. Tente novamente."
    };
  }
  const {
    data: deviceSession
  } = await db.from("access_device_sessions").insert({
    access_id: inserted.id,
    device_key_hash: deviceKeyHash(data.deviceFp),
    device_type: "browser",
    label: currentUa.slice(0, 180),
    user_agent: currentUa,
    last_ip: currentIp,
    active: true,
    session_token_hash: deviceKeyHash(sessionToken),
    session_expires_at: expiresAt
  }).select("id").single();
  const session = await useSession(getAccessSessionConfig());
  await session.update({
    authenticated: true,
    email,
    code: accessCode,
    accessId: inserted.id,
    sessionToken,
    expiresAt,
    deviceSessionId: deviceSession?.id
  });
  await sendTrialWelcomeEmail({
    email,
    accessCode,
    expiresAt
  });
  await logSecurity("trial_signup", true);
  return {
    ok: true,
    redirectTo: "/app",
    accessCode,
    expiresAt
  };
});
const activateTrialAsPaid_createServerFn_handler = createServerRpc({
  id: "e14529d315452822e1b205eb9f9a784371259618cbb2041627fecbbc4d57bb21",
  name: "activateTrialAsPaid",
  filename: "src/lib/access.functions.ts"
}, (opts) => activateTrialAsPaid.__executeServer(opts));
const activateTrialAsPaid = createServerFn({
  method: "POST"
}).inputValidator(activateTrialSchema).handler(activateTrialAsPaid_createServerFn_handler, async ({
  data
}) => {
  await requireAdminSession();
  const db = getDb();
  const days = data.durationDays ?? planDurationDays(data.planCode);
  const expiresAt = new Date(Date.now() + days * 24 * 60 * 60 * 1e3).toISOString();
  const {
    data: row,
    error: readError
  } = await db.from("user_access").select("id, email, access_code, plan_code, is_trial").eq("id", data.accessId).maybeSingle();
  if (readError || !row) throw new Error("Conta não encontrada");
  const {
    error
  } = await db.from("user_access").update({
    is_trial: false,
    plan_code: data.planCode,
    status: "active",
    expires_at: expiresAt
  }).eq("id", data.accessId);
  if (error) throw new Error("Não foi possível ativar o plano");
  try {
    await sendAccessEmail({
      email: row.email,
      accessCode: row.access_code,
      expiresAt,
      planLabel: planLabel(data.planCode)
    });
  } catch {
  }
  await logSecurity("admin_activate_trial_paid", true);
  return {
    ok: true,
    expiresAt
  };
});
export {
  activateTrialAsPaid_createServerFn_handler,
  deleteAccess_createServerFn_handler,
  generateManualAccessCode_createServerFn_handler,
  getAccessSession_createServerFn_handler,
  getAdminDashboardData_createServerFn_handler,
  getAdminSession_createServerFn_handler,
  logoutAccessSession_createServerFn_handler,
  logoutAdminSession_createServerFn_handler,
  pingAccessSession_createServerFn_handler,
  regenerateAccessCode_createServerFn_handler,
  registerProvisionalAccess_createServerFn_handler,
  registerTrialAccess_createServerFn_handler,
  releaseOwnDeviceSession_createServerFn_handler,
  resetActiveSession_createServerFn_handler,
  revokeAccess_createServerFn_handler,
  sendDeviceWarning_createServerFn_handler,
  setAccessExpiry_createServerFn_handler,
  updateDeviceLimit_createServerFn_handler,
  validateAccessCode_createServerFn_handler,
  verifyAdminPassword_createServerFn_handler
};
