import crypto from "node:crypto";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { decryptCredentials, encryptCredentials, signOAuthState } from "@/lib/gallery-crypto.server";
import type { DriveBrowserItem } from "@/lib/gallery-types";

const GOOGLE_AUTH_URL = "https://accounts.google.com/o/oauth2/v2/auth";
const GOOGLE_TOKEN_URL = "https://oauth2.googleapis.com/token";
const GOOGLE_REVOKE_URL = "https://oauth2.googleapis.com/revoke";
const DRIVE_API_BASE = "https://www.googleapis.com/drive/v3";

// Escopo mínimo somente leitura para listar pastas e importar imagens sem alterar/excluir arquivos.
const DRIVE_READONLY_SCOPES = [
  "https://www.googleapis.com/auth/drive.readonly",
  "https://www.googleapis.com/auth/userinfo.email",
];

const SUPPORTED_IMAGE_MIMES = new Set([
  "image/png",
  "image/jpeg",
  "image/jpg",
  "image/webp",
  "image/gif",
  "image/svg+xml",
  "image/bmp",
  "image/tiff",
]);

interface StoredGoogleTokens {
  access_token: string;
  refresh_token?: string;
  expires_at: number;
  email?: string;
  scope?: string;
}

export function isGoogleDriveOAuthConfigured(): boolean {
  return Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);
}

export function getGoogleDriveRedirectUri(origin: string): string {
  return process.env.GOOGLE_REDIRECT_URI || `${origin.replace(/\/$/, "")}/api/gallery-drive-callback`;
}

export function buildGoogleDriveAuthUrl(ownerKey: string, origin: string, returnTo = "/galeria-3d"): string {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  if (!clientId || !process.env.GOOGLE_CLIENT_SECRET) {
    throw new Error("Credenciais GOOGLE_CLIENT_ID e GOOGLE_CLIENT_SECRET não configuradas.");
  }

  const state = signOAuthState({
    ownerKey,
    returnTo,
    nonce: crypto.randomBytes(12).toString("hex"),
  });

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: getGoogleDriveRedirectUri(origin),
    response_type: "code",
    scope: DRIVE_READONLY_SCOPES.join(" "),
    access_type: "offline",
    include_granted_scopes: "true",
    prompt: "consent",
    state,
  });

  return `${GOOGLE_AUTH_URL}?${params.toString()}`;
}

export async function exchangeGoogleDriveCode(code: string, origin: string, ownerKey: string) {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    throw new Error("Credenciais do Google OAuth não configuradas.");
  }

  const res = await fetch(GOOGLE_TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      client_id: clientId,
      client_secret: clientSecret,
      redirect_uri: getGoogleDriveRedirectUri(origin),
      grant_type: "authorization_code",
    }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`Falha na autorização Google OAuth (${res.status}): ${errText.slice(0, 160)}`);
  }

  const tokenData = (await res.json()) as {
    access_token: string;
    refresh_token?: string;
    expires_in?: number;
    scope?: string;
  };

  let email = "Conta Google";
  try {
    const userRes = await fetch("https://www.googleapis.com/oauth2/v2/userinfo", {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    });
    if (userRes.ok) {
      const userJson = (await userRes.json()) as { email?: string };
      if (userJson.email) email = userJson.email;
    }
  } catch {}

  const payload: StoredGoogleTokens = {
    access_token: tokenData.access_token,
    refresh_token: tokenData.refresh_token,
    expires_at: Date.now() + ((tokenData.expires_in ?? 3600) - 60) * 1000,
    email,
    scope: tokenData.scope,
  };

  const encrypted = encryptCredentials(payload);

  const { error } = await (supabaseAdmin as any).from("gallery_connections").upsert(
    {
      owner_key: ownerKey,
      provider: "google_drive",
      account_label: email,
      status: "connected",
      encrypted_credentials: encrypted,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "owner_key,provider" },
  );

  if (error) throw new Error(`Erro ao salvar conexão do Google Drive: ${error.message}`);
  return { email };
}

async function getValidGoogleAccessToken(ownerKey: string): Promise<{ accessToken: string; email: string }> {
  const { data: conn, error } = await (supabaseAdmin as any)
    .from("gallery_connections")
    .select("*")
    .eq("owner_key", ownerKey)
    .eq("provider", "google_drive")
    .maybeSingle();

  if (error || !conn || conn.status !== "connected") {
    throw new Error("Google Drive não está conectado.");
  }

  const tokens = decryptCredentials<StoredGoogleTokens>(conn.encrypted_credentials);
  if (tokens.access_token && tokens.expires_at > Date.now() + 30_000) {
    return { accessToken: tokens.access_token, email: tokens.email || conn.account_label || "Google Drive" };
  }

  if (!tokens.refresh_token) {
    throw new Error("Sessão do Google Drive expirada. Conecte novamente.");
  }

  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    throw new Error("Credenciais Google OAuth ausentes no servidor.");
  }

  const refreshRes = await fetch(GOOGLE_TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      refresh_token: tokens.refresh_token,
      grant_type: "refresh_token",
    }),
  });

  if (!refreshRes.ok) {
    throw new Error("Não foi possível renovar o token do Google Drive. Reconecte sua conta.");
  }

  const refreshed = (await refreshRes.json()) as { access_token: string; expires_in?: number };
  const nextTokens: StoredGoogleTokens = {
    ...tokens,
    access_token: refreshed.access_token,
    expires_at: Date.now() + ((refreshed.expires_in ?? 3600) - 60) * 1000,
  };

  await (supabaseAdmin as any)
    .from("gallery_connections")
    .update({
      encrypted_credentials: encryptCredentials(nextTokens),
      updated_at: new Date().toISOString(),
    })
    .eq("owner_key", ownerKey)
    .eq("provider", "google_drive");

  return { accessToken: nextTokens.access_token, email: nextTokens.email || "Google Drive" };
}

export async function findGoogleDriveFoldersByName(ownerKey: string, query: string): Promise<DriveBrowserItem[]> {
  const { accessToken } = await getValidGoogleAccessToken(ownerKey);
  const safeQuery = query.trim().replace(/'/g, "\\'").slice(0, 80);
  if (!safeQuery) return [];
  const q = `mimeType = 'application/vnd.google-apps.folder' and trashed = false and name contains '${safeQuery}'`;
  const fields = "files(id,name,mimeType,modifiedTime)";
  const url = `${DRIVE_API_BASE}/files?q=${encodeURIComponent(q)}&fields=${encodeURIComponent(fields)}&pageSize=20&orderBy=name&supportsAllDrives=true&includeItemsFromAllDrives=true`;

  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) {
    throw new Error(`Erro ao buscar pasta no Google Drive (${res.status}).`);
  }
  const json = (await res.json()) as { files?: any[] };
  return (json.files ?? []).map((f) => ({
    id: f.id,
    name: f.name,
    mimeType: f.mimeType,
    isFolder: true,
    modifiedTime: f.modifiedTime,
  }));
}

export async function listGoogleDriveFolder(ownerKey: string, folderId = "root"): Promise<DriveBrowserItem[]> {
  const { accessToken } = await getValidGoogleAccessToken(ownerKey);
  const safeFolder = folderId.replace(/[^a-zA-Z0-9_-]/g, "");
  const q = `'${safeFolder || "root"}' in parents and trashed = false`;
  const fields =
    "files(id,name,mimeType,modifiedTime,size,thumbnailLink,imageMediaMetadata(width,height))";
  const url = `${DRIVE_API_BASE}/files?q=${encodeURIComponent(q)}&fields=${encodeURIComponent(fields)}&pageSize=100&orderBy=folder,name&supportsAllDrives=true&includeItemsFromAllDrives=true`;

  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) {
    throw new Error(`Erro ao listar pasta no Google Drive (${res.status}).`);
  }

  const json = (await res.json()) as { files?: any[] };
  const files = json.files ?? [];
  return files
    .filter(
      (f) =>
        f.mimeType === "application/vnd.google-apps.folder" ||
        SUPPORTED_IMAGE_MIMES.has((f.mimeType || "").toLowerCase()),
    )
    .map((f) => ({
      id: f.id,
      name: f.name,
      mimeType: f.mimeType,
      isFolder: f.mimeType === "application/vnd.google-apps.folder",
      modifiedTime: f.modifiedTime,
      size: f.size ? Number(f.size) : undefined,
      width: f.imageMediaMetadata?.width,
      height: f.imageMediaMetadata?.height,
      thumbnailLink: f.thumbnailLink,
    }));
}

async function listImagesInFolderRecursive(
  accessToken: string,
  folderId: string,
  folderName: string,
  depth = 0,
  acc: Array<{ file: any; containerId: string; containerName: string }> = [],
): Promise<Array<{ file: any; containerId: string; containerName: string }>> {
  if (depth > 3 || acc.length >= 250) return acc;
  const safeFolder = folderId.replace(/[^a-zA-Z0-9_-]/g, "");
  const q = `'${safeFolder}' in parents and trashed = false`;
  const fields = "files(id,name,mimeType,modifiedTime,createdTime,size,imageMediaMetadata(width,height))";
  const url = `${DRIVE_API_BASE}/files?q=${encodeURIComponent(q)}&fields=${encodeURIComponent(fields)}&pageSize=100&supportsAllDrives=true&includeItemsFromAllDrives=true`;

  const res = await fetch(url, { headers: { Authorization: `Bearer ${accessToken}` } });
  if (!res.ok) return acc;
  const json = (await res.json()) as { files?: any[] };
  for (const f of json.files ?? []) {
    if (acc.length >= 250) break;
    if (f.mimeType === "application/vnd.google-apps.folder") {
      await listImagesInFolderRecursive(accessToken, f.id, f.name, depth + 1, acc);
    } else if (SUPPORTED_IMAGE_MIMES.has((f.mimeType || "").toLowerCase())) {
      acc.push({ file: f, containerId: folderId, containerName: folderName });
    }
  }
  return acc;
}

export async function importGoogleDriveItems(
  ownerKey: string,
  input: {
    folderIds?: Array<{ id: string; name: string }>;
    files?: Array<{
      id: string;
      name: string;
      mimeType: string;
      containerId: string;
      containerName: string;
      modifiedTime?: string;
      size?: number;
      width?: number;
      height?: number;
    }>;
  },
) {
  const { accessToken } = await getValidGoogleAccessToken(ownerKey);
  const candidates: Array<{ file: any; containerId: string; containerName: string }> = [];

  for (const f of input.files ?? []) {
    candidates.push({
      file: {
        id: f.id,
        name: f.name,
        mimeType: f.mimeType,
        modifiedTime: f.modifiedTime,
        size: f.size,
        imageMediaMetadata: { width: f.width, height: f.height },
      },
      containerId: f.containerId || "root",
      containerName: f.containerName || "Meu Drive",
    });
  }

  for (const folder of input.folderIds ?? []) {
    await listImagesInFolderRecursive(accessToken, folder.id, folder.name, 0, candidates);
  }

  if (candidates.length === 0) {
    return { importedCount: 0, skippedDuplicates: 0 };
  }

  const rows = candidates.map(({ file, containerId, containerName }) => {
    const ext = (file.name?.split(".").pop() || file.mimeType?.split("/")[1] || "jpg")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");
    const dupHash = crypto
      .createHash("sha256")
      .update(`${(file.name || "").toLowerCase()}_${file.size || 0}_${file.imageMediaMetadata?.width || 0}x${file.imageMediaMetadata?.height || 0}`)
      .digest("hex")
      .slice(0, 16);

    return {
      owner_key: ownerKey,
      original_name: file.name || `drive-${file.id}.${ext}`,
      source: "google_drive",
      source_file_id: file.id,
      source_container: containerName,
      source_container_id: containerId,
      format: ext || "jpg",
      width: file.imageMediaMetadata?.width ?? null,
      height: file.imageMediaMetadata?.height ?? null,
      file_size: file.size ? Number(file.size) : null,
      published_at: file.modifiedTime || file.createdTime || null,
      sync_status: "synced",
      duplicate_hash: dupHash,
      updated_at: new Date().toISOString(),
    };
  });

  const { data: upserted, error } = await (supabaseAdmin as any)
    .from("gallery_images")
    .upsert(rows, { onConflict: "owner_key,source,source_file_id" })
    .select("id");

  if (error) throw new Error(`Erro ao salvar imagens do Drive: ${error.message}`);

  // Atualiza secure_ref e thumbnail_url com o UUID real
  for (const item of upserted ?? []) {
    await (supabaseAdmin as any)
      .from("gallery_images")
      .update({
        secure_ref: `/api/gallery-media?id=${item.id}`,
        thumbnail_url: `/api/gallery-media?id=${item.id}&thumb=1`,
      })
      .eq("id", item.id);
  }

  // Salva pastas selecionadas nos metadados da conexão para ressincronização futura
  if ((input.folderIds ?? []).length > 0) {
    const { data: existingConn } = await (supabaseAdmin as any)
      .from("gallery_connections")
      .select("metadata")
      .eq("owner_key", ownerKey)
      .eq("provider", "google_drive")
      .maybeSingle();

    const prevFolders: Array<{ id: string; name: string }> = existingConn?.metadata?.selectedFolders ?? [];
    const mergedMap = new Map<string, { id: string; name: string }>();
    for (const pf of prevFolders) mergedMap.set(pf.id, pf);
    for (const nf of input.folderIds ?? []) mergedMap.set(nf.id, nf);

    await (supabaseAdmin as any)
      .from("gallery_connections")
      .update({
        last_sync_at: new Date().toISOString(),
        metadata: {
          ...(existingConn?.metadata ?? {}),
          selectedFolders: Array.from(mergedMap.values()),
        },
      })
      .eq("owner_key", ownerKey)
      .eq("provider", "google_drive");
  } else {
    await (supabaseAdmin as any)
      .from("gallery_connections")
      .update({ last_sync_at: new Date().toISOString() })
      .eq("owner_key", ownerKey)
      .eq("provider", "google_drive");
  }

  return { importedCount: upserted?.length ?? 0, totalScanned: candidates.length };
}

export async function syncGoogleDriveSavedFolders(ownerKey: string) {
  const { data: conn } = await (supabaseAdmin as any)
    .from("gallery_connections")
    .select("metadata")
    .eq("owner_key", ownerKey)
    .eq("provider", "google_drive")
    .maybeSingle();

  const folders: Array<{ id: string; name: string }> = conn?.metadata?.selectedFolders ?? [];
  if (folders.length === 0) {
    return { importedCount: 0, message: "Nenhuma pasta salva para sincronizar. Selecione uma pasta no Drive." };
  }
  return importGoogleDriveItems(ownerKey, { folderIds: folders });
}

export async function fetchGoogleDriveFileBytes(ownerKey: string, fileId: string): Promise<{ buffer: Buffer; contentType: string }> {
  const { accessToken } = await getValidGoogleAccessToken(ownerKey);
  const res = await fetch(`${DRIVE_API_BASE}/files/${encodeURIComponent(fileId)}?alt=media&supportsAllDrives=true`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) {
    throw new Error(`Não foi possível obter a imagem do Google Drive (${res.status}).`);
  }
  const arrayBuf = await res.arrayBuffer();
  return {
    buffer: Buffer.from(arrayBuf),
    contentType: res.headers.get("content-type") || "image/png",
  };
}

export async function disconnectGoogleDrive(ownerKey: string) {
  try {
    const { accessToken } = await getValidGoogleAccessToken(ownerKey);
    await fetch(`${GOOGLE_REVOKE_URL}?token=${encodeURIComponent(accessToken)}`, { method: "POST" });
  } catch {}

  await (supabaseAdmin as any)
    .from("gallery_connections")
    .delete()
    .eq("owner_key", ownerKey)
    .eq("provider", "google_drive");
}
