import crypto from "node:crypto";

function getEncryptionKey(): Buffer {
  const secret = process.env.TOKEN_ENCRYPTION_KEY || process.env.SESSION_SECRET;
  if (!secret) {
    throw new Error(
      "Variável TOKEN_ENCRYPTION_KEY ou SESSION_SECRET não configurada no servidor para criptografar tokens.",
    );
  }
  return crypto.createHash("sha256").update(secret).digest();
}

export function encryptCredentials(payload: unknown): string {
  const key = getEncryptionKey();
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  const plaintext = JSON.stringify(payload);
  const encrypted = Buffer.concat([cipher.update(plaintext, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `${iv.toString("base64")}.${tag.toString("base64")}.${encrypted.toString("base64")}`;
}

export function decryptCredentials<T = Record<string, unknown>>(token: string): T {
  const parts = token.split(".");
  if (parts.length !== 3) {
    throw new Error("Credenciais armazenadas em formato inválido.");
  }
  const [ivB64, tagB64, dataB64] = parts;
  const key = getEncryptionKey();
  const decipher = crypto.createDecipheriv("aes-256-gcm", key, Buffer.from(ivB64, "base64"));
  decipher.setAuthTag(Buffer.from(tagB64, "base64"));
  const decrypted = Buffer.concat([
    decipher.update(Buffer.from(dataB64, "base64")),
    decipher.final(),
  ]);
  return JSON.parse(decrypted.toString("utf8")) as T;
}

export async function getGalleryOwnerKey(): Promise<string> {
  const { getAuthenticatedAccess } = await import("@/lib/access-guard.server");
  const access = await getAuthenticatedAccess();
  return access.accessId;
}

export function signOAuthState(payload: { ownerKey: string; returnTo: string; nonce: string }): string {
  const key = getEncryptionKey();
  const data = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = crypto.createHmac("sha256", key).update(data).digest("base64url");
  return `${data}.${sig}`;
}

export function verifyOAuthState(state: string): { ownerKey: string; returnTo: string; nonce: string } {
  const [data, sig] = state.split(".");
  if (!data || !sig) throw new Error("Estado OAuth inválido.");
  const key = getEncryptionKey();
  const expected = crypto.createHmac("sha256", key).update(data).digest("base64url");
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) {
    throw new Error("Assinatura OAuth inválida.");
  }
  return JSON.parse(Buffer.from(data, "base64url").toString("utf8"));
}
