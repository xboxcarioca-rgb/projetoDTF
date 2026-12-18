const GATEWAY_BASE_URL = "https://connector-gateway.lovable.dev/google_drive/drive/v3";
const DRIVE_ROOT_FOLDER_ID = "171iAy67NlkfiofSZ4c1JuIZZMxj3kFCa";
const LIST_CACHE_TTL_MS = 3e4;
const listCache = /* @__PURE__ */ new Map();
const inFlightLists = /* @__PURE__ */ new Map();
const coverCache = /* @__PURE__ */ new Map();
function driveHeaders() {
  const lovableKey = process.env["LOVABLE_API_KEY"];
  const driveKey = process.env["GOOGLE_DRIVE_API_KEY"];
  if (!lovableKey || !driveKey) throw new Error("Google Drive não está conectado.");
  return {
    Authorization: `Bearer ${lovableKey}`,
    "X-Connection-Api-Key": driveKey
  };
}
async function driveFetch(path, init) {
  const headers = new Headers(init?.headers);
  const auth = driveHeaders();
  headers.set("Authorization", auth.Authorization);
  headers.set("X-Connection-Api-Key", auth["X-Connection-Api-Key"]);
  let response;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    response = await fetch(`${GATEWAY_BASE_URL}${path}`, { ...init, headers });
    if (response.status !== 429 && response.status < 500) return response;
    if (attempt < 2) await new Promise((resolve) => setTimeout(resolve, 250 * 2 ** attempt));
  }
  if (!response) throw new Error("Google Drive indisponível.");
  return response;
}
async function readDriveFile(fileId) {
  const fields = "id,name,mimeType,modifiedTime,size,parents,thumbnailLink,imageMediaMetadata(width,height),shortcutDetails(targetId,targetMimeType)";
  const response = await driveFetch(
    `/files/${encodeURIComponent(fileId)}?fields=${encodeURIComponent(fields)}&supportsAllDrives=true`
  );
  const text = await response.text();
  if (!response.ok) throw new Error(`Falha ao ler arquivo do Drive (${response.status}): ${text}`);
  return JSON.parse(text);
}
async function assertInsideLibrary(fileId) {
  if (fileId === DRIVE_ROOT_FOLDER_ID) return;
  let current = fileId;
  const visited = /* @__PURE__ */ new Set();
  for (let depth = 0; depth < 20; depth += 1) {
    if (visited.has(current)) break;
    visited.add(current);
    const file = await readDriveFile(current);
    const parents = file.parents ?? [];
    if (parents.includes(DRIVE_ROOT_FOLDER_ID)) return;
    const parent = parents[0];
    if (!parent) break;
    current = parent;
  }
  throw new Error("Arquivo fora da biblioteca permitida.");
}
async function resolveFolderId(fileId) {
  if (fileId === DRIVE_ROOT_FOLDER_ID) return fileId;
  let current = fileId;
  const visited = /* @__PURE__ */ new Set();
  for (let depth = 0; depth < 10; depth += 1) {
    if (visited.has(current)) throw new Error("Atalho circular na biblioteca.");
    visited.add(current);
    const file = await readDriveFile(current);
    const targetId = file.shortcutDetails?.targetId;
    if (!targetId) return current;
    current = targetId;
  }
  throw new Error("Caminho de atalhos muito profundo.");
}
async function fetchChildren(parentId) {
  const resolvedParentId = await resolveFolderId(parentId);
  const params = new URLSearchParams({
    q: `'${resolvedParentId.replaceAll("'", "\\'")}' in parents and trashed = false`,
    fields: "files(id,name,mimeType,modifiedTime,size,thumbnailLink,imageMediaMetadata(width,height),shortcutDetails(targetId,targetMimeType))",
    pageSize: "1000",
    orderBy: "folder,name",
    supportsAllDrives: "true",
    includeItemsFromAllDrives: "true"
  });
  const response = await driveFetch(`/files?${params.toString()}`);
  const text = await response.text();
  if (!response.ok) throw new Error(`Falha ao listar o Drive (${response.status}): ${text}`);
  const parsed = JSON.parse(text);
  return (parsed.files ?? []).map((file) => {
    const targetId = file.shortcutDetails?.targetId;
    const targetMimeType = file.shortcutDetails?.targetMimeType;
    const effectiveMime = targetMimeType ?? file.mimeType;
    return {
      id: file.id,
      name: file.name,
      mimeType: effectiveMime,
      modifiedTime: file.modifiedTime,
      size: file.size,
      isFolder: effectiveMime === "application/vnd.google-apps.folder",
      isShortcut: file.mimeType === "application/vnd.google-apps.shortcut",
      targetId,
      targetMimeType,
      thumbnailLink: file.thumbnailLink,
      imageMediaMetadata: file.imageMediaMetadata
    };
  });
}
async function listChildrenUnchecked(parentId, force = false) {
  if (!force) {
    const cached = listCache.get(parentId);
    if (cached && cached.expiresAt > Date.now()) return cached.files;
    const pending = inFlightLists.get(parentId);
    if (pending) return pending;
  }
  const request = fetchChildren(parentId).then((files) => {
    listCache.set(parentId, { files, expiresAt: Date.now() + LIST_CACHE_TTL_MS });
    return files;
  }).finally(() => inFlightLists.delete(parentId));
  inFlightLists.set(parentId, request);
  return request;
}
async function validateLibraryPath(path, force = false) {
  if (!path.length || path[0] !== DRIVE_ROOT_FOLDER_ID || path.length > 20) {
    throw new Error("Caminho inválido na biblioteca.");
  }
  for (let index = 1; index < path.length; index += 1) {
    const children = await listChildrenUnchecked(path[index - 1], force);
    const child = children.find((item) => item.id === path[index] || item.targetId === path[index]);
    if (!child?.isFolder) throw new Error("Pasta fora da biblioteca permitida.");
  }
}
function normalizeLibraryPath(path) {
  return path.filter((folderId, index) => index === 0 || folderId !== path[index - 1]);
}
async function listDriveChildren(path, force = false) {
  const normalizedPath = normalizeLibraryPath(path);
  await validateLibraryPath(normalizedPath, force);
  return listChildrenUnchecked(normalizedPath[normalizedPath.length - 1], force);
}
async function findDriveFolderCover(path, folderId, coverIndex = 0) {
  const normalizedPath = normalizeLibraryPath(path);
  await validateLibraryPath(normalizedPath);
  const siblings = await listChildrenUnchecked(normalizedPath[normalizedPath.length - 1]);
  const folder = siblings.find((item) => item.id === folderId || item.targetId === folderId);
  if (!folder?.isFolder) throw new Error("Pasta fora da biblioteca permitida.");
  const cacheKey = [...normalizedPath, folder.id].join(",");
  const cached = coverCache.get(cacheKey);
  let images = cached && cached.expiresAt > Date.now() ? cached.images : void 0;
  if (!images) {
    images = [];
    const queue = [[...normalizedPath, folder.id]];
    const visited = /* @__PURE__ */ new Set();
    for (let scanned = 0; queue.length && scanned < 20 && images.length < 24; scanned += 1) {
      const currentPath = queue.shift();
      const currentId = currentPath?.at(-1);
      if (!currentPath || !currentId || visited.has(currentId)) continue;
      visited.add(currentId);
      const children = await listChildrenUnchecked(currentId);
      for (const child of children) {
        if (!child.isFolder && child.mimeType.startsWith("image/")) {
          images.push({ ...child, libraryPath: currentPath });
          if (images.length === 24) break;
        } else if (child.isFolder && currentPath.length < 20) {
          queue.push([...currentPath, child.id]);
        }
      }
    }
    for (let index = images.length - 1; index > 0; index -= 1) {
      const other = Math.floor(Math.random() * (index + 1));
      [images[index], images[other]] = [images[other], images[index]];
    }
    coverCache.set(cacheKey, { images, expiresAt: Date.now() + 3e5 });
  }
  return images.length ? images[coverIndex % images.length] : null;
}
async function assertFileInFolderPath(fileId, path) {
  const normalizedPath = normalizeLibraryPath(path);
  await validateLibraryPath(normalizedPath);
  const children = await listChildrenUnchecked(normalizedPath[normalizedPath.length - 1]);
  if (!children.some((item) => item.id === fileId)) {
    throw new Error("Arquivo fora da biblioteca permitida.");
  }
}
export {
  DRIVE_ROOT_FOLDER_ID,
  assertFileInFolderPath,
  assertInsideLibrary,
  driveFetch,
  findDriveFolderCover,
  listDriveChildren,
  readDriveFile,
  validateLibraryPath
};
