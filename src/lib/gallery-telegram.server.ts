import crypto from "node:crypto";
import { Api, TelegramClient } from "telegram";
import { StringSession } from "telegram/sessions";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { decryptCredentials, encryptCredentials } from "@/lib/gallery-crypto.server";
import type { TelegramDialogItem } from "@/lib/gallery-types";

interface StoredTelegramSession {
  sessionString: string;
  accountLabel?: string;
}

interface PendingQrAuth {
  ownerKey: string;
  client: TelegramClient;
  qrPromise: Promise<void>;
  qrUrl: string | null;
  status: "pending" | "need_password" | "authorized" | "error";
  error?: string;
  accountLabel?: string;
  createdAt: number;
}

// Mantém sessões pendentes de QR Code apenas em memória no servidor durante a leitura do QR (expira em 3 min).
const pendingQrLogins = new Map<string, PendingQrAuth>();

function getTelegramApiCreds() {
  const apiId = Number(process.env.TELEGRAM_API_ID || "0");
  const apiHash = process.env.TELEGRAM_API_HASH || "";
  if (!apiId || !apiHash) {
    throw new Error(
      "Credenciais TELEGRAM_API_ID e TELEGRAM_API_HASH não configuradas no servidor (obtenha em https://my.telegram.org).",
    );
  }
  return { apiId, apiHash };
}

export function isTelegramMtprotoConfigured(): boolean {
  return Boolean(Number(process.env.TELEGRAM_API_ID || "0") && process.env.TELEGRAM_API_HASH);
}

export function isTelegramBotConfigured(): boolean {
  return Boolean(process.env.TELEGRAM_BOT_TOKEN);
}

function cleanupOldPendingLogins() {
  const now = Date.now();
  for (const [id, entry] of pendingQrLogins.entries()) {
    if (now - entry.createdAt > 180_000) {
      entry.client.disconnect().catch(() => {});
      pendingQrLogins.delete(id);
    }
  }
}

export async function startTelegramQrLogin(ownerKey: string): Promise<{ loginId: string; qrUrl: string }> {
  cleanupOldPendingLogins();
  const { apiId, apiHash } = getTelegramApiCreds();
  const loginId = crypto.randomBytes(12).toString("hex");
  const client = new TelegramClient(new StringSession(""), apiId, apiHash, {
    connectionRetries: 3,
  });

  await client.connect();

  let resolveFirstQr!: (url: string) => void;
  let rejectFirstQr!: (err: Error) => void;
  const firstQrPromise = new Promise<string>((resolve, reject) => {
    resolveFirstQr = resolve;
    rejectFirstQr = reject;
  });

  const entry: PendingQrAuth = {
    ownerKey,
    client,
    qrUrl: null,
    status: "pending",
    createdAt: Date.now(),
    qrPromise: Promise.resolve(),
  };

  let resolvedFirst = false;

  entry.qrPromise = client
    .signInUserWithQrCode(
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
        },
      },
    )
    .then(async (user: any) => {
      const sessionString = client.session.save() as unknown as string;
      const label =
        user?.username
          ? `@${user.username}`
          : [user?.firstName, user?.lastName].filter(Boolean).join(" ") || "Conta Telegram";

      await saveTelegramSession(ownerKey, sessionString, label);
      entry.status = "authorized";
      entry.accountLabel = label;
    })
    .catch((err) => {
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

export async function pollTelegramQrLogin(ownerKey: string, loginId: string) {
  const entry = pendingQrLogins.get(loginId);
  if (!entry || entry.ownerKey !== ownerKey) {
    throw new Error("Sessão QR do Telegram expirada. Gere um novo QR Code.");
  }
  return {
    status: entry.status,
    qrUrl: entry.qrUrl,
    accountLabel: entry.accountLabel ?? null,
    error: entry.error ?? null,
  };
}

export async function submitTelegram2faPassword(ownerKey: string, loginId: string, password: string) {
  const entry = pendingQrLogins.get(loginId);
  if (!entry || entry.ownerKey !== ownerKey) {
    throw new Error("Sessão QR expirada.");
  }
  await entry.client.signInWithPassword(getTelegramApiCreds(), {
    password: async () => password,
    onError: async (err) => {
      throw err;
    },
  });
  const me: any = await entry.client.getMe();
  const sessionString = entry.client.session.save() as unknown as string;
  const label = me?.username ? `@${me.username}` : me?.firstName || "Conta Telegram";
  await saveTelegramSession(ownerKey, sessionString, label);
  entry.status = "authorized";
  entry.accountLabel = label;
  return { authorized: true, accountLabel: label };
}

async function saveTelegramSession(ownerKey: string, sessionString: string, accountLabel: string) {
  const encrypted = encryptCredentials({ sessionString, accountLabel } satisfies StoredTelegramSession);
  const { error } = await (supabaseAdmin as any).from("gallery_connections").upsert(
    {
      owner_key: ownerKey,
      provider: "telegram",
      account_label: accountLabel,
      status: "connected",
      encrypted_credentials: encrypted,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "owner_key,provider" },
  );
  if (error) throw new Error(`Erro ao salvar sessão Telegram: ${error.message}`);
}

async function getConnectedTelegramClient(ownerKey: string): Promise<TelegramClient> {
  const { data: conn, error } = await (supabaseAdmin as any)
    .from("gallery_connections")
    .select("*")
    .eq("owner_key", ownerKey)
    .eq("provider", "telegram")
    .maybeSingle();

  if (error || !conn || conn.status !== "connected") {
    throw new Error("Telegram não está conectado.");
  }

  const creds = decryptCredentials<StoredTelegramSession>(conn.encrypted_credentials);
  const { apiId, apiHash } = getTelegramApiCreds();
  const client = new TelegramClient(new StringSession(creds.sessionString), apiId, apiHash, {
    connectionRetries: 3,
  });
  await client.connect();
  return client;
}

export async function listTelegramGroups(ownerKey: string): Promise<TelegramDialogItem[]> {
  const client = await getConnectedTelegramClient(ownerKey);
  try {
    const dialogs = await client.getDialogs({ limit: 100 });
    const items: TelegramDialogItem[] = [];
    for (const d of dialogs) {
      if (d.isGroup || d.isChannel) {
        const entity: any = d.entity;
        items.push({
          id: String(d.id),
          title: d.title || entity?.title || "Grupo sem nome",
          username: entity?.username ?? null,
          type: d.isChannel ? (entity?.megagroup ? "supergroup" : "channel") : "group",
          participantsCount: entity?.participantsCount ?? null,
        });
      }
    }
    return items;
  } finally {
    await client.disconnect().catch(() => {});
  }
}

export async function importTelegramGroupMedia(
  ownerKey: string,
  groups: Array<{ id: string; title: string }>,
) {
  const client = await getConnectedTelegramClient(ownerKey);
  let totalImported = 0;

  try {
    for (const grp of groups) {
      const messages = await client.getMessages(grp.id, { limit: 80 });
      const rows: any[] = [];

      for (const msg of messages) {
        if (!msg.media) continue;
        const isPhoto = msg.photo != null;
        const isImageDoc =
          msg.document != null &&
          typeof (msg.document as any).mimeType === "string" &&
          (msg.document as any).mimeType.startsWith("image/");

        if (!isPhoto && !isImageDoc) continue;

        const sourceFileId = `tg_${grp.id}_${msg.id}`;
        const mime = isImageDoc ? (msg.document as any).mimeType : "image/jpeg";
        const ext = (mime.split("/")[1] || "jpg").replace(/[^a-z0-9]/g, "");
        let fileName = `telegram-${grp.id}-${msg.id}.${ext}`;
        let width: number | null = null;
        let height: number | null = null;
        let fileSize: number | null = null;

        if (isImageDoc && Array.isArray((msg.document as any).attributes)) {
          fileSize = Number((msg.document as any).size || 0) || null;
          for (const attr of (msg.document as any).attributes) {
            if (attr.fileName) fileName = attr.fileName;
            if (attr.w && attr.h) {
              width = attr.w;
              height = attr.h;
            }
          }
        } else if (isPhoto && Array.isArray((msg.photo as any).sizes)) {
          const largest = (msg.photo as any).sizes.at(-1);
          if (largest?.w && largest?.h) {
            width = largest.w;
            height = largest.h;
          }
          if (largest?.size) fileSize = Number(largest.size);
        }

        const dupHash = crypto
          .createHash("sha256")
          .update(`${sourceFileId}_${width || 0}x${height || 0}_${fileSize || 0}`)
          .digest("hex")
          .slice(0, 16);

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
          published_at: msg.date ? new Date(msg.date * 1000).toISOString() : null,
          sync_status: "synced",
          duplicate_hash: dupHash,
          updated_at: new Date().toISOString(),
        });
      }

      if (rows.length > 0) {
        const { data: upserted, error } = await (supabaseAdmin as any)
          .from("gallery_images")
          .upsert(rows, { onConflict: "owner_key,source,source_file_id" })
          .select("id");

        if (!error && upserted) {
          totalImported += upserted.length;
          for (const item of upserted) {
            await (supabaseAdmin as any)
              .from("gallery_images")
              .update({
                secure_ref: `/api/gallery-media?id=${item.id}`,
                thumbnail_url: `/api/gallery-media?id=${item.id}&thumb=1`,
              })
              .eq("id", item.id);
          }
        }
      }
    }

    const { data: existingConn } = await (supabaseAdmin as any)
      .from("gallery_connections")
      .select("metadata")
      .eq("owner_key", ownerKey)
      .eq("provider", "telegram")
      .maybeSingle();

    const prevGroups: Array<{ id: string; title: string }> = existingConn?.metadata?.selectedGroups ?? [];
    const merged = new Map<string, { id: string; name: string }>();
    for (const pg of prevGroups) merged.set(pg.id, { id: pg.id, name: (pg as any).name || pg.title });
    for (const ng of groups) merged.set(ng.id, { id: ng.id, name: ng.title });

    await (supabaseAdmin as any)
      .from("gallery_connections")
      .update({
        last_sync_at: new Date().toISOString(),
        metadata: {
          ...(existingConn?.metadata ?? {}),
          selectedGroups: Array.from(merged.values()),
        },
      })
      .eq("owner_key", ownerKey)
      .eq("provider", "telegram");

    return { importedCount: totalImported };
  } finally {
    await client.disconnect().catch(() => {});
  }
}

export async function fetchTelegramMediaBytes(
  ownerKey: string,
  chatId: string,
  messageId: string,
): Promise<{ buffer: Buffer; contentType: string }> {
  const client = await getConnectedTelegramClient(ownerKey);
  try {
    const msgs = await client.getMessages(chatId, { ids: [Number(messageId)] });
    const msg = msgs?.[0];
    if (!msg || !msg.media) {
      throw new Error("Mídia não encontrada no Telegram.");
    }
    const buf = (await client.downloadMedia(msg, {})) as Buffer;
    if (!buf || !Buffer.isBuffer(buf)) {
      throw new Error("Falha ao baixar mídia do Telegram.");
    }
    const mime =
      msg.document && typeof (msg.document as any).mimeType === "string"
        ? (msg.document as any).mimeType
        : "image/jpeg";
    return { buffer: buf, contentType: mime };
  } finally {
    await client.disconnect().catch(() => {});
  }
}

export async function disconnectTelegram(ownerKey: string) {
  try {
    const client = await getConnectedTelegramClient(ownerKey);
    await client.invoke(new Api.auth.LogOut()).catch(() => {});
    await client.disconnect().catch(() => {});
  } catch {}

  await (supabaseAdmin as any)
    .from("gallery_connections")
    .delete()
    .eq("owner_key", ownerKey)
    .eq("provider", "telegram");
}
