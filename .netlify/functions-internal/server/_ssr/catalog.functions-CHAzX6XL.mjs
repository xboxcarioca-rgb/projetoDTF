import { c as createServerRpc } from "./createServerRpc-wV0Vk4NU.mjs";
import { c as createServerFn } from "./index.mjs";
import "../_libs/seroval.mjs";
import "../_libs/react.mjs";
import { o as objectType, $ as enumType, a0 as stringType, a1 as numberType, a2 as booleanType, a3 as arrayType } from "../_libs/zod.mjs";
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
const settingsSchema = objectType({
  productType: stringType().max(80),
  colors: arrayType(stringType().regex(/^#[0-9a-fA-F]{6}$/)).min(1).max(8),
  fabric: stringType().max(80),
  modeling: stringType().max(80),
  sizes: arrayType(stringType().max(12)).min(1).max(12),
  models: arrayType(stringType().max(40)).min(1).max(8),
  position: stringType().max(30),
  printSize: numberType().min(5).max(80),
  brandName: stringType().max(80),
  watermarkText: stringType().max(80),
  logoName: stringType().max(160).optional(),
  watermark: booleanType(),
  watermarkColor: stringType().regex(/^#[0-9a-fA-F]{6}$/),
  watermarkOpacity: numberType().min(0).max(100),
  price: numberType().min(0).max(1e6),
  salePrice: numberType().min(0).max(1e6),
  wholesalePrice: numberType().min(0).max(1e6),
  category: stringType().min(1).max(100),
  prefix: stringType().trim().min(1).max(16).regex(/^[A-Za-z0-9]+$/),
  sortBy: enumType(["upload", "code", "name", "category", "price"])
});
function safeName(name) {
  return name.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zA-Z0-9._-]/g, "-").slice(0, 90);
}
function professionalName(filename) {
  const base = filename.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").replace(/\b\d+\b/g, "").trim();
  const title = base.replace(/\b\w/g, (letter) => letter.toUpperCase());
  return title ? `Estampa ${title}` : "Estampa Premium";
}
async function context() {
  const [{
    supabaseAdmin
  }, {
    getAuthenticatedAccess
  }] = await Promise.all([import("./client.server-BMj2q4-x.mjs"), import("./access-guard.server-BCiAOUgT.mjs")]);
  return {
    db: supabaseAdmin,
    access: await getAuthenticatedAccess()
  };
}
const createCatalogBatch_createServerFn_handler = createServerRpc({
  id: "08f0c8ac00de7b505eda903512d2045f30c06b47b6d035f9778692cf98381fe3",
  name: "createCatalogBatch",
  filename: "src/lib/catalog.functions.ts"
}, (opts) => createCatalogBatch.__executeServer(opts));
const createCatalogBatch = createServerFn({
  method: "POST"
}).inputValidator((input) => objectType({
  name: stringType().min(2).max(100),
  total: numberType().int().min(20).max(100),
  settings: settingsSchema
}).parse(input)).handler(createCatalogBatch_createServerFn_handler, async ({
  data
}) => {
  const {
    db,
    access
  } = await context();
  const prefix = data.settings.prefix.toUpperCase();
  const {
    data: existing
  } = await db.from("catalog_products").select("code").eq("user_access_id", access.accessId).like("code", `${prefix}-%`);
  const start = Math.max(0, ...(existing ?? []).map((row) => Number(row.code.split("-").pop()) || 0)) + 1;
  const {
    data: batch,
    error
  } = await db.from("catalog_batches").insert({
    user_access_id: access.accessId,
    name: data.name,
    category: data.settings.category,
    prefix,
    status: "processing",
    settings: data.settings,
    total_items: data.total
  }).select("id, public_token").single();
  if (error || !batch) throw new Error("Não foi possível iniciar o catálogo.");
  return {
    id: batch.id,
    publicToken: batch.public_token,
    start
  };
});
const prepareCatalogProductUpload_createServerFn_handler = createServerRpc({
  id: "ab0d08b122383c87533d2f2a4c11ee9627a7b9b7abe0a4340d951d4960ca125c",
  name: "prepareCatalogProductUpload",
  filename: "src/lib/catalog.functions.ts"
}, (opts) => prepareCatalogProductUpload.__executeServer(opts));
const prepareCatalogProductUpload = createServerFn({
  method: "POST"
}).inputValidator((input) => objectType({
  batchId: stringType().uuid(),
  code: stringType().min(3).max(30),
  originalName: stringType().min(1).max(180),
  mockupCount: numberType().int().min(1).max(24)
}).parse(input)).handler(prepareCatalogProductUpload_createServerFn_handler, async ({
  data
}) => {
  const {
    db,
    access
  } = await context();
  const {
    data: batch
  } = await db.from("catalog_batches").select("id").eq("id", data.batchId).eq("user_access_id", access.accessId).maybeSingle();
  if (!batch) throw new Error("Catálogo não encontrado.");
  const basePath = `${access.accessId}/${data.batchId}/${data.code}`;
  const {
    data: previous
  } = await db.storage.from("catalog-assets").list(basePath);
  if (previous?.length) {
    await db.storage.from("catalog-assets").remove(previous.map((item) => `${basePath}/${item.name}`));
  }
  const paths = [`${basePath}/original-${safeName(data.originalName)}`, ...Array.from({
    length: data.mockupCount
  }, (_, index) => `${basePath}/mockup-${String(index + 1).padStart(2, "0")}.jpg`)];
  const signed = await Promise.all(paths.map(async (path) => {
    const {
      data: upload,
      error
    } = await db.storage.from("catalog-assets").createSignedUploadUrl(path);
    if (error || !upload?.token) throw new Error("Não foi possível preparar o envio da imagem.");
    return {
      path,
      token: upload.token
    };
  }));
  return {
    original: signed[0],
    mockups: signed.slice(1)
  };
});
const completeCatalogProduct_createServerFn_handler = createServerRpc({
  id: "39a802c24140efc0eef1b068dfa3a76f11b84e09cba4d5dc0be58282a36b1942",
  name: "completeCatalogProduct",
  filename: "src/lib/catalog.functions.ts"
}, (opts) => completeCatalogProduct.__executeServer(opts));
const completeCatalogProduct = createServerFn({
  method: "POST"
}).inputValidator((input) => objectType({
  batchId: stringType().uuid(),
  code: stringType().min(3).max(30),
  order: numberType().int().min(0).max(99),
  originalName: stringType().min(1).max(180),
  originalPath: stringType().min(10).max(500),
  mockupPaths: arrayType(stringType().min(10).max(500)).min(1).max(24),
  settings: settingsSchema
}).parse(input)).handler(completeCatalogProduct_createServerFn_handler, async ({
  data
}) => {
  const {
    db,
    access
  } = await context();
  const {
    data: batch
  } = await db.from("catalog_batches").select("id").eq("id", data.batchId).eq("user_access_id", access.accessId).maybeSingle();
  if (!batch) throw new Error("Catálogo não encontrado.");
  const ownedPrefix = `${access.accessId}/${data.batchId}/${data.code}/`;
  if (!data.originalPath.startsWith(ownedPrefix) || data.mockupPaths.some((path) => !path.startsWith(ownedPrefix))) {
    throw new Error("Arquivos do catálogo inválidos.");
  }
  const {
    data: stored
  } = await db.storage.from("catalog-assets").list(`${access.accessId}/${data.batchId}/${data.code}`);
  const storedNames = new Set((stored ?? []).map((item) => item.name));
  const expectedNames = [data.originalPath, ...data.mockupPaths].map((path) => path.split("/").pop() ?? "");
  if (expectedNames.some((name) => !storedNames.has(name))) throw new Error("O envio das imagens não foi concluído.");
  try {
    const name = professionalName(data.originalName);
    const description = `${name} em ${data.settings.productType}, tecido ${data.settings.fabric}, modelagem ${data.settings.modeling}. Tamanhos ${data.settings.sizes.join(", ")}. Impressão DTF com arte original preservada.`;
    const {
      error
    } = await db.from("catalog_products").upsert({
      batch_id: data.batchId,
      user_access_id: access.accessId,
      code: data.code,
      name,
      category: data.settings.category,
      description,
      original_path: data.originalPath,
      mockup_paths: data.mockupPaths,
      source_filename: data.originalName,
      sort_order: data.order,
      status: "ready",
      product_data: data.settings
    }, {
      onConflict: "user_access_id,code"
    });
    if (error) throw error;
    return {
      code: data.code,
      name,
      mockups: data.mockupPaths.length
    };
  } catch (error) {
    await db.storage.from("catalog-assets").remove([data.originalPath, ...data.mockupPaths]);
    throw new Error(error instanceof Error ? error.message : "Não foi possível processar esta imagem.");
  }
});
const finishCatalogBatch_createServerFn_handler = createServerRpc({
  id: "c016d20695c3727ebd225d68d89601dd0444a0baebe450111bc1124699da0311",
  name: "finishCatalogBatch",
  filename: "src/lib/catalog.functions.ts"
}, (opts) => finishCatalogBatch.__executeServer(opts));
const finishCatalogBatch = createServerFn({
  method: "POST"
}).inputValidator((input) => objectType({
  id: stringType().uuid(),
  completed: numberType().int(),
  failed: numberType().int()
}).parse(input)).handler(finishCatalogBatch_createServerFn_handler, async ({
  data
}) => {
  const {
    db,
    access
  } = await context();
  const {
    error
  } = await db.from("catalog_batches").update({
    status: data.completed === 0 ? "failed" : "completed",
    completed_items: data.completed,
    failed_items: data.failed
  }).eq("id", data.id).eq("user_access_id", access.accessId);
  if (error) throw new Error("Não foi possível finalizar o catálogo.");
  return {
    ok: true
  };
});
const publishCatalogBatch_createServerFn_handler = createServerRpc({
  id: "ba9cbc99ebf39757b9f8fa2665919e234c2d50f5cdf90cc37e1dd9cae8141c6f",
  name: "publishCatalogBatch",
  filename: "src/lib/catalog.functions.ts"
}, (opts) => publishCatalogBatch.__executeServer(opts));
const publishCatalogBatch = createServerFn({
  method: "POST"
}).inputValidator((input) => objectType({
  id: stringType().uuid()
}).parse(input)).handler(publishCatalogBatch_createServerFn_handler, async ({
  data
}) => {
  const {
    db,
    access
  } = await context();
  const {
    data: batch,
    error
  } = await db.from("catalog_batches").update({
    status: "published",
    published_at: (/* @__PURE__ */ new Date()).toISOString()
  }).eq("id", data.id).eq("user_access_id", access.accessId).select("public_token").single();
  if (error || !batch) throw new Error("Não foi possível publicar o catálogo.");
  return {
    token: batch.public_token
  };
});
const saveCatalogTemplate_createServerFn_handler = createServerRpc({
  id: "01fbaede1e213e4f08ffc002065bc9df9b0173f5d19369dfff6058900e7a68f0",
  name: "saveCatalogTemplate",
  filename: "src/lib/catalog.functions.ts"
}, (opts) => saveCatalogTemplate.__executeServer(opts));
const saveCatalogTemplate = createServerFn({
  method: "POST"
}).inputValidator((input) => objectType({
  name: stringType().min(2).max(80),
  settings: settingsSchema
}).parse(input)).handler(saveCatalogTemplate_createServerFn_handler, async ({
  data
}) => {
  const {
    db,
    access
  } = await context();
  const {
    error
  } = await db.from("catalog_templates").upsert({
    user_access_id: access.accessId,
    name: data.name,
    settings: data.settings
  }, {
    onConflict: "user_access_id,name"
  });
  if (error) throw new Error("Não foi possível salvar o modelo.");
  return {
    ok: true
  };
});
const listCatalogTemplates_createServerFn_handler = createServerRpc({
  id: "f1d91b35194014828a6fb1a350bd46069a5108ee3bce5d4e992f2e665acd4ec0",
  name: "listCatalogTemplates",
  filename: "src/lib/catalog.functions.ts"
}, (opts) => listCatalogTemplates.__executeServer(opts));
const listCatalogTemplates = createServerFn({
  method: "GET"
}).handler(listCatalogTemplates_createServerFn_handler, async () => {
  const {
    db,
    access
  } = await context();
  const {
    data
  } = await db.from("catalog_templates").select("id,name,settings").eq("user_access_id", access.accessId).order("name");
  return {
    templates: data ?? []
  };
});
const getCatalogBatch_createServerFn_handler = createServerRpc({
  id: "9009ab728d22da2e44fe7d531b48361a614905bb79f577bd22afe9e27a29c4b3",
  name: "getCatalogBatch",
  filename: "src/lib/catalog.functions.ts"
}, (opts) => getCatalogBatch.__executeServer(opts));
const getCatalogBatch = createServerFn({
  method: "GET"
}).inputValidator((input) => objectType({
  id: stringType().uuid()
}).parse(input)).handler(getCatalogBatch_createServerFn_handler, async ({
  data
}) => {
  const {
    db,
    access
  } = await context();
  const {
    data: batch
  } = await db.from("catalog_batches").select("*").eq("id", data.id).eq("user_access_id", access.accessId).maybeSingle();
  if (!batch) throw new Error("Catálogo não encontrado.");
  const {
    data: products
  } = await db.from("catalog_products").select("*").eq("batch_id", data.id).order("sort_order");
  const paths = (products ?? []).flatMap((product) => [product.original_path, ...product.mockup_paths ?? []]);
  const {
    data: signed
  } = await db.storage.from("catalog-assets").createSignedUrls(paths, 7 * 24 * 60 * 60);
  const urls = new Map((signed ?? []).map((item) => [item.path, item.signedUrl]));
  return {
    batch,
    products: (products ?? []).map((product) => ({
      ...product,
      original_url: urls.get(product.original_path),
      mockup_urls: (product.mockup_paths ?? []).map((path) => urls.get(path)).filter(Boolean)
    }))
  };
});
const getPublishedCatalog_createServerFn_handler = createServerRpc({
  id: "16a6f59270851bf2c89ae54bfc8708b0370a0dc31f4a70a2a95091936814d8f5",
  name: "getPublishedCatalog",
  filename: "src/lib/catalog.functions.ts"
}, (opts) => getPublishedCatalog.__executeServer(opts));
const getPublishedCatalog = createServerFn({
  method: "GET"
}).inputValidator((input) => objectType({
  token: stringType().uuid()
}).parse(input)).handler(getPublishedCatalog_createServerFn_handler, async ({
  data
}) => {
  const {
    supabaseAdmin
  } = await import("./client.server-BMj2q4-x.mjs");
  const db = supabaseAdmin;
  const {
    data: batch
  } = await db.from("catalog_batches").select("id,name,category,settings,published_at").eq("public_token", data.token).eq("status", "published").maybeSingle();
  if (!batch) throw new Error("Catálogo não encontrado.");
  const {
    data: products
  } = await db.from("catalog_products").select("code,name,category,description,mockup_paths,product_data,sort_order").eq("batch_id", batch.id).eq("status", "ready").order("sort_order");
  const paths = (products ?? []).flatMap((product) => product.mockup_paths ?? []);
  const {
    data: signed
  } = await db.storage.from("catalog-assets").createSignedUrls(paths, 60 * 60);
  const urls = new Map((signed ?? []).map((item) => [item.path, item.signedUrl]));
  return {
    batch,
    products: (products ?? []).map((product) => ({
      ...product,
      mockup_url: urls.get(product.mockup_paths?.[0])
    }))
  };
});
export {
  completeCatalogProduct_createServerFn_handler,
  createCatalogBatch_createServerFn_handler,
  finishCatalogBatch_createServerFn_handler,
  getCatalogBatch_createServerFn_handler,
  getPublishedCatalog_createServerFn_handler,
  listCatalogTemplates_createServerFn_handler,
  prepareCatalogProductUpload_createServerFn_handler,
  publishCatalogBatch_createServerFn_handler,
  saveCatalogTemplate_createServerFn_handler
};
