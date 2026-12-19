import { c as createServerRpc } from "./createServerRpc-wV0Vk4NU.mjs";
import { c as createServerFn } from "./index.mjs";
import { o as objectType, a3 as arrayType, a0 as stringType, a2 as booleanType, a4 as recordType, a5 as anyType, a1 as numberType } from "../_libs/zod.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "node:stream";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/seroval.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "../_libs/react.mjs";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "async_hooks";
import "stream";
import "crypto";
import "../_libs/isbot.mjs";
const DEFAULT_COVERFLOW_CONFIG = {
  galleryHeight: 520,
  cardWidth: 300,
  cardSpacing: 105,
  perspective: 1200,
  sideTiltDeg: 42,
  depthOffset: 170,
  animationSpeedMs: 420,
  visibleSideCount: 3,
  autoplay: false,
  autoplayIntervalMs: 3200,
  autoplayDirection: "forward",
  loop: true,
  showTitles: true,
  titlePosition: "bottom",
  titleFont: "sans",
  backgroundColor: "#060608",
  cardRadius: 16,
  cardBorderAndShadow: "neon",
  objectFit: "contain"
};
const AI_CATEGORIES = [
  "Comidas e bebidas",
  "Restaurantes",
  "Moda e roupas",
  "Camisas",
  "Calçados",
  "Produtos",
  "Tecnologia",
  "Carros e motos",
  "Paisagens",
  "Natureza",
  "Animais",
  "Pessoas",
  "Eventos",
  "Divulgação comercial",
  "Logotipos",
  "Artes para redes sociais",
  "Banners e anúncios",
  "Design e ilustrações",
  "Fundos e texturas",
  "Outros"
];
function mapDbImage(row) {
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
    createdAt: row.created_at
  };
}
const getGalleryDashboard_createServerFn_handler = createServerRpc({
  id: "2508ea853c1c14f0e5b7b689f3106adcd60a330044c1aaa9fda4a95839b4e75f",
  name: "getGalleryDashboard",
  filename: "src/lib/gallery.functions.ts"
}, (opts) => getGalleryDashboard.__executeServer(opts));
const getGalleryDashboard = createServerFn({
  method: "POST"
}).handler(getGalleryDashboard_createServerFn_handler, async () => {
  const {
    getGalleryOwnerKey
  } = await import("./gallery-crypto.server-Bhal9Rlc.mjs");
  const {
    isGoogleDriveOAuthConfigured
  } = await import("./gallery-drive.server-BhExJIWu.mjs");
  const {
    isTelegramMtprotoConfigured,
    isTelegramBotConfigured
  } = await import("./gallery-telegram.server-DGS9x75i.mjs");
  const {
    isGalleryAIConfigured
  } = await import("./gallery-ai.server-CG71R_oW.mjs");
  const {
    supabaseAdmin
  } = await import("./client.server-BMj2q4-x.mjs");
  const envStatus = {
    googleDriveConfigured: isGoogleDriveOAuthConfigured(),
    googlePickerConfigured: Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_API_KEY),
    telegramMtprotoConfigured: isTelegramMtprotoConfigured(),
    telegramBotConfigured: isTelegramBotConfigured(),
    aiConfigured: isGalleryAIConfigured(),
    encryptionConfigured: Boolean(process.env.TOKEN_ENCRYPTION_KEY || process.env.SESSION_SECRET)
  };
  const ownerKey = await getGalleryOwnerKey();
  const [{
    data: conns
  }, {
    data: imgs
  }, {
    data: settingsRow
  }] = await Promise.all([supabaseAdmin.from("gallery_connections").select("*").eq("owner_key", ownerKey), supabaseAdmin.from("gallery_images").select("*").eq("owner_key", ownerKey).order("created_at", {
    ascending: false
  }).limit(2e3), supabaseAdmin.from("gallery_settings").select("*").eq("owner_key", ownerKey).maybeSingle()]);
  const driveConn = (conns ?? []).find((c) => c.provider === "google_drive");
  const tgConn = (conns ?? []).find((c) => c.provider === "telegram");
  const connections = {
    google_drive: {
      provider: "google_drive",
      connected: driveConn?.status === "connected",
      accountLabel: driveConn?.account_label ?? null,
      lastSyncAt: driveConn?.last_sync_at ?? null,
      selectedContainers: driveConn?.metadata?.selectedFolders ?? [],
      configuredInEnv: envStatus.googleDriveConfigured
    },
    telegram: {
      provider: "telegram",
      connected: tgConn?.status === "connected",
      accountLabel: tgConn?.account_label ?? null,
      lastSyncAt: tgConn?.last_sync_at ?? null,
      selectedContainers: tgConn?.metadata?.selectedGroups ?? [],
      configuredInEnv: envStatus.telegramMtprotoConfigured
    }
  };
  const images = (imgs ?? []).map(mapDbImage);
  const config = {
    ...DEFAULT_COVERFLOW_CONFIG,
    ...settingsRow?.coverflow_config ?? {}
  };
  return {
    envStatus,
    connections,
    images,
    config,
    categoryRenames: settingsRow?.category_renames ?? {}
  };
});
const getGoogleDriveAuthUrlFn_createServerFn_handler = createServerRpc({
  id: "e57b846e4e88a9f7daf868f18c1645be6bc05d1bf7eb215d2326ce8d233502d1",
  name: "getGoogleDriveAuthUrlFn",
  filename: "src/lib/gallery.functions.ts"
}, (opts) => getGoogleDriveAuthUrlFn.__executeServer(opts));
const getGoogleDriveAuthUrlFn = createServerFn({
  method: "POST"
}).inputValidator((d) => objectType({
  origin: stringType().url()
}).parse(d)).handler(getGoogleDriveAuthUrlFn_createServerFn_handler, async ({
  data
}) => {
  const {
    getGalleryOwnerKey
  } = await import("./gallery-crypto.server-Bhal9Rlc.mjs");
  const {
    buildGoogleDriveAuthUrl
  } = await import("./gallery-drive.server-BhExJIWu.mjs");
  const ownerKey = await getGalleryOwnerKey();
  return {
    url: buildGoogleDriveAuthUrl(ownerKey, data.origin, "/galeria-3d")
  };
});
const browseGoogleDriveFn_createServerFn_handler = createServerRpc({
  id: "dad9b4930e1ceb18a621177d2c72715699992ecbdde06a1e2020c587514479cf",
  name: "browseGoogleDriveFn",
  filename: "src/lib/gallery.functions.ts"
}, (opts) => browseGoogleDriveFn.__executeServer(opts));
const browseGoogleDriveFn = createServerFn({
  method: "POST"
}).inputValidator((d) => objectType({
  folderId: stringType().default("root")
}).parse(d)).handler(browseGoogleDriveFn_createServerFn_handler, async ({
  data
}) => {
  const {
    getGalleryOwnerKey
  } = await import("./gallery-crypto.server-Bhal9Rlc.mjs");
  const {
    listGoogleDriveFolder
  } = await import("./gallery-drive.server-BhExJIWu.mjs");
  const ownerKey = await getGalleryOwnerKey();
  return listGoogleDriveFolder(ownerKey, data.folderId);
});
const importGoogleDriveSelectionFn_createServerFn_handler = createServerRpc({
  id: "0bfd76ec7558f820ed16c186351fc41195013842d250ea6a31943a6a5364d4d4",
  name: "importGoogleDriveSelectionFn",
  filename: "src/lib/gallery.functions.ts"
}, (opts) => importGoogleDriveSelectionFn.__executeServer(opts));
const importGoogleDriveSelectionFn = createServerFn({
  method: "POST"
}).inputValidator((d) => objectType({
  folderIds: arrayType(objectType({
    id: stringType(),
    name: stringType()
  })).optional(),
  files: arrayType(objectType({
    id: stringType(),
    name: stringType(),
    mimeType: stringType(),
    containerId: stringType(),
    containerName: stringType(),
    modifiedTime: stringType().optional(),
    size: numberType().optional(),
    width: numberType().optional(),
    height: numberType().optional()
  })).optional()
}).parse(d)).handler(importGoogleDriveSelectionFn_createServerFn_handler, async ({
  data
}) => {
  const {
    getGalleryOwnerKey
  } = await import("./gallery-crypto.server-Bhal9Rlc.mjs");
  const {
    importGoogleDriveItems
  } = await import("./gallery-drive.server-BhExJIWu.mjs");
  const ownerKey = await getGalleryOwnerKey();
  return importGoogleDriveItems(ownerKey, data);
});
const syncGoogleDriveFn_createServerFn_handler = createServerRpc({
  id: "dfee107f9e802bb9f7485de67f77fe5761968b4dc19d0667d44eee7567f549a5",
  name: "syncGoogleDriveFn",
  filename: "src/lib/gallery.functions.ts"
}, (opts) => syncGoogleDriveFn.__executeServer(opts));
const syncGoogleDriveFn = createServerFn({
  method: "POST"
}).handler(syncGoogleDriveFn_createServerFn_handler, async () => {
  const {
    getGalleryOwnerKey
  } = await import("./gallery-crypto.server-Bhal9Rlc.mjs");
  const {
    syncGoogleDriveSavedFolders
  } = await import("./gallery-drive.server-BhExJIWu.mjs");
  const ownerKey = await getGalleryOwnerKey();
  return syncGoogleDriveSavedFolders(ownerKey);
});
const disconnectGoogleDriveFn_createServerFn_handler = createServerRpc({
  id: "81e33436e79a6e0d16f45807b00af73edb74ffbcc4795c68d4d7c39405625797",
  name: "disconnectGoogleDriveFn",
  filename: "src/lib/gallery.functions.ts"
}, (opts) => disconnectGoogleDriveFn.__executeServer(opts));
const disconnectGoogleDriveFn = createServerFn({
  method: "POST"
}).handler(disconnectGoogleDriveFn_createServerFn_handler, async () => {
  const {
    getGalleryOwnerKey
  } = await import("./gallery-crypto.server-Bhal9Rlc.mjs");
  const {
    disconnectGoogleDrive
  } = await import("./gallery-drive.server-BhExJIWu.mjs");
  const ownerKey = await getGalleryOwnerKey();
  await disconnectGoogleDrive(ownerKey);
  return {
    ok: true
  };
});
const startTelegramQrFn_createServerFn_handler = createServerRpc({
  id: "053d743ca0d3d0539b23e0b6629f2265a4914a5d68976a731b67932e065e8acd",
  name: "startTelegramQrFn",
  filename: "src/lib/gallery.functions.ts"
}, (opts) => startTelegramQrFn.__executeServer(opts));
const startTelegramQrFn = createServerFn({
  method: "POST"
}).handler(startTelegramQrFn_createServerFn_handler, async () => {
  const {
    getGalleryOwnerKey
  } = await import("./gallery-crypto.server-Bhal9Rlc.mjs");
  const {
    startTelegramQrLogin
  } = await import("./gallery-telegram.server-DGS9x75i.mjs");
  const ownerKey = await getGalleryOwnerKey();
  return startTelegramQrLogin(ownerKey);
});
const pollTelegramQrFn_createServerFn_handler = createServerRpc({
  id: "1cda073bfe0953d1da952d380d416c9ee4df5f92f922d044d5e59cf3fbbffab8",
  name: "pollTelegramQrFn",
  filename: "src/lib/gallery.functions.ts"
}, (opts) => pollTelegramQrFn.__executeServer(opts));
const pollTelegramQrFn = createServerFn({
  method: "POST"
}).inputValidator((d) => objectType({
  loginId: stringType().min(4)
}).parse(d)).handler(pollTelegramQrFn_createServerFn_handler, async ({
  data
}) => {
  const {
    getGalleryOwnerKey
  } = await import("./gallery-crypto.server-Bhal9Rlc.mjs");
  const {
    pollTelegramQrLogin
  } = await import("./gallery-telegram.server-DGS9x75i.mjs");
  const ownerKey = await getGalleryOwnerKey();
  return pollTelegramQrLogin(ownerKey, data.loginId);
});
const submitTelegram2faFn_createServerFn_handler = createServerRpc({
  id: "e106f756f9e4a246cb5371f92840f290106ad1efe21cf329af0a1c87a6beb51c",
  name: "submitTelegram2faFn",
  filename: "src/lib/gallery.functions.ts"
}, (opts) => submitTelegram2faFn.__executeServer(opts));
const submitTelegram2faFn = createServerFn({
  method: "POST"
}).inputValidator((d) => objectType({
  loginId: stringType().min(4),
  password: stringType().min(1)
}).parse(d)).handler(submitTelegram2faFn_createServerFn_handler, async ({
  data
}) => {
  const {
    getGalleryOwnerKey
  } = await import("./gallery-crypto.server-Bhal9Rlc.mjs");
  const {
    submitTelegram2faPassword
  } = await import("./gallery-telegram.server-DGS9x75i.mjs");
  const ownerKey = await getGalleryOwnerKey();
  return submitTelegram2faPassword(ownerKey, data.loginId, data.password);
});
const listTelegramGroupsFn_createServerFn_handler = createServerRpc({
  id: "4d4c4bce643c9cd7cdd16d09e24d30bc16f30a5408d2c858c821ddb663ce9c57",
  name: "listTelegramGroupsFn",
  filename: "src/lib/gallery.functions.ts"
}, (opts) => listTelegramGroupsFn.__executeServer(opts));
const listTelegramGroupsFn = createServerFn({
  method: "POST"
}).handler(listTelegramGroupsFn_createServerFn_handler, async () => {
  const {
    getGalleryOwnerKey
  } = await import("./gallery-crypto.server-Bhal9Rlc.mjs");
  const {
    listTelegramGroups
  } = await import("./gallery-telegram.server-DGS9x75i.mjs");
  const ownerKey = await getGalleryOwnerKey();
  return listTelegramGroups(ownerKey);
});
const importTelegramGroupsFn_createServerFn_handler = createServerRpc({
  id: "6d802e3692ed918000bcc29fae1702fb28cc6153a95f76e9757e54af10e3b2b5",
  name: "importTelegramGroupsFn",
  filename: "src/lib/gallery.functions.ts"
}, (opts) => importTelegramGroupsFn.__executeServer(opts));
const importTelegramGroupsFn = createServerFn({
  method: "POST"
}).inputValidator((d) => objectType({
  groups: arrayType(objectType({
    id: stringType(),
    title: stringType()
  })).min(1)
}).parse(d)).handler(importTelegramGroupsFn_createServerFn_handler, async ({
  data
}) => {
  const {
    getGalleryOwnerKey
  } = await import("./gallery-crypto.server-Bhal9Rlc.mjs");
  const {
    importTelegramGroupMedia
  } = await import("./gallery-telegram.server-DGS9x75i.mjs");
  const ownerKey = await getGalleryOwnerKey();
  return importTelegramGroupMedia(ownerKey, data.groups);
});
const disconnectTelegramFn_createServerFn_handler = createServerRpc({
  id: "9e1cc153f3caf6bc35864639d28dd9490ce3cadcfa48b768c260a4e0a21d7607",
  name: "disconnectTelegramFn",
  filename: "src/lib/gallery.functions.ts"
}, (opts) => disconnectTelegramFn.__executeServer(opts));
const disconnectTelegramFn = createServerFn({
  method: "POST"
}).handler(disconnectTelegramFn_createServerFn_handler, async () => {
  const {
    getGalleryOwnerKey
  } = await import("./gallery-crypto.server-Bhal9Rlc.mjs");
  const {
    disconnectTelegram
  } = await import("./gallery-telegram.server-DGS9x75i.mjs");
  const ownerKey = await getGalleryOwnerKey();
  await disconnectTelegram(ownerKey);
  return {
    ok: true
  };
});
const organizeImagesAiFn_createServerFn_handler = createServerRpc({
  id: "c581586a459749f05fcc5213b4226134b791552ad344fe7c186012cbd11210fa",
  name: "organizeImagesAiFn",
  filename: "src/lib/gallery.functions.ts"
}, (opts) => organizeImagesAiFn.__executeServer(opts));
const organizeImagesAiFn = createServerFn({
  method: "POST"
}).inputValidator((d) => objectType({
  imageIds: arrayType(stringType()).optional()
}).parse(d ?? {})).handler(organizeImagesAiFn_createServerFn_handler, async ({
  data
}) => {
  const {
    getGalleryOwnerKey
  } = await import("./gallery-crypto.server-Bhal9Rlc.mjs");
  const {
    organizeOwnerImagesWithAI
  } = await import("./gallery-ai.server-CG71R_oW.mjs");
  const ownerKey = await getGalleryOwnerKey();
  return organizeOwnerImagesWithAI(ownerKey, data.imageIds);
});
const toggleFavoriteImageFn_createServerFn_handler = createServerRpc({
  id: "d96c214929859908ee78f3430fdd9e2e44eb439433f0c3ac5539fba7dd1893da",
  name: "toggleFavoriteImageFn",
  filename: "src/lib/gallery.functions.ts"
}, (opts) => toggleFavoriteImageFn.__executeServer(opts));
const toggleFavoriteImageFn = createServerFn({
  method: "POST"
}).inputValidator((d) => objectType({
  id: stringType(),
  isFavorite: booleanType()
}).parse(d)).handler(toggleFavoriteImageFn_createServerFn_handler, async ({
  data
}) => {
  const {
    getGalleryOwnerKey
  } = await import("./gallery-crypto.server-Bhal9Rlc.mjs");
  const {
    supabaseAdmin
  } = await import("./client.server-BMj2q4-x.mjs");
  const ownerKey = await getGalleryOwnerKey();
  await supabaseAdmin.from("gallery_images").update({
    is_favorite: data.isFavorite,
    updated_at: (/* @__PURE__ */ new Date()).toISOString()
  }).eq("id", data.id).eq("owner_key", ownerKey);
  return {
    ok: true
  };
});
const updateImageMetaFn_createServerFn_handler = createServerRpc({
  id: "d33b839d6af1883b2cea07faec78eceef61192748eef84b7689eaa557771bbef",
  name: "updateImageMetaFn",
  filename: "src/lib/gallery.functions.ts"
}, (opts) => updateImageMetaFn.__executeServer(opts));
const updateImageMetaFn = createServerFn({
  method: "POST"
}).inputValidator((d) => objectType({
  id: stringType(),
  aiCategory: stringType().optional(),
  aiTags: arrayType(stringType()).optional()
}).parse(d)).handler(updateImageMetaFn_createServerFn_handler, async ({
  data
}) => {
  const {
    getGalleryOwnerKey
  } = await import("./gallery-crypto.server-Bhal9Rlc.mjs");
  const {
    supabaseAdmin
  } = await import("./client.server-BMj2q4-x.mjs");
  const ownerKey = await getGalleryOwnerKey();
  const patch = {
    updated_at: (/* @__PURE__ */ new Date()).toISOString()
  };
  if (data.aiCategory !== void 0) patch.ai_category = data.aiCategory;
  if (data.aiTags !== void 0) patch.ai_tags = data.aiTags;
  await supabaseAdmin.from("gallery_images").update(patch).eq("id", data.id).eq("owner_key", ownerKey);
  return {
    ok: true
  };
});
const renameCategoryFn_createServerFn_handler = createServerRpc({
  id: "b2c0016d160c6d1f5dd51bf4e95a72888119c8631da12f910f6e22c38a337732",
  name: "renameCategoryFn",
  filename: "src/lib/gallery.functions.ts"
}, (opts) => renameCategoryFn.__executeServer(opts));
const renameCategoryFn = createServerFn({
  method: "POST"
}).inputValidator((d) => objectType({
  from: stringType(),
  to: stringType().min(1)
}).parse(d)).handler(renameCategoryFn_createServerFn_handler, async ({
  data
}) => {
  const {
    getGalleryOwnerKey
  } = await import("./gallery-crypto.server-Bhal9Rlc.mjs");
  const {
    supabaseAdmin
  } = await import("./client.server-BMj2q4-x.mjs");
  const ownerKey = await getGalleryOwnerKey();
  await supabaseAdmin.from("gallery_images").update({
    ai_category: data.to.trim(),
    updated_at: (/* @__PURE__ */ new Date()).toISOString()
  }).eq("owner_key", ownerKey).eq("ai_category", data.from);
  return {
    ok: true
  };
});
const removeGalleryImagesFn_createServerFn_handler = createServerRpc({
  id: "d2f25c123659e8ad423836f4fa9c05e797049f119c16a9663fda8bf5643bbc49",
  name: "removeGalleryImagesFn",
  filename: "src/lib/gallery.functions.ts"
}, (opts) => removeGalleryImagesFn.__executeServer(opts));
const removeGalleryImagesFn = createServerFn({
  method: "POST"
}).inputValidator((d) => objectType({
  ids: arrayType(stringType()).min(1)
}).parse(d)).handler(removeGalleryImagesFn_createServerFn_handler, async ({
  data
}) => {
  const {
    getGalleryOwnerKey
  } = await import("./gallery-crypto.server-Bhal9Rlc.mjs");
  const {
    supabaseAdmin
  } = await import("./client.server-BMj2q4-x.mjs");
  const ownerKey = await getGalleryOwnerKey();
  await supabaseAdmin.from("gallery_images").delete().eq("owner_key", ownerKey).in("id", data.ids);
  return {
    ok: true
  };
});
const saveCoverflowConfigFn_createServerFn_handler = createServerRpc({
  id: "9ca621016b9b3e00088dee835a3dcdec27a027a243f66da6467f985e9d070ba1",
  name: "saveCoverflowConfigFn",
  filename: "src/lib/gallery.functions.ts"
}, (opts) => saveCoverflowConfigFn.__executeServer(opts));
const saveCoverflowConfigFn = createServerFn({
  method: "POST"
}).inputValidator((d) => objectType({
  config: recordType(stringType(), anyType())
}).parse(d)).handler(saveCoverflowConfigFn_createServerFn_handler, async ({
  data
}) => {
  const {
    getGalleryOwnerKey
  } = await import("./gallery-crypto.server-Bhal9Rlc.mjs");
  const {
    supabaseAdmin
  } = await import("./client.server-BMj2q4-x.mjs");
  const ownerKey = await getGalleryOwnerKey();
  await supabaseAdmin.from("gallery_settings").upsert({
    owner_key: ownerKey,
    coverflow_config: data.config,
    updated_at: (/* @__PURE__ */ new Date()).toISOString()
  }, {
    onConflict: "owner_key"
  });
  return {
    ok: true
  };
});
const gallery_functions = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  browseGoogleDriveFn_createServerFn_handler,
  disconnectGoogleDriveFn_createServerFn_handler,
  disconnectTelegramFn_createServerFn_handler,
  getGalleryDashboard_createServerFn_handler,
  getGoogleDriveAuthUrlFn_createServerFn_handler,
  importGoogleDriveSelectionFn_createServerFn_handler,
  importTelegramGroupsFn_createServerFn_handler,
  listTelegramGroupsFn_createServerFn_handler,
  organizeImagesAiFn_createServerFn_handler,
  pollTelegramQrFn_createServerFn_handler,
  removeGalleryImagesFn_createServerFn_handler,
  renameCategoryFn_createServerFn_handler,
  saveCoverflowConfigFn_createServerFn_handler,
  startTelegramQrFn_createServerFn_handler,
  submitTelegram2faFn_createServerFn_handler,
  syncGoogleDriveFn_createServerFn_handler,
  toggleFavoriteImageFn_createServerFn_handler,
  updateImageMetaFn_createServerFn_handler
}, Symbol.toStringTag, { value: "Module" }));
export {
  AI_CATEGORIES as A,
  gallery_functions as g
};
