import { AsyncLocalStorage } from "node:async_hooks";
import { g as getRequestIP$1, d as deleteCookie$1, c as clearSession$1, s as setCookie$1, a as getRequestURL, u as useSession$1, p as parseCookies, H as H3Event, t as toResponse } from "../_libs/h3-v2.mjs";
import { z as parseRedirect, A as mergeHeaders, C as isRedirect, D as resolveManifestAssetLink, s as resolveManifestCssLink, j as rootRouteId, E as getNormalizedURL, w as waitForReason, F as isPromise, G as normalizeSsrResponse, H as attachRouterServerSsrUtils, I as _getRenderedMatches, J as stripSsrResponseBody, K as bindSsrResponseToRequest, L as defineHandlerCallback, M as createSerializationAdapter, i as invariant, e as isNotFound, N as executeRewriteInput, a as isDangerousProtocol, O as replaceSsrResponse, P as isSsrResponse, Q as disposeSsrResponse, S as makeSerovalPlugin, p as getScriptPreloadAttrs, T as getStylesheetHref, U as createRawStreamRPCPlugin, V as defaultSerovalDeserializerPlugins } from "../_libs/tanstack__router-core.mjs";
import { f as fromJSON, t as toCrossJSONAsync, d as toCrossJSONStream } from "../_libs/seroval.mjs";
import { c as createServerHistory } from "../_libs/tanstack__history.mjs";
import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { r as renderRouterToStream, R as RouterProvider } from "../_libs/tanstack__react-router.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "node:stream";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "async_hooks";
import "stream";
import "crypto";
import "../_libs/isbot.mjs";
function StartServer(props) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(RouterProvider, { router: props.router });
}
var defaultStreamHandler = defineHandlerCallback(({ request, router, responseHeaders }) => renderRouterToStream({
  request,
  router,
  responseHeaders,
  children: /* @__PURE__ */ jsxRuntimeExports.jsx(StartServer, { router })
}));
var GLOBAL_EVENT_STORAGE_KEY = /* @__PURE__ */ Symbol.for("tanstack-start:event-storage");
var globalObj$1 = globalThis;
if (!globalObj$1[GLOBAL_EVENT_STORAGE_KEY]) globalObj$1[GLOBAL_EVENT_STORAGE_KEY] = new AsyncLocalStorage();
var eventStorage = globalObj$1[GLOBAL_EVENT_STORAGE_KEY];
function isPromiseLike(value) {
  return (typeof value === "object" || typeof value === "function") && value !== null && typeof value.then === "function";
}
function getSetCookieValues(headers) {
  const headersWithSetCookie = headers;
  if (typeof headersWithSetCookie.getSetCookie === "function") return headersWithSetCookie.getSetCookie();
  const value = headers.get("set-cookie");
  return value ? [value] : [];
}
function mergeEventResponseHeaders(response, event) {
  if (response.ok) return;
  const eventSetCookies = getSetCookieValues(event.res.headers);
  if (eventSetCookies.length === 0) return;
  const responseSetCookies = getSetCookieValues(response.headers);
  response.headers.delete("set-cookie");
  for (const cookie of responseSetCookies) response.headers.append("set-cookie", cookie);
  for (const cookie of eventSetCookies) response.headers.append("set-cookie", cookie);
}
function finalizeResponse(value, event) {
  const response = ensureResponse(value);
  mergeEventResponseHeaders(response, event);
  return response;
}
function finalizeMaybeResponse(value, event) {
  if (isPromiseLike(value)) return Promise.resolve(value).then((resolved) => finalizeResponse(resolved, event), (error) => finalizeResponse(handleResponseError(error), event));
  return finalizeResponse(value, event);
}
function ensureResponse(value) {
  if (value instanceof Response) return value;
  return new Response("Internal Server Error", { status: 500 });
}
function handleResponseError(error) {
  if (error instanceof Response) return error;
  if (error instanceof Error) throw error;
  return new Response("Internal Server Error", { status: 500 });
}
function requestHandler(handler) {
  return (request, requestOpts) => {
    let h3Event;
    try {
      h3Event = new H3Event(request);
    } catch (error) {
      if (error instanceof URIError) return new Response(null, {
        status: 400,
        statusText: "Bad Request"
      });
      throw error;
    }
    let response;
    try {
      response = eventStorage.run({ h3Event }, () => handler(request, requestOpts));
    } catch (error) {
      response = handleResponseError(error);
    }
    return toResponse(finalizeMaybeResponse(response, h3Event), h3Event);
  };
}
function getH3Event() {
  const event = eventStorage.getStore();
  if (!event) throw new Error(`No StartEvent found in AsyncLocalStorage. Make sure you are using the function within the server runtime.`);
  return event.h3Event;
}
function getRequestHeaders() {
  return getH3Event().req.headers;
}
function getRequestHeader(name) {
  return getRequestHeaders().get(name) || void 0;
}
function getRequestIP(opts) {
  return getRequestIP$1(getH3Event(), opts);
}
function getRequestUrl(opts) {
  return getRequestURL(getH3Event(), opts);
}
function setResponseHeader(name, value) {
  const event = getH3Event();
  if (Array.isArray(value)) {
    event.res.headers.delete(name);
    for (const valueItem of value) event.res.headers.append(name, valueItem);
  } else event.res.headers.set(name, value);
}
function getCookies() {
  const cookies = parseCookies(getH3Event());
  const definedCookies = /* @__PURE__ */ Object.create(null);
  for (const [name, value] of Object.entries(cookies)) if (value !== void 0) definedCookies[name] = value;
  return definedCookies;
}
function getCookie(name) {
  return getCookies()[name];
}
function setCookie(name, value, options) {
  setCookie$1(getH3Event(), name, value, options);
}
function deleteCookie(name, options) {
  deleteCookie$1(getH3Event(), name, options);
}
function getDefaultSessionConfig(config) {
  return {
    name: "start",
    ...config
  };
}
function useSession(config) {
  return useSession$1(getH3Event(), getDefaultSessionConfig(config));
}
function clearSession(config) {
  return clearSession$1(getH3Event(), {
    name: "start",
    ...config
  });
}
function getResponse() {
  return getH3Event().res;
}
var HEADERS = { TSS_SHELL: "X-TSS_SHELL" };
async function getStartManifest(matchedRoutes) {
  const { tsrStartManifest } = await import("../_tanstack-start-manifest_v-BTLVP8IN.mjs");
  const startManifest = tsrStartManifest();
  let routes = startManifest.routes;
  routes[rootRouteId];
  const manifestRoutes = {};
  for (const k in routes) {
    const v = routes[k];
    const result = {};
    if (v.preloads && v.preloads.length > 0) result.preloads = v.preloads;
    if (v.scripts && v.scripts.length > 0) result.scripts = v.scripts;
    if (v.css?.length) result.css = v.css;
    if (result.preloads || result.scripts || result.css) manifestRoutes[k] = result;
  }
  return {
    ...startManifest.scriptFormat ? { scriptFormat: startManifest.scriptFormat } : {},
    ...startManifest.inlineCss ? { inlineCss: startManifest.inlineCss } : {},
    routes: manifestRoutes
  };
}
const manifest = {
  "01fbaede1e213e4f08ffc002065bc9df9b0173f5d19369dfff6058900e7a68f0": {
    functionName: "saveCatalogTemplate_createServerFn_handler",
    importer: () => import("./catalog.functions-CHAzX6XL.mjs")
  },
  "053d743ca0d3d0539b23e0b6629f2265a4914a5d68976a731b67932e065e8acd": {
    functionName: "startTelegramQrFn_createServerFn_handler",
    importer: () => import("./gallery.functions-BVgccQg_.mjs").then((n) => n.g)
  },
  "08f0c8ac00de7b505eda903512d2045f30c06b47b6d035f9778692cf98381fe3": {
    functionName: "createCatalogBatch_createServerFn_handler",
    importer: () => import("./catalog.functions-CHAzX6XL.mjs")
  },
  "09ea58cb9e7fe01a8a4ba4cb18c221cf7a7806a8e7fd2bb28b94472ce38de5d3": {
    functionName: "listHalftoneOrders_createServerFn_handler",
    importer: () => import("./halftone-orders.functions-taWWWCpQ.mjs")
  },
  "0bfd76ec7558f820ed16c186351fc41195013842d250ea6a31943a6a5364d4d4": {
    functionName: "importGoogleDriveSelectionFn_createServerFn_handler",
    importer: () => import("./gallery.functions-BVgccQg_.mjs").then((n) => n.g)
  },
  "16a6f59270851bf2c89ae54bfc8708b0370a0dc31f4a70a2a95091936814d8f5": {
    functionName: "getPublishedCatalog_createServerFn_handler",
    importer: () => import("./catalog.functions-CHAzX6XL.mjs")
  },
  "191802a28c650ea1605fd724556f7df89b8445ea7003dda57ca245532e6db30d": {
    functionName: "scheduleSubscriptionPlanChange_createServerFn_handler",
    importer: () => import("./payments.functions-DPKJPyVc.mjs")
  },
  "1cda073bfe0953d1da952d380d416c9ee4df5f92f922d044d5e59cf3fbbffab8": {
    functionName: "pollTelegramQrFn_createServerFn_handler",
    importer: () => import("./gallery.functions-BVgccQg_.mjs").then((n) => n.g)
  },
  "2508ea853c1c14f0e5b7b689f3106adcd60a330044c1aaa9fda4a95839b4e75f": {
    functionName: "getGalleryDashboard_createServerFn_handler",
    importer: () => import("./gallery.functions-BVgccQg_.mjs").then((n) => n.g)
  },
  "253443b78da90135d7fb3901fd9780e14dad9f09fc0034c0ba87a43559c56a21": {
    functionName: "deleteAccess_createServerFn_handler",
    importer: () => import("./access.functions-CGVva7L0.mjs")
  },
  "2e9e9eafb7c02310a295e77a4b41a74020a56742f1bf485b27792323488b51da": {
    functionName: "registerProvisionalAccess_createServerFn_handler",
    importer: () => import("./access.functions-CGVva7L0.mjs")
  },
  "30cba8c5ab02cce507b709196ceb8f29231e2b04bc4591551beec9c920158986": {
    functionName: "getAdminDashboardData_createServerFn_handler",
    importer: () => import("./access.functions-CGVva7L0.mjs")
  },
  "36c2c49ef9055bcefe5f6d16fcba467247f8473f64198b1dace2854d027fc54d": {
    functionName: "generateManualAccessCode_createServerFn_handler",
    importer: () => import("./access.functions-CGVva7L0.mjs")
  },
  "39a802c24140efc0eef1b068dfa3a76f11b84e09cba4d5dc0be58282a36b1942": {
    functionName: "completeCatalogProduct_createServerFn_handler",
    importer: () => import("./catalog.functions-CHAzX6XL.mjs")
  },
  "3d68559b9bf9e0e416fd6b39fbc352a729fe0538ada96cd3847496c4147dae6e": {
    functionName: "logoutAccessSession_createServerFn_handler",
    importer: () => import("./access.functions-CGVva7L0.mjs")
  },
  "41a008723b2aac3ba99828b27b2ed1420dd7e75ca1957514f041bd9dbf90b25d": {
    functionName: "getHalftoneOrderPublic_createServerFn_handler",
    importer: () => import("./halftone-orders.functions-taWWWCpQ.mjs")
  },
  "41c6196eb35b15249fef5091c4cf8ebe91eb4a07e5db73d4aa0b7e9c68298320": {
    functionName: "releaseOwnDeviceSession_createServerFn_handler",
    importer: () => import("./access.functions-CGVva7L0.mjs")
  },
  "4af7eb38892b02088cae0f2788c088d62d76137b922354f8a233bfdaee56480b": {
    functionName: "submitAffiliateSale_createServerFn_handler",
    importer: () => import("./affiliate.functions-CFVnJyfv.mjs")
  },
  "4d4c4bce643c9cd7cdd16d09e24d30bc16f30a5408d2c858c821ddb663ce9c57": {
    functionName: "listTelegramGroupsFn_createServerFn_handler",
    importer: () => import("./gallery.functions-BVgccQg_.mjs").then((n) => n.g)
  },
  "59c8443a8061a9f5a040767a8f0d0825dcc48cd18fc30c0c8c8eca1238f3c52d": {
    functionName: "getHalftoneImageUrl_createServerFn_handler",
    importer: () => import("./halftone-orders.functions-taWWWCpQ.mjs")
  },
  "5e3b996a9fbfc5bd684d3dff605a770f2e853e3f40ee66ddc95089e46b34dbd9": {
    functionName: "activateAffiliateSale_createServerFn_handler",
    importer: () => import("./affiliate.functions-CFVnJyfv.mjs")
  },
  "64bcbdef389c94837355292e082e9ac44d64fd872b6f520ed685421c8a6f8c90": {
    functionName: "revokeAccess_createServerFn_handler",
    importer: () => import("./access.functions-CGVva7L0.mjs")
  },
  "66545541b4f603513f22269c2e805052b8ffd80d88e6e5213e9879ef24190623": {
    functionName: "createCheckoutSession_createServerFn_handler",
    importer: () => import("./payments.functions-DPKJPyVc.mjs")
  },
  "66b78eed13fcab4aa9799bfc470dd3573239c2f854efa6ec133277aecbc84535": {
    functionName: "pingAccessSession_createServerFn_handler",
    importer: () => import("./access.functions-CGVva7L0.mjs")
  },
  "6d802e3692ed918000bcc29fae1702fb28cc6153a95f76e9757e54af10e3b2b5": {
    functionName: "importTelegramGroupsFn_createServerFn_handler",
    importer: () => import("./gallery.functions-BVgccQg_.mjs").then((n) => n.g)
  },
  "74de52b800f3d9c056f1f54b066979d82353f668bed0e5c2456e8b0c878da9b8": {
    functionName: "loginAffiliate_createServerFn_handler",
    importer: () => import("./affiliate.functions-CFVnJyfv.mjs")
  },
  "76a996686307c5bf899125c41fb9f4115d72f4993076aad5f11103b5ce85e00c": {
    functionName: "markHalftoneOrderDelivered_createServerFn_handler",
    importer: () => import("./halftone-orders.functions-taWWWCpQ.mjs")
  },
  "7adda9a01ff308f999d611ca5128e99a14d9267b99742dc8a82df1d5d7dc9d52": {
    functionName: "getSubscriptionOverview_createServerFn_handler",
    importer: () => import("./payments.functions-DPKJPyVc.mjs")
  },
  "7f37c1832de77245f1f763d9d6c225540193057106650b1ad2324df30be427ba": {
    functionName: "verifyAdminPassword_createServerFn_handler",
    importer: () => import("./access.functions-CGVva7L0.mjs")
  },
  "81e33436e79a6e0d16f45807b00af73edb74ffbcc4795c68d4d7c39405625797": {
    functionName: "disconnectGoogleDriveFn_createServerFn_handler",
    importer: () => import("./gallery.functions-BVgccQg_.mjs").then((n) => n.g)
  },
  "8367ca7c981f4d64bb3683045d106e8e0f61d2f660f59c050a16ac7c59237975": {
    functionName: "deleteAffiliateSale_createServerFn_handler",
    importer: () => import("./affiliate.functions-CFVnJyfv.mjs")
  },
  "9009ab728d22da2e44fe7d531b48361a614905bb79f577bd22afe9e27a29c4b3": {
    functionName: "getCatalogBatch_createServerFn_handler",
    importer: () => import("./catalog.functions-CHAzX6XL.mjs")
  },
  "934a5d709896f5735851412a11d4c4588b0582627324d452b313347c47ea5a45": {
    functionName: "registerTrialAccess_createServerFn_handler",
    importer: () => import("./access.functions-CGVva7L0.mjs")
  },
  "94e5acd314ad1bf7479c4d219b01c38ebbd8e285d7ca56958748cc34aab1ddff": {
    functionName: "getAdminSession_createServerFn_handler",
    importer: () => import("./access.functions-CGVva7L0.mjs")
  },
  "988f62272a7e3d03030f08da325dfca0bd5d6751ec70e734233372553ba0564b": {
    functionName: "getAffiliateDashboard_createServerFn_handler",
    importer: () => import("./affiliate.functions-CFVnJyfv.mjs")
  },
  "9ca621016b9b3e00088dee835a3dcdec27a027a243f66da6467f985e9d070ba1": {
    functionName: "saveCoverflowConfigFn_createServerFn_handler",
    importer: () => import("./gallery.functions-BVgccQg_.mjs").then((n) => n.g)
  },
  "9de46db314c6cf0098a4ef9716f066cde8a74cb3f9ebeaadcf4638a663c4c865": {
    functionName: "regenerateAccessCode_createServerFn_handler",
    importer: () => import("./access.functions-CGVva7L0.mjs")
  },
  "9e1cc153f3caf6bc35864639d28dd9490ce3cadcfa48b768c260a4e0a21d7607": {
    functionName: "disconnectTelegramFn_createServerFn_handler",
    importer: () => import("./gallery.functions-BVgccQg_.mjs").then((n) => n.g)
  },
  "a02348d73f89ce0c26a498bdc249a321fb0051be9f6395343e67c2115ed8b926": {
    functionName: "logoutAdminSession_createServerFn_handler",
    importer: () => import("./access.functions-CGVva7L0.mjs")
  },
  "a46d385830c3f5b0b7576b4cb2a901c74b17a7154b1b32a6f2ad8234d8a7d223": {
    functionName: "getAccessSession_createServerFn_handler",
    importer: () => import("./access.functions-CGVva7L0.mjs")
  },
  "a6102f3d7653a67eb229b4cd69e8f95dff832f11909306a673b4e6dffd629d05": {
    functionName: "updateAffiliateProfile_createServerFn_handler",
    importer: () => import("./affiliate.functions-CFVnJyfv.mjs")
  },
  "ab0d08b122383c87533d2f2a4c11ee9627a7b9b7abe0a4340d951d4960ca125c": {
    functionName: "prepareCatalogProductUpload_createServerFn_handler",
    importer: () => import("./catalog.functions-CHAzX6XL.mjs")
  },
  "ab942fcb3a007a5bdf778f8b1e0790e889bac576e17534d252ea29ada681952d": {
    functionName: "resetActiveSession_createServerFn_handler",
    importer: () => import("./access.functions-CGVva7L0.mjs")
  },
  "b105406e644aaeb6a295349ba05cac7fecaae97603ed7edef40e9b8248be7e67": {
    functionName: "setAccessExpiry_createServerFn_handler",
    importer: () => import("./access.functions-CGVva7L0.mjs")
  },
  "b2c0016d160c6d1f5dd51bf4e95a72888119c8631da12f910f6e22c38a337732": {
    functionName: "renameCategoryFn_createServerFn_handler",
    importer: () => import("./gallery.functions-BVgccQg_.mjs").then((n) => n.g)
  },
  "b49b9d936f84a64da7622e2c1a3b46a35eaeae8561e6c8ff0a8c1f1292408918": {
    functionName: "createHalftoneOrder_createServerFn_handler",
    importer: () => import("./halftone-orders.functions-taWWWCpQ.mjs")
  },
  "b58039bceb27f7c6ad06ffb971c48cc621bf5ca91524b78262c2a578fdce39cc": {
    functionName: "confirmPurchase_createServerFn_handler",
    importer: () => import("./payments.functions-DPKJPyVc.mjs")
  },
  "b7d38a039aedf65382181256120e8a26891fe9ca47a0b1c22e45b78f144ecc75": {
    functionName: "signupAffiliate_createServerFn_handler",
    importer: () => import("./affiliate.functions-CFVnJyfv.mjs")
  },
  "b85a58712ba0517e46faf39773d8a67bf356db74f7c537d3cfe63ce236626e88": {
    functionName: "preparePurchase_createServerFn_handler",
    importer: () => import("./payments.functions-DPKJPyVc.mjs")
  },
  "b91b0565e66214823cf0cd35d9ddd465d3ca8c4fdbd820a57afe40b4ec3c6ea1": {
    functionName: "listArtLibrary_createServerFn_handler",
    importer: () => import("./drive-library.functions-BJ8irrRH.mjs")
  },
  "ba9cbc99ebf39757b9f8fa2665919e234c2d50f5cdf90cc37e1dd9cae8141c6f": {
    functionName: "publishCatalogBatch_createServerFn_handler",
    importer: () => import("./catalog.functions-CHAzX6XL.mjs")
  },
  "c016d20695c3727ebd225d68d89601dd0444a0baebe450111bc1124699da0311": {
    functionName: "finishCatalogBatch_createServerFn_handler",
    importer: () => import("./catalog.functions-CHAzX6XL.mjs")
  },
  "c1375fbb6a25dffab7c4f29542fd4ac031712355c65058f3796429381f544e32": {
    functionName: "logoutAffiliate_createServerFn_handler",
    importer: () => import("./affiliate.functions-CFVnJyfv.mjs")
  },
  "c15909df5be23ebcf8ba7bf29d3ac8f77d241630222251ef3ac49dba649553e8": {
    functionName: "sendDeviceWarning_createServerFn_handler",
    importer: () => import("./access.functions-CGVva7L0.mjs")
  },
  "c581586a459749f05fcc5213b4226134b791552ad344fe7c186012cbd11210fa": {
    functionName: "organizeImagesAiFn_createServerFn_handler",
    importer: () => import("./gallery.functions-BVgccQg_.mjs").then((n) => n.g)
  },
  "d15b1140503ae904288588bac53fd4298da5a33d436b6234169ca43679205e3e": {
    functionName: "getAffiliateAdminData_createServerFn_handler",
    importer: () => import("./affiliate.functions-CFVnJyfv.mjs")
  },
  "d2326831423f9ef20d21698653d59a40922cffbfcd150bbb030d8429d4b00ee7": {
    functionName: "validateAccessCode_createServerFn_handler",
    importer: () => import("./access.functions-CGVva7L0.mjs")
  },
  "d2f25c123659e8ad423836f4fa9c05e797049f119c16a9663fda8bf5643bbc49": {
    functionName: "removeGalleryImagesFn_createServerFn_handler",
    importer: () => import("./gallery.functions-BVgccQg_.mjs").then((n) => n.g)
  },
  "d33b839d6af1883b2cea07faec78eceef61192748eef84b7689eaa557771bbef": {
    functionName: "updateImageMetaFn_createServerFn_handler",
    importer: () => import("./gallery.functions-BVgccQg_.mjs").then((n) => n.g)
  },
  "d3ec6af030918eb48ca63d5daffab9016dfaeaf9d5228251ba38f4b0623fa5ef": {
    functionName: "updateDeviceLimit_createServerFn_handler",
    importer: () => import("./access.functions-CGVva7L0.mjs")
  },
  "d7f7c0cfd3d0870a0d2570a8a9a211b5d5ec61ac27f9c5bd16894e4faedca0d1": {
    functionName: "lookupAffiliateBySlug_createServerFn_handler",
    importer: () => import("./affiliate.functions-CFVnJyfv.mjs")
  },
  "d88710b0f1c053eb07dcb40e4c9a6026d2e9ffa8cc21913765235a06d23396f3": {
    functionName: "markAffiliateSalePaid_createServerFn_handler",
    importer: () => import("./affiliate.functions-CFVnJyfv.mjs")
  },
  "d96c214929859908ee78f3430fdd9e2e44eb439433f0c3ac5539fba7dd1893da": {
    functionName: "toggleFavoriteImageFn_createServerFn_handler",
    importer: () => import("./gallery.functions-BVgccQg_.mjs").then((n) => n.g)
  },
  "da0f0675de77f82e14e250fce3fe9235c8cb2bfecc353f958f61c9d39730c43e": {
    functionName: "markHalftoneOrderPaidManual_createServerFn_handler",
    importer: () => import("./halftone-orders.functions-taWWWCpQ.mjs")
  },
  "da489fc11d403c964a1afba2d63242a4e23116d3cb1f3e8ea27b1876616469cd": {
    functionName: "deleteHalftoneOrder_createServerFn_handler",
    importer: () => import("./halftone-orders.functions-taWWWCpQ.mjs")
  },
  "dad9b4930e1ceb18a621177d2c72715699992ecbdde06a1e2020c587514479cf": {
    functionName: "browseGoogleDriveFn_createServerFn_handler",
    importer: () => import("./gallery.functions-BVgccQg_.mjs").then((n) => n.g)
  },
  "de7e68dcb199efcc9eb648e9bbd139c3f2bde7b49c463819964d0e1c7d4aef70": {
    functionName: "createCustomerPortalSession_createServerFn_handler",
    importer: () => import("./payments.functions-DPKJPyVc.mjs")
  },
  "dfee107f9e802bb9f7485de67f77fe5761968b4dc19d0667d44eee7567f549a5": {
    functionName: "syncGoogleDriveFn_createServerFn_handler",
    importer: () => import("./gallery.functions-BVgccQg_.mjs").then((n) => n.g)
  },
  "e106f756f9e4a246cb5371f92840f290106ad1efe21cf329af0a1c87a6beb51c": {
    functionName: "submitTelegram2faFn_createServerFn_handler",
    importer: () => import("./gallery.functions-BVgccQg_.mjs").then((n) => n.g)
  },
  "e14529d315452822e1b205eb9f9a784371259618cbb2041627fecbbc4d57bb21": {
    functionName: "activateTrialAsPaid_createServerFn_handler",
    importer: () => import("./access.functions-CGVva7L0.mjs")
  },
  "e57b846e4e88a9f7daf868f18c1645be6bc05d1bf7eb215d2326ce8d233502d1": {
    functionName: "getGoogleDriveAuthUrlFn_createServerFn_handler",
    importer: () => import("./gallery.functions-BVgccQg_.mjs").then((n) => n.g)
  },
  "ee7a02d8a787efa65045fa0510deef5d6e8a80137b7b123a377c37f3e9617381": {
    functionName: "getPaymentStatus_createServerFn_handler",
    importer: () => import("./payments.functions-DPKJPyVc.mjs")
  },
  "f1d91b35194014828a6fb1a350bd46069a5108ee3bce5d4e992f2e665acd4ec0": {
    functionName: "listCatalogTemplates_createServerFn_handler",
    importer: () => import("./catalog.functions-CHAzX6XL.mjs")
  }
};
async function getServerFnById(id, access) {
  const serverFnInfo = manifest[id];
  if (!serverFnInfo) {
    throw new Error("Server function info not found for " + id);
  }
  const fnModule = serverFnInfo.module ??= await serverFnInfo.importer();
  if (!fnModule) {
    throw new Error("Server function module not resolved for " + id);
  }
  const action = fnModule[serverFnInfo.functionName];
  if (!action) {
    throw new Error("Server function module export not resolved for serverFn ID: " + id);
  }
  return action;
}
var TSS_FORMDATA_CONTEXT = "__TSS_CONTEXT";
var TSS_SERVER_FUNCTION = /* @__PURE__ */ Symbol.for("TSS_SERVER_FUNCTION");
var TSS_SERVER_FUNCTION_FACTORY = /* @__PURE__ */ Symbol.for("TSS_SERVER_FUNCTION_FACTORY");
var X_TSS_SERIALIZED = "x-tss-serialized";
var X_TSS_RAW_RESPONSE = "x-tss-raw";
var TSS_CONTENT_TYPE_FRAMED = "application/x-tss-framed";
var FRAME_TYPE_JSON = 0;
var FRAME_TYPE_CHUNK = 1;
var FRAME_TYPE_END = 2;
var FRAME_TYPE_ERROR = 3;
var FRAME_HEADER_SIZE = 9;
var MAX_FRAME_PAYLOAD_SIZE = 16 * 1024 * 1024;
var MAX_FRAMED_STREAMS = 1024;
var TSS_CONTENT_TYPE_FRAMED_VERSIONED = `${TSS_CONTENT_TYPE_FRAMED}; v=1`;
var GLOBAL_STORAGE_KEY = /* @__PURE__ */ Symbol.for("tanstack-start:start-storage-context");
var globalObj = globalThis;
if (!globalObj[GLOBAL_STORAGE_KEY]) globalObj[GLOBAL_STORAGE_KEY] = new AsyncLocalStorage();
var startStorage = globalObj[GLOBAL_STORAGE_KEY];
async function runWithStartContext(context, fn) {
  return startStorage.run(context, fn);
}
function getStartContext(opts) {
  const context = startStorage.getStore();
  if (!context && opts?.throwIfNotFound !== false) throw new Error(`No Start context found in AsyncLocalStorage. Make sure you are using the function within the server runtime.`);
  return context;
}
var getStartOptions = () => getStartContext().startOptions;
function getSerovalPlugins(routerPlugins) {
  return [...getStartOptions()?.serializationAdapters?.map(makeSerovalPlugin) ?? [], ...routerPlugins];
}
var textEncoder$1 = new TextEncoder();
var EMPTY_PAYLOAD = new Uint8Array(0);
var MAX_ERROR_MESSAGE_CODE_UNITS = 4096;
function encodeFrame(type, streamId, payload) {
  if (payload.byteLength > MAX_FRAME_PAYLOAD_SIZE) throw new RangeError(`Frame payload exceeds ${MAX_FRAME_PAYLOAD_SIZE} bytes`);
  const frame = new Uint8Array(FRAME_HEADER_SIZE + payload.length);
  frame[0] = type;
  frame[1] = streamId >>> 24 & 255;
  frame[2] = streamId >>> 16 & 255;
  frame[3] = streamId >>> 8 & 255;
  frame[4] = streamId & 255;
  frame[5] = payload.length >>> 24 & 255;
  frame[6] = payload.length >>> 16 & 255;
  frame[7] = payload.length >>> 8 & 255;
  frame[8] = payload.length & 255;
  frame.set(payload, FRAME_HEADER_SIZE);
  return frame;
}
function encodeErrorPayload(error) {
  const originalMessage = error instanceof Error ? error.message : String(error ?? "Unknown error");
  const message = originalMessage.length > MAX_ERROR_MESSAGE_CODE_UNITS ? `${originalMessage.slice(0, MAX_ERROR_MESSAGE_CODE_UNITS)}…` : originalMessage;
  return textEncoder$1.encode(message);
}
function createMultiplexedStream(recordStream, options = {}) {
  let controller;
  let stopped = false;
  let activePumps = 0;
  let wakeDemand;
  let admission;
  const readers = /* @__PURE__ */ new Set();
  const pendingRawStreams = /* @__PURE__ */ new Set();
  const abortOutput = () => errorOutput(options.signal?.reason);
  const wakeAdmission = () => {
    const wake = wakeDemand;
    wakeDemand = void 0;
    wake?.();
  };
  const cancelReader = (reader, reason) => {
    reader.cancel(reason).catch(() => {
    });
  };
  const cancelStream = (stream, reason) => {
    stream.cancel(reason).catch(() => {
    });
  };
  const stop = (reason) => {
    if (stopped) return false;
    stopped = [reason];
    options.signal?.removeEventListener("abort", abortOutput);
    wakeAdmission();
    for (const reader of readers) cancelReader(reader, reason);
    for (const stream of pendingRawStreams) cancelStream(stream, reason);
    pendingRawStreams.clear();
    return true;
  };
  const errorOutput = (error) => {
    if (!stop(error)) return;
    try {
      controller.error(error);
    } catch {
    }
  };
  const waitForDemand = async () => {
    while (!stopped && (controller.desiredSize ?? 0) <= 0) await new Promise((resolve) => {
      wakeDemand = resolve;
    });
    return !stopped;
  };
  const admitFrame = (type, streamId, payload) => {
    if (stopped) return false;
    if (!admission && (controller.desiredSize ?? 0) > 0) {
      controller.enqueue(encodeFrame(type, streamId, payload));
      return true;
    }
    const runAdmission = async () => {
      if (!await waitForDemand()) return false;
      controller.enqueue(encodeFrame(type, streamId, payload));
      return true;
    };
    const result = admission ? admission.then(runAdmission) : runAdmission();
    const clearAdmission = () => {
      if (admission === tail) admission = void 0;
    };
    const tail = result.then(clearAdmission, clearAdmission);
    admission = tail;
    return result;
  };
  const maybeClose = () => {
    if (activePumps !== 0 || !stop()) return;
    try {
      controller.close();
    } catch {
    }
  };
  const startPump = (pump) => {
    activePumps++;
    pump().then(() => {
      activePumps--;
      maybeClose();
    }, (error) => {
      activePumps--;
      errorOutput(error);
    });
  };
  async function pumpRawStream(streamId, stream) {
    const reader = stream.getReader();
    readers.add(reader);
    try {
      while (!stopped) {
        const { done, value } = await reader.read();
        if (stopped) return;
        if (done) {
          const frameAdmission = admitFrame(FRAME_TYPE_END, streamId, EMPTY_PAYLOAD);
          if (frameAdmission !== true) await frameAdmission;
          return;
        }
        if (!(value instanceof Uint8Array)) throw new TypeError("RawStream chunks must be Uint8Array");
        let offset = 0;
        do {
          const frameAdmission = admitFrame(FRAME_TYPE_CHUNK, streamId, value.byteLength <= MAX_FRAME_PAYLOAD_SIZE ? value : value.subarray(offset, offset + MAX_FRAME_PAYLOAD_SIZE));
          if (frameAdmission !== true && (frameAdmission === false || !await frameAdmission)) return;
          offset += MAX_FRAME_PAYLOAD_SIZE;
        } while (offset < value.byteLength);
      }
    } catch (error) {
      if (!stopped) {
        const frameAdmission = admitFrame(FRAME_TYPE_ERROR, streamId, encodeErrorPayload(error));
        if (frameAdmission !== true) await frameAdmission;
      }
    } finally {
      readers.delete(reader);
      reader.releaseLock();
    }
  }
  async function pumpRecords() {
    const reader = recordStream.getReader();
    readers.add(reader);
    try {
      while (!stopped) {
        const { done, value } = await reader.read();
        if (stopped) {
          if (!done) for (const registration of value.rawStreams) cancelStream(registration.stream, stopped[0]);
          return;
        }
        if (done) return;
        for (const registration of value.rawStreams) pendingRawStreams.add(registration.stream);
        const frameAdmission = admitFrame(FRAME_TYPE_JSON, 0, value.json);
        if (frameAdmission !== true && (frameAdmission === false || !await frameAdmission)) return;
        for (const registration of value.rawStreams) {
          pendingRawStreams.delete(registration.stream);
          startPump(pumpRawStream.bind(void 0, registration.id, registration.stream));
        }
      }
    } catch (error) {
      if (!stopped) errorOutput(error);
    } finally {
      readers.delete(reader);
      reader.releaseLock();
    }
  }
  return new ReadableStream({
    start(ctrl) {
      controller = ctrl;
      if (options.signal?.aborted) {
        cancelStream(recordStream, options.signal.reason);
        errorOutput(options.signal.reason);
        return;
      }
      options.signal?.addEventListener("abort", abortOutput, { once: true });
      startPump(pumpRecords);
    },
    pull() {
      wakeAdmission();
    },
    cancel(reason) {
      if (stop(reason)) options.onCancel?.(reason);
    }
  });
}
function isSafeKey(key) {
  return key !== "__proto__" && key !== "constructor" && key !== "prototype";
}
function safeObjectMerge(target, source) {
  const result = /* @__PURE__ */ Object.create(null);
  if (target) {
    for (const key of Object.keys(target)) if (isSafeKey(key)) result[key] = target[key];
  }
  if (source && typeof source === "object") {
    for (const key of Object.keys(source)) if (isSafeKey(key)) result[key] = source[key];
  }
  return result;
}
function createNullProtoObject(source) {
  if (!source) return /* @__PURE__ */ Object.create(null);
  const obj = /* @__PURE__ */ Object.create(null);
  for (const key of Object.keys(source)) if (isSafeKey(key)) obj[key] = source[key];
  return obj;
}
var getStartContextServerOnly = getStartContext;
var createServerFn = (options, __opts) => {
  const resolvedOptions = __opts || options || {};
  if (typeof resolvedOptions.method === "undefined") resolvedOptions.method = "GET";
  const setValidator = (validator) => {
    return createServerFn(void 0, {
      ...resolvedOptions,
      validator,
      inputValidator: validator
    });
  };
  const res = {
    options: resolvedOptions,
    middleware: (middleware) => {
      const newMiddleware = [...resolvedOptions.middleware || []];
      middleware.forEach((item) => {
        if (TSS_SERVER_FUNCTION_FACTORY in item) {
          if (item.options.middleware) newMiddleware.push(...item.options.middleware);
        } else newMiddleware.push(item);
      });
      const res2 = createServerFn(void 0, {
        ...resolvedOptions,
        middleware: newMiddleware
      });
      res2[TSS_SERVER_FUNCTION_FACTORY] = true;
      return res2;
    },
    validator: setValidator,
    inputValidator: setValidator,
    handler: (...args) => {
      const [extractedFn, serverFn] = args;
      const newOptions = {
        ...resolvedOptions,
        extractedFn,
        serverFn
      };
      const resolvedMiddleware = [...newOptions.middleware || [], serverFnBaseToMiddleware(newOptions)];
      extractedFn.method = resolvedOptions.method;
      return Object.assign(async (opts) => {
        const result = await executeMiddleware$1(resolvedMiddleware, "client", {
          ...extractedFn,
          ...newOptions,
          data: opts?.data,
          headers: opts?.headers,
          signal: opts?.signal,
          fetch: opts?.fetch,
          context: createNullProtoObject()
        });
        const redirect = parseRedirect(result.error);
        if (redirect) throw redirect;
        if (result.error) throw result.error;
        return result.result;
      }, {
        ...extractedFn,
        method: resolvedOptions.method,
        __executeServer: async (opts) => {
          const startContext = getStartContextServerOnly();
          const serverContextAfterGlobalMiddlewares = startContext.contextAfterGlobalMiddlewares;
          return await executeMiddleware$1(resolvedMiddleware, "server", {
            ...extractedFn,
            data: opts.data,
            method: opts.method ?? resolvedOptions.method,
            serverFnMeta: extractedFn.serverFnMeta,
            context: safeObjectMerge(opts.context, serverContextAfterGlobalMiddlewares),
            request: startContext.request
          }).then((d) => ({
            result: d.result,
            error: d.error,
            context: d.sendContext
          }));
        }
      });
    }
  };
  const fun = (options2) => {
    return createServerFn(void 0, {
      ...resolvedOptions,
      ...options2
    });
  };
  return Object.assign(fun, res);
};
async function executeMiddleware$1(middlewares, env, opts) {
  let flattenedMiddlewares = flattenMiddlewares([...getStartOptions()?.functionMiddleware || [], ...middlewares]);
  if (env === "server") {
    const startContext = getStartContextServerOnly({ throwIfNotFound: false });
    if (startContext?.executedRequestMiddlewares) flattenedMiddlewares = flattenedMiddlewares.filter((m) => !startContext.executedRequestMiddlewares.has(m));
  }
  const callNextMiddleware = async (ctx) => {
    const nextMiddleware = flattenedMiddlewares.shift();
    if (!nextMiddleware) return ctx;
    try {
      let validator = "validator" in nextMiddleware.options ? nextMiddleware.options.validator : void 0;
      if (!validator && "inputValidator" in nextMiddleware.options) validator = nextMiddleware.options.inputValidator;
      if (validator && env === "server") ctx.data = await execValidator(validator, ctx.data);
      let middlewareFn = void 0;
      if (env === "client") {
        if ("client" in nextMiddleware.options) middlewareFn = nextMiddleware.options.client;
      } else if ("server" in nextMiddleware.options) middlewareFn = nextMiddleware.options.server;
      if (middlewareFn) {
        const userNext = async (userCtx = {}) => {
          const result2 = await callNextMiddleware({
            ...ctx,
            ...userCtx,
            context: safeObjectMerge(ctx.context, userCtx.context),
            sendContext: safeObjectMerge(ctx.sendContext, userCtx.sendContext),
            headers: mergeHeaders(ctx.headers, userCtx.headers),
            _callSiteFetch: ctx._callSiteFetch,
            fetch: ctx._callSiteFetch ?? userCtx.fetch ?? ctx.fetch,
            result: userCtx.result !== void 0 ? userCtx.result : userCtx instanceof Response ? userCtx : ctx.result,
            error: userCtx.error ?? ctx.error
          });
          if (result2.error) throw result2.error;
          return result2;
        };
        const result = await middlewareFn({
          ...ctx,
          next: userNext
        });
        if (isRedirect(result)) return {
          ...ctx,
          error: result
        };
        if (result instanceof Response) return {
          ...ctx,
          result
        };
        if (!result) throw new Error("User middleware returned undefined. You must call next() or return a result in your middlewares.");
        return result;
      }
      return callNextMiddleware(ctx);
    } catch (error) {
      return {
        ...ctx,
        error
      };
    }
  };
  return callNextMiddleware({
    ...opts,
    headers: opts.headers || {},
    sendContext: opts.sendContext || {},
    context: opts.context || createNullProtoObject(),
    _callSiteFetch: opts.fetch
  });
}
function flattenMiddlewares(middlewares, maxDepth = 100) {
  const seen = /* @__PURE__ */ new Set();
  const flattened = [];
  const recurse = (middleware, depth) => {
    if (depth > maxDepth) throw new Error(`Middleware nesting depth exceeded maximum of ${maxDepth}. Check for circular references.`);
    middleware.forEach((m) => {
      if (m.options.middleware) recurse(m.options.middleware, depth + 1);
      if (!seen.has(m)) {
        seen.add(m);
        flattened.push(m);
      }
    });
  };
  recurse(middlewares, 0);
  return flattened;
}
async function execValidator(validator, input) {
  if (validator == null) return {};
  if ("~standard" in validator) {
    const result = await validator["~standard"].validate(input);
    if (result.issues) throw new Error(JSON.stringify(result.issues, void 0, 2));
    return result.value;
  }
  if ("parse" in validator) return validator.parse(input);
  if (typeof validator === "function") return validator(input);
  throw new Error("Invalid validator type!");
}
function serverFnBaseToMiddleware(options) {
  return {
    "~types": void 0,
    options: {
      inputValidator: options.validator ?? options.inputValidator,
      client: async ({ next, sendContext, fetch: fetch2, ...ctx }) => {
        const payload = {
          ...ctx,
          context: sendContext,
          fetch: fetch2
        };
        return next(await options.extractedFn?.(payload));
      },
      server: async ({ next, ...ctx }) => {
        const result = await options.serverFn?.(ctx);
        return next({
          ...ctx,
          result
        });
      }
    }
  };
}
var createMiddleware = (options, __opts) => {
  const resolvedOptions = {
    type: "request",
    ...__opts || options
  };
  const setValidator = (validator) => {
    return createMiddleware({}, Object.assign(resolvedOptions, {
      validator,
      inputValidator: validator
    }));
  };
  return {
    options: resolvedOptions,
    middleware: (middleware) => {
      return createMiddleware({}, Object.assign(resolvedOptions, { middleware }));
    },
    validator: setValidator,
    inputValidator: setValidator,
    client: (client) => {
      return createMiddleware({}, Object.assign(resolvedOptions, { client }));
    },
    server: (server2) => {
      return createMiddleware({}, Object.assign(resolvedOptions, { server: server2 }));
    }
  };
};
var innerCreateCsrfMiddleware = (opts = {}) => {
  const middleware = createMiddleware().server(async (ctx) => {
    const csrfCtx = ctx;
    if (opts.filter && !await opts.filter(csrfCtx)) return ctx.next();
    if (await isCsrfRequestAllowed(opts, csrfCtx)) return ctx.next();
    return getFailureResponse(opts, csrfCtx);
  });
  return middleware;
};
var createCsrfMiddleware = innerCreateCsrfMiddleware;
async function isCsrfRequestAllowed(opts, ctx) {
  const result = await getCsrfRequestValidationResult(opts, ctx);
  return result === true || result === void 0 && opts.allowRequestsWithoutOriginCheck === true;
}
async function getCsrfRequestValidationResult(opts, ctx) {
  const fetchSite = ctx.request.headers.get("Sec-Fetch-Site");
  if (fetchSite !== null) return matchValue(opts.secFetchSite ?? "same-origin", fetchSite, ctx);
  const origin = ctx.request.headers.get("Origin");
  if (origin !== null) {
    if (opts.origin) return matchValue(opts.origin, origin, ctx);
    return origin === new URL(ctx.request.url).origin;
  }
  const referer = ctx.request.headers.get("Referer");
  if (referer === null || opts.referer === false) return;
  if (typeof opts.referer === "function") return opts.referer(referer, ctx);
  if (opts.origin) {
    const refererOrigin = getOriginFromUrl(referer);
    return refererOrigin !== void 0 && matchValue(opts.origin, refererOrigin, ctx);
  }
  return isRefererSameOrigin(referer, new URL(ctx.request.url).origin);
}
async function matchValue(matcher, value, ctx) {
  if (typeof matcher === "function") return matcher(value, ctx);
  if (Array.isArray(matcher)) return matcher.includes(value);
  return value === matcher;
}
function getOriginFromUrl(url) {
  try {
    return new URL(url).origin;
  } catch {
    return;
  }
}
function isRefererSameOrigin(referer, requestOrigin) {
  if (referer === requestOrigin) return true;
  if (!referer.startsWith(requestOrigin)) return false;
  if (referer.length === requestOrigin.length) return true;
  const code = referer.charCodeAt(requestOrigin.length);
  return code === 47 || code === 63 || code === 35;
}
async function getFailureResponse(opts, ctx) {
  if (typeof opts.failureResponse === "function") return opts.failureResponse(ctx);
  return opts.failureResponse?.clone() ?? new Response("Forbidden", {
    status: 403
  });
}
var serovalPlugins = void 0;
var FORM_DATA_CONTENT_TYPES = ["multipart/form-data", "application/x-www-form-urlencoded"];
var MAX_PAYLOAD_SIZE = 1e6;
var MAX_PENDING_SERIALIZATION_RECORDS = 1024;
var MAX_PENDING_SERIALIZATION_BYTES = 32 * 1024 * 1024;
var textEncoder = new TextEncoder();
function encodeSerializationRecord(value) {
  return textEncoder.encode(JSON.stringify(value));
}
function exceedsPendingSerializationLimit(record, recordCount, pendingBytes) {
  return recordCount >= MAX_PENDING_SERIALIZATION_RECORDS || pendingBytes + record.byteLength > MAX_PENDING_SERIALIZATION_BYTES;
}
function runSerializationCleanup(dispose) {
  try {
    dispose();
  } catch {
  }
}
function cancelRawStream(stream, reason) {
  stream.cancel(reason).catch(() => {
  });
}
var handleServerAction = async ({ request, context, serverFnId }) => {
  const methodUpper = request.method.toUpperCase();
  const url = new URL(request.url);
  const action = await getServerFnById(serverFnId);
  if (action.method && methodUpper !== action.method) return new Response(`expected ${action.method} method. Got ${methodUpper}`, {
    status: 405,
    headers: { Allow: action.method }
  });
  const isServerFn = request.headers.get("x-tsr-serverFn") === "true";
  serovalPlugins ??= getSerovalPlugins(defaultSerovalDeserializerPlugins);
  const contentType = request.headers.get("Content-Type");
  try {
    let res;
    if (FORM_DATA_CONTENT_TYPES.some((type) => contentType && contentType.includes(type))) {
      if (methodUpper === "GET") {
        if (false) ;
        invariant();
      }
      const formData = await request.formData();
      const serializedContext = formData.get(TSS_FORMDATA_CONTEXT);
      formData.delete(TSS_FORMDATA_CONTEXT);
      const params = {
        context,
        data: formData,
        method: methodUpper
      };
      if (typeof serializedContext === "string") try {
        const deserializedContext = fromJSON(JSON.parse(serializedContext), { plugins: serovalPlugins });
        if (typeof deserializedContext === "object" && deserializedContext) params.context = safeObjectMerge(deserializedContext, context);
      } catch (e) {
        if (false) ;
      }
      res = await action(params);
    } else if (methodUpper === "GET") {
      const payloadParam = url.searchParams.get("payload");
      if (payloadParam && payloadParam.length > MAX_PAYLOAD_SIZE) throw new Error("Payload too large");
      const payload = payloadParam ? fromJSON(JSON.parse(payloadParam), { plugins: serovalPlugins }) : void 0;
      res = await action({
        data: payload?.data,
        context: safeObjectMerge(payload?.context, context),
        method: methodUpper
      });
    } else {
      const payload = contentType?.includes("application/json") ? fromJSON(await request.json(), { plugins: serovalPlugins }) : void 0;
      res = await action({
        data: payload?.data,
        context: safeObjectMerge(payload?.context, context),
        method: methodUpper
      });
    }
    const unwrapped = res.error !== void 0 ? res.error : res.result;
    if (isNotFound(res)) res = isNotFoundResponse(res);
    if (!isServerFn && (unwrapped instanceof Response || unwrapped === null || typeof unwrapped !== "object")) return unwrapped;
    if (unwrapped instanceof Response) {
      if (isRedirect(unwrapped)) return unwrapped;
      unwrapped.headers.set(X_TSS_RAW_RESPONSE, "true");
      return unwrapped;
    }
    return serializeResult(res, request.signal, serovalPlugins);
  } catch (error) {
    if (error instanceof Response) return error;
    if (isNotFound(error)) return isNotFoundResponse(error);
    console.error("Server Fn Error!", error);
    const serializedError = JSON.stringify(await toCrossJSONAsync(error, {
      refs: /* @__PURE__ */ new Map(),
      plugins: serovalPlugins
    }));
    const response = getResponse();
    const headers = {
      "Content-Type": "application/json",
      [X_TSS_SERIALIZED]: "true"
    };
    try {
      return new Response(serializedError, {
        status: response.status ?? 500,
        statusText: response.statusText,
        headers
      });
    } catch {
      return new Response(serializedError, {
        status: 500,
        statusText: "",
        headers
      });
    }
  }
};
function serializeResult(res, signal, plugins) {
  const alsResponse = getResponse();
  const initialRecords = [];
  let initialBytes = 0;
  const pendingRawStreams = [];
  let done = false;
  let initialParsed = false;
  let serializationFailure;
  let disposeSerialization;
  let onParse = (value, initial) => {
    if (serializationFailure) return;
    initialParsed ||= initial;
    const record = encodeSerializationRecord(value);
    if (exceedsPendingSerializationLimit(record, initialRecords.length, initialBytes)) {
      serializationFailure = [/* @__PURE__ */ new Error("Server function serialization exceeded its pending output limit")];
      return;
    }
    initialRecords.push(record);
    initialBytes += record.byteLength;
  };
  let onDone = () => {
    if (initialParsed) done = true;
  };
  let onError = (error) => {
    serializationFailure ??= [error];
  };
  const rawStreamPlugin = createRawStreamRPCPlugin((id, stream) => {
    if (serializationFailure) {
      cancelRawStream(stream, serializationFailure[0]);
      return;
    }
    if (id > MAX_FRAMED_STREAMS) {
      const error = /* @__PURE__ */ new Error(`Too many raw streams in framed response (max ${MAX_FRAMED_STREAMS})`);
      cancelRawStream(stream, error);
      onError(error);
      return;
    }
    pendingRawStreams.push({
      id,
      stream
    });
  });
  const dispose = toCrossJSONStream(res, {
    refs: /* @__PURE__ */ new Map(),
    plugins: [rawStreamPlugin, ...plugins],
    onParse(value, initial) {
      onParse(value, initial);
    },
    onDone() {
      onDone();
    },
    onError: (error) => {
      onError(error);
    }
  });
  if (serializationFailure) {
    runSerializationCleanup(dispose);
    for (const registration of pendingRawStreams) cancelRawStream(registration.stream, serializationFailure[0]);
    throw serializationFailure[0];
  }
  if (!done) disposeSerialization = dispose;
  if (done && pendingRawStreams.length === 0 && initialRecords.length === 1) return new Response(initialRecords[0], {
    status: alsResponse.status,
    statusText: alsResponse.statusText,
    headers: {
      "Content-Type": "application/json",
      [X_TSS_SERIALIZED]: "true"
    }
  });
  if (done && initialRecords.length === 1) {
    const json = initialRecords[0];
    if (json.byteLength > MAX_FRAME_PAYLOAD_SIZE) {
      const error = /* @__PURE__ */ new Error("Server function serialization exceeded its pending output limit");
      for (const registration of pendingRawStreams) cancelRawStream(registration.stream, error);
      throw error;
    }
    const rawStreams = pendingRawStreams.splice(0);
    initialRecords.length = 0;
    return createFramedResponse(new ReadableStream({
      start(controller) {
        controller.enqueue({
          json,
          rawStreams
        });
        controller.close();
      },
      cancel(reason) {
        for (const registration of rawStreams) cancelRawStream(registration.stream, reason);
      }
    }), { signal });
  }
  const { readable, writable } = new TransformStream();
  const writer = writable.getWriter();
  const recordAbortController = new AbortController();
  let pendingBytes = 0;
  const pendingRecords = /* @__PURE__ */ new Set();
  const abortRecordStream = (error) => {
    if (serializationFailure) return;
    serializationFailure = [error];
    const disposeCurrentSerialization = disposeSerialization;
    disposeSerialization = void 0;
    for (const registration of pendingRawStreams.splice(0)) cancelRawStream(registration.stream, error);
    for (const record of pendingRecords) for (const registration of record.rawStreams) cancelRawStream(registration.stream, error);
    pendingRecords.clear();
    recordAbortController.abort(error);
    writer.abort(error).catch(() => {
    });
    if (disposeCurrentSerialization) runSerializationCleanup(disposeCurrentSerialization);
  };
  const writeRecord = (json, rawStreams) => {
    if (serializationFailure) {
      for (const registration of rawStreams) cancelRawStream(registration.stream, serializationFailure[0]);
      return false;
    }
    if (json.byteLength > MAX_FRAME_PAYLOAD_SIZE || exceedsPendingSerializationLimit(json, pendingRecords.size, pendingBytes)) {
      const error = /* @__PURE__ */ new Error("Server function serialization exceeded its pending output limit");
      for (const registration of rawStreams) cancelRawStream(registration.stream, error);
      onError(error);
      return false;
    }
    pendingBytes += json.byteLength;
    const record = {
      json,
      rawStreams
    };
    pendingRecords.add(record);
    writer.write(record).then(() => {
      pendingRecords.delete(record);
      pendingBytes -= json.byteLength;
    }, (error) => {
      const stillOwned = pendingRecords.delete(record);
      pendingBytes -= json.byteLength;
      if (stillOwned) for (const registration of rawStreams) cancelRawStream(registration.stream, error);
    });
    return true;
  };
  onParse = (value) => {
    if (serializationFailure) return;
    writeRecord(encodeSerializationRecord(value), pendingRawStreams.splice(0));
  };
  onDone = () => {
    if (serializationFailure) return;
    disposeSerialization = void 0;
    writer.close().catch(() => {
    });
  };
  onError = (error) => {
    abortRecordStream(error);
  };
  const initialRawStreams = pendingRawStreams.splice(0);
  for (let index = 0; index < initialRecords.length; index++) {
    const isLast = index === initialRecords.length - 1;
    if (!writeRecord(initialRecords[index], isLast ? initialRawStreams : [])) {
      if (!isLast) for (const registration of initialRawStreams) cancelRawStream(registration.stream, serializationFailure[0]);
      initialRecords.length = 0;
      throw serializationFailure[0];
    }
  }
  initialRecords.length = 0;
  if (done) onDone();
  writer.closed.catch((error) => {
    abortRecordStream(error);
  });
  return createFramedResponse(readable, {
    signal: AbortSignal.any([recordAbortController.signal, signal]),
    onCancel: abortRecordStream
  });
  function createFramedResponse(records, options) {
    const multiplexedStream = createMultiplexedStream(records, options);
    try {
      return new Response(multiplexedStream, {
        status: alsResponse.status,
        statusText: alsResponse.statusText,
        headers: {
          "Content-Type": TSS_CONTENT_TYPE_FRAMED_VERSIONED,
          [X_TSS_SERIALIZED]: "true"
        }
      });
    } catch (error) {
      cancelRawStream(multiplexedStream, error);
      throw error;
    }
  }
}
function isNotFoundResponse(error) {
  const { headers, ...rest } = error;
  const response = new Response(JSON.stringify(rest), {
    status: 404,
    headers
  });
  response.headers.set("Content-Type", "application/json");
  return response;
}
var LINK_PARAM_TOKEN_RE = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
var PRELOAD_AS_VALUES = /* @__PURE__ */ new Set([
  "fetch",
  "font",
  "image",
  "script",
  "style",
  "track"
]);
function buildLinkParam(name, value) {
  if (value === void 0) return name;
  if (LINK_PARAM_TOKEN_RE.test(value)) return `${name}=${value}`;
  return `${name}=${JSON.stringify(value)}`;
}
function serializeEarlyHint(hint) {
  const parts = [`<${hint.href}>`, buildLinkParam("rel", hint.rel)];
  if (hint.as) parts.push(buildLinkParam("as", hint.as));
  if (hint.crossOrigin !== void 0) parts.push(buildLinkParam("crossorigin", hint.crossOrigin || void 0));
  if (hint.type) parts.push(buildLinkParam("type", hint.type));
  if (hint.integrity) parts.push(buildLinkParam("integrity", hint.integrity));
  if (hint.referrerPolicy) parts.push(buildLinkParam("referrerpolicy", hint.referrerPolicy));
  if (hint.fetchPriority) parts.push(buildLinkParam("fetchpriority", hint.fetchPriority));
  return parts.join("; ");
}
function getStringAttr(attrs, name, fallbackName) {
  const value = attrs?.[name] ?? (fallbackName ? attrs?.[fallbackName] : void 0);
  return typeof value === "string" ? value : void 0;
}
function getPreloadAs(attrs) {
  const as = getStringAttr(attrs, "as");
  return as && PRELOAD_AS_VALUES.has(as) ? as : void 0;
}
function addEarlyHintFetchAttrs(hint, attrs) {
  const crossOrigin = getStringAttr(attrs, "crossOrigin", "crossorigin");
  const type = getStringAttr(attrs, "type");
  const integrity = getStringAttr(attrs, "integrity");
  const referrerPolicy = getStringAttr(attrs, "referrerPolicy", "referrerpolicy");
  const fetchPriority = getStringAttr(attrs, "fetchPriority", "fetchpriority");
  if (crossOrigin !== void 0) hint.crossOrigin = crossOrigin;
  if (type) hint.type = type;
  if (integrity) hint.integrity = integrity;
  if (referrerPolicy) hint.referrerPolicy = referrerPolicy;
  if (fetchPriority) hint.fetchPriority = fetchPriority;
}
function linkAttrsToEarlyHint(attrs) {
  const href = getStringAttr(attrs, "href");
  const rel = getStringAttr(attrs, "rel");
  if (!href || !rel) return void 0;
  const relTokens = rel.split(/\s+/);
  let hintRel;
  let hintAs;
  if (relTokens.includes("modulepreload")) {
    hintRel = "modulepreload";
    hintAs = "script";
  } else if (relTokens.includes("stylesheet")) {
    hintRel = "preload";
    hintAs = "style";
  } else if (relTokens.includes("preload")) {
    hintAs = getPreloadAs(attrs);
    if (!hintAs) return void 0;
    hintRel = "preload";
  } else if (relTokens.includes("preconnect")) {
    hintRel = "preconnect";
    hintAs = void 0;
  } else if (relTokens.includes("dns-prefetch")) {
    hintRel = "dns-prefetch";
    hintAs = void 0;
  }
  if (!hintRel) return void 0;
  const hint = {
    href,
    rel: hintRel
  };
  if (hintAs) hint.as = hintAs;
  addEarlyHintFetchAttrs(hint, attrs);
  return hint;
}
function collectStaticHintsFromManifest(manifest2, matchedRoutes) {
  const hints = [];
  for (const route of matchedRoutes) {
    const routeManifest = manifest2.routes[route.id];
    if (!routeManifest) continue;
    for (const link of routeManifest.preloads ?? []) {
      const attrs = getScriptPreloadAttrs(manifest2, link);
      const hint = {
        href: attrs.href,
        rel: attrs.rel,
        as: "script"
      };
      if (attrs.crossOrigin !== void 0) hint.crossOrigin = attrs.crossOrigin;
      hints.push(hint);
    }
    for (const link of routeManifest.css ?? []) {
      const stylesheetHref = getStylesheetHref(link);
      if (manifest2.inlineCss?.styles[stylesheetHref] !== void 0) continue;
      const resolvedLink = resolveManifestCssLink(link);
      const hint = {
        href: stylesheetHref,
        rel: "preload",
        as: "style"
      };
      if (resolvedLink.crossOrigin !== void 0) hint.crossOrigin = resolvedLink.crossOrigin;
      hints.push(hint);
    }
  }
  return hints;
}
function collectDynamicHintsFromMatches(matches) {
  const hints = [];
  for (const match of matches) {
    const links = match.links;
    if (!Array.isArray(links)) continue;
    for (const link of links) {
      const hint = linkAttrsToEarlyHint(link);
      if (hint) hints.push(hint);
    }
  }
  return hints;
}
function createEarlyHintsEvent(opts) {
  const nextHints = [];
  const nextLinks = [];
  for (const hint of opts.hints) {
    const link = serializeEarlyHint(hint);
    if (opts.sentLinks.has(link)) continue;
    opts.sentLinks.add(link);
    opts.sentHints.push(hint);
    nextHints.push(hint);
    nextLinks.push(link);
  }
  if (!nextHints.length && opts.phase !== "dynamic") return void 0;
  return {
    phase: opts.phase,
    hints: nextHints,
    links: nextLinks,
    allHints: opts.sentHints.slice(),
    allLinks: Array.from(opts.sentLinks)
  };
}
function createResponseLinkHeaderEntries(opts) {
  for (const hint of opts.hints) {
    const link = serializeEarlyHint(hint);
    if (opts.sentLinks.has(link)) continue;
    opts.sentLinks.add(link);
    opts.entries.push({
      phase: opts.phase,
      hint,
      link
    });
  }
}
function getResponseLinkHeaderEntries(opts) {
  if (!opts.filter) return opts.entries.map((entry) => entry.link);
  try {
    const links = [];
    for (const entry of opts.entries) if (opts.filter(entry)) links.push(entry.link);
    return links;
  } catch (err) {
    console.error("Error filtering response Link headers:", err);
    return [];
  }
}
function notifyEarlyHints(phase, event, onEarlyHints) {
  try {
    const result = onEarlyHints(event);
    if (result) Promise.resolve(result).catch((err) => {
      console.error(`Error sending ${phase} early hints:`, err);
    });
  } catch (err) {
    console.error(`Error sending ${phase} early hints:`, err);
  }
}
function getResponseLinkHeaderFilter(responseLinkHeader) {
  if (typeof responseLinkHeader !== "object") return;
  return responseLinkHeader.filter;
}
function appendResponseLinkHeaders(opts) {
  for (const link of getResponseLinkHeaderEntries(opts)) opts.responseHeaders.append("Link", link);
}
function collectResponseLinkHeaderEntries(opts) {
  for (let index = 0; index < opts.event.hints.length; index++) opts.entries.push({
    phase: opts.phase,
    hint: opts.event.hints[index],
    link: opts.event.links[index]
  });
}
function collectEarlyHintsPhase(opts) {
  const event = opts.onEarlyHints ? createEarlyHintsEvent({
    phase: opts.phase,
    hints: opts.hints,
    sentLinks: opts.sentLinks,
    sentHints: opts.sentHints
  }) : void 0;
  if (event) notifyEarlyHints(opts.phase, event, opts.onEarlyHints);
  if (!opts.responseLinkHeaderEntries) return;
  if (event) {
    collectResponseLinkHeaderEntries({
      phase: opts.phase,
      event,
      entries: opts.responseLinkHeaderEntries
    });
    return;
  }
  createResponseLinkHeaderEntries({
    phase: opts.phase,
    hints: opts.hints,
    sentLinks: opts.sentLinks,
    entries: opts.responseLinkHeaderEntries
  });
}
function createEarlyHintsCollector(opts) {
  if (!opts?.onEarlyHints && !opts?.responseLinkHeader) return;
  const sentLinks = /* @__PURE__ */ new Set();
  const sentHints = opts.onEarlyHints ? new Array() : void 0;
  const responseLinkHeaderEntries = opts.responseLinkHeader ? new Array() : void 0;
  const responseLinkHeaderFilter = getResponseLinkHeaderFilter(opts.responseLinkHeader);
  return {
    collectStatic: ({ manifest: manifest2, matchedRoutes }) => {
      if (!matchedRoutes?.length) return;
      collectEarlyHintsPhase({
        phase: "static",
        hints: collectStaticHintsFromManifest(manifest2, matchedRoutes),
        sentLinks,
        sentHints,
        onEarlyHints: opts.onEarlyHints,
        responseLinkHeaderEntries
      });
    },
    collectDynamic: (matches) => {
      collectEarlyHintsPhase({
        phase: "dynamic",
        hints: collectDynamicHintsFromMatches(matches),
        sentLinks,
        sentHints,
        onEarlyHints: opts.onEarlyHints,
        responseLinkHeaderEntries
      });
    },
    appendResponseHeaders: (headers) => {
      if (!responseLinkHeaderEntries?.length) return;
      appendResponseLinkHeaders({
        responseHeaders: headers,
        entries: responseLinkHeaderEntries,
        filter: responseLinkHeaderFilter
      });
    }
  };
}
function normalizeTransformAssetResult(result) {
  if (typeof result === "string") return { href: result };
  return result;
}
function escapeCssString(value) {
  return value.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, "\\a ").replace(/\r/g, "\\d ").replace(/\f/g, "\\c ");
}
async function transformInlineCssTemplate(options) {
  const { strings, urls } = options.template;
  if (strings.length !== urls.length + 1) throw new Error(`TanStack Start inlineCss template for ${options.stylesheetHref} is invalid`);
  let css = strings[0];
  for (let index = 0; index < urls.length; index++) {
    const transformed = normalizeTransformAssetResult(await options.transformFn({
      kind: "css-url",
      url: urls[index],
      stylesheetHref: options.stylesheetHref
    }));
    css += escapeCssString(transformed.href) + strings[index + 1];
  }
  return css;
}
async function transformInlineCssStyles(inlineCss, transformFn) {
  const transformedStyles = {};
  const transformedEntries = await Promise.all(Object.entries(inlineCss.styles).map(async ([stylesheetHref, css]) => {
    const template = inlineCss.templates?.[stylesheetHref];
    return [stylesheetHref, template ? await transformInlineCssTemplate({
      stylesheetHref,
      template,
      transformFn
    }) : css];
  }));
  for (const [stylesheetHref, css] of transformedEntries) transformedStyles[stylesheetHref] = css;
  return {
    styles: transformedStyles,
    ...inlineCss.templates ? { templates: inlineCss.templates } : {}
  };
}
function resolveTransformAssetsCrossOrigin(config, kind) {
  if (!config) return void 0;
  if (typeof config === "string") return config;
  return config[kind];
}
function isObjectShorthand(transform) {
  return "prefix" in transform;
}
function resolveTransformAssetsConfig(transform) {
  if (typeof transform === "string") {
    const prefix = transform;
    return {
      type: "transform",
      transformFn: ({ url }) => ({ href: `${prefix}${url}` }),
      cache: true
    };
  }
  if (typeof transform === "function") return {
    type: "transform",
    transformFn: transform,
    cache: true
  };
  if (isObjectShorthand(transform)) {
    const { prefix, crossOrigin } = transform;
    return {
      type: "transform",
      transformFn: ({ url, kind }) => {
        const href = `${prefix}${url}`;
        if (kind === "css-url") return { href };
        const co = resolveTransformAssetsCrossOrigin(crossOrigin, kind);
        return co ? {
          href,
          crossOrigin: co
        } : { href };
      },
      cache: true
    };
  }
  if ("createTransform" in transform && transform.createTransform) return {
    type: "createTransform",
    createTransform: transform.createTransform,
    cache: transform.cache !== false
  };
  return {
    type: "transform",
    transformFn: typeof transform.transform === "string" ? (({ url }) => ({ href: `${transform.transform}${url}` })) : transform.transform,
    cache: transform.cache !== false
  };
}
function assignManifestLink(link, next) {
  if (typeof link === "string") return next.crossOrigin ? next : next.href;
  const nextLink = {
    ...link,
    href: next.href
  };
  if (next.crossOrigin) nextLink.crossOrigin = next.crossOrigin;
  else delete nextLink.crossOrigin;
  return nextLink;
}
async function transformManifestAssets(source, transformFn, _opts) {
  const manifest2 = structuredClone(source);
  const inlineCssEnabled = _opts?.inlineCss !== false;
  const scriptTransforms = /* @__PURE__ */ new Map();
  const transformScript = (url) => {
    const cached = scriptTransforms.get(url);
    if (cached) return cached;
    const transformed = Promise.resolve(transformFn({
      url,
      kind: "script"
    })).then(normalizeTransformAssetResult);
    scriptTransforms.set(url, transformed);
    return transformed;
  };
  if (!inlineCssEnabled) delete manifest2.inlineCss;
  else if (manifest2.inlineCss) manifest2.inlineCss = await transformInlineCssStyles(manifest2.inlineCss, transformFn);
  for (const route of Object.values(manifest2.routes)) {
    if (route.preloads?.length) route.preloads = await Promise.all(route.preloads.map(async (link) => {
      const result = await transformScript(resolveManifestAssetLink(link).href);
      return assignManifestLink(link, {
        href: result.href,
        crossOrigin: result.crossOrigin
      });
    }));
    if (route.css?.length && !manifest2.inlineCss) route.css = await Promise.all(route.css.map(async (link) => {
      const result = normalizeTransformAssetResult(await transformFn({
        url: resolveManifestCssLink(link).href,
        kind: "stylesheet"
      }));
      return assignManifestLink(link, {
        href: result.href,
        crossOrigin: result.crossOrigin
      });
    }));
    if (route.scripts?.length) for (const script of route.scripts) {
      const src = script.attrs?.src;
      if (typeof src !== "string") continue;
      const result = await transformScript(src);
      script.attrs = {
        ...script.attrs,
        src: result.href
      };
      if (result.crossOrigin) script.attrs.crossOrigin = result.crossOrigin;
      else delete script.attrs.crossOrigin;
    }
  }
  return manifest2;
}
function buildManifest(source, opts) {
  return {
    ...source.scriptFormat ? { scriptFormat: source.scriptFormat } : {},
    ...opts?.inlineCss !== false && source.inlineCss ? { inlineCss: structuredClone(source.inlineCss) } : {},
    routes: { ...source.routes }
  };
}
function getStaticHandlerInlineCssDefault(handlerInlineCss) {
  if (typeof handlerInlineCss === "function") return;
  return handlerInlineCss ?? true;
}
async function resolveInlineCssForRequest(opts) {
  if (opts.requestInlineCss !== void 0) return opts.requestInlineCss;
  if (typeof opts.handlerInlineCss === "function") return await opts.handlerInlineCss({ request: opts.request });
  return opts.handlerInlineCss ?? true;
}
function createCachedBaseManifestLoader(loadBaseManifest) {
  let baseManifestPromise;
  return () => {
    if (!baseManifestPromise) baseManifestPromise = loadBaseManifest().catch((error) => {
      baseManifestPromise = void 0;
      throw error;
    });
    return baseManifestPromise;
  };
}
function createFinalManifestTransformResolver(transformAssets, opts) {
  const transformConfig = transformAssets !== void 0 ? resolveTransformAssetsConfig(transformAssets) : void 0;
  const cache = transformConfig ? transformConfig.cache : true;
  const warmup = !!transformAssets && typeof transformAssets === "object" && "warmup" in transformAssets && transformAssets.warmup === true;
  let cachedCreateTransformPromise;
  const clearCachedCreateTransform = () => {
    cachedCreateTransformPromise = void 0;
  };
  return {
    cache,
    warmup,
    clearCachedCreateTransform,
    getTransformFn: async (ctx) => {
      if (!transformConfig) return void 0;
      if (transformConfig.type !== "createTransform") return transformConfig.transformFn;
      if (!cache || false) return transformConfig.createTransform(ctx);
      if (!cachedCreateTransformPromise) cachedCreateTransformPromise = Promise.resolve(transformConfig.createTransform(ctx)).catch((error) => {
        clearCachedCreateTransform();
        throw error;
      });
      return cachedCreateTransformPromise;
    }
  };
}
function createFinalManifestResolver(opts) {
  const finalManifestCache = /* @__PURE__ */ new Map();
  const transformResolver = createFinalManifestTransformResolver(opts.transformAssets);
  const handlerDefaultInlineCss = getStaticHandlerInlineCssDefault(opts.inlineCss);
  const getRequestManifestOptions = async (requestOpts) => {
    const transformFn = await transformResolver.getTransformFn({
      warmup: false,
      request: requestOpts.request
    });
    const inlineCss = await resolveInlineCssForRequest({
      request: requestOpts.request,
      handlerInlineCss: opts.inlineCss,
      requestInlineCss: requestOpts.requestInlineCss
    });
    return {
      getBaseManifest: requestOpts.getBaseManifest,
      transformFn,
      cache: transformResolver.cache,
      inlineCss
    };
  };
  const resolveRequest = async (requestOpts, cache) => {
    return resolveFinalManifest({
      ...await getRequestManifestOptions(requestOpts),
      finalManifestCache: cache
    });
  };
  return {
    warmup: ({ getBaseManifest: getBaseManifest2 }) => warmupFinalManifest({
      enabled: transformResolver.warmup,
      handlerDefaultInlineCss,
      cache: transformResolver.cache,
      finalManifestCache,
      getBaseManifest: getBaseManifest2,
      getTransformFn: () => transformResolver.getTransformFn({ warmup: true }),
      onError: transformResolver.clearCachedCreateTransform
    }),
    resolveCached: (requestOpts) => resolveRequest(requestOpts, finalManifestCache),
    resolveUncached: (requestOpts) => resolveRequest(requestOpts, void 0)
  };
}
function getFinalManifestCacheKey(inlineCss) {
  return inlineCss ? "inline-css" : "linked-css";
}
function cacheFinalManifestPromise(cachedFinalManifestPromises, cacheKey, promise) {
  const cachedFinalManifestPromise = promise.catch((error) => {
    if (cachedFinalManifestPromises.get(cacheKey) === cachedFinalManifestPromise) cachedFinalManifestPromises.delete(cacheKey);
    throw error;
  });
  cachedFinalManifestPromises.set(cacheKey, cachedFinalManifestPromise);
  return cachedFinalManifestPromise;
}
function getOrCreateCachedFinalManifestPromise(cachedFinalManifestPromises, cacheKey, computeFinalManifest) {
  const cachedFinalManifestPromise = cachedFinalManifestPromises.get(cacheKey);
  if (cachedFinalManifestPromise) return cachedFinalManifestPromise;
  return cacheFinalManifestPromise(cachedFinalManifestPromises, cacheKey, Promise.resolve().then(computeFinalManifest));
}
async function buildFinalManifest(opts) {
  return opts.transformFn ? await transformManifestAssets(opts.base, opts.transformFn, { inlineCss: opts.inlineCss }) : buildManifest(opts.base, { inlineCss: opts.inlineCss });
}
async function resolveFinalManifest(opts) {
  const computeFinalManifest = async () => {
    return buildFinalManifest({
      base: await opts.getBaseManifest(),
      transformFn: opts.transformFn,
      inlineCss: opts.inlineCss
    });
  };
  if (opts.finalManifestCache && (!opts.transformFn || opts.cache)) return getOrCreateCachedFinalManifestPromise(opts.finalManifestCache, getFinalManifestCacheKey(opts.inlineCss), computeFinalManifest);
  return computeFinalManifest();
}
function warmupFinalManifest(opts) {
  if (!opts.enabled || opts.handlerDefaultInlineCss === void 0 || !opts.cache) return;
  const inlineCss = opts.handlerDefaultInlineCss;
  const warmupPromise = getOrCreateCachedFinalManifestPromise(opts.finalManifestCache, getFinalManifestCacheKey(inlineCss), async () => {
    const [base, transformFn] = await Promise.all([opts.getBaseManifest(), opts.getTransformFn()]);
    return buildFinalManifest({
      base,
      transformFn,
      inlineCss
    });
  });
  if (opts.onError) warmupPromise.catch(opts.onError);
  return warmupPromise;
}
var ServerFunctionSerializationAdapter = createSerializationAdapter({
  key: "$TSS/serverfn",
  test: (v) => {
    if (typeof v !== "function") return false;
    if (!(TSS_SERVER_FUNCTION in v)) return false;
    return !!v[TSS_SERVER_FUNCTION];
  },
  toSerializable: ({ serverFnMeta }) => ({ functionId: serverFnMeta.id }),
  fromSerializable: ({ functionId }) => {
    const fn = async (opts, signal) => {
      const serverFn = await getServerFnById(functionId);
      const result = await serverFn({
        data: opts?.data,
        context: opts?.context,
        method: serverFn.method ?? "GET"
      }, signal);
      if (result.error !== void 0) throw result.error;
      return result.result;
    };
    return fn;
  }
});
function getStartResponseHeaders(opts) {
  return mergeHeaders({ "Content-Type": "text/html; charset=utf-8" }, ..._getRenderedMatches(opts.router.stores.matches.get()).map((match) => {
    return match.headers;
  }));
}
var entriesPromise;
var defaultCsrfMiddleware = createCsrfMiddleware({ filter: (ctx) => ctx.handlerType === "serverFn" });
var getCachedBaseManifest = createCachedBaseManifestLoader(() => getStartManifest());
var getProdBaseManifest = () => getCachedBaseManifest();
var getBaseManifest = getProdBaseManifest;
var createEarlyHintsForRequest = createEarlyHintsCollector;
async function loadEntries() {
  const [routerEntry, startEntry, pluginAdapters] = await Promise.all([
    import("./router-Ck8I-nHU.mjs").then((n) => n.a2),
    import("./start-BGejaXuh.mjs"),
    import("./empty-plugin-adapters-BFgPZ6_d.mjs")
  ]);
  return {
    routerEntry,
    startEntry,
    pluginAdapters
  };
}
function getEntries() {
  if (!entriesPromise) entriesPromise = loadEntries();
  return entriesPromise;
}
var ROUTER_BASEPATH = "/";
var SERVER_FN_BASE = "/_serverFn/";
var IS_PRERENDERING = process.env.TSS_PRERENDERING === "true";
var IS_SHELL_ENV = process.env.TSS_SHELL === "true";
var ERR_NO_RESPONSE = "Internal Server Error";
var ERR_NO_DEFER = "Internal Server Error";
function throwRouteHandlerError() {
  throw new Error(ERR_NO_RESPONSE);
}
function throwIfMayNotDefer() {
  throw new Error(ERR_NO_DEFER);
}
function getResponseFromResult(result) {
  return isSsrResponse(result) || result instanceof Response ? result : result?.response;
}
var responseBodySources = /* @__PURE__ */ new WeakMap();
function disposeResponseResult(result, reason) {
  const response = getResponseFromResult(result);
  if (isSsrResponse(response) || response instanceof Response) disposeSsrResponse(response, reason);
}
function hasResponseBody(value) {
  return value instanceof Response && value.body !== null;
}
function inheritsResponseOwnership(ownership, candidate) {
  return hasResponseBody(candidate) && (candidate.body === ownership.response.body || responseBodySources.get(candidate) === ownership.response);
}
function disposeResponseOwnership(ownership, reason) {
  const { response, sourceBody, streamResponse } = ownership;
  streamResponse?.dispose(reason);
  if (!streamResponse || response.body !== sourceBody) response.body.cancel(reason).catch(() => {
  });
}
function getOwnedResponse(ownership) {
  const { response, sourceBody, streamResponse } = ownership;
  if (!streamResponse) return response;
  if (streamResponse.response === response && response.body === sourceBody) return streamResponse;
  if (response.body === sourceBody) return {
    ...streamResponse,
    response
  };
  return {
    ...streamResponse,
    response,
    dispose(reason) {
      disposeResponseOwnership(ownership, reason);
    }
  };
}
function createLateResponseDisposer(signal) {
  return (result) => disposeResponseResult(result, signal.reason);
}
async function executeMiddleware(middlewares, terminal, ctx, signal, terminalNext) {
  let index = -1;
  let responseOwnership;
  let settled = false;
  const disposeAbandonedResult = createLateResponseDisposer(signal);
  const setResponse = (response) => {
    const ssrResponse = isSsrResponse(response) ? response : void 0;
    const streamResponse = ssrResponse?.serverSsrCleanup === "stream" ? ssrResponse : void 0;
    const exposed = ssrResponse ? ssrResponse.response : response;
    const current = responseOwnership;
    if (settled) {
      if (exposed !== ctx.response) disposeResponseResult(response, "late middleware response");
      return;
    }
    if (current && current.response === exposed) current.streamResponse ??= streamResponse;
    else if (current && inheritsResponseOwnership(current, exposed)) {
      current.response = exposed;
      current.streamResponse ??= streamResponse;
    } else {
      if (current) disposeResponseOwnership(current, "middleware response replaced");
      if (hasResponseBody(exposed)) responseOwnership = {
        response: exposed,
        sourceBody: exposed.body,
        streamResponse
      };
      else responseOwnership = void 0;
    }
    ctx.response = exposed;
  };
  const reconcileCtxResponse = () => {
    if (ctx.response !== responseOwnership?.response) setResponse(ctx.response);
  };
  let nextPromise;
  function next(nextCtx) {
    const result = runNext(nextCtx);
    nextPromise = result;
    return result;
  }
  async function runNext(nextCtx) {
    signal.throwIfAborted();
    if (nextCtx) {
      if (nextCtx.context) ctx.context = safeObjectMerge(ctx.context, nextCtx.context);
      for (const key of Object.keys(nextCtx)) if (key === "response") setResponse(nextCtx.response);
      else if (key !== "context") ctx[key] = nextCtx[key];
    }
    index++;
    const isTerminal = index === middlewares.length;
    const middleware = index < middlewares.length ? middlewares[index] : isTerminal ? terminal : void 0;
    const middlewareNext = isTerminal && terminalNext ? terminalNext : next;
    if (!middleware) return ctx;
    let result;
    try {
      const pending = middleware({
        ...ctx,
        next: middlewareNext
      });
      if (nextPromise && pending === nextPromise) {
        nextPromise = void 0;
        await pending;
        if (signal.aborted) throw signal.reason;
        return ctx;
      } else if (!isPromise(pending)) {
        result = pending;
        signal.throwIfAborted();
      } else result = await waitForReason(pending, signal, disposeAbandonedResult, disposeAbandonedResult);
    } catch (err) {
      reconcileCtxResponse();
      if (signal.aborted) {
        if (result !== void 0) disposeAbandonedResult(result);
        if (err !== signal.reason) disposeAbandonedResult(err);
        throw signal.reason;
      }
      if (err instanceof Response) {
        setResponse(err);
        return ctx;
      }
      throw err;
    }
    if (isTerminal && terminalNext && !result) throwRouteHandlerError();
    reconcileCtxResponse();
    if (result && result !== ctx) {
      const response = getResponseFromResult(result);
      if (response !== void 0 && response !== ctx.response) setResponse(response);
      if (response !== result && result.context && result.context !== ctx.context) ctx.context = safeObjectMerge(ctx.context, result.context);
    }
    return ctx;
  }
  try {
    await runNext();
    const response = ctx.response;
    if (!response) throwRouteHandlerError();
    reconcileCtxResponse();
    if (signal.aborted) throw signal.reason;
    settled = true;
    return responseOwnership ? getOwnedResponse(responseOwnership) : response;
  } catch (err) {
    settled = true;
    if (responseOwnership) disposeResponseOwnership(responseOwnership, signal.aborted ? signal.reason : err);
    throw err;
  }
}
function createStartHandler(cbOrOptions) {
  const handlerOptions = typeof cbOrOptions === "function" ? {} : cbOrOptions;
  const cb = typeof cbOrOptions === "function" ? cbOrOptions : cbOrOptions.handler;
  const finalManifestResolver = createFinalManifestResolver({
    ...handlerOptions
  });
  const resolveManifestForRequest = finalManifestResolver.resolveCached;
  finalManifestResolver.warmup({ getBaseManifest: () => getBaseManifest() });
  const startRequestResolver = async (request, requestOpts) => {
    const signal = request.signal;
    let router;
    let routerPromise;
    let responseOwnsCleanup = false;
    try {
      signal.throwIfAborted();
      const { url, handledProtocolRelativeURL } = getNormalizedURL(request.url);
      const href = url.pathname + url.search + url.hash;
      const origin = url.origin;
      if (handledProtocolRelativeURL) return Response.redirect(url, 308);
      const entries = await waitForReason(getEntries(), signal);
      const isServerFnRequest = !!SERVER_FN_BASE && url.pathname.startsWith(SERVER_FN_BASE);
      const startInstance = entries.startEntry.startInstance;
      let startOptions;
      if (startInstance) {
        const pendingStartOptions = startInstance.getOptions();
        startOptions = isPromise(pendingStartOptions) ? await waitForReason(pendingStartOptions, signal) : pendingStartOptions;
        signal.throwIfAborted();
      } else startOptions = {};
      const { hasPluginAdapters, pluginSerializationAdapters } = entries.pluginAdapters;
      const serializationAdapters = [
        ...startOptions.serializationAdapters || [],
        ...hasPluginAdapters ? pluginSerializationAdapters : [],
        ServerFunctionSerializationAdapter
      ];
      const requestStartOptions = {
        ...startOptions,
        requestMiddleware: startInstance ? startOptions.requestMiddleware : isServerFnRequest ? [defaultCsrfMiddleware] : void 0,
        serializationAdapters
      };
      const flattenedRequestMiddlewares = requestStartOptions.requestMiddleware ? flattenMiddlewares(requestStartOptions.requestMiddleware) : [];
      const executedRequestMiddlewares = new Set(flattenedRequestMiddlewares);
      const getRouter = () => {
        routerPromise ??= (async () => {
          signal.throwIfAborted();
          const requestRouter = await waitForReason(entries.routerEntry.getRouter(), signal);
          let isShell = IS_SHELL_ENV;
          if (IS_PRERENDERING && !isShell) isShell = request.headers.get(HEADERS.TSS_SHELL) === "true";
          const history = createServerHistory(href);
          requestRouter.update({
            history,
            isShell,
            isPrerendering: IS_PRERENDERING,
            origin: requestRouter.options.origin ?? origin,
            defaultSsr: requestStartOptions.defaultSsr,
            serializationAdapters: [...requestStartOptions.serializationAdapters, ...requestRouter.options.serializationAdapters || []],
            basepath: ROUTER_BASEPATH
          });
          router = requestRouter;
          return requestRouter;
        })();
        return routerPromise;
      };
      const handlerType = isServerFnRequest ? "serverFn" : "router";
      const startContext = {
        getRouter,
        startOptions: requestStartOptions,
        request,
        executedRequestMiddlewares,
        handlerType
      };
      let terminal;
      if (isServerFnRequest) {
        if (false) ;
        const serverFnId = url.pathname.slice(SERVER_FN_BASE.length).split("/")[0];
        if (!serverFnId) throw new Error("Invalid server action param for serverFnId");
        terminal = ({ context }) => runWithStartContext({
          ...startContext,
          contextAfterGlobalMiddlewares: context
        }, () => handleServerAction({
          request,
          context: requestOpts?.context,
          serverFnId
        }));
      } else {
        const executeRouter = async (serverContext, matchedRoutes) => {
          if (!/(^|,)\s*(\*\/\*|text\/html)/.test(request.headers.get("Accept") || "*/*")) return normalizeSsrResponse(Response.json({ error: "Only HTML requests are supported here" }, { status: 406 }));
          const manifest2 = await waitForReason(resolveManifestForRequest({
            request,
            requestInlineCss: requestOpts?.inlineCss,
            getBaseManifest: () => getBaseManifest(matchedRoutes)
          }), signal);
          const earlyHints = createEarlyHintsForRequest({
            onEarlyHints: requestOpts?.onEarlyHints,
            responseLinkHeader: requestOpts?.responseLinkHeader
          });
          earlyHints?.collectStatic({
            manifest: manifest2,
            matchedRoutes
          });
          const routerInstance = await getRouter();
          attachRouterServerSsrUtils({
            router: routerInstance,
            manifest: manifest2,
            getRequestAssets: () => getStartContext({ throwIfNotFound: false })?.requestAssets
          });
          routerInstance.options.additionalContext = { serverContext };
          await routerInstance.load({ _signal: signal });
          signal.throwIfAborted();
          if (routerInstance._serverResult?.type === "redirect") return normalizeSsrResponse(routerInstance._serverResult.redirect);
          earlyHints?.collectDynamic(_getRenderedMatches(routerInstance.stores.matches.get()));
          const ctx = getStartContext({ throwIfNotFound: false });
          await routerInstance.serverSsr.dehydrate({
            requestAssets: ctx?.requestAssets,
            signal
          });
          signal.throwIfAborted();
          const responseHeaders = getStartResponseHeaders({ router: routerInstance });
          earlyHints?.appendResponseHeaders(responseHeaders);
          signal.throwIfAborted();
          const disposeLate = createLateResponseDisposer(signal);
          return normalizeSsrResponse(await waitForReason(cb({
            request,
            router: routerInstance,
            responseHeaders
          }), signal, disposeLate, disposeLate));
        };
        terminal = ({ context }) => runWithStartContext({
          ...startContext,
          contextAfterGlobalMiddlewares: context
        }, () => handleServerRoutes({
          getRouter,
          request,
          url,
          executeRouter,
          context,
          executedRequestMiddlewares
        }));
      }
      const middlewareResponse = await executeMiddleware(flattenedRequestMiddlewares.map((d) => d.options.server), terminal, {
        request,
        pathname: url.pathname,
        handlerType,
        context: createNullProtoObject(requestOpts?.context)
      }, signal);
      let result;
      try {
        result = await handleRedirectResponse(middlewareResponse, getRouter, signal, isServerFnRequest && request.headers.get("x-tsr-serverFn") === "true");
        if (request.method === "HEAD") result = stripSsrResponseBody(result, "HEAD body stripped");
      } catch (error) {
        disposeResponseResult(middlewareResponse, signal.aborted ? signal.reason : error);
        throw error;
      }
      bindSsrResponseToRequest(router, result, signal);
      signal.throwIfAborted();
      responseOwnsCleanup = result.serverSsrCleanup === "stream";
      return result.response;
    } finally {
      if (router?.serverSsr && !responseOwnsCleanup) router.serverSsr.cleanup();
    }
  };
  return requestHandler(startRequestResolver);
}
var relativeRedirectProtocols = /* @__PURE__ */ new Set();
async function handleRedirectResponse(response, getRouter, signal, serializeRedirect) {
  signal.throwIfAborted();
  const ssrResponse = normalizeSsrResponse(response);
  const redirect = ssrResponse.response;
  if (!isRedirect(redirect)) return ssrResponse;
  const opts = redirect.options;
  const href = redirect.headers.get("Location") || opts.href;
  if (!href && opts.to && typeof opts.to === "string" && !opts.to.startsWith("/")) throw new Error(`Server side redirects must use absolute paths via the 'href' or 'to' options. The redirect() method's "to" property accepts an internal path only. Use the "href" property to provide an external URL. Received: ${JSON.stringify(opts)}`);
  if (!href && [
    "params",
    "search",
    "hash"
  ].some((d) => typeof opts[d] === "function")) throw new Error(`Server side redirects must use static search, params, and hash values and do not support functional values. Received functional values for: ${Object.keys(opts).filter((d) => typeof opts[d] === "function").map((d) => `"${d}"`).join(", ")}`);
  signal.throwIfAborted();
  if (href && !isDangerousProtocol(href, relativeRedirectProtocols)) {
    opts.href = href;
    redirect.headers.set("Location", href);
  } else {
    const router = await getRouter();
    signal.throwIfAborted();
    router.resolveRedirect(redirect);
  }
  if (serializeRedirect) {
    const redirectOptions = { ...opts };
    delete redirectOptions.headers;
    const responseHeaders = new Headers(redirect.headers);
    responseHeaders.set("content-type", "application/json");
    return replaceSsrResponse(ssrResponse, Response.json({
      ...redirectOptions,
      isSerializedRedirect: true
    }, { headers: responseHeaders }), "redirect response replaced");
  }
  return ssrResponse;
}
function withParsedParams(handler, matchedRoutes) {
  if (!matchedRoutes.some((route) => route.options.params?.parse ?? route.options.parseParams)) return handler;
  return (ctx) => {
    const params = Object.assign(/* @__PURE__ */ Object.create(null), ctx.params);
    for (const route of matchedRoutes) {
      const parse = route.options.params?.parse ?? route.options.parseParams;
      if (parse) Object.assign(params, parse(params));
    }
    return handler({
      ...ctx,
      params
    });
  };
}
async function handleServerRoutes({ getRouter, request, url, executeRouter, context, executedRequestMiddlewares }) {
  const router = await getRouter();
  const pathname = executeRewriteInput(router.rewrite, url).pathname;
  const [matchedRoutes, rawParams, foundRoute] = router.getMatchedRoutes(pathname);
  const isExactMatch = foundRoute && rawParams["**"] === void 0;
  const routeMiddlewares = [];
  let terminalHandler = (ctx) => executeRouter(ctx.context, matchedRoutes);
  let terminalNext;
  for (const route of matchedRoutes) {
    const serverMiddleware = route.options.server?.middleware;
    if (serverMiddleware) {
      const flattened = flattenMiddlewares(serverMiddleware);
      for (const m of flattened) if (!executedRequestMiddlewares.has(m)) routeMiddlewares.push(m.options.server);
    }
  }
  const server2 = foundRoute?.options.server;
  if (server2?.handlers && isExactMatch) {
    const handlers = typeof server2.handlers === "function" ? server2.handlers({ createHandlers: (d) => d }) : server2.handlers;
    const requestMethod = request.method.toUpperCase();
    const handler = requestMethod === "HEAD" ? handlers["HEAD"] ?? handlers["GET"] ?? handlers["ANY"] : handlers[requestMethod] ?? handlers["ANY"];
    if (handler) {
      const mayDefer = !!foundRoute.options.component;
      if (typeof handler !== "function") {
        if (handler.middleware?.length) {
          const handlerMiddlewares = flattenMiddlewares(handler.middleware);
          for (const m of handlerMiddlewares) routeMiddlewares.push(m.options.server);
        }
      }
      const routeHandler = typeof handler === "function" ? handler : handler.handler;
      if (routeHandler) {
        const parsedHandler = withParsedParams(routeHandler, matchedRoutes);
        if (!mayDefer) {
          terminalHandler = parsedHandler;
          terminalNext = throwIfMayNotDefer;
        } else routeMiddlewares.push(parsedHandler);
      }
    }
  }
  return normalizeSsrResponse(await executeMiddleware(routeMiddlewares, terminalHandler, {
    request,
    context,
    params: rawParams,
    pathname,
    handlerType: "router"
  }, request.signal, terminalNext));
}
const fetch = createStartHandler(defaultStreamHandler);
function createServerEntry(entry) {
  return {
    async fetch(...args) {
      return await entry.fetch(...args);
    }
  };
}
const server = createServerEntry({ fetch });
export {
  TSS_SERVER_FUNCTION as T,
  getServerFnById as a,
  createMiddleware as b,
  createServerFn as c,
  createServerEntry,
  getCookie as d,
  server as default,
  getRequestIP as e,
  deleteCookie as f,
  getStartContext as g,
  getRequestHeader as h,
  clearSession as i,
  setCookie as j,
  getRequestUrl as k,
  setResponseHeader as s,
  useSession as u
};
