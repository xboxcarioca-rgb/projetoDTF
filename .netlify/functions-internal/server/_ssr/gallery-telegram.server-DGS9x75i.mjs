import crypto from "node:crypto";
import { t as telegramExports, s as sessionsExports } from "../_libs/telegram.mjs";
import { supabaseAdmin } from "./client.server-BMj2q4-x.mjs";
import { decryptCredentials, encryptCredentials } from "./gallery-crypto.server-Bhal9Rlc.mjs";
import "util";
import "../_libs/big-integer.mjs";
import "crypto";
import "../_libs/ts-custom-error.mjs";
import "../_libs/react.mjs";
import "../_libs/pako.mjs";
import "../_libs/websocket.mjs";
import "url";
import "buffer";
import "events";
import "../_libs/debug.mjs";
import "tty";
import "fs";
import "net";
import "../_libs/ms.mjs";
import "../_libs/bufferutil.mjs";
import "../_libs/node-gyp-build.mjs";
import "path";
import "os";
import "../_libs/utf-8-validate.mjs";
import "http";
import "https";
import "../_libs/typedarray-to-buffer.mjs";
import "../_libs/is-typedarray.mjs";
import "../_libs/yaeti.mjs";
import "../_libs/async-mutex.mjs";
import "../_libs/tslib.mjs";
import "../_libs/socks.mjs";
import "../_libs/smart-buffer.mjs";
import "stream";
import "../_libs/ip-address.mjs";
import "../_libs/cryptography__aes.mjs";
import "../_libs/mime.mjs";
import "../_libs/htmlparser2.mjs";
import "../_libs/entities.mjs";
import "../_libs/domhandler.mjs";
import "../_libs/domelementtype.mjs";
import "../_libs/domutils.mjs";
import "../_libs/dom-serializer.mjs";
import "../_libs/store2.mjs";
import "../_libs/node-localstorage.mjs";
import "../_libs/write-file-atomic.mjs";
import "../_libs/graceful-fs.mjs";
import "constants";
import "assert";
import "../_libs/slide.mjs";
import "../_libs/imurmurhash.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
const pendingQrLogins = /* @__PURE__ */ new Map();
function getTelegramApiCreds() {
  const apiId = Number(process.env.TELEGRAM_API_ID || "0");
  const apiHash = process.env.TELEGRAM_API_HASH || "";
  if (!apiId || !apiHash) {
    throw new Error(
      "Credenciais TELEGRAM_API_ID e TELEGRAM_API_HASH não configuradas no servidor (obtenha em https://my.telegram.org)."
    );
  }
  return { apiId, apiHash };
}
function isTelegramMtprotoConfigured() {
  return Boolean(Number(process.env.TELEGRAM_API_ID || "0") && process.env.TELEGRAM_API_HASH);
}
function isTelegramBotConfigured() {
  return Boolean(process.env.TELEGRAM_BOT_TOKEN);
}
function cleanupOldPendingLogins() {
  const now = Date.now();
  for (const [id, entry] of pendingQrLogins.entries()) {
    if (now - entry.createdAt > 18e4) {
      entry.client.disconnect().catch(() => {
      });
      pendingQrLogins.delete(id);
    }
  }
}
async function startTelegramQrLogin(ownerKey) {
  cleanupOldPendingLogins();
  const { apiId, apiHash } = getTelegramApiCreds();
  const loginId = crypto.randomBytes(12).toString("hex");
  const client = new telegramExports.TelegramClient(new sessionsExports.StringSession(""), apiId, apiHash, {
    connectionRetries: 3
  });
  await client.connect();
  let resolveFirstQr;
  let rejectFirstQr;
  const firstQrPromise = new Promise((resolve, reject) => {
    resolveFirstQr = resolve;
    rejectFirstQr = reject;
  });
  const entry = {
    ownerKey,
    client,
    qrUrl: null,
    status: "pending",
    createdAt: Date.now(),
    qrPromise: Promise.resolve()
  };
  let resolvedFirst = false;
  entry.qrPromise = client.signInUserWithQrCode(
    { apiId, apiHash },
    {
      qrCode: async (code) => {
        const tokenUrl = `tg://login?token=${code.token.toString("base64url")}`;
        entry.qrUrl = tokenUrl;
        if (!resolvedFirst) {
          resolvedFirst = true;
          resolveFirstQr(tokenUrl);
        }
      },
      password: async () => {
        entry.status = "need_password";
        throw new Error("2FA_REQUIRED");
      },
      onError: async (err) => {
        if (err?.message === "2FA_REQUIRED") return true;
        entry.status = "error";
        entry.error = err?.message || "Erro na autenticação QR do Telegram.";
        if (!resolvedFirst) {
          resolvedFirst = true;
          rejectFirstQr(new Error(entry.error));
        }
        return true;
      }
    }
  ).then(async (user) => {
    const sessionString = client.session.save();
    const label = user?.username ? `@${user.username}` : [user?.firstName, user?.lastName].filter(Boolean).join(" ") || "Conta Telegram";
    await saveTelegramSession(ownerKey, sessionString, label);
    entry.status = "authorized";
    entry.accountLabel = label;
  }).catch((err) => {
    if (entry.status !== "need_password") {
      entry.status = "error";
      entry.error = err?.message || "Falha ao autenticar no Telegram.";
      if (!resolvedFirst) {
        resolvedFirst = true;
        rejectFirstQr(new Error(entry.error));
      }
    }
  });
  pendingQrLogins.set(loginId, entry);
  const qrUrl = await firstQrPromise;
  return { loginId, qrUrl };
}
async function pollTelegramQrLogin(ownerKey, loginId) {
  const entry = pendingQrLogins.get(loginId);
  if (!entry || entry.ownerKey !== ownerKey) {
    throw new Error("Sessão QR do Telegram expirada. Gere um novo QR Code.");
  }
  return {
    status: entry.status,
    qrUrl: entry.qrUrl,
    accountLabel: entry.accountLabel ?? null,
    error: entry.error ?? null
  };
}
async function submitTelegram2faPassword(ownerKey, loginId, password) {
  const entry = pendingQrLogins.get(loginId);
  if (!entry || entry.ownerKey !== ownerKey) {
    throw new Error("Sessão QR expirada.");
  }
  await entry.client.signInWithPassword(getTelegramApiCreds(), {
    password: async () => password,
    onError: async (err) => {
      throw err;
    }
  });
  const me = await entry.client.getMe();
  const sessionString = entry.client.session.save();
  const label = me?.username ? `@${me.username}` : me?.firstName || "Conta Telegram";
  await saveTelegramSession(ownerKey, sessionString, label);
  entry.status = "authorized";
  entry.accountLabel = label;
  return { authorized: true, accountLabel: label };
}
async function saveTelegramSession(ownerKey, sessionString, accountLabel) {
  const encrypted = encryptCredentials({ sessionString, accountLabel });
  const { error } = await supabaseAdmin.from("gallery_connections").upsert(
    {
      owner_key: ownerKey,
      provider: "telegram",
      account_label: accountLabel,
      status: "connected",
      encrypted_credentials: encrypted,
      updated_at: (/* @__PURE__ */ new Date()).toISOString()
    },
    { onConflict: "owner_key,provider" }
  );
  if (error) throw new Error(`Erro ao salvar sessão Telegram: ${error.message}`);
}
async function getConnectedTelegramClient(ownerKey) {
  const { data: conn, error } = await supabaseAdmin.from("gallery_connections").select("*").eq("owner_key", ownerKey).eq("provider", "telegram").maybeSingle();
  if (error || !conn || conn.status !== "connected") {
    throw new Error("Telegram não está conectado.");
  }
  const creds = decryptCredentials(conn.encrypted_credentials);
  const { apiId, apiHash } = getTelegramApiCreds();
  const client = new telegramExports.TelegramClient(new sessionsExports.StringSession(creds.sessionString), apiId, apiHash, {
    connectionRetries: 3
  });
  await client.connect();
  return client;
}
async function listTelegramGroups(ownerKey) {
  const client = await getConnectedTelegramClient(ownerKey);
  try {
    const dialogs = await client.getDialogs({ limit: 100 });
    const items = [];
    for (const d of dialogs) {
      if (d.isGroup || d.isChannel) {
        const entity = d.entity;
        items.push({
          id: String(d.id),
          title: d.title || entity?.title || "Grupo sem nome",
          username: entity?.username ?? null,
          type: d.isChannel ? entity?.megagroup ? "supergroup" : "channel" : "group",
          participantsCount: entity?.participantsCount ?? null
        });
      }
    }
    return items;
  } finally {
    await client.disconnect().catch(() => {
    });
  }
}
async function importTelegramGroupMedia(ownerKey, groups) {
  const client = await getConnectedTelegramClient(ownerKey);
  let totalImported = 0;
  try {
    for (const grp of groups) {
      const messages = await client.getMessages(grp.id, { limit: 80 });
      const rows = [];
      for (const msg of messages) {
        if (!msg.media) continue;
        const isPhoto = msg.photo != null;
        const isImageDoc = msg.document != null && typeof msg.document.mimeType === "string" && msg.document.mimeType.startsWith("image/");
        if (!isPhoto && !isImageDoc) continue;
        const sourceFileId = `tg_${grp.id}_${msg.id}`;
        const mime = isImageDoc ? msg.document.mimeType : "image/jpeg";
        const ext = (mime.split("/")[1] || "jpg").replace(/[^a-z0-9]/g, "");
        let fileName = `telegram-${grp.id}-${msg.id}.${ext}`;
        let width = null;
        let height = null;
        let fileSize = null;
        if (isImageDoc && Array.isArray(msg.document.attributes)) {
          fileSize = Number(msg.document.size || 0) || null;
          for (const attr of msg.document.attributes) {
            if (attr.fileName) fileName = attr.fileName;
            if (attr.w && attr.h) {
              width = attr.w;
              height = attr.h;
            }
          }
        } else if (isPhoto && Array.isArray(msg.photo.sizes)) {
          const largest = msg.photo.sizes.at(-1);
          if (largest?.w && largest?.h) {
            width = largest.w;
            height = largest.h;
          }
          if (largest?.size) fileSize = Number(largest.size);
        }
        const dupHash = crypto.createHash("sha256").update(`${sourceFileId}_${width || 0}x${height || 0}_${fileSize || 0}`).digest("hex").slice(0, 16);
        rows.push({
          owner_key: ownerKey,
          original_name: fileName,
          source: "telegram",
          source_file_id: sourceFileId,
          source_message_id: String(msg.id),
          source_container: grp.title,
          source_container_id: String(grp.id),
          format: ext,
          width,
          height,
          file_size: fileSize,
          published_at: msg.date ? new Date(msg.date * 1e3).toISOString() : null,
          sync_status: "synced",
          duplicate_hash: dupHash,
          updated_at: (/* @__PURE__ */ new Date()).toISOString()
        });
      }
      if (rows.length > 0) {
        const { data: upserted, error } = await supabaseAdmin.from("gallery_images").upsert(rows, { onConflict: "owner_key,source,source_file_id" }).select("id");
        if (!error && upserted) {
          totalImported += upserted.length;
          for (const item of upserted) {
            await supabaseAdmin.from("gallery_images").update({
              secure_ref: `/api/gallery-media?id=${item.id}`,
              thumbnail_url: `/api/gallery-media?id=${item.id}&thumb=1`
            }).eq("id", item.id);
          }
        }
      }
    }
    const { data: existingConn } = await supabaseAdmin.from("gallery_connections").select("metadata").eq("owner_key", ownerKey).eq("provider", "telegram").maybeSingle();
    const prevGroups = existingConn?.metadata?.selectedGroups ?? [];
    const merged = /* @__PURE__ */ new Map();
    for (const pg of prevGroups) merged.set(pg.id, { id: pg.id, name: pg.name || pg.title });
    for (const ng of groups) merged.set(ng.id, { id: ng.id, name: ng.title });
    await supabaseAdmin.from("gallery_connections").update({
      last_sync_at: (/* @__PURE__ */ new Date()).toISOString(),
      metadata: {
        ...existingConn?.metadata ?? {},
        selectedGroups: Array.from(merged.values())
      }
    }).eq("owner_key", ownerKey).eq("provider", "telegram");
    return { importedCount: totalImported };
  } finally {
    await client.disconnect().catch(() => {
    });
  }
}
async function fetchTelegramMediaBytes(ownerKey, chatId, messageId) {
  const client = await getConnectedTelegramClient(ownerKey);
  try {
    const msgs = await client.getMessages(chatId, { ids: [Number(messageId)] });
    const msg = msgs?.[0];
    if (!msg || !msg.media) {
      throw new Error("Mídia não encontrada no Telegram.");
    }
    const buf = await client.downloadMedia(msg, {});
    if (!buf || !Buffer.isBuffer(buf)) {
      throw new Error("Falha ao baixar mídia do Telegram.");
    }
    const mime = msg.document && typeof msg.document.mimeType === "string" ? msg.document.mimeType : "image/jpeg";
    return { buffer: buf, contentType: mime };
  } finally {
    await client.disconnect().catch(() => {
    });
  }
}
async function disconnectTelegram(ownerKey) {
  try {
    const client = await getConnectedTelegramClient(ownerKey);
    await client.invoke(new telegramExports.Api.auth.LogOut()).catch(() => {
    });
    await client.disconnect().catch(() => {
    });
  } catch {
  }
  await supabaseAdmin.from("gallery_connections").delete().eq("owner_key", ownerKey).eq("provider", "telegram");
}
export {
  disconnectTelegram,
  fetchTelegramMediaBytes,
  importTelegramGroupMedia,
  isTelegramBotConfigured,
  isTelegramMtprotoConfigured,
  listTelegramGroups,
  pollTelegramQrLogin,
  startTelegramQrLogin,
  submitTelegram2faPassword
};
