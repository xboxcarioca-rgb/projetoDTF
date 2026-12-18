import { supabaseAdmin } from "./client.server-BMj2q4-x.mjs";
import { u as useSession } from "./index.mjs";
import "../_libs/seroval.mjs";
import "../_libs/react.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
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
function config() {
  const password = process.env.SESSION_SECRET;
  if (!password) throw new Error("Configuração de sessão indisponível");
  return {
    password,
    name: "dtflexpro-access-session",
    maxAge: 60 * 60 * 24 * 365 * 10,
    cookie: {
      httpOnly: true,
      sameSite: "none",
      secure: true,
      path: "/"
    }
  };
}
async function assertAccessAuthenticated() {
  await getAuthenticatedAccess();
}
async function getAuthenticatedAccess() {
  const session = await useSession(config());
  const accessId = session.data?.accessId;
  const sessionToken = session.data?.sessionToken;
  if (!session.data?.authenticated || !accessId || !sessionToken) {
    throw new Error("Acesso não autorizado");
  }
  const { data: row } = await supabaseAdmin.from("user_access").select("active_session_token, status, expires_at").eq("id", accessId).maybeSingle();
  const { data: deviceSession } = session.data?.deviceSessionId ? await supabaseAdmin.from("access_device_sessions").select("active, session_token_hash, session_expires_at").eq("id", session.data.deviceSessionId).eq("access_id", accessId).maybeSingle() : { data: null };
  const secret = process.env.SESSION_SECRET;
  const expectedHash = secret ? (await import("node:crypto")).createHmac("sha256", secret).update(sessionToken).digest("hex") : "";
  const durableSessionActive = deviceSession?.active && deviceSession.session_token_hash === expectedHash && (!deviceSession.session_expires_at || new Date(deviceSession.session_expires_at).getTime() > Date.now());
  const active = row && row.status !== "deleted" && row.status !== "revoked" && (durableSessionActive || row.active_session_token === sessionToken) && (!row.expires_at || new Date(row.expires_at).getTime() > Date.now());
  if (!active) {
    throw new Error("Acesso não autorizado");
  }
  return { accessId, email: session.data.email ?? "" };
}
export {
  assertAccessAuthenticated,
  getAuthenticatedAccess
};
