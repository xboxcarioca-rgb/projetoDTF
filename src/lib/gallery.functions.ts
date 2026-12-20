import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import {
  DEFAULT_COVERFLOW_CONFIG,
  type CoverflowConfig,
  type EnvConfigStatus,
  type GalleryConnectionSummary,
  type GalleryImageItem,
} from "@/lib/gallery-types";

function mapDbImage(row: any): GalleryImageItem {
  return {
    id: row.id,
    originalName: row.original_name,
    source: row.source,
    sourceFileId: row.source_file_id,
    sourceMessageId: row.source_message_id,
    sourceContainer: row.source_container || "",
    sourceContainerId: row.source_container_id || "",
    secureRef: row.secure_ref || `/api/gallery-media?id=${row.id}`,
    thumbnailUrl: row.thumbnail_url || `/api/gallery-media?id=${row.id}&thumb=1`,
    format: row.format || "jpg",
    width: row.width,
    height: row.height,
    fileSize: row.file_size,
    publishedAt: row.published_at,
    aiCategory: row.ai_category,
    aiSubject: row.ai_subject,
    aiTags: Array.isArray(row.ai_tags) ? row.ai_tags : [],
    syncStatus: row.sync_status || "synced",
    isFavorite: Boolean(row.is_favorite),
    duplicateHash: row.duplicate_hash,
    createdAt: row.created_at,
  };
}

export const getGalleryDashboard = createServerFn({ method: "POST" }).handler(async () => {
  const { getGalleryOwnerKey } = await import("@/lib/gallery-crypto.server");
  const { isGoogleDriveOAuthConfigured } = await import("@/lib/gallery-drive.server");
  const { isTelegramMtprotoConfigured, isTelegramBotConfigured } = await import(
    "@/lib/gallery-telegram.server"
  );
  const { isGalleryAIConfigured } = await import("@/lib/gallery-ai.server");
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

  const envStatus: EnvConfigStatus = {
    googleDriveConfigured: isGoogleDriveOAuthConfigured(),
    googlePickerConfigured: Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_API_KEY),
    telegramMtprotoConfigured: isTelegramMtprotoConfigured(),
    telegramBotConfigured: isTelegramBotConfigured(),
    aiConfigured: isGalleryAIConfigured(),
    encryptionConfigured: Boolean(process.env.TOKEN_ENCRYPTION_KEY || process.env.SESSION_SECRET),
  };

  const ownerKey = await getGalleryOwnerKey();

  const [{ data: conns }, { data: imgs }, { data: settingsRow }] = await Promise.all([
    (supabaseAdmin as any).from("gallery_connections").select("*").eq("owner_key", ownerKey),
    (supabaseAdmin as any)
      .from("gallery_images")
      .select("*")
      .eq("owner_key", ownerKey)
      .order("created_at", { ascending: false })
      .limit(2000),
    (supabaseAdmin as any).from("gallery_settings").select("*").eq("owner_key", ownerKey).maybeSingle(),
  ]);

  const driveConn = (conns ?? []).find((c: any) => c.provider === "google_drive");
  const tgConn = (conns ?? []).find((c: any) => c.provider === "telegram");

  const connections: Record<"google_drive" | "telegram", GalleryConnectionSummary> = {
    google_drive: {
      provider: "google_drive",
      connected: driveConn?.status === "connected",
      accountLabel: driveConn?.account_label ?? null,
      lastSyncAt: driveConn?.last_sync_at ?? null,
      selectedContainers: driveConn?.metadata?.selectedFolders ?? [],
      configuredInEnv: envStatus.googleDriveConfigured,
    },
    telegram: {
      provider: "telegram",
      connected: tgConn?.status === "connected",
      accountLabel: tgConn?.account_label ?? null,
      lastSyncAt: tgConn?.last_sync_at ?? null,
      selectedContainers: tgConn?.metadata?.selectedGroups ?? [],
      configuredInEnv: envStatus.telegramMtprotoConfigured,
    },
  };

  const images = (imgs ?? []).map(mapDbImage);
  const config: CoverflowConfig = {
    ...DEFAULT_COVERFLOW_CONFIG,
    ...(settingsRow?.coverflow_config ?? {}),
  };

  return {
    envStatus,
    connections,
    images,
    config,
    categoryRenames: (settingsRow?.category_renames ?? {}) as Record<string, string>,
  };
});

export const getGoogleDriveAuthUrlFn = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => z.object({ origin: z.string().url() }).parse(d))
  .handler(async ({ data }) => {
    const { getGalleryOwnerKey } = await import("@/lib/gallery-crypto.server");
    const { buildGoogleDriveAuthUrl } = await import("@/lib/gallery-drive.server");
    const ownerKey = await getGalleryOwnerKey();
    return { url: buildGoogleDriveAuthUrl(ownerKey, data.origin, "/galeria-3d") };
  });

export const findGoogleDriveFoldersFn = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => z.object({ query: z.string().min(1).max(80) }).parse(d))
  .handler(async ({ data }) => {
    const { getGalleryOwnerKey } = await import("@/lib/gallery-crypto.server");
    const { findGoogleDriveFoldersByName } = await import("@/lib/gallery-drive.server");
    const ownerKey = await getGalleryOwnerKey();
    return findGoogleDriveFoldersByName(ownerKey, data.query);
  });

export const browseGoogleDriveFn = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => z.object({ folderId: z.string().default("root") }).parse(d))
  .handler(async ({ data }) => {
    const { getGalleryOwnerKey } = await import("@/lib/gallery-crypto.server");
    const { listGoogleDriveFolder } = await import("@/lib/gallery-drive.server");
    const ownerKey = await getGalleryOwnerKey();
    return listGoogleDriveFolder(ownerKey, data.folderId);
  });

export const importGoogleDriveSelectionFn = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) =>
    z
      .object({
        folderIds: z.array(z.object({ id: z.string(), name: z.string() })).optional(),
        files: z
          .array(
            z.object({
              id: z.string(),
              name: z.string(),
              mimeType: z.string(),
              containerId: z.string(),
              containerName: z.string(),
              modifiedTime: z.string().optional(),
              size: z.number().optional(),
              width: z.number().optional(),
              height: z.number().optional(),
            }),
          )
          .optional(),
      })
      .parse(d),
  )
  .handler(async ({ data }) => {
    const { getGalleryOwnerKey } = await import("@/lib/gallery-crypto.server");
    const { importGoogleDriveItems } = await import("@/lib/gallery-drive.server");
    const ownerKey = await getGalleryOwnerKey();
    return importGoogleDriveItems(ownerKey, data);
  });

export const syncGoogleDriveFn = createServerFn({ method: "POST" }).handler(async () => {
  const { getGalleryOwnerKey } = await import("@/lib/gallery-crypto.server");
  const { syncGoogleDriveSavedFolders } = await import("@/lib/gallery-drive.server");
  const ownerKey = await getGalleryOwnerKey();
  return syncGoogleDriveSavedFolders(ownerKey);
});

export const disconnectGoogleDriveFn = createServerFn({ method: "POST" }).handler(async () => {
  const { getGalleryOwnerKey } = await import("@/lib/gallery-crypto.server");
  const { disconnectGoogleDrive } = await import("@/lib/gallery-drive.server");
  const ownerKey = await getGalleryOwnerKey();
  await disconnectGoogleDrive(ownerKey);
  return { ok: true };
});

export const startTelegramQrFn = createServerFn({ method: "POST" }).handler(async () => {
  const { getGalleryOwnerKey } = await import("@/lib/gallery-crypto.server");
  const { startTelegramQrLogin } = await import("@/lib/gallery-telegram.server");
  const ownerKey = await getGalleryOwnerKey();
  return startTelegramQrLogin(ownerKey);
});

export const pollTelegramQrFn = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => z.object({ loginId: z.string().min(4) }).parse(d))
  .handler(async ({ data }) => {
    const { getGalleryOwnerKey } = await import("@/lib/gallery-crypto.server");
    const { pollTelegramQrLogin } = await import("@/lib/gallery-telegram.server");
    const ownerKey = await getGalleryOwnerKey();
    return pollTelegramQrLogin(ownerKey, data.loginId);
  });

export const submitTelegram2faFn = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => z.object({ loginId: z.string().min(4), password: z.string().min(1) }).parse(d))
  .handler(async ({ data }) => {
    const { getGalleryOwnerKey } = await import("@/lib/gallery-crypto.server");
    const { submitTelegram2faPassword } = await import("@/lib/gallery-telegram.server");
    const ownerKey = await getGalleryOwnerKey();
    return submitTelegram2faPassword(ownerKey, data.loginId, data.password);
  });

export const listTelegramGroupsFn = createServerFn({ method: "POST" }).handler(async () => {
  const { getGalleryOwnerKey } = await import("@/lib/gallery-crypto.server");
  const { listTelegramGroups } = await import("@/lib/gallery-telegram.server");
  const ownerKey = await getGalleryOwnerKey();
  return listTelegramGroups(ownerKey);
});

export const importTelegramGroupsFn = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) =>
    z.object({ groups: z.array(z.object({ id: z.string(), title: z.string() })).min(1) }).parse(d),
  )
  .handler(async ({ data }) => {
    const { getGalleryOwnerKey } = await import("@/lib/gallery-crypto.server");
    const { importTelegramGroupMedia } = await import("@/lib/gallery-telegram.server");
    const ownerKey = await getGalleryOwnerKey();
    return importTelegramGroupMedia(ownerKey, data.groups);
  });

export const disconnectTelegramFn = createServerFn({ method: "POST" }).handler(async () => {
  const { getGalleryOwnerKey } = await import("@/lib/gallery-crypto.server");
  const { disconnectTelegram } = await import("@/lib/gallery-telegram.server");
  const ownerKey = await getGalleryOwnerKey();
  await disconnectTelegram(ownerKey);
  return { ok: true };
});

export const organizeImagesAiFn = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => z.object({ imageIds: z.array(z.string()).optional() }).parse(d ?? {}))
  .handler(async ({ data }) => {
    const { getGalleryOwnerKey } = await import("@/lib/gallery-crypto.server");
    const { organizeOwnerImagesWithAI } = await import("@/lib/gallery-ai.server");
    const ownerKey = await getGalleryOwnerKey();
    return organizeOwnerImagesWithAI(ownerKey, data.imageIds);
  });

export const toggleFavoriteImageFn = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => z.object({ id: z.string(), isFavorite: z.boolean() }).parse(d))
  .handler(async ({ data }) => {
    const { getGalleryOwnerKey } = await import("@/lib/gallery-crypto.server");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const ownerKey = await getGalleryOwnerKey();
    await (supabaseAdmin as any)
      .from("gallery_images")
      .update({ is_favorite: data.isFavorite, updated_at: new Date().toISOString() })
      .eq("id", data.id)
      .eq("owner_key", ownerKey);
    return { ok: true };
  });

export const updateImageMetaFn = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) =>
    z.object({ id: z.string(), aiCategory: z.string().optional(), aiTags: z.array(z.string()).optional() }).parse(d),
  )
  .handler(async ({ data }) => {
    const { getGalleryOwnerKey } = await import("@/lib/gallery-crypto.server");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const ownerKey = await getGalleryOwnerKey();
    const patch: Record<string, unknown> = { updated_at: new Date().toISOString() };
    if (data.aiCategory !== undefined) patch.ai_category = data.aiCategory;
    if (data.aiTags !== undefined) patch.ai_tags = data.aiTags;
    await (supabaseAdmin as any)
      .from("gallery_images")
      .update(patch)
      .eq("id", data.id)
      .eq("owner_key", ownerKey);
    return { ok: true };
  });

export const renameCategoryFn = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => z.object({ from: z.string(), to: z.string().min(1) }).parse(d))
  .handler(async ({ data }) => {
    const { getGalleryOwnerKey } = await import("@/lib/gallery-crypto.server");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const ownerKey = await getGalleryOwnerKey();
    await (supabaseAdmin as any)
      .from("gallery_images")
      .update({ ai_category: data.to.trim(), updated_at: new Date().toISOString() })
      .eq("owner_key", ownerKey)
      .eq("ai_category", data.from);
    return { ok: true };
  });

export const removeGalleryImagesFn = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => z.object({ ids: z.array(z.string()).min(1) }).parse(d))
  .handler(async ({ data }) => {
    const { getGalleryOwnerKey } = await import("@/lib/gallery-crypto.server");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const ownerKey = await getGalleryOwnerKey();
    await (supabaseAdmin as any)
      .from("gallery_images")
      .delete()
      .eq("owner_key", ownerKey)
      .in("id", data.ids);
    return { ok: true };
  });

export const saveCoverflowConfigFn = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => z.object({ config: z.record(z.string(), z.any()) }).parse(d))
  .handler(async ({ data }) => {
    const { getGalleryOwnerKey } = await import("@/lib/gallery-crypto.server");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const ownerKey = await getGalleryOwnerKey();
    await (supabaseAdmin as any).from("gallery_settings").upsert(
      {
        owner_key: ownerKey,
        coverflow_config: data.config,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "owner_key" },
    );
    return { ok: true };
  });
