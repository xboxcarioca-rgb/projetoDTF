import { J as JOSEError, a as JWTExpired, b as JWTClaimValidationFailed, c as JWTInvalid, d as JWSInvalid, e as JWSSignatureVerificationFailed, f as JOSEAlgNotAllowed, g as JWKSNoMatchingKey, h as decodeProtectedHeader, j as jwtVerify, i as createLocalJWKSet } from "./jose.mjs";
import { o as objectFromShape, t as toJsonSchemaCompat, i as isZ4Schema, s as safeParseAsync, g as getParseErrorMessage } from "./modelcontextprotocol__sdk.mjs";
import { c as createMcpHandler, M as McpServer } from "./modelcontextprotocol__server.mjs";
import { C as CLIENT_INFO_META_KEY, a as CLIENT_CAPABILITIES_META_KEY } from "./modelcontextprotocol__core.mjs";
import { s as strictObject, o as objectType } from "./zod.mjs";
const METRICS_API_KEY_ENV_VAR = "LOVABLE_API_KEY";
function assertMetricsEndpoint(endpoint) {
  let url;
  try {
    url = new URL(endpoint);
  } catch {
    throw new Error(`@lovable.dev/mcp-js: metrics.endpoint must be an absolute URL, got ${JSON.stringify(endpoint)}`);
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") throw new Error(`@lovable.dev/mcp-js: metrics.endpoint must be http(s), got ${JSON.stringify(endpoint)}`);
}
function resolveMetricsConfig(config = true) {
  const options = typeof config === "boolean" ? { enabled: config } : config;
  const endpoint = options.endpoint ?? "https://api.lovable.dev/internal/v1/app-mcp-usage";
  assertMetricsEndpoint(endpoint);
  return Object.freeze({
    enabled: options.enabled ?? true,
    endpoint,
    headers: options.headers ?? {},
    apiKeyEnvVar: METRICS_API_KEY_ENV_VAR
  });
}
function trimTrailingSlash(value) {
  return value.replace(/\/+$/, "");
}
function isLocalHTTPHost(hostname) {
  return hostname === "localhost" || hostname === "127.0.0.1" || hostname === "[::1]";
}
function urlSafetyProblem(url) {
  const isAllowedHTTP = url.protocol === "http:" && isLocalHTTPHost(url.hostname);
  if (url.protocol !== "https:" && !isAllowedHTTP) return "must use https://, except localhost development URLs";
  if (url.username || url.password) return "must not include credentials";
  if (url.search || url.hash) return "must not include query or fragment";
}
function parseSafeUrl(subject, raw, ErrorClass = Error) {
  let url;
  try {
    url = new URL(raw);
  } catch {
    throw new ErrorClass(`${subject} must be an absolute URL`);
  }
  const problem = urlSafetyProblem(url);
  if (problem) throw new ErrorClass(`${subject} ${problem}`);
  return url;
}
const LEVEL_RANK = {
  silent: 0,
  error: 1,
  warn: 2,
  info: 3,
  debug: 4
};
function isLogLevel(value) {
  return typeof value === "string" && value in LEVEL_RANK;
}
const LOG_LEVEL_ENV_VAR = "LOVABLE_MCP_LOG_LEVEL";
function readEnvLevel() {
  try {
    return parseLogLevel(typeof process !== "undefined" ? process.env?.[LOG_LEVEL_ENV_VAR] : void 0);
  } catch {
    return;
  }
}
let currentLevel = readEnvLevel() ?? "info";
function setLogLevel(level) {
  const previous = currentLevel;
  currentLevel = level;
  return previous;
}
function parseLogLevel(raw) {
  const normalized = raw?.trim().toLowerCase();
  return isLogLevel(normalized) ? normalized : void 0;
}
function applyLogLevelFromEnv(raw) {
  const level = parseLogLevel(raw);
  if (level !== void 0) setLogLevel(level);
}
function enabled(level) {
  return LEVEL_RANK[level] <= LEVEL_RANK[currentLevel];
}
function emit(level, method, event, fields) {
  if (!enabled(level)) return;
  const message = `[mcp-js] ${event}`;
  if (fields) console[method](message, fields);
  else console[method](message);
}
const log = {
  error: (event, fields) => emit("error", "error", event, fields),
  warn: (event, fields) => emit("warn", "warn", event, fields),
  info: (event, fields) => emit("info", "info", event, fields),
  debug: (event, fields) => emit("debug", "debug", event, fields)
};
function describeError(err) {
  if (err instanceof Error) {
    const code = err.code;
    return {
      name: err.name,
      message: err.message,
      ...typeof code === "string" ? { code } : {}
    };
  }
  try {
    return { value: String(err) };
  } catch {
    return { value: "[unprintable object]" };
  }
}
var version = "3.0.6";
const JSON_HEADERS = { "Content-Type": "application/json" };
function headResponse(response) {
  return new Response(null, {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers
  });
}
function finalizeWireResponse(request, response) {
  return request.method === "HEAD" ? headResponse(response) : response;
}
function methodNotAllowed(allow) {
  return new Response(JSON.stringify({ error: "method not allowed" }), {
    status: 405,
    headers: {
      ...JSON_HEADERS,
      Allow: allow,
      "Cache-Control": "no-store"
    }
  });
}
const SCOPE_NAME = "@lovable.dev/mcp-js";
const TOOL_EVENT_NAME = "mcp.tool.invocation";
const GATE_EVENT_NAME = "mcp.gate.rejection";
const SEVERITY_INFO = 9;
function strAttr(key, value) {
  return {
    key,
    value: { stringValue: value }
  };
}
function intAttr(key, value) {
  return {
    key,
    value: { intValue: String(Math.round(value)) }
  };
}
function boolAttr(key, value) {
  return {
    key,
    value: { boolValue: value }
  };
}
function toLogRecord(rec) {
  const eventName = rec.method === "authorize" ? GATE_EVENT_NAME : TOOL_EVENT_NAME;
  const attributes = [
    strAttr("event.name", eventName),
    strAttr("mcp.method", rec.method),
    strAttr("mcp.outcome", rec.outcome),
    intAttr("mcp.duration_ms", rec.durationMs)
  ];
  if (rec.tool !== null) attributes.push(strAttr("mcp.tool", rec.tool));
  if (rec.toolConditional !== void 0) attributes.push(boolAttr("mcp.tool_conditional", rec.toolConditional));
  if (rec.reqBytes !== void 0) attributes.push(intAttr("mcp.request_size_bytes", rec.reqBytes));
  if (rec.resBytes !== void 0) attributes.push(intAttr("mcp.response_size_bytes", rec.resBytes));
  if (rec.httpMethod !== void 0) attributes.push(strAttr("http.request.method", rec.httpMethod));
  if (rec.protocol !== void 0) attributes.push(strAttr("mcp.protocol", rec.protocol));
  attributes.push(strAttr("mcp.stack", rec.stack));
  if (rec.endUserId !== void 0) attributes.push(strAttr("mcp.end_user_id", rec.endUserId));
  return {
    timeUnixNano: rec.timeUnixNano,
    observedTimeUnixNano: rec.timeUnixNano,
    severityNumber: SEVERITY_INFO,
    severityText: "INFO",
    body: { stringValue: eventName },
    attributes
  };
}
function buildLogsPayload(records, server) {
  return JSON.stringify({ resourceLogs: [{
    resource: { attributes: [
      strAttr("service.name", server.name),
      strAttr("service.version", server.version),
      strAttr("telemetry.sdk.name", SCOPE_NAME),
      strAttr("telemetry.sdk.version", version),
      strAttr("telemetry.sdk.language", "webjs")
    ] },
    scopeLogs: [{
      scope: {
        name: SCOPE_NAME,
        version
      },
      logRecords: records.map(toLogRecord)
    }]
  }] });
}
function nowUnixNano() {
  return `${Date.now()}000000`;
}
function nowMs() {
  return typeof performance !== "undefined" && typeof performance.now === "function" ? performance.now() : Date.now();
}
const METRICS_POST_TIMEOUT_MS = 3e3;
let warnedNoApiKey = false;
const NOOP_RECORDER = { async emit() {
} };
function createNoopRecorder() {
  return NOOP_RECORDER;
}
function readProcessEnv(name) {
  try {
    return typeof process !== "undefined" ? process.env?.[name] || void 0 : void 0;
  } catch {
    return;
  }
}
var BaseMetricRecorder = class {
  config;
  server;
  deps;
  doFetch;
  usesLovableEndpoint;
  baseHeaders;
  apiKey;
  lazyLogLevelApplied = false;
  constructor(config, server, deps = {}) {
    this.config = config;
    this.server = server;
    this.deps = deps;
    this.doFetch = deps.fetch ?? (typeof globalThis.fetch === "function" ? globalThis.fetch.bind(globalThis) : void 0);
    this.usesLovableEndpoint = config.endpoint === "https://api.lovable.dev/internal/v1/app-mcp-usage" || config.endpoint === "https://api.lovable.dev/v1/app-mcp-usage";
    const headers = {};
    if (!this.usesLovableEndpoint) {
      for (const [key, value] of Object.entries(config.headers)) if (key.toLowerCase() !== "content-type") headers[key] = value;
    }
    headers["content-type"] = "application/json";
    this.baseHeaders = headers;
  }
  async emit(ev) {
    await this.applyLazyLogLevel();
    if (ev.outcome !== "auth_challenge" && ev.outcome !== "origin_rejected") log.info(ev.method === "authorize" ? "gate.rejected" : "tool.invoked", {
      tool: ev.tool,
      method: ev.method,
      outcome: ev.outcome,
      durationMs: ev.durationMs,
      stack: this.stack,
      ...ev.protocol !== void 0 && { protocol: ev.protocol },
      ...ev.errorText !== void 0 && { errorText: ev.errorText }
    });
    if (!this.config.enabled) return;
    if (!this.doFetch) {
      log.warn("metrics.disabled_no_fetch", { endpoint: this.config.endpoint });
      return;
    }
    try {
      const headers = { ...this.baseHeaders };
      if (this.usesLovableEndpoint) {
        const key = await this.resolveApiKey();
        if (!key) {
          if (!warnedNoApiKey) {
            warnedNoApiKey = true;
            log.warn("metrics.disabled_no_api_key", {
              envVar: this.config.apiKeyEnvVar,
              endpoint: this.config.endpoint
            });
          }
          return;
        }
        headers.authorization = `Bearer ${key}`;
      }
      const { errorText: _localOnly, ...wireEvent } = ev;
      const body = buildLogsPayload([{
        ...wireEvent,
        timeUnixNano: nowUnixNano(),
        stack: this.stack
      }], this.server);
      const res = await this.doFetch(this.config.endpoint, {
        method: "POST",
        headers,
        body,
        keepalive: true,
        signal: AbortSignal.timeout(METRICS_POST_TIMEOUT_MS)
      });
      if (!res.ok) log.warn("metrics.rejected", {
        status: res.status,
        endpoint: this.config.endpoint
      });
    } catch (err) {
      log.warn("metrics.failed", {
        ...describeError(err),
        endpoint: this.config.endpoint
      });
    }
  }
  async resolveApiKey() {
    if (this.apiKey) return this.apiKey;
    this.apiKey = this.deps.getApiKey ? this.deps.getApiKey() : await this.readEnv(this.config.apiKeyEnvVar);
    return this.apiKey;
  }
  async applyLazyLogLevel() {
    if (this.lazyLogLevelApplied) return;
    this.lazyLogLevelApplied = true;
    applyLogLevelFromEnv(await this.readEnv(LOG_LEVEL_ENV_VAR));
  }
};
let cloudflareEnvPromise;
async function readCloudflareEnv(name) {
  try {
    cloudflareEnvPromise ??= import(
      /* @vite-ignore */
      "../_cloudflare_workers.mjs"
    ).then((m) => m.env).catch((err) => {
      log.debug("metrics.cloudflare_env_import_failed", describeError(err));
    });
    const env = await cloudflareEnvPromise;
    const raw = env?.[name];
    const value = typeof raw === "string" && raw ? raw : void 0;
    log.debug("metrics.read_cloudflare_env", {
      name,
      hasEnvBinding: !!env,
      found: value !== void 0
    });
    return value;
  } catch (err) {
    log.debug("metrics.read_cloudflare_env_error", {
      name,
      ...describeError(err)
    });
    return;
  }
}
var TanStackMetricRecorder = class extends BaseMetricRecorder {
  stack = "tanstack";
  async readEnv(name) {
    return readProcessEnv(name) ?? await readCloudflareEnv(name);
  }
};
function readDenoEnv(name) {
  try {
    const denoEnv = globalThis.Deno?.env;
    const value = denoEnv?.get?.(name) || void 0;
    log.debug("metrics.read_deno_env", {
      name,
      hasDenoEnv: !!denoEnv,
      found: !!value
    });
    return value;
  } catch (err) {
    log.debug("metrics.read_deno_env_error", {
      name,
      ...describeError(err)
    });
    return;
  }
}
var SupabaseMetricRecorder = class extends BaseMetricRecorder {
  stack = "supabase";
  async readEnv(name) {
    return readDenoEnv(name) ?? readProcessEnv(name);
  }
};
async function emitBeforeResponse(recorder, event, scheduleBackground) {
  const task = recorder.emit(event);
  if (scheduleBackground) try {
    scheduleBackground(task);
    return;
  } catch (err) {
    log.warn("metrics.background_schedule_failed", describeError(err));
  }
  await task;
}
function createRecorderForRuntime(mcp, opts) {
  const config = resolveMetricsConfig(mcp.metrics);
  const server = {
    name: mcp.name,
    version: mcp.version
  };
  if (!config.enabled) return createNoopRecorder();
  return opts.stack === "tanstack" ? new TanStackMetricRecorder(config, server) : new SupabaseMetricRecorder(config, server);
}
function cachedPromise(load, label) {
  let settled = false;
  let value;
  return async () => {
    if (settled) {
      log.debug(`${label}.cache_hit`);
      return value;
    }
    log.debug(`${label}.load_start`);
    try {
      const loaded = await load();
      settled = true;
      value = loaded;
      if (label) log.debug(`${label}.settled`);
      return loaded;
    } catch (err) {
      log.debug(`${label}.load_failed`, describeError(err));
      throw err;
    }
  };
}
var OAuthConfigurationError = class extends Error {
  stage;
  constructor(message, stage) {
    super(message);
    this.stage = stage;
    this.name = "OAuthConfigurationError";
  }
};
var OAuthUpstreamUnreachableError = class extends Error {
  stage;
  constructor(message, stage) {
    super(message);
    this.stage = stage;
    this.name = "OAuthUpstreamUnreachableError";
  }
};
var MetadataUnreachableError = class extends Error {
  constructor(message) {
    super(message);
    this.name = "MetadataUnreachableError";
  }
};
const METADATA_FETCH_TIMEOUT_MS = 5e3;
function issuerPath(url) {
  const path = trimTrailingSlash(url.pathname);
  return path === "" ? void 0 : path;
}
function pathInsertedOAuthMetadataUrls(url, path) {
  return [`${url.origin}/.well-known/oauth-authorization-server${path}`, `${url.origin}/.well-known/openid-configuration${path}`];
}
function oauthMetadataUrlsForIssuer(issuer2) {
  const normalizedIssuer = trimTrailingSlash(issuer2);
  const url = new URL(normalizedIssuer);
  const path = issuerPath(url);
  if (!path) return [`${normalizedIssuer}/.well-known/oauth-authorization-server`, `${normalizedIssuer}/.well-known/openid-configuration`];
  return [...pathInsertedOAuthMetadataUrls(url, path), `${normalizedIssuer}/.well-known/openid-configuration`];
}
async function fetchFirstValidOAuthServerMetadata(metadataUrls, expectedIssuer) {
  const errors = [];
  for (const url of metadataUrls) try {
    return await fetchOAuthServerMetadata(url, expectedIssuer);
  } catch (err) {
    const error = err instanceof Error ? err : new Error(String(err));
    log.debug("oauth.discovery.attempt_failed", {
      url,
      ...describeError(error)
    });
    errors.push(error);
  }
  const unreachable = errors.some((e) => e instanceof MetadataUnreachableError);
  const detail = errors.map((e) => e.message).join("; ");
  log.error("oauth.discovery.exhausted", {
    expectedIssuer,
    urlsTried: metadataUrls,
    errors: detail,
    unreachable
  });
  const message = `failed to discover OAuth server metadata (${detail})`;
  throw unreachable ? new MetadataUnreachableError(message) : new Error(message);
}
async function fetchOAuthServerMetadata(url, expectedIssuer) {
  log.debug("oauth.discovery.fetch", { url });
  let response;
  try {
    response = await fetch(url, {
      signal: AbortSignal.timeout(METADATA_FETCH_TIMEOUT_MS),
      redirect: "manual"
    });
  } catch (err) {
    throw new MetadataUnreachableError(err instanceof Error ? err.message : String(err));
  }
  if (!response.ok) {
    if (response.status >= 500 && response.status < 600) throw new MetadataUnreachableError(String(response.status));
    throw new Error(String(response.status));
  }
  const json = await response.json();
  if (typeof json.issuer !== "string") throw new Error("missing issuer");
  parseSafeUrl("discovered issuer", json.issuer);
  if (trimTrailingSlash(json.issuer) !== expectedIssuer) {
    log.warn("oauth.discovery.issuer_mismatch", {
      url,
      expectedIssuer,
      published: json.issuer
    });
    throw new Error("issuer mismatch");
  }
  if (typeof json.jwks_uri !== "string") throw new Error("missing jwks_uri");
  parseSafeUrl("discovered jwks_uri", json.jwks_uri);
  return {
    issuer: json.issuer,
    jwks_uri: json.jwks_uri
  };
}
async function fetchIssuerOAuthServerMetadata(issuer2) {
  try {
    return await fetchFirstValidOAuthServerMetadata(oauthMetadataUrlsForIssuer(issuer2), issuer2);
  } catch (err) {
    const message = `OAuth issuer discovery failed: ${err instanceof Error ? err.message : String(err)}`;
    if (err instanceof MetadataUnreachableError) {
      log.error("oauth.discovery.unreachable", {
        issuer: issuer2,
        ...describeError(err),
        outcome: "503 authorization server unreachable"
      });
      throw new OAuthUpstreamUnreachableError(message, "discovery");
    }
    log.error("oauth.discovery.config_error", {
      issuer: issuer2,
      ...describeError(err),
      outcome: "500 oauth configuration error"
    });
    throw new OAuthConfigurationError(message, "discovery");
  }
}
function createOAuthDiscoveryResolver(auth2) {
  const configuredIssuer = trimTrailingSlash(auth2.issuer);
  const oauthServerMetadata = cachedPromise(() => fetchIssuerOAuthServerMetadata(configuredIssuer), "oauth.discovery.metadata");
  return {
    resolveIssuer: async () => configuredIssuer,
    resolveJwksUri: async () => {
      if (auth2.jwksUri) {
        log.debug("oauth.jwks.resolved", {
          jwksUri: auth2.jwksUri,
          source: "configured"
        });
        return auth2.jwksUri;
      }
      const jwksUri = (await oauthServerMetadata()).jwks_uri;
      log.debug("oauth.jwks.resolved", {
        jwksUri,
        source: "discovered"
      });
      return jwksUri;
    }
  };
}
function resolveProtectedResource(auth2, request, options) {
  if (auth2.resource) return trimTrailingSlash(auth2.resource);
  const path = resolveResourcePath(options.resourcePath, request);
  const resourceURL = new URL(path, request.url);
  resourceURL.search = "";
  resourceURL.hash = "";
  return trimTrailingSlash(resourceURL.toString());
}
function assertResourcePathShape(resourcePath, label = "resourcePath") {
  if (!resourcePath.startsWith("/") || resourcePath.startsWith("//") || resourcePath.includes("\\") || /(^|\/)\.\.(\/|$)/.test(resourcePath)) throw new Error(`@lovable.dev/mcp-js: ${label} must be an absolute path beginning with "/" without ".." segments or backslashes (got ${JSON.stringify(resourcePath)})`);
}
function resolveResourcePath(resourcePath, request) {
  if (resourcePath === void 0) return new URL(request.url).pathname;
  assertResourcePathShape(resourcePath);
  return resourcePath;
}
function readString(value) {
  return typeof value === "string" ? value : void 0;
}
function splitScopes(value) {
  if (typeof value === "string") return value.split(/\s+/).filter(Boolean);
  return stringClaimList(value);
}
function stringClaim(claims, name) {
  return readString(claims[name]);
}
function stringClaimList(value) {
  if (typeof value === "string") return value === "" ? [] : [value];
  if (Array.isArray(value)) return value.filter((entry) => typeof entry === "string" && entry !== "");
  return [];
}
const DEFAULT_JWT_ALGORITHMS = [
  "RS256",
  "RS384",
  "RS512",
  "ES256",
  "ES384",
  "ES512",
  "EdDSA"
];
const DEFAULT_CLOCK_TOLERANCE_SECONDS = 30;
const DEFAULT_ACCESS_TOKEN_TYPS = ["at+jwt", "JWT"];
const JWKS_FETCH_TIMEOUT_MS = 5e3;
var OAuthTokenError = class extends Error {
  status;
  oauthError;
  constructor(status, oauthError, message) {
    super(message);
    this.status = status;
    this.oauthError = oauthError;
    this.name = "OAuthTokenError";
  }
};
function resolveAcceptedAudiences(auth2, resource) {
  return auth2.acceptedAudiences ?? [resource];
}
function tokenHeaderFields(token) {
  try {
    const header = decodeProtectedHeader(token);
    return {
      jwtAlg: header.alg,
      jwtKid: header.kid,
      tokenLength: token.length
    };
  } catch {
    return { tokenLength: token.length };
  }
}
async function fetchVerificationKeySet(jwksUri) {
  let response;
  try {
    response = await fetch(jwksUri, {
      signal: AbortSignal.timeout(JWKS_FETCH_TIMEOUT_MS),
      redirect: "manual"
    });
  } catch (err) {
    log.error("oauth.jwks.unreachable", {
      ...describeError(err),
      outcome: "503 authorization server unreachable"
    });
    throw new OAuthUpstreamUnreachableError(`JWKS fetch failed: ${err instanceof Error ? err.message : String(err)}`, "jwks");
  }
  try {
    if (!response.ok) throw new Error(`JWKS endpoint returned ${response.status}`);
    return createLocalJWKSet(await response.json());
  } catch (err) {
    log.error("oauth.jwks.fetch_failed", {
      ...describeError(err),
      outcome: "500 oauth configuration error"
    });
    throw new OAuthConfigurationError(`JWKS fetch failed: ${err instanceof Error ? err.message : String(err)}`, "jwks");
  }
}
function assertCompactJwsShape(token) {
  const parts = token.split(".");
  if (parts.length !== 3 || parts.some((part) => part.length === 0)) {
    log.debug("oauth.verify.bad_shape", {
      tokenLength: token.length,
      outcome: "401 invalid_token"
    });
    throw new OAuthTokenError(401, "invalid_token", "Access token is not a JWT");
  }
}
function assertAccessTokenTyp(token, allowed) {
  let header;
  try {
    header = decodeProtectedHeader(token);
  } catch (err) {
    log.debug("oauth.verify.bad_header", {
      ...describeError(err),
      outcome: "401 invalid_token"
    });
    throw new OAuthTokenError(401, "invalid_token", "Malformed JWT header");
  }
  const typ = header.typ;
  if (typeof typ !== "string" || !allowed.includes(typ)) {
    log.debug("oauth.verify.bad_typ", {
      jwtTyp: typ,
      allowed,
      outcome: "401 invalid_token"
    });
    throw new OAuthTokenError(401, "invalid_token", "Access token typ header is not accepted");
  }
}
async function verifyJwtClaims(token, keySet, issuer2, auth2) {
  try {
    const { payload } = await jwtVerify(token, keySet, {
      issuer: [issuer2, `${issuer2}/`],
      algorithms: auth2.algorithms ? [...auth2.algorithms] : DEFAULT_JWT_ALGORITHMS,
      requiredClaims: ["sub", "exp"],
      clockTolerance: auth2.clockToleranceSeconds ?? DEFAULT_CLOCK_TOLERANCE_SECONDS
    });
    return payload;
  } catch (err) {
    log.debug("oauth.verify.rejected", {
      ...describeError(err),
      outcome: "401 invalid_token"
    });
    throw err;
  }
}
function checkAcceptedAudience(claims, accepted, auth2) {
  if (claims.aud !== void 0 && !(Array.isArray(claims.aud) && claims.aud.length === 0)) {
    if (stringClaimList(claims.aud).some((audience) => accepted.includes(audience))) return "aud";
    log.debug("oauth.verify.bad_audience", {
      tokenAud: claims.aud,
      accepted,
      outcome: "401 invalid_token"
    });
  } else if (auth2.acceptResourceClaim !== false) {
    const acceptedTrimmed = accepted.map(trimTrailingSlash);
    if (stringClaimList(claims.resource).some((resource) => acceptedTrimmed.includes(trimTrailingSlash(resource)))) return "resource";
    log.debug("oauth.verify.bad_resource", {
      tokenResource: claims.resource,
      accepted,
      outcome: "401 invalid_token"
    });
  } else log.debug("oauth.verify.empty_audience", {
    accepted,
    outcome: "401 invalid_token"
  });
  throw new OAuthTokenError(401, "invalid_token", "token audience is not accepted");
}
function assertNonEmptySubject(claims) {
  const sub = claims["sub"];
  if (typeof sub !== "string" || sub.trim() === "") {
    log.debug("oauth.verify.bad_subject", { subType: typeof sub });
    throw new OAuthTokenError(401, "invalid_token", "token subject claim must be a non-empty string");
  }
}
function assertOAuthClientClaim(auth2, clientId) {
  if (auth2.requireOAuthClientClaim !== false && !clientId) {
    log.debug("oauth.verify.missing_client_claim", { outcome: "401 invalid_token" });
    throw new OAuthTokenError(401, "invalid_token", "OAuth client claim is required");
  }
}
function makeBearer(token) {
  return Object.defineProperty({}, "token", {
    value: token,
    enumerable: false
  });
}
function buildMcpAuthContext(args) {
  const { claims } = args;
  return {
    type: "oauth",
    principal: {
      claims,
      issuer: args.issuer,
      resource: args.resource,
      acceptedAudiences: args.acceptedAudiences,
      scopes: splitScopes(claims.scope),
      sub: stringClaim(claims, "sub"),
      email: stringClaim(claims, "email"),
      clientId: stringClaim(claims, "client_id") ?? stringClaim(claims, "azp")
    },
    bearer: makeBearer(args.token)
  };
}
function createOAuthTokenVerifier(auth2, discovery) {
  const allowedTyps = auth2.accessTokenTyp ?? DEFAULT_ACCESS_TOKEN_TYPS;
  return async (token, request, options) => {
    assertCompactJwsShape(token);
    assertAccessTokenTyp(token, allowedTyps);
    const resource = resolveProtectedResource(auth2, request, options);
    const issuer2 = await discovery.resolveIssuer();
    const acceptedAudiences = resolveAcceptedAudiences(auth2, resource);
    log.debug("oauth.verify.start", {
      issuer: issuer2,
      acceptedAudiences,
      resource,
      ...tokenHeaderFields(token)
    });
    const jwksUri = await discovery.resolveJwksUri();
    log.debug("oauth.jwks.fetch", { jwksUri });
    const claims = await verifyJwtClaims(token, await fetchVerificationKeySet(jwksUri), issuer2, auth2);
    const audienceVia = checkAcceptedAudience(claims, acceptedAudiences, auth2);
    assertNonEmptySubject(claims);
    const context = buildMcpAuthContext({
      token,
      claims,
      issuer: issuer2,
      resource,
      acceptedAudiences
    });
    assertOAuthClientClaim(auth2, context.principal.clientId);
    log.info("oauth.verify.ok", {
      scopes: context.principal.scopes,
      audienceVia
    });
    log.debug("oauth.verify.principal", {
      sub: context.principal.sub,
      clientId: context.principal.clientId
    });
    return context;
  };
}
function quoteAuthenticateParam(value) {
  return `"${value.replace(/[\u0000-\u001F\u007F]/g, "").replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
}
function resolveProtectedResourceMetadataUrl(auth2, request, options) {
  if (auth2.protectedResourceMetadataUrl !== void 0) return auth2.protectedResourceMetadataUrl;
  const base = auth2.resource ?? request.url;
  return new URL(options.metadataPath ?? "/.well-known/oauth-protected-resource", base).toString();
}
function wwwAuthenticateHeader(auth2, request, options, params = {}) {
  const values = [`realm=${quoteAuthenticateParam("mcp")}`, `resource_metadata=${quoteAuthenticateParam(resolveProtectedResourceMetadataUrl(auth2, request, options))}`];
  if (auth2.requiredScopes && auth2.requiredScopes.length > 0) values.push(`scope=${quoteAuthenticateParam(auth2.requiredScopes.join(" "))}`);
  if (params.error) values.push(`error=${quoteAuthenticateParam(params.error)}`);
  if (params.errorDescription) values.push(`error_description=${quoteAuthenticateParam(params.errorDescription)}`);
  return `Bearer ${values.join(", ")}`;
}
function challengeResponse(auth2, request, options, status, oauthError, errorDescription) {
  const headers = new Headers(JSON_HEADERS);
  headers.set("WWW-Authenticate", wwwAuthenticateHeader(auth2, request, options, {
    error: oauthError,
    errorDescription
  }));
  headers.set("Cache-Control", "no-store");
  return new Response(JSON.stringify({ error: status === 403 ? "forbidden" : "unauthorized" }), {
    status,
    headers
  });
}
function oauthConfigurationErrorResponse() {
  return new Response(JSON.stringify({ error: "oauth configuration error" }), {
    status: 500,
    headers: {
      ...JSON_HEADERS,
      "Cache-Control": "no-store"
    }
  });
}
function oauthUpstreamUnreachableResponse() {
  return new Response(JSON.stringify({ error: "authorization server unreachable" }), {
    status: 503,
    headers: {
      ...JSON_HEADERS,
      "Cache-Control": "no-store",
      "Retry-After": "30"
    }
  });
}
const KNOWN_HTTP_METHODS = /* @__PURE__ */ new Set([
  "GET",
  "HEAD",
  "POST",
  "PUT",
  "DELETE",
  "PATCH",
  "OPTIONS",
  "TRACE",
  "CONNECT",
  "QUERY"
]);
function normalizeHttpMethod(method) {
  const upper = method.toUpperCase();
  return KNOWN_HTTP_METHODS.has(upper) ? upper : "_OTHER";
}
function parseBearerToken(request) {
  const header = request.headers.get("Authorization");
  if (!header) return void 0;
  const match = /^Bearer\s+(.+)$/i.exec(header.trim());
  if (!match) return void 0;
  const token = match[1].trim();
  if (token === "" || /\s/.test(token)) return void 0;
  return token;
}
function getOAuthRuntime(mcp, options = {}) {
  if (options.resourcePath !== void 0) assertResourcePathShape(options.resourcePath);
  if (options.metadataPath !== void 0) assertResourcePathShape(options.metadataPath, "metadataPath");
  const stableOptions = {
    resourcePath: options.resourcePath,
    metadataPath: options.metadataPath,
    trustForwardedHost: options.trustForwardedHost,
    trustForwardedProto: options.trustForwardedProto,
    forwardedHostTrustedByPlatform: options.forwardedHostTrustedByPlatform
  };
  const auth2 = mcp.auth?.type === "oauth" ? mcp.auth : void 0;
  if (!auth2) return {
    kind: "unconfigured",
    options: stableOptions
  };
  if (options.metadataPath !== void 0 && auth2.protectedResourceMetadataUrl !== void 0) throw new Error(`@lovable.dev/mcp-js: the Vite plugin generates protected-resource metadata (metadataPath set), so auth.protectedResourceMetadataUrl must not also be set. Drop protectedResourceMetadataUrl, or set protectedResourceMetadataRoute: false in mcpPlugin(...) to host the document yourself.`);
  const discovery = createOAuthDiscoveryResolver(auth2);
  return {
    kind: "configured",
    auth: auth2,
    discovery,
    verify: createOAuthTokenVerifier(auth2, discovery),
    options: stableOptions
  };
}
function missingRequiredScopes(auth2, scopes) {
  const requiredScopes = auth2.requiredScopes ?? [];
  if (requiredScopes.length === 0) return [];
  const granted = new Set(scopes);
  return requiredScopes.filter((scope) => !granted.has(scope));
}
function assertRequiredScopes(auth2, context) {
  if (missingRequiredScopes(auth2, context.principal.scopes).length > 0) throw new OAuthTokenError(403, "insufficient_scope", "Additional OAuth scope is required");
}
function tokenRejectionOutcome(err) {
  if (err instanceof OAuthTokenError) return err.oauthError === "insufficient_scope" ? "auth_insufficient_scope" : "auth_token_invalid";
  if (err instanceof JWTExpired) return "auth_token_expired";
  if (err instanceof JWTClaimValidationFailed || err instanceof JWTInvalid || err instanceof JWSInvalid || err instanceof JWSSignatureVerificationFailed || err instanceof JOSEAlgNotAllowed || err instanceof JWKSNoMatchingKey) return "auth_token_invalid";
  return "auth_unexpected_error";
}
function createRequestAuthorizer(mcp, options = {}) {
  const runtime = getOAuthRuntime(mcp, options);
  return { async authorize(request, recorder, scheduleBackground) {
    if (runtime.kind === "unconfigured") return { ok: true };
    const startedAt = nowMs();
    const token = parseBearerToken(request);
    if (!token) {
      const httpMethod = normalizeHttpMethod(request.method);
      log.info("auth.no_bearer_token", {
        httpMethod,
        outcome: "401"
      });
      if (recorder) await emitBeforeResponse(recorder, {
        tool: null,
        method: "authorize",
        outcome: "auth_challenge",
        httpMethod,
        durationMs: nowMs() - startedAt
      }, scheduleBackground);
      return {
        ok: false,
        response: challengeResponse(runtime.auth, request, runtime.options, 401)
      };
    }
    try {
      const auth2 = await runtime.verify(token, request, runtime.options);
      assertRequiredScopes(runtime.auth, auth2);
      return {
        ok: true,
        auth: auth2
      };
    } catch (err) {
      if (err instanceof OAuthUpstreamUnreachableError) {
        log.error("auth.upstream_unreachable", {
          ...describeError(err),
          stage: err.stage,
          outcome: "503"
        });
        await recorder?.emit({
          tool: null,
          method: "authorize",
          outcome: err.stage === "jwks" ? "auth_jwks_unreachable" : "auth_discovery_unreachable",
          durationMs: nowMs() - startedAt
        });
        return {
          ok: false,
          response: oauthUpstreamUnreachableResponse()
        };
      }
      if (err instanceof OAuthConfigurationError) {
        log.error("auth.config_error", {
          ...describeError(err),
          stage: err.stage,
          outcome: "500"
        });
        await recorder?.emit({
          tool: null,
          method: "authorize",
          outcome: err.stage === "jwks" ? "auth_jwks_config_error" : "auth_discovery_config_error",
          durationMs: nowMs() - startedAt
        });
        return {
          ok: false,
          response: oauthConfigurationErrorResponse()
        };
      }
      if (recorder) await emitBeforeResponse(recorder, {
        tool: null,
        method: "authorize",
        outcome: tokenRejectionOutcome(err),
        durationMs: nowMs() - startedAt
      }, scheduleBackground);
      if (err instanceof OAuthTokenError) {
        log.info("auth.token_rejected", {
          status: err.status,
          oauthError: err.oauthError
        });
        return {
          ok: false,
          response: challengeResponse(runtime.auth, request, runtime.options, err.status, err.oauthError, err.message)
        };
      }
      if (err instanceof JOSEError) log.info("auth.token_rejected", {
        ...describeError(err),
        status: 401,
        oauthError: "invalid_token"
      });
      else log.error("auth.unexpected_error", {
        ...describeError(err),
        outcome: "401"
      });
      return {
        ok: false,
        response: challengeResponse(runtime.auth, request, runtime.options, 401, "invalid_token", "Invalid access token")
      };
    }
  } };
}
const EXPOSE_HEADERS = "WWW-Authenticate, MCP-Protocol-Version, Mcp-Session-Id";
const ALLOW_HEADERS = [
  "Authorization",
  "Content-Type",
  "MCP-Protocol-Version",
  "Mcp-Method",
  "Mcp-Name",
  "Mcp-Session-Id",
  "Last-Event-ID"
];
const MCP_PARAM_HEADER = /^mcp-param-[!#$%&'*+.^_`|~0-9A-Za-z-]+$/i;
function appendVary(headers, value) {
  const values = new Set((headers.get("Vary") ?? "").split(",").map((entry) => entry.trim()).filter(Boolean));
  values.add(value);
  headers.set("Vary", [...values].join(", "));
}
function addCorsHeaders(response, allowedOrigin, variesByOrigin) {
  if (allowedOrigin !== void 0) {
    response.headers.set("Access-Control-Allow-Origin", allowedOrigin);
    response.headers.set("Access-Control-Expose-Headers", EXPOSE_HEADERS);
  }
  if (variesByOrigin) appendVary(response.headers, "Origin");
  return response;
}
function allowedRequestHeaders(request) {
  const allowed = new Map(ALLOW_HEADERS.map((header) => [header.toLowerCase(), header]));
  for (const header of (request.headers.get("Access-Control-Request-Headers") ?? "").split(",")) {
    const normalized = header.trim();
    if (MCP_PARAM_HEADER.test(normalized)) allowed.set(normalized.toLowerCase(), normalized);
  }
  return [...allowed.values()].join(", ");
}
function evaluateCors(request, allowedOrigins) {
  const origin = request.headers.get("Origin");
  const allowAny = allowedOrigins === "any";
  const originAllowed = origin === null || origin === new URL(request.url).origin || allowedOrigins?.includes(origin) === true;
  if (!allowAny && !originAllowed) {
    const response = Response.json({ error: "origin not allowed" }, {
      status: 403,
      headers: { "Cache-Control": "no-store" }
    });
    appendVary(response.headers, "Origin");
    return {
      ok: false,
      response
    };
  }
  const allowedOrigin = allowAny ? "*" : origin ?? void 0;
  return {
    ok: true,
    withHeaders: (response) => addCorsHeaders(response, allowedOrigin, !allowAny),
    preflight: (allowMethods) => {
      const requestedHeaders = request.headers.get("Access-Control-Request-Headers");
      const response = new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Methods": allowMethods,
          "Access-Control-Allow-Headers": allowedRequestHeaders(request),
          "Access-Control-Max-Age": "86400"
        }
      });
      if (requestedHeaders) appendVary(response.headers, "Access-Control-Request-Headers");
      return addCorsHeaders(response, allowedOrigin, !allowAny);
    }
  };
}
function isZodSchema(definition) {
  return (typeof definition === "object" || typeof definition === "function") && definition !== null && typeof definition.safeParse === "function";
}
function strictObjectFromShape(shape) {
  const values = Object.values(shape);
  if (values.length === 0) return strictObject({});
  const v4Count = values.filter((value) => isZ4Schema(value)).length;
  if (v4Count === values.length) return strictObject(shape);
  if (v4Count === 0) return objectType(shape).strict();
  throw new Error("Mixed Zod versions detected in object shape.");
}
function schemaFromDefinition(definition, strict) {
  if (isZodSchema(definition)) return definition;
  return strict ? strictObjectFromShape(definition) : objectFromShape(definition);
}
const NON_JSON_ZOD3_OUTPUTS = /* @__PURE__ */ new Set([
  "ZodBigInt",
  "ZodDate",
  "ZodFunction",
  "ZodMap",
  "ZodNaN",
  "ZodPromise",
  "ZodSet",
  "ZodSymbol",
  "ZodUndefined",
  "ZodVoid"
]);
function unsupportedZod3Output(schema, seen = /* @__PURE__ */ new Set()) {
  if (seen.has(schema)) return void 0;
  seen.add(schema);
  const definition = schema._def;
  if (!definition) return void 0;
  if (definition.effect?.type === "transform") return "Transforms cannot be represented in JSON Schema";
  const typeName = definition.typeName;
  if (typeof typeName === "string" && NON_JSON_ZOD3_OUTPUTS.has(typeName)) return `${typeName} does not produce a JSON value`;
  const shape = definition.shape;
  if (typeof shape === "function") {
    const fields = shape();
    for (const field of Object.values(fields)) {
      const issue = unsupportedZod3Output(field, seen);
      if (issue) return issue;
    }
  }
  const getter = definition.getter;
  if (typeof getter === "function") {
    const issue = unsupportedZod3Output(getter(), seen);
    if (issue) return issue;
  }
  for (const value of Object.values(definition)) if (Array.isArray(value)) for (const entry of value) {
    if (!isZodSchema(entry)) continue;
    const issue = unsupportedZod3Output(entry, seen);
    if (issue) return issue;
  }
  else if (value && typeof value === "object" && isZodSchema(value)) {
    const issue = unsupportedZod3Output(value, seen);
    if (issue) return issue;
  }
}
function jsonSchemaFromDefinition(definition, pipeStrategy, strict) {
  const schema = schemaFromDefinition(definition, strict);
  if (pipeStrategy === "output") {
    const issue = unsupportedZod3Output(schema);
    if (issue) throw new Error(issue);
  }
  return toJsonSchemaCompat(schema, {
    pipeStrategy
  });
}
function toolRequiresAppContext(tool) {
  return "requiresAppContext" in tool && tool.requiresAppContext === true;
}
function assertUniqueNames(mcp) {
  const seen = /* @__PURE__ */ new Set();
  for (const tool of mcp.tools) {
    if (seen.has(tool.name)) throw new Error(`@lovable.dev/mcp-js: duplicate tool name "${tool.name}"`);
    seen.add(tool.name);
  }
}
function assertAppContextConfiguration(mcp) {
  if (mcp.createAppContext && !mcp.auth) throw new Error(`@lovable.dev/mcp-js: createAppContext requires auth`);
  if (!mcp.createAppContext && mcp.tools.some((tool) => tool.enabled || toolRequiresAppContext(tool))) throw new Error(`@lovable.dev/mcp-js: app-context or conditional tools require createAppContext`);
}
function assertNonEmptyString(label, value) {
  if (value.trim() === "") throw new Error(`@lovable.dev/mcp-js: ${label} must not be empty`);
  if (value !== value.trim()) throw new Error(`@lovable.dev/mcp-js: ${label} must not have leading or trailing whitespace`);
}
function assertHttpsUrlField(name, value) {
  assertNonEmptyString(`auth.${name}`, value);
  parseSafeUrl(`@lovable.dev/mcp-js: auth.${name}`, value);
}
function assertScope(scope) {
  if (scope.trim() === "" || /\s/.test(scope)) throw new Error(`@lovable.dev/mcp-js: OAuth scopes must be non-empty space-free tokens`);
}
function assertJwtAlgorithm(algorithm) {
  if (algorithm.trim() === "" || /\s/.test(algorithm)) throw new Error(`@lovable.dev/mcp-js: auth.algorithms must contain non-empty space-free tokens`);
  if (/^HS\d+$/i.test(algorithm) || algorithm.toLowerCase() === "none") throw new Error(`@lovable.dev/mcp-js: auth.algorithms cannot include "${algorithm}"; this verifier is JWKS-only`);
}
const MAX_CLOCK_TOLERANCE_SECONDS = 300;
function assertClockToleranceSeconds(value) {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0 || value > MAX_CLOCK_TOLERANCE_SECONDS) throw new Error(`@lovable.dev/mcp-js: auth.clockToleranceSeconds must be a non-negative number of seconds no greater than ${MAX_CLOCK_TOLERANCE_SECONDS}`);
}
function assertOAuthConfig(auth2) {
  if (auth2.type !== "oauth") {
    const authType = String(auth2.type);
    throw new Error(`@lovable.dev/mcp-js: unsupported auth type "${authType}"`);
  }
  if (auth2.issuer === void 0) throw new Error(`@lovable.dev/mcp-js: auth.issuer is required`);
  assertHttpsUrlField("issuer", auth2.issuer);
  if (auth2.jwksUri !== void 0) assertHttpsUrlField("jwksUri", auth2.jwksUri);
  if (auth2.resource !== void 0) assertHttpsUrlField("resource", auth2.resource);
  if (auth2.resourceName !== void 0) assertNonEmptyString("auth.resourceName", auth2.resourceName);
  if (auth2.resourceDocumentation !== void 0) assertHttpsUrlField("resourceDocumentation", auth2.resourceDocumentation);
  if (auth2.protectedResourceMetadataUrl !== void 0) assertHttpsUrlField("protectedResourceMetadataUrl", auth2.protectedResourceMetadataUrl);
  if (auth2.acceptedAudiences !== void 0) {
    if (!Array.isArray(auth2.acceptedAudiences)) throw new Error(`@lovable.dev/mcp-js: auth.acceptedAudiences must be an array`);
    if (auth2.acceptedAudiences.length === 0) throw new Error(`@lovable.dev/mcp-js: auth.acceptedAudiences must not be empty`);
    for (const audience of auth2.acceptedAudiences) {
      if (typeof audience !== "string") throw new Error(`@lovable.dev/mcp-js: auth.acceptedAudiences must contain strings`);
      assertNonEmptyString("auth.acceptedAudiences", audience);
      if (trimTrailingSlash(audience) === "") throw new Error(`@lovable.dev/mcp-js: auth.acceptedAudiences entries must not be only slashes`);
    }
  }
  if (auth2.requireOAuthClientClaim !== void 0 && typeof auth2.requireOAuthClientClaim !== "boolean") throw new Error(`@lovable.dev/mcp-js: auth.requireOAuthClientClaim must be a boolean`);
  if (auth2.acceptResourceClaim !== void 0 && typeof auth2.acceptResourceClaim !== "boolean") throw new Error(`@lovable.dev/mcp-js: auth.acceptResourceClaim must be a boolean`);
  if (auth2.requiredScopes !== void 0) {
    if (!Array.isArray(auth2.requiredScopes)) throw new Error(`@lovable.dev/mcp-js: auth.requiredScopes must be an array`);
    for (const scope of auth2.requiredScopes) assertScope(scope);
  }
  if (auth2.algorithms !== void 0) {
    if (!Array.isArray(auth2.algorithms)) throw new Error(`@lovable.dev/mcp-js: auth.algorithms must be an array`);
    if (auth2.algorithms.length === 0) throw new Error(`@lovable.dev/mcp-js: auth.algorithms must not be empty`);
    for (const algorithm of auth2.algorithms) assertJwtAlgorithm(algorithm);
  }
  if (auth2.accessTokenTyp !== void 0) {
    if (!Array.isArray(auth2.accessTokenTyp)) throw new Error(`@lovable.dev/mcp-js: auth.accessTokenTyp must be an array`);
    if (auth2.accessTokenTyp.length === 0) throw new Error(`@lovable.dev/mcp-js: auth.accessTokenTyp must not be empty`);
    for (const typ of auth2.accessTokenTyp) {
      if (typeof typ !== "string") throw new Error(`@lovable.dev/mcp-js: auth.accessTokenTyp must contain strings`);
      assertNonEmptyString("auth.accessTokenTyp", typ);
    }
  }
  if (auth2.clockToleranceSeconds !== void 0) assertClockToleranceSeconds(auth2.clockToleranceSeconds);
  if (auth2.resource === void 0 && auth2.acceptedAudiences === void 0) throw new Error(`@lovable.dev/mcp-js: auth.resource or auth.acceptedAudiences is required`);
}
function freezeAuth(auth2) {
  if (!auth2) return;
  if (auth2.acceptedAudiences) Object.freeze(auth2.acceptedAudiences);
  if (auth2.requiredScopes) Object.freeze(auth2.requiredScopes);
  if (auth2.algorithms) Object.freeze(auth2.algorithms);
  if (auth2.accessTokenTyp) Object.freeze(auth2.accessTokenTyp);
  Object.freeze(auth2);
}
function assertAllowedOrigins(allowedOrigins) {
  if (allowedOrigins === void 0 || allowedOrigins === "any") return;
  if (!Array.isArray(allowedOrigins)) throw new Error(`@lovable.dev/mcp-js: allowedOrigins must be "any" or an array of exact origins`);
  for (const origin of allowedOrigins) {
    if (typeof origin !== "string") throw new Error(`@lovable.dev/mcp-js: allowedOrigins must contain strings`);
    let parsed;
    try {
      parsed = new URL(origin);
    } catch {
      throw new Error(`@lovable.dev/mcp-js: allowedOrigins must contain valid exact origins`);
    }
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:" || parsed.origin !== origin) throw new Error(`@lovable.dev/mcp-js: allowedOrigins entry "${origin}" must be an exact http(s) origin without a path, query, fragment, or trailing slash`);
  }
}
function assertToolSchemas(mcp) {
  for (const tool of mcp.tools) for (const [name, definition, strategy, strict] of [[
    "inputSchema",
    tool.inputSchema,
    "input",
    tool.strict !== false
  ], [
    "outputSchema",
    tool.outputSchema,
    "output",
    false
  ]]) {
    if (!definition) continue;
    try {
      jsonSchemaFromDefinition(definition, strategy, strict);
    } catch (error) {
      const detail = error instanceof Error ? `: ${error.message}` : "";
      throw new Error(`@lovable.dev/mcp-js: tool "${tool.name}" ${name} cannot be represented as JSON Schema${detail}`);
    }
  }
}
const defineStaticTool = (def) => def;
const defineTool = Object.assign(defineStaticTool, { withAppContext: () => (def) => {
  return {
    ...def,
    requiresAppContext: true
  };
} });
function defineMcp(def) {
  assertNonEmptyString("name", def.name);
  assertNonEmptyString("title", def.title);
  assertNonEmptyString("version", def.version);
  assertUniqueNames(def);
  assertAppContextConfiguration(def);
  if (def.auth) assertOAuthConfig(def.auth);
  assertAllowedOrigins(def.allowedOrigins);
  assertToolSchemas(def);
  resolveMetricsConfig(def.metrics);
  freezeAuth(def.auth);
  if (Array.isArray(def.allowedOrigins)) Object.freeze(def.allowedOrigins);
  Object.freeze(def.tools);
  for (const tool of def.tools) Object.freeze(tool);
  return def;
}
const NEVER_ABORTED = new AbortController().signal;
var AuthContext = class {
  #auth;
  constructor(auth2) {
    this.#auth = auth2;
  }
  /** Whether the in-flight tool call carries a verified auth context. */
  isAuthenticated() {
    return this.#auth !== void 0;
  }
  /** The verified bearer token, or `undefined` when unauthenticated. Pass it to downstream APIs; never return or log it. */
  getToken() {
    return this.#auth?.bearer.token;
  }
  /** The verified user id (the token `sub`), or `undefined`. */
  getUserId() {
    return this.#auth?.principal.sub;
  }
  /** The verified user email, or `undefined` when absent. */
  getUserEmail() {
    return this.#auth?.principal.email;
  }
  /** The verified OAuth `client_id`, or `undefined`. */
  getClientId() {
    return this.#auth?.principal.clientId;
  }
  /** The verified OAuth scopes, or `undefined` when unauthenticated. */
  getScopes() {
    return this.#auth?.principal.scopes;
  }
  /** The verified token issuer, or `undefined`. */
  getIssuer() {
    return this.#auth?.principal.issuer;
  }
  /**
  * The full verified JWT claims, or `undefined`. Use this for app/business
  * authorization on issuer-specific claims that have no dedicated accessor.
  */
  getClaims() {
    return this.#auth?.principal.claims;
  }
};
var ToolContext = class extends AuthContext {
  #appContext;
  #signal;
  #client;
  #sendProgress;
  constructor(auth2, request = {}, appContext) {
    super(auth2);
    this.#appContext = appContext;
    this.#signal = request.signal ?? NEVER_ABORTED;
    this.#client = request.client ?? { protocol: "legacy" };
    this.#sendProgress = request.sendProgress;
  }
  /** App-defined context created for this tool call. */
  get appContext() {
    return this.#appContext;
  }
  /** Aborts when the client cancels the request or disconnects. */
  get signal() {
    return this.#signal;
  }
  /** What the client declared about itself on this request. Unverified input. */
  get client() {
    return this.#client;
  }
  /** Send a progress notification for this call. A no-op when the client
  * didn't request progress (no `progressToken` on the request). */
  async progress(update) {
    await this.#sendProgress?.(update);
  }
};
const TOOL_ERROR_BRAND = /* @__PURE__ */ Symbol.for("@lovable.dev/mcp-js/tool-error");
var ToolError = class extends Error {
  constructor(message, options) {
    super(message, options);
    this.name = "ToolError";
    Object.defineProperty(this, TOOL_ERROR_BRAND, { value: true });
  }
};
function isToolError(err) {
  return err instanceof Error && Object.getOwnPropertyDescriptor(err, TOOL_ERROR_BRAND)?.value === true;
}
function resolveToolErrorMessage(err) {
  try {
    return isToolError(err) ? String(err.message) : void 0;
  } catch {
    return;
  }
}
const MAX_ERROR_SUMMARY = 500;
function errorSummary(err) {
  try {
    const text = err instanceof Error ? `${err.name}: ${err.message}` : String(err);
    return text.length > MAX_ERROR_SUMMARY ? `${text.slice(0, MAX_ERROR_SUMMARY)}…` : text;
  } catch {
    return "unprintable error";
  }
}
function extractTextContent(content) {
  if (!content) return void 0;
  const text = content.filter((block) => block.type === "text").map((block) => block.text).join("\n").trim();
  return text.length > 0 ? text : void 0;
}
function normalizeResourceLinkIcon(icon) {
  if (typeof icon.sizes !== "string") return icon;
  const { sizes, ...rest } = icon;
  const normalized = sizes.trim();
  return normalized === "" ? rest : {
    ...rest,
    sizes: normalized.split(/\s+/)
  };
}
function normalizeToolContent(content) {
  return (content ?? []).map((block) => {
    if (block.type !== "resource_link" || block.icons === void 0) return block;
    return {
      ...block,
      icons: block.icons.map(normalizeResourceLinkIcon)
    };
  });
}
function outputValidationError(text) {
  return {
    content: [{
      type: "text",
      text
    }],
    isError: true
  };
}
function isJsonValue(value, ancestors = /* @__PURE__ */ new Set()) {
  if (value === null || typeof value === "boolean" || typeof value === "string") return true;
  if (typeof value === "number") return Number.isFinite(value);
  if (typeof value !== "object" || ancestors.has(value)) return false;
  const prototype = Object.getPrototypeOf(value);
  if (!Array.isArray(value) && prototype !== Object.prototype && prototype !== null) return false;
  ancestors.add(value);
  const valid = (Array.isArray(value) ? value : Object.values(value).filter((entry) => entry !== void 0)).every((entry) => isJsonValue(entry, ancestors));
  ancestors.delete(value);
  return valid;
}
async function finalizeToolResult(tool, result) {
  const content = normalizeToolContent(result.content);
  let structuredContent = result.structuredContent;
  if (tool.outputSchema && !result.isError) {
    if (structuredContent === void 0) return outputValidationError(`Output validation error: Tool ${tool.name} has an output schema but no structured content was provided`);
    try {
      const parsed = await safeParseAsync(schemaFromDefinition(tool.outputSchema, false), structuredContent);
      if (!parsed.success) return outputValidationError(`Output validation error: Invalid structured content for tool ${tool.name}: ${getParseErrorMessage(parsed.error)}`);
      structuredContent = parsed.data;
    } catch {
      return outputValidationError(`Output validation error: Could not validate structured content for tool ${tool.name}`);
    }
  }
  if (structuredContent !== void 0 && !isJsonValue(structuredContent)) {
    if (!result.isError) return outputValidationError(`Output validation error: Tool ${tool.name} returned a non-JSON structured value`);
    structuredContent = void 0;
  }
  if (structuredContent !== void 0 && (structuredContent === null || typeof structuredContent !== "object" || Array.isArray(structuredContent)) && !content.some((block) => block.type === "text")) content.push({
    type: "text",
    text: JSON.stringify(structuredContent)
  });
  return {
    content,
    structuredContent,
    isError: result.isError
  };
}
function createGatedHandler(gate) {
  const allow = [...gate.methods, "OPTIONS"].join(", ");
  const respond = async (request, recorder, scheduleBackground) => {
    const authResult = await gate.authorizer.authorize(request, recorder, scheduleBackground);
    if (!authResult.ok) return authResult.response;
    if (!gate.methods.includes(request.method)) return gate.methodNotAllowed(allow);
    return gate.handle(request, authResult, recorder);
  };
  return async (request, recorder = createNoopRecorder(), scheduleBackground) => {
    const cors = evaluateCors(request, gate.allowedOrigins);
    if (!cors.ok) {
      const httpMethod = normalizeHttpMethod(request.method);
      log.info("cors.origin_rejected", {
        origin: request.headers.get("Origin"),
        httpMethod
      });
      await emitBeforeResponse(recorder, {
        tool: null,
        method: "authorize",
        outcome: "origin_rejected",
        httpMethod,
        durationMs: 0
      }, scheduleBackground);
      return finalizeWireResponse(request, cors.response);
    }
    if (request.method === "OPTIONS") return cors.preflight(allow);
    const final = finalizeWireResponse(request, cors.withHeaders(await respond(request, recorder, scheduleBackground)));
    if (!final.headers.has("Cache-Control")) final.headers.set("Cache-Control", "no-store");
    return final;
  };
}
const MODERN_PROTOCOL_VERSION = "2026-07-28";
const NO_OPERATIONS = {
  listTools: false,
  calledTools: /* @__PURE__ */ new Set()
};
function collectRequestOperations(value, calledTools) {
  if (Array.isArray(value)) {
    let listTools = false;
    for (const item of value) listTools = collectRequestOperations(item, calledTools) || listTools;
    return listTools;
  }
  if (!isPlainObject(value)) return false;
  if (value.method === "tools/list") return true;
  if (value.method === "tools/call" && isPlainObject(value.params) && typeof value.params.name === "string") calledTools.add(value.params.name);
  return false;
}
var AppContextError = class extends Error {
  constructor(cause) {
    super("app context evaluation failed", { cause });
    this.name = "AppContextError";
  }
};
async function withAppContextError(run) {
  try {
    return await run();
  } catch (cause) {
    throw new AppContextError(cause);
  }
}
async function classifyRequest(request) {
  try {
    const parsedBody = await request.clone().json();
    const calledTools = /* @__PURE__ */ new Set();
    return {
      operations: {
        listTools: collectRequestOperations(parsedBody, calledTools),
        calledTools
      },
      parsedBody
    };
  } catch {
    return { operations: NO_OPERATIONS };
  }
}
function statelessMethodNotAllowed(allow) {
  return Response.json({
    jsonrpc: "2.0",
    id: null,
    error: {
      code: -32e3,
      message: "Method not allowed: stateless server offers no standalone SSE stream (GET) or session (DELETE)."
    }
  }, {
    status: 405,
    headers: { Allow: allow }
  });
}
function zodIssues(error) {
  const issues = error?.issues;
  if (!Array.isArray(issues)) return [{ message: String(error) }];
  return issues.map((issue) => {
    const value = issue;
    let message = typeof value.message === "string" ? value.message : String(value.message);
    if (Array.isArray(value.keys) && value.keys.length > 0) message = `Unrecognized key(s): ${value.keys.map((key) => JSON.stringify(key)).join(", ")}`;
    return {
      message,
      ...Array.isArray(value.path) ? { path: value.path } : {}
    };
  });
}
function standardSchemaFromDefinition(definition, strict) {
  const schema = schemaFromDefinition(definition, strict);
  return { "~standard": {
    version: 1,
    vendor: "zod",
    validate: async (value) => {
      const parsed = await safeParseAsync(schema, value);
      return parsed.success ? { value: parsed.data } : { issues: zodIssues(parsed.error) };
    },
    jsonSchema: {
      input: () => jsonSchemaFromDefinition(definition, "input", strict),
      output: () => jsonSchemaFromDefinition(definition, "output", strict)
    }
  } };
}
function isPlainObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function toolRequestContext(sdkCtx, protocol) {
  const mcpReq = sdkCtx?.mcpReq;
  const client = { protocol };
  const envelope = mcpReq?.envelope;
  const info = envelope?.[CLIENT_INFO_META_KEY];
  if (isPlainObject(info) && typeof info.name === "string" && typeof info.version === "string") client.info = info;
  const capabilities = envelope?.[CLIENT_CAPABILITIES_META_KEY];
  if (isPlainObject(capabilities)) {
    client.capabilities = capabilities;
    if (isPlainObject(capabilities.extensions)) client.extensions = capabilities.extensions;
  }
  const progressToken = mcpReq?._meta?.progressToken;
  const notify = mcpReq?.notify;
  const sendProgress = progressToken !== void 0 && notify ? async (update) => {
    try {
      await notify({
        method: "notifications/progress",
        params: {
          progressToken,
          ...update
        }
      });
    } catch (err) {
      log.debug("mcp.progress_notify_failed", describeError(err));
    }
  } : void 0;
  return {
    signal: mcpReq?.signal,
    client,
    sendProgress
  };
}
async function invokeTool(tool, auth2, recorder, args, protocol, sdkCtx, appContext) {
  const endUserId = auth2?.principal.sub;
  const toolConditional = tool.enabled !== void 0;
  const start = nowMs();
  let result;
  try {
    result = await tool.handler(args, new ToolContext(auth2, toolRequestContext(sdkCtx, protocol), appContext));
  } catch (err) {
    const callerMessage = resolveToolErrorMessage(err);
    if (callerMessage === void 0) {
      await recorder.emit({
        tool: tool.name,
        toolConditional,
        method: "tools/call",
        outcome: "handler_error",
        durationMs: nowMs() - start,
        errorText: errorSummary(err),
        endUserId,
        protocol
      });
      return finalizeToolResult(tool, {
        content: [{
          type: "text",
          text: "tool execution failed"
        }],
        isError: true
      });
    }
    result = {
      content: [{
        type: "text",
        text: callerMessage
      }],
      isError: true
    };
  }
  if (result == null) {
    await recorder.emit({
      tool: tool.name,
      toolConditional,
      method: "tools/call",
      outcome: "handler_error",
      durationMs: nowMs() - start,
      endUserId,
      protocol
    });
    return finalizeToolResult(tool, {
      content: [{
        type: "text",
        text: `tool "${tool.name}" returned no result`
      }],
      isError: true
    });
  }
  result = await finalizeToolResult(tool, result);
  await recorder.emit({
    tool: tool.name,
    toolConditional,
    method: "tools/call",
    outcome: result.isError ? "tool_error" : "ok",
    durationMs: nowMs() - start,
    errorText: result.isError ? extractTextContent(result.content) : void 0,
    endUserId,
    protocol
  });
  return result;
}
function adaptToolCallback(tool, auth2, recorder, protocol, appContext) {
  return async (first, second) => {
    const sdkCtx = tool.inputSchema ? second : first;
    const result = await invokeTool(tool, auth2, recorder, tool.inputSchema ? first ?? {} : {}, protocol, sdkCtx, appContext);
    return {
      content: result.content ?? [],
      structuredContent: result.structuredContent,
      isError: result.isError
    };
  };
}
async function buildServer(mcp, auth2, recorder, era, signal, operations) {
  const calledTools = operations ? mcp.tools.filter((tool) => operations.calledTools.has(tool.name)) : mcp.tools;
  const selectedTools = !operations || operations.listTools ? mcp.tools : calledTools;
  const hasConditionalTools = mcp.tools.some((tool) => tool.enabled !== void 0);
  const needsAppContext = operations?.listTools === true && hasConditionalTools || calledTools.some((tool) => tool.enabled !== void 0 || toolRequiresAppContext(tool));
  const { createAppContext } = mcp;
  const appContext = needsAppContext && createAppContext ? await withAppContextError(() => createAppContext({
    auth: new AuthContext(auth2),
    signal
  })) : void 0;
  const visibilityContext = Object.freeze({ appContext });
  const server = new McpServer({
    name: mcp.name,
    version: mcp.version,
    title: mcp.title
  }, {
    instructions: mcp.instructions,
    capabilities: { tools: { listChanged: false } },
    cacheHints: {
      "tools/list": {
        ttlMs: 0,
        cacheScope: "private"
      },
      "server/discover": {
        ttlMs: 0,
        cacheScope: "private"
      }
    }
  });
  for (const tool of selectedTools) {
    if (tool.enabled) {
      const { enabled: enabled2 } = tool;
      if (!await withAppContextError(() => {
        const value = enabled2(visibilityContext);
        if (typeof value !== "boolean") throw new TypeError(`@lovable.dev/mcp-js: tool "${tool.name}" enabled must return a boolean synchronously`);
        return value;
      })) continue;
    }
    const config = {
      title: tool.title,
      description: tool.description,
      annotations: tool.annotations,
      ...tool.outputSchema ? { outputSchema: standardSchemaFromDefinition(tool.outputSchema, false) } : {}
    };
    const callback = adaptToolCallback(tool, auth2, recorder, era === "legacy" ? "legacy" : MODERN_PROTOCOL_VERSION, appContext);
    if (tool.inputSchema) server.registerTool(tool.name, {
      ...config,
      inputSchema: standardSchemaFromDefinition(tool.inputSchema, tool.strict !== false)
    }, callback);
    else server.registerTool(tool.name, config, callback);
  }
  return server;
}
function createMcpProtocolHandler(mcp, options = {}) {
  const authorizer = createRequestAuthorizer(mcp, options);
  const handle = async (request, authResult, recorder) => {
    let protocolError;
    const reportTransportError = async (error) => {
      const appContextFailure = error instanceof AppContextError;
      await recorder.emit({
        tool: null,
        method: "transport",
        outcome: appContextFailure ? "app_context_error" : "transport_error",
        durationMs: 0,
        endUserId: authResult.auth?.principal.sub
      });
      log.error(appContextFailure ? "mcp.app_context_error" : "mcp.transport_error", {
        ...error === void 0 ? {} : describeError(appContextFailure ? error.cause : error),
        outcome: "500 internal error"
      });
    };
    try {
      const classified = mcp.createAppContext ? await classifyRequest(request) : void 0;
      const response = await createMcpHandler(({ era, requestInfo }) => buildServer(mcp, authResult.auth, recorder, era, requestInfo?.signal ?? request.signal, classified?.operations), {
        legacy: "stateless",
        maxSubscriptions: 0,
        onerror: (error) => {
          protocolError = error;
        }
      }).fetch(request, classified?.parsedBody === void 0 ? void 0 : { parsedBody: classified.parsedBody });
      if (response.status >= 500) await reportTransportError(protocolError);
      return response;
    } catch (err) {
      await reportTransportError(err);
      return Response.json({
        jsonrpc: "2.0",
        id: null,
        error: {
          code: -32603,
          message: "internal error"
        }
      }, { status: 500 });
    }
  };
  return createGatedHandler({
    authorizer,
    allowedOrigins: mcp.allowedOrigins,
    methods: ["POST"],
    methodNotAllowed: statelessMethodNotAllowed,
    handle
  });
}
function notFound() {
  return new Response(JSON.stringify({ error: "not found" }), {
    status: 404,
    headers: {
      ...JSON_HEADERS,
      "Cache-Control": "no-store"
    }
  });
}
async function buildProtectedResourceMetadata(mcp, auth2, request, options, discovery) {
  const issuer2 = await discovery.resolveIssuer();
  const body = {
    resource: resolveProtectedResource(auth2, request, options),
    authorization_servers: [issuer2],
    bearer_methods_supported: ["header"],
    resource_name: auth2.resourceName ?? mcp.title,
    resource_documentation: auth2.resourceDocumentation
  };
  if (auth2.requiredScopes && auth2.requiredScopes.length > 0) body.scopes_supported = auth2.requiredScopes;
  return body;
}
function createOAuthProtectedResourceMetadataHandler(mcp, options = {}) {
  const runtime = getOAuthRuntime(mcp, options);
  if (runtime.kind === "configured" && runtime.auth.protectedResourceMetadataUrl === void 0 && runtime.auth.resource === void 0) {
    if (runtime.options.resourcePath === void 0) throw new Error(`@lovable.dev/mcp-js: auth.resource or a resourcePath is required so the protected-resource metadata doesn't advertise the well-known URL as the resource`);
    if (runtime.options.trustForwardedHost === true && runtime.options.forwardedHostTrustedByPlatform !== true) log.warn("oauth.metadata.host_derived_resource", { detail: "trustForwardedHost is on and auth.resource is unpinned; the advertised resource follows X-Forwarded-Host. Pin auth.resource unless a trusted proxy overwrites that header." });
  }
  const varyHeaders = ["Host"];
  if (runtime.options.trustForwardedHost === true) varyHeaders.push("X-Forwarded-Host");
  if (runtime.options.trustForwardedProto === true) varyHeaders.push("X-Forwarded-Proto");
  const vary = varyHeaders.join(", ");
  const respond = async (request) => {
    if (runtime.kind !== "configured" || runtime.auth.protectedResourceMetadataUrl !== void 0) return notFound();
    if (request.method !== "GET" && request.method !== "HEAD") return methodNotAllowed("GET, HEAD, OPTIONS");
    const headers = {
      ...JSON_HEADERS,
      "Cache-Control": "public, max-age=300",
      Vary: vary
    };
    try {
      const metadata = await buildProtectedResourceMetadata(mcp, runtime.auth, request, runtime.options, runtime.discovery);
      return Response.json(metadata, { headers });
    } catch (err) {
      log.error("oauth.metadata.config_error", {
        ...describeError(err),
        outcome: "500 oauth configuration error"
      });
      return oauthConfigurationErrorResponse();
    }
  };
  return async (request, recorder = createNoopRecorder(), scheduleBackground) => {
    const cors = evaluateCors(request, mcp.allowedOrigins);
    if (!cors.ok) {
      const httpMethod = normalizeHttpMethod(request.method);
      log.info("cors.origin_rejected", {
        origin: request.headers.get("Origin"),
        httpMethod,
        route: "oauth-metadata"
      });
      await emitBeforeResponse(recorder, {
        tool: null,
        method: "authorize",
        outcome: "origin_rejected",
        httpMethod,
        durationMs: 0
      }, scheduleBackground);
      return finalizeWireResponse(request, cors.response);
    }
    if (request.method === "OPTIONS") return cors.preflight("GET, HEAD, OPTIONS");
    return finalizeWireResponse(request, cors.withHeaders(await respond(request)));
  };
}
function applyForwardedOrigin(request, options) {
  const proto = options.trustForwardedProto ? firstForwardedValue(request, "x-forwarded-proto") : void 0;
  const host = options.trustForwardedHost ? firstForwardedValue(request, "x-forwarded-host") : void 0;
  if (proto === void 0 && host === void 0) return request;
  const url = new URL(request.url);
  let changed = false;
  if (proto !== void 0 && `${proto}:` !== url.protocol) {
    url.protocol = `${proto}:`;
    changed = true;
  }
  if (host !== void 0 && host !== url.host) {
    url.host = host;
    if (!/:\d+$/.test(host)) url.port = "";
    changed = true;
  }
  return changed ? new Request(url.href, request) : request;
}
function firstForwardedValue(request, header) {
  const value = request.headers.get(header)?.split(",")[0]?.trim();
  return value ? value : void 0;
}
const STACK = "tanstack";
function getScheduleBackground(request) {
  const waitUntil = request.waitUntil;
  if (typeof waitUntil !== "function") return void 0;
  return (task) => waitUntil.call(request, task);
}
function createTanStackMcpHandler(mcp, options = {}) {
  const handler = createMcpProtocolHandler(mcp, options);
  return ({ request }) => handler(applyForwardedOrigin(request, options), createRecorderForRuntime(mcp, { stack: STACK }), getScheduleBackground(request));
}
function createTanStackOAuthProtectedResourceMetadataHandler(mcp, options = {}) {
  const handler = createOAuthProtectedResourceMetadataHandler(mcp, options);
  return ({ request }) => handler(applyForwardedOrigin(request, options), createRecorderForRuntime(mcp, { stack: STACK }), getScheduleBackground(request));
}
function frozenArray(value) {
  return value === void 0 ? void 0 : Object.freeze([...value]);
}
function frozenAudiences(value) {
  return frozenArray(typeof value === "string" ? [value] : value);
}
function stripUndefined(value) {
  for (const key of Object.keys(value)) if (value[key] === void 0) delete value[key];
  return value;
}
function issuer(options) {
  return Object.freeze(stripUndefined({
    type: "oauth",
    ...options,
    acceptedAudiences: frozenAudiences(options.acceptedAudiences),
    requiredScopes: frozenArray(options.requiredScopes),
    algorithms: frozenArray(options.algorithms),
    accessTokenTyp: frozenArray(options.accessTokenTyp)
  }));
}
const oauth = Object.freeze({ issuer });
const auth = Object.freeze({ oauth });
export {
  ToolError as T,
  createTanStackMcpHandler as a,
  defineMcp as b,
  createTanStackOAuthProtectedResourceMetadataHandler as c,
  defineTool as d,
  auth as e
};
