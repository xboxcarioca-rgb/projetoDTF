import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useServerFn } from "./useServerFn-DL2oePlL.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { C as Card, L as Label, I as Input, B as Button, T as Table, e as TableHeader, g as TableRow, h as TableHead, i as TableBody, j as TableCell, k as getAdminSession, v as verifyAdminPassword, l as logoutAdminSession, m as deleteAccess, n as activateTrialAsPaid, o as getAffiliateAdminData, q as activateAffiliateSale, u as markAffiliateSalePaid, w as deleteAffiliateSale, x as generateManualAccessCode, y as setAccessExpiry, z as registerProvisionalAccess, A as updateDeviceLimit, D as resetActiveSession, E as sendDeviceWarning, F as regenerateAccessCode, G as revokeAccess, H as getAdminDashboardData, d as createSsrRpc } from "./router--LMxCWsG.mjs";
import { l as logo } from "./dtflexpro-logo.png.asset-kf4ft_4n.mjs";
import { l as listHalftoneOrders, g as getHalftoneImageUrl, m as markHalftoneOrderDelivered, a as markHalftoneOrderPaidManual, d as deleteHalftoneOrder } from "./halftone-orders.functions-vbcrnaJm.mjs";
import { c as createServerFn } from "./index.mjs";
import { D as DEFAULT_COVERFLOW_CONFIG, A as AI_CATEGORIES, a as DEFAULT_GEEK_DRIVE_FOLDER } from "./gallery-types-DPAxsNMh.mjs";
import { Q as QRCode } from "../_libs/qrcode.mjs";
import "../_libs/lovable.dev__mcp-js.mjs";
import "../_libs/zod-to-json-schema.mjs";
import "../_libs/modelcontextprotocol__server.mjs";
import "../_libs/seroval.mjs";
import { v as Search, L as LoaderCircle, w as RefreshCw, E as Eye, D as Download, a as MessageCircle, t as CircleCheck, T as Trash2, e as ArrowLeft, x as Cloud, y as Send, z as Sparkles, H as Settings, J as Layers, K as Grid3x3, N as List, O as PenLine, Q as SquareCheckBig, V as Square, W as Heart, X as Maximize2, Y as Copy, _ as X, u as ChevronDown, C as ChevronRight, U as Users, $ as TriangleAlert, o as SlidersHorizontal, R as RotateCcw, a0 as ChevronLeft, a1 as Pause, P as Play, a2 as ShieldCheck, a3 as Unplug, a4 as FolderOpen, a5 as Folder, I as Image, a6 as Info, a7 as QrCode } from "../_libs/lucide-react.mjs";
import { o as objectType, a4 as recordType, a0 as stringType, a5 as anyType, a3 as arrayType, a2 as booleanType, a1 as numberType } from "../_libs/zod.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "async_hooks";
import "stream";
import "crypto";
import "node:stream";
import "../_libs/isbot.mjs";
import "../_libs/use-webmcp-tool.mjs";
import "../_libs/radix-ui__react-slot.mjs";
import "../_libs/radix-ui__react-compose-refs.mjs";
import "../_libs/class-variance-authority.mjs";
import "../_libs/clsx.mjs";
import "../_libs/tailwind-merge.mjs";
import "../_libs/radix-ui__react-label.mjs";
import "../_libs/radix-ui__react-primitive.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
import "./client-Cw6Pc8wk.mjs";
import "./client.server-BMj2q4-x.mjs";
import "./payment-catalog-BI02nIC1.mjs";
import "../_libs/lovable.dev__email-js.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "../_libs/jose.mjs";
import "../_libs/modelcontextprotocol__sdk.mjs";
import "../_libs/modelcontextprotocol__core.mjs";
import "../_libs/dijkstrajs.mjs";
import "fs";
import "../_libs/pngjs.mjs";
import "zlib";
import "assert";
import "buffer";
const FILTERS = [
  { key: "todos", label: "Todos" },
  { key: "aguardando_envio", label: "A enviar" },
  { key: "aguardando_pagamento", label: "Aguardando pgto" },
  { key: "enviado", label: "Enviados" }
];
function statusBadge(o) {
  if (o.delivery_status === "enviado")
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-400", children: "Enviado" });
  if (o.delivery_status === "aguardando_envio")
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-full bg-amber-500/20 px-2 py-0.5 text-[11px] font-semibold text-amber-300", children: "Pago — A enviar" });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-full bg-muted px-2 py-0.5 text-[11px] font-semibold text-muted-foreground", children: "Aguardando pgto" });
}
function waLink(phone, text) {
  const digits = phone.replace(/\D/g, "");
  const full = digits.length <= 11 ? `55${digits}` : digits;
  return `https://wa.me/${full}?text=${encodeURIComponent(text)}`;
}
function HalftoneOrdersAdmin() {
  const listFn = useServerFn(listHalftoneOrders);
  const urlFn = useServerFn(getHalftoneImageUrl);
  const deliveredFn = useServerFn(markHalftoneOrderDelivered);
  const paidFn = useServerFn(markHalftoneOrderPaidManual);
  const deleteFn = useServerFn(deleteHalftoneOrder);
  const [orders, setOrders] = reactExports.useState([]);
  const [loading, setLoading] = reactExports.useState(false);
  const [filter, setFilter] = reactExports.useState("todos");
  const [busyId, setBusyId] = reactExports.useState(null);
  const reload = reactExports.useCallback(async () => {
    setLoading(true);
    try {
      const res = await listFn();
      setOrders(res.orders ?? []);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erro ao carregar pedidos");
    } finally {
      setLoading(false);
    }
  }, [listFn]);
  reactExports.useEffect(() => {
    reload();
  }, [reload]);
  const filtered = reactExports.useMemo(() => {
    if (filter === "todos") return orders;
    return orders.filter((o) => o.delivery_status === filter);
  }, [orders, filter]);
  const stats = reactExports.useMemo(() => {
    const aguardando = orders.filter((o) => o.delivery_status === "aguardando_envio").length;
    const enviados = orders.filter((o) => o.delivery_status === "enviado").length;
    const pendentes = orders.filter((o) => o.delivery_status === "aguardando_pagamento").length;
    return { aguardando, enviados, pendentes };
  }, [orders]);
  async function handleDownload(o) {
    setBusyId(o.id);
    try {
      const { url } = await urlFn({ data: { id: o.id } });
      window.open(url, "_blank", "noopener,noreferrer");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erro");
    } finally {
      setBusyId(null);
    }
  }
  async function handleMarkPaid(o) {
    if (!confirm(`Confirmar pagamento manual do pedido ${o.order_code}?`)) return;
    setBusyId(o.id);
    try {
      await paidFn({ data: { id: o.id } });
      toast.success("Marcado como pago");
      await reload();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erro");
    } finally {
      setBusyId(null);
    }
  }
  async function handleDelivered(o) {
    setBusyId(o.id);
    try {
      await deliveredFn({ data: { id: o.id } });
      toast.success("Pedido marcado como enviado");
      await reload();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erro");
    } finally {
      setBusyId(null);
    }
  }
  async function handleDelete(o) {
    if (!confirm(`Excluir pedido ${o.order_code}? Esta ação não pode ser desfeita.`)) return;
    setBusyId(o.id);
    try {
      await deleteFn({ data: { id: o.id } });
      toast.success("Pedido excluído");
      await reload();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erro");
    } finally {
      setBusyId(null);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "rounded-lg bg-card/50 p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-4 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "rounded-md bg-amber-500/15 px-3 py-1 font-semibold text-amber-300", children: [
            "A enviar: ",
            stats.aguardando
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "rounded-md bg-emerald-500/15 px-3 py-1 font-semibold text-emerald-400", children: [
            "Enviados: ",
            stats.enviados
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "rounded-md bg-muted px-3 py-1 font-semibold text-muted-foreground", children: [
            "Aguardando pgto: ",
            stats.pendentes
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "outline", size: "sm", onClick: reload, disabled: loading, children: [
          loading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "h-4 w-4" }),
          "Atualizar"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 flex flex-wrap gap-2", children: FILTERS.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => setFilter(f.key),
          className: `rounded-md border px-3 py-1.5 text-xs font-semibold transition ${filter === f.key ? "border-primary bg-primary/10 text-primary" : "border-border/60 text-muted-foreground hover:text-foreground"}`,
          children: f.label
        },
        f.key
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "overflow-hidden rounded-lg bg-card/50", children: filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "px-5 py-10 text-center text-sm text-muted-foreground", children: loading ? "Carregando..." : "Nenhum pedido encontrado." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border/60", children: filtered.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-3 px-5 py-4 md:grid-cols-[1.5fr_2fr_auto] md:items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-sm font-bold text-foreground", children: o.order_code }),
          statusBadge(o)
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: o.customer_name }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
          o.customer_phone,
          " · ",
          o.customer_email
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground", children: new Date(o.created_at).toLocaleString("pt-BR") }),
        o.notes && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-1 rounded-md bg-background/60 p-2 text-xs italic text-muted-foreground", children: [
          "“",
          o.notes,
          "”"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            variant: "outline",
            onClick: () => handleDownload(o),
            disabled: busyId === o.id,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "h-4 w-4" }),
              " Ver imagem"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            variant: "outline",
            onClick: () => handleDownload(o),
            disabled: busyId === o.id,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-4 w-4" }),
              " Baixar"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "a",
          {
            href: waLink(
              o.customer_phone,
              `Olá ${o.customer_name.split(" ")[0]}! Sou da DTFLEXPRO. Seu pedido ${o.order_code} está pronto, vou te enviar agora.`
            ),
            target: "_blank",
            rel: "noreferrer",
            className: "inline-flex h-9 items-center gap-1 rounded-md bg-[oklch(0.62_0.19_150)] px-3 text-xs font-semibold text-white hover:bg-[oklch(0.56_0.19_150)]",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "h-4 w-4" }),
              " WhatsApp"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap justify-end gap-2", children: [
        o.payment_status !== "paid" && /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            size: "sm",
            variant: "secondary",
            onClick: () => handleMarkPaid(o),
            disabled: busyId === o.id,
            children: "Marcar como pago"
          }
        ),
        o.delivery_status !== "enviado" && o.payment_status === "paid" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            className: "bg-emerald-600 text-white hover:bg-emerald-500",
            onClick: () => handleDelivered(o),
            disabled: busyId === o.id,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4" }),
              " Marcar enviado"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            size: "icon",
            variant: "ghost",
            onClick: () => handleDelete(o),
            disabled: busyId === o.id,
            title: "Excluir pedido",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4 text-destructive" })
          }
        )
      ] })
    ] }, o.id)) }) })
  ] });
}
const getGalleryDashboard = createServerFn({
  method: "POST"
}).handler(createSsrRpc("2508ea853c1c14f0e5b7b689f3106adcd60a330044c1aaa9fda4a95839b4e75f"));
const getGoogleDriveAuthUrlFn = createServerFn({
  method: "POST"
}).inputValidator((d) => objectType({
  origin: stringType().url()
}).parse(d)).handler(createSsrRpc("e57b846e4e88a9f7daf868f18c1645be6bc05d1bf7eb215d2326ce8d233502d1"));
const findGoogleDriveFoldersFn = createServerFn({
  method: "POST"
}).inputValidator((d) => objectType({
  query: stringType().min(1).max(80)
}).parse(d)).handler(createSsrRpc("a15d1bada13fb184abfe080269332c6be42ab51eae698842a697152bbda97e02"));
const browseGoogleDriveFn = createServerFn({
  method: "POST"
}).inputValidator((d) => objectType({
  folderId: stringType().default("root")
}).parse(d)).handler(createSsrRpc("dad9b4930e1ceb18a621177d2c72715699992ecbdde06a1e2020c587514479cf"));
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
}).parse(d)).handler(createSsrRpc("0bfd76ec7558f820ed16c186351fc41195013842d250ea6a31943a6a5364d4d4"));
const syncGoogleDriveFn = createServerFn({
  method: "POST"
}).handler(createSsrRpc("dfee107f9e802bb9f7485de67f77fe5761968b4dc19d0667d44eee7567f549a5"));
const disconnectGoogleDriveFn = createServerFn({
  method: "POST"
}).handler(createSsrRpc("81e33436e79a6e0d16f45807b00af73edb74ffbcc4795c68d4d7c39405625797"));
const startTelegramQrFn = createServerFn({
  method: "POST"
}).handler(createSsrRpc("053d743ca0d3d0539b23e0b6629f2265a4914a5d68976a731b67932e065e8acd"));
const pollTelegramQrFn = createServerFn({
  method: "POST"
}).inputValidator((d) => objectType({
  loginId: stringType().min(4)
}).parse(d)).handler(createSsrRpc("1cda073bfe0953d1da952d380d416c9ee4df5f92f922d044d5e59cf3fbbffab8"));
const submitTelegram2faFn = createServerFn({
  method: "POST"
}).inputValidator((d) => objectType({
  loginId: stringType().min(4),
  password: stringType().min(1)
}).parse(d)).handler(createSsrRpc("e106f756f9e4a246cb5371f92840f290106ad1efe21cf329af0a1c87a6beb51c"));
const listTelegramGroupsFn = createServerFn({
  method: "POST"
}).handler(createSsrRpc("4d4c4bce643c9cd7cdd16d09e24d30bc16f30a5408d2c858c821ddb663ce9c57"));
const importTelegramGroupsFn = createServerFn({
  method: "POST"
}).inputValidator((d) => objectType({
  groups: arrayType(objectType({
    id: stringType(),
    title: stringType()
  })).min(1)
}).parse(d)).handler(createSsrRpc("6d802e3692ed918000bcc29fae1702fb28cc6153a95f76e9757e54af10e3b2b5"));
const disconnectTelegramFn = createServerFn({
  method: "POST"
}).handler(createSsrRpc("9e1cc153f3caf6bc35864639d28dd9490ce3cadcfa48b768c260a4e0a21d7607"));
const organizeImagesAiFn = createServerFn({
  method: "POST"
}).inputValidator((d) => objectType({
  imageIds: arrayType(stringType()).optional()
}).parse(d ?? {})).handler(createSsrRpc("c581586a459749f05fcc5213b4226134b791552ad344fe7c186012cbd11210fa"));
const toggleFavoriteImageFn = createServerFn({
  method: "POST"
}).inputValidator((d) => objectType({
  id: stringType(),
  isFavorite: booleanType()
}).parse(d)).handler(createSsrRpc("d96c214929859908ee78f3430fdd9e2e44eb439433f0c3ac5539fba7dd1893da"));
const updateImageMetaFn = createServerFn({
  method: "POST"
}).inputValidator((d) => objectType({
  id: stringType(),
  aiCategory: stringType().optional(),
  aiTags: arrayType(stringType()).optional()
}).parse(d)).handler(createSsrRpc("d33b839d6af1883b2cea07faec78eceef61192748eef84b7689eaa557771bbef"));
const renameCategoryFn = createServerFn({
  method: "POST"
}).inputValidator((d) => objectType({
  from: stringType(),
  to: stringType().min(1)
}).parse(d)).handler(createSsrRpc("b2c0016d160c6d1f5dd51bf4e95a72888119c8631da12f910f6e22c38a337732"));
const removeGalleryImagesFn = createServerFn({
  method: "POST"
}).inputValidator((d) => objectType({
  ids: arrayType(stringType()).min(1)
}).parse(d)).handler(createSsrRpc("d2f25c123659e8ad423836f4fa9c05e797049f119c16a9663fda8bf5643bbc49"));
const saveCoverflowConfigFn = createServerFn({
  method: "POST"
}).inputValidator((d) => objectType({
  config: recordType(stringType(), anyType())
}).parse(d)).handler(createSsrRpc("9ca621016b9b3e00088dee835a3dcdec27a027a243f66da6467f985e9d070ba1"));
function CoverflowStage({
  images,
  config,
  activeIndex,
  onActiveIndexChange,
  onToggleFavorite,
  onOpenFullscreen,
  onUseInHalftone,
  onTrackDownload,
  onUpdateConfig
}) {
  const containerRef = reactExports.useRef(null);
  const touchStartX = reactExports.useRef(null);
  const [stageWidth, setStageWidth] = reactExports.useState(1100);
  reactExports.useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setStageWidth(entry.contentRect.width);
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const safeIndex = images.length === 0 ? 0 : Math.max(0, Math.min(activeIndex, images.length - 1));
  const goNext = () => {
    if (images.length === 0) return;
    if (safeIndex < images.length - 1) {
      onActiveIndexChange(safeIndex + 1);
    } else if (config.loop) {
      onActiveIndexChange(0);
    }
  };
  const goPrev = () => {
    if (images.length === 0) return;
    if (safeIndex > 0) {
      onActiveIndexChange(safeIndex - 1);
    } else if (config.loop) {
      onActiveIndexChange(images.length - 1);
    }
  };
  reactExports.useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });
  reactExports.useEffect(() => {
    if (!config.autoplay || images.length <= 1) return;
    const timer = window.setInterval(() => {
      if (config.autoplayDirection === "forward") {
        if (safeIndex < images.length - 1) {
          onActiveIndexChange(safeIndex + 1);
        } else if (config.loop) {
          onActiveIndexChange(0);
        } else {
          onUpdateConfig({ autoplay: false });
        }
      } else {
        if (safeIndex > 0) {
          onActiveIndexChange(safeIndex - 1);
        } else if (config.loop) {
          onActiveIndexChange(images.length - 1);
        } else {
          onUpdateConfig({ autoplay: false });
        }
      }
    }, config.autoplayIntervalMs);
    return () => window.clearInterval(timer);
  }, [
    config.autoplay,
    config.autoplayIntervalMs,
    config.autoplayDirection,
    config.loop,
    safeIndex,
    images.length,
    onActiveIndexChange,
    onUpdateConfig
  ]);
  const responsiveCardWidth = Math.min(config.cardWidth, Math.max(170, stageWidth - 88));
  const responsiveSpacing = stageWidth < 640 ? Math.min(config.cardSpacing, 58) : config.cardSpacing;
  const cardHeight = Math.min(config.galleryHeight - 76, Math.round(responsiveCardWidth * 1.18));
  const titleFontClass = config.titleFont === "display" ? "font-bold tracking-wide uppercase" : config.titleFont === "mono" ? "font-mono text-xs" : "font-medium";
  const borderShadowClass = config.cardBorderAndShadow === "neon" ? "border border-[#ea011a]/60 shadow-[0_24px_55px_rgba(234,1,26,0.28)]" : config.cardBorderAndShadow === "glass" ? "border border-white/25 shadow-[0_20px_50px_rgba(0,0,0,0.75)]" : config.cardBorderAndShadow === "minimal" ? "border border-white/10 shadow-xl" : "border-0 shadow-none";
  if (images.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center rounded-2xl border border-white/10 p-8 text-center",
        style: { height: config.galleryHeight, backgroundColor: config.backgroundColor },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "mb-3 h-10 w-10 text-[#ea011a]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-semibold text-white", children: "Nenhuma imagem no DTFlexDrive ainda" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 max-w-md text-sm text-zinc-400", children: "As estampas organizadas por categoria aparecerão aqui para visualização, download e uso no Halftone." })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      ref: containerRef,
      className: "relative flex w-full select-none flex-col justify-between overflow-hidden rounded-2xl border border-white/10",
      style: { height: config.galleryHeight, backgroundColor: config.backgroundColor },
      onTouchStart: (e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      },
      onTouchEnd: (e) => {
        if (touchStartX.current === null) return;
        const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
        if (dx > 40) goPrev();
        else if (dx < -40) goNext();
        touchStartX.current = null;
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "relative flex flex-1 items-center justify-center overflow-hidden",
            style: {
              perspective: `${config.perspective}px`,
              perspectiveOrigin: "50% 50%"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "relative flex h-full w-full items-center justify-center",
                  style: { transformStyle: "preserve-3d" },
                  children: images.map((img, idx) => {
                    const offset = idx - safeIndex;
                    const absOffset = Math.abs(offset);
                    if (absOffset > config.visibleSideCount + 1) return null;
                    const isCenter = offset === 0;
                    const sign = offset < 0 ? -1 : 1;
                    const translateX = isCenter ? 0 : sign * (responsiveCardWidth * 0.42 + absOffset * responsiveSpacing);
                    const translateZ = isCenter ? 40 : -config.depthOffset - (absOffset - 1) * 48;
                    const rotateY = isCenter ? 0 : -sign * config.sideTiltDeg;
                    const scale = isCenter ? 1.06 : Math.max(0.68, 0.88 - (absOffset - 1) * 0.08);
                    const opacity = absOffset > config.visibleSideCount ? 0 : isCenter ? 1 : Math.max(0.35, 0.88 - absOffset * 0.14);
                    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        onClick: () => {
                          if (isCenter) onOpenFullscreen(img);
                          else onActiveIndexChange(idx);
                        },
                        role: "button",
                        tabIndex: 0,
                        onKeyDown: (e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            if (isCenter) onOpenFullscreen(img);
                            else onActiveIndexChange(idx);
                          }
                        },
                        className: `group absolute cursor-pointer overflow-hidden bg-zinc-950/90 ${borderShadowClass}`,
                        style: {
                          width: responsiveCardWidth,
                          height: cardHeight,
                          borderRadius: config.cardRadius,
                          transform: `translate3d(${translateX}px, 0px, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                          opacity,
                          zIndex: 100 - absOffset,
                          transition: `transform ${config.animationSpeedMs}ms cubic-bezier(0.22, 1, 0.36, 1), opacity ${config.animationSpeedMs}ms ease`,
                          willChange: "transform, opacity"
                        },
                        children: [
                          config.showTitles && config.titlePosition === "top" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-x-0 top-0 z-20 bg-gradient-to-b from-black/85 to-transparent px-3 py-2 text-center text-xs text-white", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `truncate ${titleFontClass}`, children: img.originalName }) }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "img",
                            {
                              src: img.thumbnailUrl || img.secureRef,
                              alt: img.aiSubject || img.originalName,
                              loading: isCenter || absOffset <= 1 ? "eager" : "lazy",
                              decoding: "async",
                              fetchPriority: isCenter ? "high" : "low",
                              draggable: false,
                              className: "h-full w-full transition-transform duration-300 group-hover:scale-[1.02]",
                              style: { objectFit: config.objectFit }
                            }
                          ),
                          isCenter && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute right-2.5 top-2.5 z-20 flex items-center gap-1.5 opacity-95 transition-opacity", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "button",
                              {
                                type: "button",
                                onClick: (e) => {
                                  e.stopPropagation();
                                  onToggleFavorite(img);
                                },
                                className: "flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-white backdrop-blur hover:bg-[#ea011a]",
                                title: "Favoritar",
                                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: `h-4 w-4 ${img.isFavorite ? "fill-[#ea011a] text-[#ea011a]" : ""}` })
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "button",
                              {
                                type: "button",
                                onClick: (e) => {
                                  e.stopPropagation();
                                  onOpenFullscreen(img);
                                },
                                className: "flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-white backdrop-blur hover:bg-[#ea011a]",
                                title: "Tela cheia",
                                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Maximize2, { className: "h-4 w-4" })
                              }
                            )
                          ] }),
                          config.showTitles && config.titlePosition === "overlay" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/90 via-black/60 to-transparent px-3 py-2.5 text-white", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `truncate text-sm ${titleFontClass}`, children: img.originalName }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-0.5 flex items-center justify-between text-[11px] text-zinc-300", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: img.aiCategory || "Sem categoria" }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: img.source === "google_drive" ? "Google Drive" : "Telegram" })
                            ] })
                          ] })
                        ]
                      },
                      img.id
                    );
                  })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: goPrev,
                  "aria-label": "Imagem anterior",
                  className: "absolute left-3 top-1/2 z-[120] flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/70 text-white backdrop-blur hover:border-[#ea011a] hover:bg-[#ea011a]",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-5 w-5" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: goNext,
                  "aria-label": "Próxima imagem",
                  className: "absolute right-3 top-1/2 z-[120] flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/70 text-white backdrop-blur hover:border-[#ea011a] hover:bg-[#ea011a]",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-5 w-5" })
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-black/65 px-4 py-2.5 text-xs text-zinc-300 backdrop-blur", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-w-0 flex-1", children: images[safeIndex] ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded bg-[#ea011a]/20 px-2.5 py-0.5 text-xs font-semibold text-[#ff6b7a]", children: images[safeIndex].aiCategory || "Sem categoria" }),
            images[safeIndex].aiSubject && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `truncate text-xs text-zinc-300 ${titleFontClass}`, children: images[safeIndex].aiSubject })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            safeIndex + 1,
            " / ",
            images.length,
            " imagens"
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[11px] text-zinc-400", children: [
              safeIndex + 1,
              " de ",
              images.length
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => onUpdateConfig({ autoplay: !config.autoplay }),
                className: "inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-white hover:border-[#ea011a]",
                children: [
                  config.autoplay ? /* @__PURE__ */ jsxRuntimeExports.jsx(Pause, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "h-3.5 w-3.5" }),
                  config.autoplay ? "Pausar" : "Autoplay"
                ]
              }
            ),
            images[safeIndex] && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "a",
              {
                href: `${images[safeIndex].secureRef}&download=1`,
                onClick: () => onTrackDownload?.(images[safeIndex]),
                className: "inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-white hover:border-emerald-400 hover:bg-emerald-500/20",
                title: "Baixar estampa",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3.5 w-3.5" }),
                  "Baixar"
                ]
              }
            ),
            onUseInHalftone && images[safeIndex] && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => onUseInHalftone(images[safeIndex]),
                className: "rounded-md bg-[#ea011a] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#c80016]",
                children: "Usar no Halftone"
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function RangeControl({
  label,
  value,
  min,
  max,
  step = 1,
  unit = "",
  onChange
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block space-y-1", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-xs", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-zinc-300", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-zinc-400", children: [
        value,
        unit
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        type: "range",
        min,
        max,
        step,
        value,
        onChange: (e) => onChange(Number(e.target.value)),
        className: "h-1.5 w-full cursor-pointer accent-[#ea011a]"
      }
    )
  ] });
}
function CoverflowSettingsPanel({
  config,
  onChange,
  onReset,
  onClose
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl border border-white/10 bg-[#0d0e13] p-5 text-white shadow-2xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 flex items-center justify-between border-b border-white/10 pb-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SlidersHorizontal, { className: "h-4 w-4 text-[#ea011a]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold", children: "Configurações do 3D Coverflow" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            variant: "outline",
            size: "sm",
            onClick: onReset,
            className: "h-8 gap-1.5 border-white/15 bg-white/5 text-xs text-zinc-200 hover:bg-white/10",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "h-3.5 w-3.5" }),
              "Restaurar padrão"
            ]
          }
        ),
        onClose && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: onClose,
            className: "rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-5 sm:grid-cols-2 lg:grid-cols-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        RangeControl,
        {
          label: "Altura da galeria",
          value: config.galleryHeight,
          min: 340,
          max: 800,
          step: 10,
          unit: "px",
          onChange: (galleryHeight) => onChange({ galleryHeight })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        RangeControl,
        {
          label: "Largura dos cartões",
          value: config.cardWidth,
          min: 180,
          max: 500,
          step: 10,
          unit: "px",
          onChange: (cardWidth) => onChange({ cardWidth })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        RangeControl,
        {
          label: "Espaçamento entre imagens",
          value: config.cardSpacing,
          min: 25,
          max: 220,
          step: 5,
          unit: "px",
          onChange: (cardSpacing) => onChange({ cardSpacing })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        RangeControl,
        {
          label: "Perspectiva 3D",
          value: config.perspective,
          min: 600,
          max: 2200,
          step: 50,
          unit: "px",
          onChange: (perspective) => onChange({ perspective })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        RangeControl,
        {
          label: "Inclinação das laterais",
          value: config.sideTiltDeg,
          min: 0,
          max: 70,
          step: 1,
          unit: "°",
          onChange: (sideTiltDeg) => onChange({ sideTiltDeg })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        RangeControl,
        {
          label: "Profundidade do efeito",
          value: config.depthOffset,
          min: 40,
          max: 360,
          step: 10,
          unit: "px",
          onChange: (depthOffset) => onChange({ depthOffset })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        RangeControl,
        {
          label: "Velocidade da animação",
          value: config.animationSpeedMs,
          min: 180,
          max: 900,
          step: 20,
          unit: "ms",
          onChange: (animationSpeedMs) => onChange({ animationSpeedMs })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        RangeControl,
        {
          label: "Imagens laterais visíveis",
          value: config.visibleSideCount,
          min: 1,
          max: 5,
          step: 1,
          onChange: (visibleSideCount) => onChange({ visibleSideCount })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        RangeControl,
        {
          label: "Intervalo do Autoplay",
          value: config.autoplayIntervalMs,
          min: 1500,
          max: 1e4,
          step: 250,
          unit: "ms",
          onChange: (autoplayIntervalMs) => onChange({ autoplayIntervalMs })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        RangeControl,
        {
          label: "Arredondamento dos cartões",
          value: config.cardRadius,
          min: 0,
          max: 36,
          step: 2,
          unit: "px",
          onChange: (cardRadius) => onChange({ cardRadius })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-zinc-300", children: "Direção do Autoplay" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "select",
          {
            value: config.autoplayDirection,
            onChange: (e) => onChange({ autoplayDirection: e.target.value }),
            className: "h-9 w-full rounded-md border border-white/15 bg-black/60 px-2.5 text-xs text-white",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "forward", children: "Avançar (esquerda → direita)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "backward", children: "Voltar (direita → esquerda)" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-zinc-300", children: "Posição dos títulos" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "select",
          {
            value: config.titlePosition,
            onChange: (e) => onChange({ titlePosition: e.target.value }),
            className: "h-9 w-full rounded-md border border-white/15 bg-black/60 px-2.5 text-xs text-white",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "bottom", children: "Rodapé da galeria" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "overlay", children: "Sobreposto no cartão" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "top", children: "Topo do cartão" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-zinc-300", children: "Tipografia dos títulos" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "select",
          {
            value: config.titleFont,
            onChange: (e) => onChange({ titleFont: e.target.value }),
            className: "h-9 w-full rounded-md border border-white/15 bg-black/60 px-2.5 text-xs text-white",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "sans", children: "Moderna (Sans)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "display", children: "Destaque (Display)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "mono", children: "Técnica (Mono)" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-zinc-300", children: "Bordas e sombras" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "select",
          {
            value: config.cardBorderAndShadow,
            onChange: (e) => onChange({
              cardBorderAndShadow: e.target.value
            }),
            className: "h-9 w-full rounded-md border border-white/15 bg-black/60 px-2.5 text-xs text-white",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "neon", children: "Neon DTFLEXPRO" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "glass", children: "Vidro Escuro" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "minimal", children: "Minimalista" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "none", children: "Sem bordas" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-zinc-300", children: "Enquadramento (object-fit)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "select",
          {
            value: config.objectFit,
            onChange: (e) => onChange({ objectFit: e.target.value }),
            className: "h-9 w-full rounded-md border border-white/15 bg-black/60 px-2.5 text-xs text-white",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "contain", children: "Proporção original (Contain)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "cover", children: "Preencher cartão (Cover)" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-zinc-300", children: "Cor do fundo" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "color",
              value: config.backgroundColor,
              onChange: (e) => onChange({ backgroundColor: e.target.value }),
              className: "h-9 w-12 cursor-pointer rounded border border-white/15 bg-transparent"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs text-zinc-400", children: config.backgroundColor })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-4 sm:col-span-2 lg:col-span-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "inline-flex cursor-pointer items-center gap-2 text-xs text-zinc-200", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "checkbox",
              checked: config.autoplay,
              onChange: (e) => onChange({ autoplay: e.target.checked }),
              className: "accent-[#ea011a]"
            }
          ),
          "Autoplay ativado"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "inline-flex cursor-pointer items-center gap-2 text-xs text-zinc-200", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "checkbox",
              checked: config.loop,
              onChange: (e) => onChange({ loop: e.target.checked }),
              className: "accent-[#ea011a]"
            }
          ),
          "Loop infinito"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "inline-flex cursor-pointer items-center gap-2 text-xs text-zinc-200", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "checkbox",
              checked: config.showTitles,
              onChange: (e) => onChange({ showTitles: e.target.checked }),
              className: "accent-[#ea011a]"
            }
          ),
          "Exibir títulos"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-3 text-[11px] text-zinc-500", children: [
      "Padrão: ",
      DEFAULT_COVERFLOW_CONFIG.perspective,
      "px perspectiva, ",
      DEFAULT_COVERFLOW_CONFIG.sideTiltDeg,
      "° inclinação."
    ] })
  ] });
}
function ConnectDriveModal({
  connection,
  envStatus,
  onClose,
  onImported
}) {
  const [breadcrumbs, setBreadcrumbs] = reactExports.useState([
    { id: "root", name: "Meu Drive" }
  ]);
  const [items, setItems] = reactExports.useState([]);
  const [loading, setLoading] = reactExports.useState(false);
  const [importing, setImporting] = reactExports.useState(false);
  const [progressText, setProgressText] = reactExports.useState(null);
  const [selectedFolders, setSelectedFolders] = reactExports.useState(/* @__PURE__ */ new Map());
  const [selectedFiles, setSelectedFiles] = reactExports.useState(/* @__PURE__ */ new Map());
  const currentFolder = breadcrumbs[breadcrumbs.length - 1];
  async function loadFolder(folderId) {
    setLoading(true);
    try {
      const list = await browseGoogleDriveFn({ data: { folderId } });
      setItems(list);
    } catch (err) {
      toast.error(err?.message || "Erro ao listar pastas do Google Drive.");
    } finally {
      setLoading(false);
    }
  }
  reactExports.useEffect(() => {
    if (connection.connected) {
      loadFolder(currentFolder.id);
    }
  }, [connection.connected, currentFolder.id]);
  async function handleStartOAuth() {
    try {
      const res = await getGoogleDriveAuthUrlFn({ data: { origin: window.location.origin } });
      window.location.href = res.url;
    } catch (err) {
      toast.error(err?.message || "Não foi possível iniciar o OAuth do Google.");
    }
  }
  async function handleImportSelected() {
    setImporting(true);
    setProgressText("Importando imagens selecionadas do Google Drive...");
    try {
      const folderIds = Array.from(selectedFolders.entries()).map(([id, name]) => ({ id, name }));
      const files = Array.from(selectedFiles.values()).map((f) => ({
        id: f.id,
        name: f.name,
        mimeType: f.mimeType,
        containerId: currentFolder.id,
        containerName: currentFolder.name,
        modifiedTime: f.modifiedTime,
        size: f.size,
        width: f.width,
        height: f.height
      }));
      const res = await importGoogleDriveSelectionFn({ data: { folderIds, files } });
      toast.success(`${res.importedCount} imagem(ns) importada(s) do Google Drive!`);
      setSelectedFolders(/* @__PURE__ */ new Map());
      setSelectedFiles(/* @__PURE__ */ new Map());
      await onImported();
    } catch (err) {
      toast.error(err?.message || "Erro ao importar do Google Drive.");
    } finally {
      setImporting(false);
      setProgressText(null);
    }
  }
  async function handleImportCurrentFolder() {
    setImporting(true);
    setProgressText(`Importando toda a pasta "${currentFolder.name}"...`);
    try {
      const res = await importGoogleDriveSelectionFn({
        data: { folderIds: [{ id: currentFolder.id, name: currentFolder.name }] }
      });
      toast.success(`${res.importedCount} imagem(ns) importada(s) da pasta!`);
      await onImported();
    } catch (err) {
      toast.error(err?.message || "Erro ao importar pasta.");
    } finally {
      setImporting(false);
      setProgressText(null);
    }
  }
  async function handleResync() {
    setImporting(true);
    setProgressText("Sincronizando pastas salvas do Google Drive...");
    try {
      const res = await syncGoogleDriveFn();
      toast.success(
        res.message || `Sincronização concluída: ${res.importedCount ?? 0} imagem(ns) atualizada(s).`
      );
      await onImported();
    } catch (err) {
      toast.error(err?.message || "Erro ao sincronizar.");
    } finally {
      setImporting(false);
      setProgressText(null);
    }
  }
  async function handleQuickFindFolder(query, label) {
    setLoading(true);
    try {
      const found = await findGoogleDriveFoldersFn({ data: { query } });
      if (found.length === 0) {
        toast.error(`Pasta "${label}" não encontrada no seu Drive. Navegue manualmente abaixo.`);
        return;
      }
      if (found.length === 1) {
        setBreadcrumbs([
          { id: "root", name: "Meu Drive" },
          { id: found[0].id, name: found[0].name }
        ]);
        toast.success(`Pasta "${found[0].name}" aberta!`);
      } else {
        setItems(found);
        toast.success(`${found.length} pastas encontradas para "${label}". Selecione abaixo.`);
      }
    } catch (err) {
      toast.error(err?.message || "Erro ao buscar pasta.");
    } finally {
      setLoading(false);
    }
  }
  async function handleDisconnect() {
    try {
      await disconnectGoogleDriveFn();
      toast.success("Google Drive desconectado.");
      await onImported();
      onClose();
    } catch (err) {
      toast.error(err?.message || "Erro ao desconectar.");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-[150] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0b0c10] text-white shadow-2xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between border-b border-white/10 px-5 py-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Cloud, { className: "h-5 w-5 text-[#ea011a]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-base font-semibold", children: "Conectar Google Drive" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-400", children: "OAuth 2.0 oficial do Google · Escopo somente leitura" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: onClose,
          className: "rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-5 w-5" })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 space-y-4 overflow-y-auto p-5", children: !envStatus.googleDriveConfigured ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-200", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold", children: "Configuração de credenciais Google OAuth necessária" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-amber-100/80", children: "Para habilitar o login oficial com Google Drive no servidor, adicione estas variáveis de ambiente no Netlify:" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "mt-2 list-disc space-y-1 pl-5 font-mono text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "GOOGLE_CLIENT_ID" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "GOOGLE_CLIENT_SECRET" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
          "Redirect URI autorizado no Google Cloud Console:",
          " ",
          typeof window !== "undefined" ? `${window.location.origin}/api/gallery-drive-callback` : "/api/gallery-drive-callback"
        ] })
      ] })
    ] }) : !connection.connected ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 rounded-xl border border-white/10 bg-white/[0.03] p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "mt-0.5 h-5 w-5 shrink-0 text-emerald-400" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1 text-xs text-zinc-300", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-white", children: "Por que solicitamos acesso de leitura?" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
            "Para listar suas pastas existentes no Google Drive e importar apenas as imagens escolhidas (PNG, JPG, WEBP e compatíveis), utilizamos o escopo oficial",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("code", { className: "rounded bg-black/50 px-1 py-0.5", children: "drive.readonly" }),
            "."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-zinc-400", children: "Não solicitamos permissão para editar, mover ou excluir seus arquivos originais." })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          onClick: handleStartOAuth,
          className: "w-full bg-[#ea011a] font-semibold text-white hover:bg-[#c80016]",
          children: "CONECTAR GOOGLE DRIVE (OAuth 2.0 Oficial)"
        }
      )
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-emerald-300", children: "Conectado:" }),
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white", children: connection.accountLabel })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              size: "sm",
              variant: "outline",
              onClick: handleResync,
              disabled: importing,
              className: "h-8 gap-1.5 border-white/15 bg-black/40 text-xs",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "h-3.5 w-3.5" }),
                "Sincronizar novamente"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              size: "sm",
              variant: "outline",
              onClick: handleDisconnect,
              className: "h-8 gap-1.5 border-red-500/40 bg-red-500/10 text-xs text-red-300 hover:bg-red-500/20",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Unplug, { className: "h-3.5 w-3.5" }),
                "Desconectar"
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap items-center gap-1.5 text-xs text-zinc-400", children: breadcrumbs.map((b, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setBreadcrumbs((prev) => prev.slice(0, idx + 1)),
            className: "rounded px-2 py-1 hover:bg-white/10 hover:text-white",
            children: idx > 0 ? `/ ${b.name}` : b.name
          },
          b.id
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              size: "sm",
              variant: "outline",
              onClick: () => setBreadcrumbs([
                { id: "root", name: "Meu Drive" },
                { id: DEFAULT_GEEK_DRIVE_FOLDER.id, name: DEFAULT_GEEK_DRIVE_FOLDER.name }
              ]),
              className: "h-7 gap-1 border-[#ea011a]/40 bg-[#ea011a]/10 text-[11px] text-[#ff707e] hover:bg-[#ea011a]/20",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FolderOpen, { className: "h-3.5 w-3.5" }),
                DEFAULT_GEEK_DRIVE_FOLDER.name
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              size: "sm",
              variant: "outline",
              onClick: () => handleQuickFindFolder("Ghost", "Comunidade Ghost"),
              className: "h-7 gap-1 border-purple-500/40 bg-purple-500/10 text-[11px] text-purple-300 hover:bg-purple-500/20",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FolderOpen, { className: "h-3.5 w-3.5" }),
                "Comunidade Ghost"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              size: "sm",
              variant: "outline",
              onClick: () => handleQuickFindFolder("Dr", "Dr Geek"),
              className: "h-7 gap-1 border-sky-500/40 bg-sky-500/10 text-[11px] text-sky-300 hover:bg-sky-500/20",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FolderOpen, { className: "h-3.5 w-3.5" }),
                "Dr Geek"
              ]
            }
          )
        ] })
      ] }),
      progressText && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 rounded-lg border border-[#ea011a]/40 bg-[#ea011a]/10 px-3 py-2 text-xs text-white", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin text-[#ea011a]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: progressText })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-h-72 space-y-1.5 overflow-y-auto rounded-xl border border-white/10 bg-black/40 p-3", children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center py-10 text-xs text-zinc-400", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "mr-2 h-4 w-4 animate-spin" }),
        "Carregando pastas e imagens..."
      ] }) : items.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "py-8 text-center text-xs text-zinc-500", children: "Nenhuma pasta ou imagem compatível encontrada aqui." }) : items.map((item) => {
        const isChecked = item.isFolder ? selectedFolders.has(item.id) : selectedFiles.has(item.id);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center justify-between gap-2 rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2 text-xs hover:border-white/15",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-w-0 flex-1 items-center gap-2.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      if (item.isFolder) {
                        setSelectedFolders((prev) => {
                          const next = new Map(prev);
                          if (next.has(item.id)) next.delete(item.id);
                          else next.set(item.id, item.name);
                          return next;
                        });
                      } else {
                        setSelectedFiles((prev) => {
                          const next = new Map(prev);
                          if (next.has(item.id)) next.delete(item.id);
                          else next.set(item.id, item);
                          return next;
                        });
                      }
                    },
                    className: "text-zinc-300 hover:text-[#ea011a]",
                    children: isChecked ? /* @__PURE__ */ jsxRuntimeExports.jsx(SquareCheckBig, { className: "h-4 w-4 text-[#ea011a]" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Square, { className: "h-4 w-4" })
                  }
                ),
                item.isFolder ? /* @__PURE__ */ jsxRuntimeExports.jsx(Folder, { className: "h-4 w-4 shrink-0 text-amber-400" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "h-4 w-4 shrink-0 text-sky-400" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate font-medium text-white", children: item.name })
              ] }),
              item.isFolder && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "button",
                  size: "sm",
                  variant: "ghost",
                  onClick: () => setBreadcrumbs((prev) => [...prev, { id: item.id, name: item.name }]),
                  className: "h-7 gap-1 px-2 text-xs text-zinc-300 hover:text-white",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(FolderOpen, { className: "h-3.5 w-3.5" }),
                    "Abrir"
                  ]
                }
              )
            ]
          },
          item.id
        );
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2 pt-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            variant: "outline",
            onClick: handleImportCurrentFolder,
            disabled: importing,
            className: "border-white/15 bg-white/5 text-xs",
            children: [
              "Importar pasta inteira (",
              currentFolder.name,
              ")"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            onClick: handleImportSelected,
            disabled: importing || selectedFolders.size === 0 && selectedFiles.size === 0,
            className: "bg-[#ea011a] text-xs font-semibold text-white hover:bg-[#c80016]",
            children: [
              "Importar selecionadas (",
              selectedFolders.size + selectedFiles.size,
              ")"
            ]
          }
        )
      ] })
    ] }) })
  ] }) });
}
function ConnectTelegramModal({
  connection,
  envStatus,
  onClose,
  onImported
}) {
  const [loginId, setLoginId] = reactExports.useState(null);
  const [qrUrl, setQrUrl] = reactExports.useState(null);
  const [qrDataUrl, setQrDataUrl] = reactExports.useState(null);
  const [need2fa, setNeed2fa] = reactExports.useState(false);
  const [password2fa, setPassword2fa] = reactExports.useState("");
  const [startingQr, setStartingQr] = reactExports.useState(false);
  const [groups, setGroups] = reactExports.useState([]);
  const [loadingGroups, setLoadingGroups] = reactExports.useState(false);
  const [selectedGroups, setSelectedGroups] = reactExports.useState(/* @__PURE__ */ new Map());
  const [importing, setImporting] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (!qrUrl) {
      setQrDataUrl(null);
      return;
    }
    QRCode.toDataURL(qrUrl, { width: 220, margin: 2 }).then(setQrDataUrl).catch(() => {
    });
  }, [qrUrl]);
  reactExports.useEffect(() => {
    if (!loginId || connection.connected) return;
    const timer = window.setInterval(async () => {
      try {
        const res = await pollTelegramQrFn({ data: { loginId } });
        if (res.qrUrl && res.qrUrl !== qrUrl) setQrUrl(res.qrUrl);
        if (res.status === "need_password") {
          setNeed2fa(true);
        } else if (res.status === "authorized") {
          toast.success(`Telegram conectado (${res.accountLabel || "conta oficial"})!`);
          setLoginId(null);
          await onImported();
        } else if (res.status === "error" && res.error) {
          toast.error(res.error);
          setLoginId(null);
        }
      } catch {
      }
    }, 2200);
    return () => window.clearInterval(timer);
  }, [loginId, qrUrl, connection.connected, onImported]);
  async function loadGroups() {
    setLoadingGroups(true);
    try {
      const list = await listTelegramGroupsFn();
      setGroups(list);
    } catch (err) {
      toast.error(err?.message || "Erro ao listar grupos do Telegram.");
    } finally {
      setLoadingGroups(false);
    }
  }
  reactExports.useEffect(() => {
    if (connection.connected) {
      loadGroups();
    }
  }, [connection.connected]);
  async function handleStartQr() {
    setStartingQr(true);
    setNeed2fa(false);
    try {
      const res = await startTelegramQrFn();
      setLoginId(res.loginId);
      setQrUrl(res.qrUrl);
    } catch (err) {
      toast.error(err?.message || "Erro ao iniciar QR Code do Telegram.");
    } finally {
      setStartingQr(false);
    }
  }
  async function handleSubmit2fa(e) {
    e.preventDefault();
    if (!loginId || !password2fa) return;
    try {
      const res = await submitTelegram2faFn({ data: { loginId, password: password2fa } });
      if (res.authorized) {
        toast.success(`Telegram conectado (${res.accountLabel})!`);
        setLoginId(null);
        setPassword2fa("");
        await onImported();
      }
    } catch (err) {
      toast.error(err?.message || "Senha 2FA inválida.");
    }
  }
  async function handleImportGroups() {
    setImporting(true);
    try {
      const payload = Array.from(selectedGroups.entries()).map(([id, title]) => ({ id, title }));
      const res = await importTelegramGroupsFn({ data: { groups: payload } });
      toast.success(`${res.importedCount} mídia(s) importada(s) dos grupos do Telegram!`);
      setSelectedGroups(/* @__PURE__ */ new Map());
      await onImported();
    } catch (err) {
      toast.error(err?.message || "Erro ao importar mídias dos grupos.");
    } finally {
      setImporting(false);
    }
  }
  async function handleDisconnect() {
    try {
      await disconnectTelegramFn();
      toast.success("Conta Telegram desconectada.");
      await onImported();
      onClose();
    } catch (err) {
      toast.error(err?.message || "Erro ao desconectar Telegram.");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-[150] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0b0c10] text-white shadow-2xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between border-b border-white/10 px-5 py-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "h-5 w-5 text-sky-400" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-base font-semibold", children: "Conectar Telegram" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-400", children: "Autenticação oficial MTProto por QR Code no app do Telegram" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: onClose,
          className: "rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-5 w-5" })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 space-y-4 overflow-y-auto p-5", children: !envStatus.telegramMtprotoConfigured ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-200", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold", children: "Configuração de API oficial do Telegram necessária" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-amber-100/80", children: [
        "Para autenticação oficial MTProto por QR Code (que acessa seus grupos e histórico permitido), obtenha suas chaves em ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "underline", children: "https://my.telegram.org" }),
        " e adicione no Netlify:"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "list-disc space-y-1 pl-5 font-mono text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "TELEGRAM_API_ID" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "TELEGRAM_API_HASH" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-amber-100/80", children: [
        "Alternativa: ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("code", { className: "rounded bg-black/40 px-1", children: "TELEGRAM_BOT_TOKEN" }),
        " para receber apenas novas mídias em grupos onde o bot for adicionado (Bot API não importa histórico antigo)."
      ] })
    ] }) : !connection.connected ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 rounded-xl border border-white/10 bg-white/[0.03] p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2.5 text-xs text-zinc-300", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { className: "mt-0.5 h-4 w-4 shrink-0 text-sky-400" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
            "No aplicativo oficial do Telegram no celular, vá em",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Configurações → Dispositivos → Conectar Desktop" }),
            " e escaneie o QR Code abaixo. A sessão fica criptografada exclusivamente no servidor."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] text-amber-300/90", children: [
            "Nota técnica: no plano serverless do Netlify, o QR Code MTProto pode expirar se a conexão WebSocket for encerrada entre requisições. Caso o QR não conclua após escanear, utilize um servidor dedicado com sessão persistente ou o Bot oficial (",
            /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: "TELEGRAM_BOT_TOKEN" }),
            ") para receber novas mídias automaticamente."
          ] })
        ] })
      ] }),
      !loginId ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          onClick: handleStartQr,
          disabled: startingQr,
          className: "w-full gap-2 bg-sky-600 font-semibold text-white hover:bg-sky-500",
          children: [
            startingQr ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(QrCode, { className: "h-4 w-4" }),
            "GERAR QR CODE OFICIAL DO TELEGRAM"
          ]
        }
      ) : need2fa ? /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit2fa, className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-300", children: "Sua conta possui verificação em duas etapas (2FA) no Telegram. Informe sua senha 2FA:" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            type: "password",
            value: password2fa,
            onChange: (e) => setPassword2fa(e.target.value),
            placeholder: "Senha 2FA do Telegram",
            className: "border-white/15 bg-black/60 text-white"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "submit", className: "w-full bg-sky-600 text-white hover:bg-sky-500", children: "Confirmar 2FA" })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-3 py-2", children: [
        qrDataUrl && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: qrDataUrl,
            alt: "QR Code oficial do Telegram",
            className: "rounded-xl border border-white/15 bg-white p-2"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-zinc-400", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin text-sky-400" }),
          "Aguardando autorização no aplicativo do Telegram..."
        ] })
      ] })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2 rounded-xl border border-sky-500/30 bg-sky-500/10 px-4 py-3 text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-sky-300", children: "Conectado:" }),
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white", children: connection.accountLabel })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              size: "sm",
              variant: "outline",
              onClick: loadGroups,
              disabled: loadingGroups,
              className: "h-8 gap-1.5 border-white/15 bg-black/40 text-xs",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "h-3.5 w-3.5" }),
                "Atualizar grupos"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              size: "sm",
              variant: "outline",
              onClick: handleDisconnect,
              className: "h-8 gap-1.5 border-red-500/40 bg-red-500/10 text-xs text-red-300 hover:bg-red-500/20",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Unplug, { className: "h-3.5 w-3.5" }),
                "Desconectar"
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-h-72 space-y-1.5 overflow-y-auto rounded-xl border border-white/10 bg-black/40 p-3", children: loadingGroups ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center py-10 text-xs text-zinc-400", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "mr-2 h-4 w-4 animate-spin" }),
        "Consultando grupos e canais..."
      ] }) : groups.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "py-8 text-center text-xs text-zinc-500", children: "Nenhum grupo ou canal encontrado nesta conta." }) : groups.map((grp) => {
        const checked = selectedGroups.has(grp.id);
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            onClick: () => {
              setSelectedGroups((prev) => {
                const next = new Map(prev);
                if (next.has(grp.id)) next.delete(grp.id);
                else next.set(grp.id, grp.title);
                return next;
              });
            },
            className: "flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2.5 text-xs hover:border-white/20",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-w-0 items-center gap-2.5", children: [
              checked ? /* @__PURE__ */ jsxRuntimeExports.jsx(SquareCheckBig, { className: "h-4 w-4 shrink-0 text-sky-400" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Square, { className: "h-4 w-4 shrink-0 text-zinc-400" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-4 w-4 shrink-0 text-zinc-400" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate font-medium text-white", children: grp.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[11px] text-zinc-500", children: [
                  grp.type,
                  grp.participantsCount ? ` · ${grp.participantsCount} membros` : ""
                ] })
              ] })
            ] })
          },
          grp.id
        );
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          onClick: handleImportGroups,
          disabled: importing || selectedGroups.size === 0,
          className: "bg-sky-600 text-xs font-semibold text-white hover:bg-sky-500",
          children: importing ? "Importando mídias..." : `Importar dos grupos selecionados (${selectedGroups.size})`
        }
      ) })
    ] }) })
  ] }) });
}
function SmartGalleryStudio({ isAdminMode = false, onClose, onUseInHalftone }) {
  const [loading, setLoading] = reactExports.useState(true);
  const [authRequired, setAuthRequired] = reactExports.useState(false);
  const [images, setImages] = reactExports.useState([]);
  const [config, setConfig] = reactExports.useState(DEFAULT_COVERFLOW_CONFIG);
  const [connections, setConnections] = reactExports.useState({
    google_drive: {
      provider: "google_drive",
      connected: false,
      accountLabel: null,
      lastSyncAt: null,
      selectedContainers: [],
      configuredInEnv: false
    },
    telegram: {
      provider: "telegram",
      connected: false,
      accountLabel: null,
      lastSyncAt: null,
      selectedContainers: [],
      configuredInEnv: false
    }
  });
  const [envStatus, setEnvStatus] = reactExports.useState({
    googleDriveConfigured: false,
    googlePickerConfigured: false,
    telegramMtprotoConfigured: false,
    telegramBotConfigured: false,
    aiConfigured: false,
    encryptionConfigured: false
  });
  const [viewMode, setViewMode] = reactExports.useState("coverflow");
  const [quickFilter, setQuickFilter] = reactExports.useState("all");
  const [searchQuery, setSearchQuery] = reactExports.useState("");
  const [categoryFilter, setCategoryFilter] = reactExports.useState("all");
  const [containerFilter, setContainerFilter] = reactExports.useState("all");
  const [dateFilter, setDateFilter] = reactExports.useState("all");
  const [activeIndex, setActiveIndex] = reactExports.useState(0);
  const [selectedIds, setSelectedIds] = reactExports.useState(/* @__PURE__ */ new Set());
  const [showSettings, setShowSettings] = reactExports.useState(false);
  const [showDriveModal, setShowDriveModal] = reactExports.useState(false);
  const [showTelegramModal, setShowTelegramModal] = reactExports.useState(false);
  const [organizingAi, setOrganizingAi] = reactExports.useState(false);
  const [aiProgress, setAiProgress] = reactExports.useState(null);
  const [stats, setStats] = reactExports.useState(() => {
    if (typeof window === "undefined") return { views: {}, downloads: {} };
    try {
      const saved = window.localStorage.getItem("dtflexdrive_stats_v1");
      if (saved) return JSON.parse(saved);
    } catch {
    }
    return { views: {}, downloads: {} };
  });
  const [fullscreenImg, setFullscreenImg] = reactExports.useState(null);
  const trackView = reactExports.useCallback((img) => {
    setStats((prev) => {
      const next = {
        ...prev,
        views: { ...prev.views, [img.id]: (prev.views[img.id] || 0) + 1 }
      };
      try {
        window.localStorage.setItem("dtflexdrive_stats_v1", JSON.stringify(next));
      } catch {
      }
      return next;
    });
  }, []);
  const trackDownload = reactExports.useCallback((img) => {
    setStats((prev) => {
      const next = {
        ...prev,
        downloads: { ...prev.downloads, [img.id]: (prev.downloads[img.id] || 0) + 1 }
      };
      try {
        window.localStorage.setItem("dtflexdrive_stats_v1", JSON.stringify(next));
      } catch {
      }
      return next;
    });
  }, []);
  const [editingImg, setEditingImg] = reactExports.useState(null);
  const [editCategory, setEditCategory] = reactExports.useState("");
  const [editTags, setEditTags] = reactExports.useState("");
  const loadDashboard = reactExports.useCallback(async () => {
    setLoading(true);
    try {
      const data = await getGalleryDashboard();
      setImages(data.images);
      setConfig(data.config);
      setConnections(data.connections);
      setEnvStatus(data.envStatus);
      setAuthRequired(false);
    } catch (err) {
      if (String(err?.message || "").includes("não autorizado")) {
        setAuthRequired(true);
      } else {
        toast.error(err?.message || "Erro ao carregar Minha Biblioteca de Imagens.");
      }
    } finally {
      setLoading(false);
    }
  }, []);
  reactExports.useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);
  reactExports.useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("drive") === "connected") {
      toast.success("Google Drive conectado! Escolha as pastas para importar.");
      setShowDriveModal(true);
      window.history.replaceState({}, "", window.location.pathname);
    } else if (params.get("driveError")) {
      toast.error(`Erro no Google Drive: ${params.get("driveError")}`);
      window.history.replaceState({}, "", window.location.pathname);
    }
  }, []);
  const duplicateHashes = reactExports.useMemo(() => {
    const counts = /* @__PURE__ */ new Map();
    for (const img of images) {
      if (img.duplicateHash) {
        counts.set(img.duplicateHash, (counts.get(img.duplicateHash) || 0) + 1);
      }
    }
    const dups = /* @__PURE__ */ new Set();
    for (const [h, c] of counts.entries()) {
      if (c > 1) dups.add(h);
    }
    return dups;
  }, [images]);
  const categories = reactExports.useMemo(() => {
    const set = /* @__PURE__ */ new Set();
    for (const img of images) {
      if (img.aiCategory) set.add(img.aiCategory);
    }
    return Array.from(set).sort();
  }, [images]);
  const containers = reactExports.useMemo(() => {
    const set = /* @__PURE__ */ new Set();
    for (const img of images) {
      if (img.sourceContainer) set.add(img.sourceContainer);
    }
    return Array.from(set).sort();
  }, [images]);
  const filteredImages = reactExports.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const now = Date.now();
    const hasShirtPrintCategories = images.some((i) => i.aiCategory && i.aiCategory !== "Outros");
    return images.filter((img) => {
      if (!isAdminMode && hasShirtPrintCategories && img.aiCategory === "Outros") return false;
      if (quickFilter === "google_drive" && img.source !== "google_drive") return false;
      if (quickFilter === "telegram" && img.source !== "telegram") return false;
      if (quickFilter === "favorites" && !img.isFavorite) return false;
      if (quickFilter === "uncategorized" && img.aiCategory) return false;
      if (quickFilter === "duplicates" && (!img.duplicateHash || !duplicateHashes.has(img.duplicateHash)))
        return false;
      if (quickFilter === "recent") {
        const ts = new Date(img.publishedAt || img.createdAt).getTime();
        if (now - ts > 7 * 864e5) return false;
      }
      if (categoryFilter !== "all" && img.aiCategory !== categoryFilter) return false;
      if (containerFilter !== "all" && img.sourceContainer !== containerFilter) return false;
      if (dateFilter !== "all") {
        const days = dateFilter === "7d" ? 7 : 30;
        const ts = new Date(img.publishedAt || img.createdAt).getTime();
        if (now - ts > days * 864e5) return false;
      }
      if (q) {
        const hay = [
          img.originalName,
          img.aiCategory || "",
          img.aiSubject || "",
          img.sourceContainer,
          ...img.aiTags || []
        ].join(" ").toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [images, isAdminMode, quickFilter, categoryFilter, containerFilter, dateFilter, searchQuery, duplicateHashes]);
  const handleUpdateConfig = reactExports.useCallback((patch) => {
    setConfig((prev) => {
      const next = { ...prev, ...patch };
      saveCoverflowConfigFn({ data: { config: next } }).catch(() => {
      });
      return next;
    });
  }, []);
  async function handleOrganizeWithAI() {
    const queue = selectedIds.size > 0 ? images.filter((img) => selectedIds.has(img.id)) : images.filter((img) => !img.aiCategory);
    if (queue.length === 0) {
      toast.info("Todas as imagens já estão organizadas pela IA.");
      return;
    }
    setOrganizingAi(true);
    let processed = 0;
    let firstError = null;
    try {
      for (let i = 0; i < queue.length; i += 1) {
        const current = queue[i];
        setAiProgress({
          current: i + 1,
          total: queue.length,
          percent: Math.round(i / queue.length * 100),
          currentName: current.originalName
        });
        try {
          const res = await organizeImagesAiFn({ data: { imageIds: [current.id] } });
          processed += res.processed ?? 1;
          if (res.errors?.length && !firstError) firstError = res.errors[0];
        } catch (err) {
          if (!firstError) firstError = `${current.originalName}: ${err?.message || "erro"}`;
        }
        setAiProgress({
          current: i + 1,
          total: queue.length,
          percent: Math.round((i + 1) / queue.length * 100),
          currentName: current.originalName
        });
      }
      toast.success(`IA organizou ${processed} de ${queue.length} imagem(ns)!`);
      if (firstError) toast.error(`Falha em: ${firstError}`);
      await loadDashboard();
    } catch (err) {
      toast.error(err?.message || "Erro ao organizar imagens com IA.");
    } finally {
      setOrganizingAi(false);
      setTimeout(() => setAiProgress(null), 1500);
    }
  }
  async function handleToggleFavorite(img) {
    const nextFav = !img.isFavorite;
    setImages((prev) => prev.map((x) => x.id === img.id ? { ...x, isFavorite: nextFav } : x));
    try {
      await toggleFavoriteImageFn({ data: { id: img.id, isFavorite: nextFav } });
    } catch {
      toast.error("Não foi possível atualizar favorito.");
    }
  }
  async function handleRemoveSelected(ids) {
    if (ids.length === 0) return;
    try {
      await removeGalleryImagesFn({ data: { ids } });
      setImages((prev) => prev.filter((x) => !ids.includes(x.id)));
      setSelectedIds(/* @__PURE__ */ new Set());
      toast.success("Removido da biblioteca (arquivos originais preservados no Drive/Telegram).");
    } catch (err) {
      toast.error(err?.message || "Erro ao remover da biblioteca.");
    }
  }
  async function handleRenameCategory() {
    if (categoryFilter === "all") return;
    const nextName = window.prompt(`Renomear categoria "${categoryFilter}" para:`, categoryFilter);
    if (!nextName || !nextName.trim() || nextName.trim() === categoryFilter) return;
    try {
      await renameCategoryFn({ data: { from: categoryFilter, to: nextName.trim() } });
      toast.success("Categoria renomeada!");
      setCategoryFilter(nextName.trim());
      await loadDashboard();
    } catch (err) {
      toast.error(err?.message || "Erro ao renomear categoria.");
    }
  }
  async function handleSaveImageMeta(e) {
    e.preventDefault();
    if (!editingImg) return;
    const tags = editTags.split(",").map((t) => t.trim().toLowerCase()).filter(Boolean);
    try {
      await updateImageMetaFn({
        data: { id: editingImg.id, aiCategory: editCategory || "Outros", aiTags: tags }
      });
      toast.success("Etiquetas atualizadas!");
      setEditingImg(null);
      await loadDashboard();
    } catch (err) {
      toast.error(err?.message || "Erro ao salvar etiquetas.");
    }
  }
  async function handleCopyImage(img) {
    try {
      const res = await fetch(img.secureRef);
      const blob = await res.blob();
      await navigator.clipboard.write([new ClipboardItem({ [blob.type]: blob })]);
      toast.success("Imagem copiada para a área de transferência!");
    } catch {
      toast.error("Seu navegador bloqueou a cópia direta desta imagem.");
    }
  }
  const lastSync = connections.google_drive.lastSyncAt || connections.telegram.lastSyncAt ? new Date(
    connections.google_drive.lastSyncAt || connections.telegram.lastSyncAt || ""
  ).toLocaleString("pt-BR") : "Nunca sincronizado";
  const connectedContainersCount = connections.google_drive.selectedContainers.length + connections.telegram.selectedContainers.length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-[#060608] text-white", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "sticky top-0 z-40 border-b border-white/10 bg-[#08090d]/90 backdrop-blur-xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          onClose ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              variant: "outline",
              size: "sm",
              onClick: onClose,
              className: "h-9 gap-1.5 border-white/15 bg-white/5 text-xs",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" }),
                "Voltar"
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href: "/app",
              className: "inline-flex h-9 items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3 text-xs hover:bg-white/10",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" }),
                "DTFLEXPRO"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-base font-bold tracking-tight sm:text-lg", children: "DTFlexDrive" }) })
        ] }),
        isAdminMode && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              size: "sm",
              onClick: () => setShowDriveModal(true),
              className: "h-9 gap-1.5 bg-white/10 text-xs font-semibold text-white hover:bg-white/20",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Cloud, { className: "h-4 w-4 text-emerald-400" }),
                "CONECTAR GOOGLE DRIVE"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              size: "sm",
              onClick: () => setShowTelegramModal(true),
              className: "h-9 gap-1.5 bg-sky-600/90 text-xs font-semibold text-white hover:bg-sky-500",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "h-4 w-4" }),
                "CONECTAR TELEGRAM"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              size: "sm",
              onClick: handleOrganizeWithAI,
              disabled: organizingAi || images.length === 0,
              className: "h-9 gap-1.5 bg-[#ea011a] text-xs font-semibold text-white hover:bg-[#c80016]",
              children: [
                organizingAi ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-4 w-4" }),
                "ORGANIZAR IMAGENS COM IA"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              size: "sm",
              variant: "outline",
              onClick: () => setShowSettings((s) => !s),
              className: "h-9 gap-1.5 border-white/15 bg-white/5 text-xs",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Settings, { className: "h-4 w-4" }),
                "Configurações"
              ]
            }
          )
        ] })
      ] }),
      isAdminMode && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex max-w-7xl flex-wrap items-center gap-3 border-t border-white/5 px-4 py-2 text-[11px] text-zinc-400", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: `h-2 w-2 rounded-full ${connections.google_drive.connected ? "bg-emerald-400" : "bg-zinc-600"}`
            }
          ),
          "Google Drive: ",
          connections.google_drive.connected ? "Conectado" : "Desconectado"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: `h-2 w-2 rounded-full ${connections.telegram.connected ? "bg-sky-400" : "bg-zinc-600"}`
            }
          ),
          "Telegram: ",
          connections.telegram.connected ? "Conectado" : "Desconectado"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          "Última sincronização: ",
          lastSync
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          "Imagens: ",
          images.length
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          "Pastas/Grupos: ",
          connectedContainersCount
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          "Categorias: ",
          categories.length
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "mx-auto max-w-7xl space-y-5 px-4 py-6", children: [
      authRequired && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl border border-amber-500/30 bg-amber-500/10 p-6 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-amber-200", children: "Faça login na sua conta DTFLEXPRO para acessar sua Biblioteca 3D privada" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-amber-100/80", children: "Suas conexões com Google Drive e Telegram são criptografadas por usuário." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "a",
          {
            href: "/login",
            className: "mt-3 inline-flex rounded-lg bg-[#ea011a] px-4 py-2 text-xs font-semibold text-white",
            children: "Entrar na minha conta"
          }
        )
      ] }),
      isAdminMode && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-white/10 bg-[#0d0e13] p-3.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] uppercase tracking-wider text-zinc-400", children: "Estampas Organizadas" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 flex items-baseline justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xl font-bold text-white", children: [
              images.filter((i) => Boolean(i.aiCategory)).length,
              " / ",
              images.length
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-[#ff707e]", children: images.length > 0 ? `${Math.round(images.filter((i) => Boolean(i.aiCategory)).length / images.length * 100)}%` : "0%" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "h-full rounded-full bg-[#ea011a] transition-all duration-300",
              style: {
                width: images.length > 0 ? `${Math.round(images.filter((i) => Boolean(i.aiCategory)).length / images.length * 100)}%` : "0%"
              }
            }
          ) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-white/10 bg-[#0d0e13] p-3.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] uppercase tracking-wider text-zinc-400", children: "Visualizações" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-xl font-bold text-sky-400", children: Object.values(stats.views).reduce((a, b) => a + b, 0) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-white/10 bg-[#0d0e13] p-3.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] uppercase tracking-wider text-zinc-400", children: "Downloads" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-xl font-bold text-emerald-400", children: Object.values(stats.downloads).reduce((a, b) => a + b, 0) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-white/10 bg-[#0d0e13] p-3.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] uppercase tracking-wider text-zinc-400", children: "Categorias Criadas" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-xl font-bold text-white", children: categories.length })
        ] })
      ] }),
      organizingAi && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 rounded-xl border border-[#ea011a]/40 bg-[#ea011a]/10 px-4 py-3 text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin text-[#ea011a]" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-white", children: aiProgress ? `Organizando ${aiProgress.current} de ${aiProgress.total}: ${aiProgress.currentName}` : "Preparando análise visual com IA..." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono font-bold text-[#ff707e]", children: [
            aiProgress?.percent ?? 0,
            "%"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 w-full overflow-hidden rounded-full bg-black/50", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "h-full rounded-full bg-[#ea011a] transition-all duration-300",
            style: { width: `${aiProgress?.percent ?? 0}%` }
          }
        ) })
      ] }),
      showSettings && /* @__PURE__ */ jsxRuntimeExports.jsx(
        CoverflowSettingsPanel,
        {
          config,
          onChange: handleUpdateConfig,
          onReset: () => handleUpdateConfig(DEFAULT_COVERFLOW_CONFIG),
          onClose: () => setShowSettings(false)
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 rounded-2xl border border-white/10 bg-[#0d0e13] p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: [
            ["all", "Todas"],
            ["google_drive", "Google Drive"],
            ["telegram", "Telegram"],
            ["favorites", "Favoritas"],
            ["recent", "Recentes"],
            ["uncategorized", "Não categorizadas"],
            ["duplicates", "Duplicadas"]
          ].map(([key, label]) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => {
                setQuickFilter(key);
                setActiveIndex(0);
              },
              className: `rounded-full px-3 py-1.5 text-xs font-medium transition ${quickFilter === key ? "bg-[#ea011a] text-white" : "border border-white/10 bg-white/5 text-zinc-300 hover:bg-white/10"}`,
              children: label
            },
            key
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 rounded-lg border border-white/10 bg-black/50 p-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => setViewMode("coverflow"),
                className: `inline-flex items-center gap-1 rounded px-2.5 py-1 text-xs ${viewMode === "coverflow" ? "bg-[#ea011a] text-white" : "text-zinc-400 hover:text-white"}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Layers, { className: "h-3.5 w-3.5" }),
                  "DTFlexDrive"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => setViewMode("grid"),
                className: `inline-flex items-center gap-1 rounded px-2.5 py-1 text-xs ${viewMode === "grid" ? "bg-[#ea011a] text-white" : "text-zinc-400 hover:text-white"}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Grid3x3, { className: "h-3.5 w-3.5" }),
                  "Grade"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => setViewMode("list"),
                className: `inline-flex items-center gap-1 rounded px-2.5 py-1 text-xs ${viewMode === "list" ? "bg-[#ea011a] text-white" : "text-zinc-400 hover:text-white"}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(List, { className: "h-3.5 w-3.5" }),
                  "Lista"
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-zinc-500" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: searchQuery,
                onChange: (e) => setSearchQuery(e.target.value),
                placeholder: "Pesquisar por palavra, tag, nome...",
                className: "border-white/15 bg-black/50 pl-9 text-xs text-white"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "select",
              {
                value: categoryFilter,
                onChange: (e) => setCategoryFilter(e.target.value),
                className: "h-9 flex-1 rounded-md border border-white/15 bg-black/50 px-2.5 text-xs text-white",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "all", children: "Todas as categorias" }),
                  categories.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: cat, children: cat }, cat))
                ]
              }
            ),
            categoryFilter !== "all" && /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                size: "sm",
                variant: "outline",
                onClick: handleRenameCategory,
                className: "h-9 border-white/15 bg-black/50 px-2.5 text-xs",
                title: "Renomear categoria",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { className: "h-3.5 w-3.5" })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              value: containerFilter,
              onChange: (e) => setContainerFilter(e.target.value),
              className: "h-9 rounded-md border border-white/15 bg-black/50 px-2.5 text-xs text-white",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "all", children: "Todas as pastas e grupos" }),
                containers.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: c, children: c }, c))
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "select",
              {
                value: dateFilter,
                onChange: (e) => setDateFilter(e.target.value),
                className: "h-9 flex-1 rounded-md border border-white/15 bg-black/50 px-2.5 text-xs text-white",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "all", children: "Qualquer data" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "7d", children: "Últimos 7 dias" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "30d", children: "Últimos 30 dias" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                size: "sm",
                variant: "outline",
                onClick: loadDashboard,
                className: "h-9 border-white/15 bg-black/50 px-2.5 text-xs",
                title: "Atualizar biblioteca",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "h-3.5 w-3.5" })
              }
            )
          ] })
        ] }),
        selectedIds.size > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            selectedIds.size,
            " imagem(ns) selecionada(s)"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                size: "sm",
                onClick: handleOrganizeWithAI,
                className: "h-7 bg-[#ea011a] text-xs",
                children: "Organizar selecionadas com IA"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                size: "sm",
                variant: "outline",
                onClick: () => handleRemoveSelected(Array.from(selectedIds)),
                className: "h-7 border-red-500/40 bg-red-500/10 text-xs text-red-300",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "mr-1 h-3.5 w-3.5" }),
                  "Remover da biblioteca"
                ]
              }
            )
          ] })
        ] })
      ] }),
      loading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-72 items-center justify-center rounded-2xl border border-white/10 bg-[#0d0e13] text-sm text-zinc-400", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "mr-2 h-5 w-5 animate-spin text-[#ea011a]" }),
        "Carregando biblioteca..."
      ] }) : viewMode === "coverflow" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        CoverflowStage,
        {
          images: filteredImages,
          config,
          activeIndex,
          onActiveIndexChange: setActiveIndex,
          onToggleFavorite: handleToggleFavorite,
          onOpenFullscreen: (img) => {
            trackView(img);
            setFullscreenImg(img);
          },
          onTrackDownload: trackDownload,
          onUseInHalftone: onUseInHalftone ? (img) => onUseInHalftone({ url: img.secureRef, name: img.originalName }) : void 0,
          onUpdateConfig: handleUpdateConfig
        }
      ) : viewMode === "grid" ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4", children: filteredImages.map((img) => {
        const checked = selectedIds.has(img.id);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "group overflow-hidden rounded-xl border border-white/10 bg-[#0d0e13] transition hover:border-[#ea011a]/60",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-square bg-black/60", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: img.thumbnailUrl || img.secureRef,
                    alt: img.originalName,
                    loading: "lazy",
                    className: "h-full w-full object-contain"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      setSelectedIds((prev) => {
                        const next = new Set(prev);
                        if (next.has(img.id)) next.delete(img.id);
                        else next.add(img.id);
                        return next;
                      });
                    },
                    className: "absolute left-2 top-2 rounded bg-black/70 p-1 text-white",
                    children: checked ? /* @__PURE__ */ jsxRuntimeExports.jsx(SquareCheckBig, { className: "h-4 w-4 text-[#ea011a]" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Square, { className: "h-4 w-4" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => handleToggleFavorite(img),
                    className: "absolute right-2 top-2 rounded-full bg-black/70 p-1.5 text-white",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Heart,
                      {
                        className: `h-4 w-4 ${img.isFavorite ? "fill-[#ea011a] text-[#ea011a]" : ""}`
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setFullscreenImg(img),
                    className: "absolute bottom-2 right-2 rounded-full bg-black/70 p-1.5 text-white opacity-0 transition group-hover:opacity-100",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Maximize2, { className: "h-4 w-4" })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 p-2.5 text-xs", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate rounded bg-[#ea011a]/20 px-2 py-0.5 text-[11px] font-medium text-[#ff707e]", children: img.aiCategory || "Sem categoria" }),
                  isAdminMode && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => {
                        setEditingImg(img);
                        setEditCategory(img.aiCategory || "Camisas");
                        setEditTags((img.aiTags || []).join(", "));
                      },
                      className: "text-[11px] text-zinc-400 hover:text-white",
                      children: "Categoria"
                    }
                  )
                ] }),
                img.aiSubject && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate text-[11px] text-zinc-300", title: img.aiSubject, children: img.aiSubject }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 pt-0.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "a",
                    {
                      href: `${img.secureRef}&download=1`,
                      onClick: () => trackDownload(img),
                      className: "inline-flex flex-1 items-center justify-center gap-1 rounded border border-white/15 bg-white/5 px-2 py-1 text-[11px] text-white hover:border-emerald-400 hover:bg-emerald-500/20",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3 w-3" }),
                        "Baixar"
                      ]
                    }
                  ),
                  onUseInHalftone && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => onUseInHalftone({ url: img.secureRef, name: img.aiSubject || img.originalName }),
                      className: "flex-1 rounded bg-[#ea011a] px-2 py-1 text-[11px] font-semibold text-white hover:bg-[#c80016]",
                      children: "Halftone"
                    }
                  )
                ] })
              ] })
            ]
          },
          img.id
        );
      }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto rounded-2xl border border-white/10 bg-[#0d0e13]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-left text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "border-b border-white/10 text-zinc-400", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3", children: "Imagem" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3", children: "Nome" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3", children: "Fonte / Pasta ou Grupo" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3", children: "Categoria IA" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3", children: "Formato" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3 text-right", children: "Ações" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-white/5", children: filteredImages.map((img) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "hover:bg-white/[0.02]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: img.thumbnailUrl || img.secureRef,
              alt: img.originalName,
              loading: "lazy",
              className: "h-12 w-12 rounded object-contain bg-black"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 font-medium text-white", children: img.originalName }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "p-3 text-zinc-400", children: [
            img.source === "google_drive" ? "Google Drive" : "Telegram",
            " ·",
            " ",
            img.sourceContainer
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded bg-[#ea011a]/20 px-2 py-0.5 text-[11px] text-[#ff707e]", children: img.aiCategory || "Não categorizada" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 uppercase text-zinc-400", children: img.format }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setFullscreenImg(img),
                className: "rounded border border-white/10 p-1.5 hover:bg-white/10",
                title: "Tela cheia",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Maximize2, { className: "h-3.5 w-3.5" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: `${img.secureRef}&download=1`,
                className: "rounded border border-white/10 p-1.5 hover:bg-white/10",
                title: "Baixar",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3.5 w-3.5" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => handleRemoveSelected([img.id]),
                className: "rounded border border-red-500/30 p-1.5 text-red-400 hover:bg-red-500/10",
                title: "Remover da biblioteca",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5" })
              }
            )
          ] }) })
        ] }, img.id)) })
      ] }) })
    ] }),
    showDriveModal && /* @__PURE__ */ jsxRuntimeExports.jsx(
      ConnectDriveModal,
      {
        connection: connections.google_drive,
        envStatus,
        onClose: () => setShowDriveModal(false),
        onImported: loadDashboard
      }
    ),
    showTelegramModal && /* @__PURE__ */ jsxRuntimeExports.jsx(
      ConnectTelegramModal,
      {
        connection: connections.telegram,
        envStatus,
        onClose: () => setShowTelegramModal(false),
        onImported: loadDashboard
      }
    ),
    fullscreenImg && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed inset-0 z-[170] flex flex-col bg-black/95 p-4 backdrop-blur-md", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-white", children: fullscreenImg.originalName }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-zinc-400", children: [
            fullscreenImg.source === "google_drive" ? "Google Drive" : "Telegram",
            " ·",
            " ",
            fullscreenImg.sourceContainer,
            fullscreenImg.aiCategory ? ` · ${fullscreenImg.aiCategory}` : ""
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              size: "sm",
              variant: "outline",
              onClick: () => handleCopyImage(fullscreenImg),
              className: "h-8 gap-1.5 border-white/15 bg-white/5 text-xs",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "h-3.5 w-3.5" }),
                "Copiar"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href: `${fullscreenImg.secureRef}&download=1`,
              onClick: () => trackDownload(fullscreenImg),
              className: "inline-flex h-8 items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3 text-xs text-white hover:bg-white/10",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3.5 w-3.5" }),
                "Baixar"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setFullscreenImg(null),
              className: "rounded-lg p-1.5 text-zinc-300 hover:bg-white/10",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-5 w-5" })
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-1 items-center justify-center overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: fullscreenImg.secureRef,
          alt: fullscreenImg.originalName,
          className: "max-h-full max-w-full object-contain"
        }
      ) })
    ] }),
    editingImg && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-[170] flex items-center justify-center bg-black/80 p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "form",
      {
        onSubmit: handleSaveImageMeta,
        className: "w-full max-w-md space-y-4 rounded-2xl border border-white/15 bg-[#0d0e13] p-5 text-white",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold", children: "Editar Categoria e Etiquetas" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setEditingImg(null), children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4 text-zinc-400" }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-zinc-400", children: "Categoria" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "select",
              {
                value: editCategory,
                onChange: (e) => setEditCategory(e.target.value),
                className: "h-9 w-full rounded-md border border-white/15 bg-black/60 px-2.5 text-xs text-white",
                children: AI_CATEGORIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: c, children: c }, c))
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-zinc-400", children: "Etiquetas (separadas por vírgula)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: editTags,
                onChange: (e) => setEditTags(e.target.value),
                className: "border-white/15 bg-black/60 text-xs text-white"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", variant: "outline", size: "sm", onClick: () => setEditingImg(null), children: "Cancelar" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "submit", size: "sm", className: "bg-[#ea011a] text-white", children: "Salvar" })
          ] })
        ]
      }
    ) })
  ] });
}
const EMPTY = {
  codes: [],
  payments: [],
  logs: [],
  deviceAttempts: [],
  metrics: {
    totalCodes: 0,
    activeCodes: 0,
    uniqueClients: 0,
    monthly: []
  }
};
function AdminPage() {
  const verifyPassword = useServerFn(verifyAdminPassword);
  const readSession = useServerFn(getAdminSession);
  const readDashboard = useServerFn(getAdminDashboardData);
  const revoke = useServerFn(revokeAccess);
  const removeAccount = useServerFn(deleteAccess);
  const setDevices = useServerFn(updateDeviceLimit);
  const resetSession = useServerFn(resetActiveSession);
  const warnDevice = useServerFn(sendDeviceWarning);
  const generateManualCode = useServerFn(generateManualAccessCode);
  const regenerateCode = useServerFn(regenerateAccessCode);
  const saveExpiry = useServerFn(setAccessExpiry);
  const [expiryEmail, setExpiryEmail] = reactExports.useState("");
  const [expiryDate, setExpiryDate] = reactExports.useState("");
  const [expiryPlan, setExpiryPlan] = reactExports.useState("mensal");
  const registerProvisional = useServerFn(registerProvisionalAccess);
  const logout = useServerFn(logoutAdminSession);
  const [password, setPassword] = reactExports.useState("");
  const [manualEmail, setManualEmail] = reactExports.useState("");
  const [manualPlan, setManualPlan] = reactExports.useState("mensal");
  const [manualDays, setManualDays] = reactExports.useState("");
  const [manualDevices, setManualDevices] = reactExports.useState("1");
  const [provEmail, setProvEmail] = reactExports.useState("");
  const [provPlan, setProvPlan] = reactExports.useState("mensal");
  const [provDevices, setProvDevices] = reactExports.useState("1");
  const [provLoading, setProvLoading] = reactExports.useState(false);
  const [checking, setChecking] = reactExports.useState(true);
  const [authenticated, setAuthenticated] = reactExports.useState(false);
  const [loading, setLoading] = reactExports.useState(false);
  const [manualLoading, setManualLoading] = reactExports.useState(false);
  const [dashboard, setDashboard] = reactExports.useState(EMPTY);
  const [tab, setTab] = reactExports.useState("geral");
  const [codeSearch, setCodeSearch] = reactExports.useState("");
  const activateTrial = useServerFn(activateTrialAsPaid);
  async function loadDashboard() {
    try {
      const data = await readDashboard();
      setDashboard(data);
      return true;
    } catch {
      toast.error("Não foi possível carregar os dados do painel agora.");
      return false;
    }
  }
  reactExports.useEffect(() => {
    let active = true;
    let interval = null;
    (async () => {
      try {
        const session = await readSession();
        if (!active) return;
        setAuthenticated(Boolean(session.authenticated));
        if (session.authenticated) {
          await loadDashboard();
          interval = setInterval(() => {
            loadDashboard();
          }, 1e4);
        }
      } finally {
        if (active) setChecking(false);
      }
    })();
    return () => {
      active = false;
      if (interval) clearInterval(interval);
    };
  }, []);
  const maxMonthly = reactExports.useMemo(() => Math.max(1, ...dashboard.metrics.monthly.map((m) => m.total)), [dashboard.metrics.monthly]);
  const filteredCodes = reactExports.useMemo(() => {
    const term = codeSearch.trim().toLowerCase();
    if (!term) return dashboard.codes;
    return dashboard.codes.filter((c) => c.email.toLowerCase().includes(term) || c.access_code.toLowerCase().includes(term) || (c.phone ?? "").toLowerCase().includes(term));
  }, [dashboard.codes, codeSearch]);
  if (checking) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex min-h-screen items-center justify-center bg-background px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Carregando painel..." }) });
  }
  if (!authenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex min-h-screen items-center justify-center bg-background px-6 py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "w-full max-w-md rounded-lg bg-card/70 p-6 backdrop-blur", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6 space-y-2 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-[0.28em] text-muted-foreground", children: "Admin DTFLEXPRO" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-semibold tracking-tight text-foreground", children: "Entrar no painel" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Acesso restrito ao dono da ferramenta." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { className: "space-y-4", onSubmit: async (event) => {
        event.preventDefault();
        try {
          setLoading(true);
          const result = await verifyPassword({
            data: {
              password
            }
          });
          if (!result.ok) {
            toast.error("Credenciais inválidas");
            return;
          }
          setAuthenticated(true);
          setPassword("");
          await loadDashboard();
        } catch {
          toast.error("Credenciais inválidas");
        } finally {
          setLoading(false);
        }
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "admin-password", children: "Senha master" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "admin-password", type: "password", value: password, onChange: (event) => setPassword(event.target.value), required: true })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "submit", className: "w-full", disabled: loading, children: loading ? "Validando..." : "Entrar" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 text-center text-sm text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "text-foreground hover:text-primary", children: "Voltar para a landing page" }) })
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "min-h-screen bg-background px-6 py-8 text-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "flex flex-wrap items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: logo.url, alt: "DTFlexPRO", className: "h-16 w-auto md:h-20" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-[0.28em] text-muted-foreground", children: "Painel do proprietário" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-semibold tracking-tight", children: "Administração DTFLEXPRO" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", onClick: () => loadDashboard(), children: "Atualizar dados" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "ghost", onClick: async () => {
          await logout();
          setAuthenticated(false);
        }, children: "Sair" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "flex gap-2 border-b border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setTab("geral"), className: `px-4 py-2 text-sm font-medium border-b-2 transition-colors ${tab === "geral" ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`, children: "Geral" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setTab("drive"), className: `px-4 py-2 text-sm font-medium border-b-2 transition-colors ${tab === "drive" ? "border-[#ea011a] text-[#ea011a]" : "border-transparent text-muted-foreground hover:text-foreground"}`, children: "Drive (3D)" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setTab("halftone"), className: `px-4 py-2 text-sm font-medium border-b-2 transition-colors ${tab === "halftone" ? "border-[oklch(0.86_0.18_92)] text-[oklch(0.86_0.18_92)]" : "border-transparent text-muted-foreground hover:text-foreground"}`, children: "Pedidos Halftone" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => setTab("testes"), className: `px-4 py-2 text-sm font-medium border-b-2 transition-colors ${tab === "testes" ? "border-emerald-400 text-emerald-300" : "border-transparent text-muted-foreground hover:text-emerald-200"}`, children: [
        "Testes 7 dias (",
        dashboard.codes.filter((c) => c.is_trial).length,
        ")"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setTab("afiliados"), className: `px-4 py-2 text-sm font-medium border-b-2 transition-colors ${tab === "afiliados" ? "border-amber-400 text-amber-300" : "border-transparent text-muted-foreground hover:text-amber-200"}`, children: "Afiliados" })
    ] }),
    tab === "halftone" && /* @__PURE__ */ jsxRuntimeExports.jsx(HalftoneOrdersAdmin, {}),
    tab === "drive" && /* @__PURE__ */ jsxRuntimeExports.jsx(SmartGalleryStudio, { isAdminMode: true }),
    tab === "testes" && /* @__PURE__ */ jsxRuntimeExports.jsx(TrialSignupsSection, { codes: dashboard.codes.filter((c) => c.is_trial), onActivate: async (item, planCode) => {
      try {
        await activateTrial({
          data: {
            accessId: item.id,
            planCode
          }
        });
        toast.success(`Plano ${planCode} ativado para ${item.email}`);
        await loadDashboard();
      } catch {
        toast.error("Não foi possível ativar o plano");
      }
    }, onDelete: async (item) => {
      if (!confirm(`Excluir o teste de ${item.email}?`)) return;
      try {
        await removeAccount({
          data: {
            accessId: item.id
          }
        });
        toast.success("Teste excluído");
        await loadDashboard();
      } catch {
        toast.error("Não foi possível excluir");
      }
    } }),
    tab === "geral" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "grid gap-4 md:grid-cols-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { title: "Clientes únicos", value: String(dashboard.metrics.uniqueClients) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { title: "Códigos ativos", value: String(dashboard.metrics.activeCodes) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { title: "Códigos emitidos", value: String(dashboard.metrics.totalCodes) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { title: "Eventos de segurança", value: String(dashboard.logs.length) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DataCard, { title: "Acompanhamento dos pagamentos", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-3 md:grid-cols-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { title: "Aguardando liberação", value: String(dashboard.payments.filter((p) => p.status === "paid" && p.entitlement_status !== "granted").length) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { title: "E-mails pendentes", value: String(dashboard.payments.filter((p) => p.email_delivery_status === "failed").length) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { title: "Pagamentos com falha", value: String(dashboard.payments.filter((p) => p.status === "failed" || p.status === "expired").length) })
        ] }),
        dashboard.payments.some((p) => p.email_delivery_status === "failed") && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 space-y-2 text-sm text-muted-foreground", children: dashboard.payments.filter((p) => p.email_delivery_status === "failed").slice(0, 10).map((payment) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-md border border-border p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: payment.email }),
          " · acesso liberado, e-mail pendente de reenvio"
        ] }, payment.id)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DataCard, { title: "Vendas por mês (últimos 12 meses)", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-end gap-2 overflow-x-auto pb-2", children: dashboard.metrics.monthly.map((m) => {
          const heightPct = m.total / maxMonthly * 100;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-w-[44px] flex-col items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-32 w-full items-end justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-6 rounded-t bg-primary/80", style: {
              height: `${Math.max(4, heightPct)}%`
            }, title: `${m.total} (${m.mensal} mensal · ${m.anual} anual)` }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-muted-foreground", children: m.month.slice(5) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-foreground", children: m.total })
          ] }, m.month);
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-xs text-muted-foreground", children: "Total de códigos liberados (vendas) por mês — passe o mouse para ver mensal vs anual." })
      ] })
    ] }),
    tab === "afiliados" && /* @__PURE__ */ jsxRuntimeExports.jsx(AffiliateAdminSection, { forceOpen: true }),
    tab === "geral" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ExpiringMonthlySection, { codes: dashboard.codes, onRenew: async (item) => {
        try {
          const result = await generateManualCode({
            data: {
              email: item.email,
              planCode: item.plan_code ?? "mensal",
              deviceLimit: item.device_limit ?? 1
            }
          });
          toast.success(`Renovado! Novo código ${result.accessCode} enviado para ${result.email}.`);
          await loadDashboard();
        } catch {
          toast.error("Falha ao renovar acesso.");
        }
      }, onDelete: async (item) => {
        if (!confirm(`Excluir a conta de ${item.email}? Ele não conseguirá mais entrar e verá a mensagem para renovar com o admin.`)) return;
        try {
          await removeAccount({
            data: {
              accessId: item.id
            }
          });
          toast.success(`Conta ${item.email} encerrada. Ao tentar entrar, verá o convite de renovação.`);
          await loadDashboard();
        } catch {
          toast.error("Falha ao excluir conta.");
        }
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DataCard, { title: "Definir data de validade manual (entrada do plano)", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-3 text-xs text-muted-foreground", children: "Escolha o cliente, o plano e a data exata em que o acesso deve expirar. O software desktop e o painel passam a respeitar essa data imediatamente. Essa data fica marcada como ajuste manual e não é reduzida por uma renovação automática." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { className: "grid gap-3 md:grid-cols-[1.4fr_0.8fr_1fr_auto] md:items-end", onSubmit: async (event) => {
          event.preventDefault();
          const target = dashboard?.codes.find((c) => c.email === expiryEmail.trim().toLowerCase());
          if (!target) {
            toast.error("Cliente não encontrado com esse e-mail.");
            return;
          }
          if (!expiryDate) {
            toast.error("Informe a data de validade.");
            return;
          }
          try {
            await saveExpiry({
              data: {
                accessId: target.id,
                expiresAt: expiryDate,
                planCode: expiryPlan
              }
            });
            toast.success(`Validade de ${target.email} definida para ${expiryDate}.`);
            setExpiryEmail("");
            setExpiryDate("");
            await loadDashboard();
          } catch {
            toast.error("Falha ao definir a data de validade.");
          }
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mb-1 block text-xs font-semibold text-muted-foreground", children: "E-mail do cliente" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { list: "admin-client-emails", value: expiryEmail, onChange: (e) => setExpiryEmail(e.target.value), placeholder: "cliente@email.com" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("datalist", { id: "admin-client-emails", children: (dashboard?.codes ?? []).map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: c.email }, c.id)) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mb-1 block text-xs font-semibold text-muted-foreground", children: "Plano" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { className: "h-9 w-full rounded-md border border-input bg-background px-2 text-sm", value: expiryPlan, onChange: (e) => setExpiryPlan(e.target.value), children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "mensal", children: "Mensal" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "anual", children: "Anual" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "teste", children: "Teste" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mb-1 block text-xs font-semibold text-muted-foreground", children: "Expira em" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { type: "date", value: expiryDate, onChange: (e) => setExpiryDate(e.target.value) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "submit", children: "Salvar data" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DataCard, { title: "Registrar compra (envia senha provisória ao cliente)", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-3 text-xs text-muted-foreground", children: "Use somente para liberações administrativas excepcionais. As vendas normais são confirmadas automaticamente pelo checkout do site." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { className: "grid gap-3 md:grid-cols-[1.4fr_1fr_0.8fr_auto] md:items-end", onSubmit: async (event) => {
          event.preventDefault();
          try {
            setProvLoading(true);
            const result = await registerProvisional({
              data: {
                email: provEmail,
                planCode: provPlan,
                deviceLimit: Number(provDevices) || 1
              }
            });
            toast.success(`Senha provisória ${result.provisionalPassword} enviada para ${result.email}.`);
            setProvEmail("");
            await loadDashboard();
          } catch {
            toast.error("Não foi possível registrar a compra.");
          } finally {
            setProvLoading(false);
          }
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "prov-email", children: "E-mail do cliente" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "prov-email", type: "email", value: provEmail, onChange: (e) => setProvEmail(e.target.value), required: true })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "prov-plan", children: "Plano comprado" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { id: "prov-plan", value: provPlan, onChange: (e) => setProvPlan(e.target.value), className: "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "mensal", children: "Mensal (R$ 47)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "anual", children: "Anual (R$ 147)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "vitalicia", children: "Vitalícia (master, nunca expira)" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "prov-devices", children: "Dispositivos" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "prov-devices", type: "number", min: 1, max: 1e3, value: provDevices, onChange: (e) => setProvDevices(e.target.value) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "submit", disabled: provLoading, children: provLoading ? "Enviando..." : "Enviar senha provisória" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(DataCard, { title: "Liberar senha definitiva (conforme o plano)", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { className: "grid gap-3 md:grid-cols-[1.4fr_1fr_0.8fr_0.8fr_auto] md:items-end", onSubmit: async (event) => {
        event.preventDefault();
        try {
          setManualLoading(true);
          const result = await generateManualCode({
            data: {
              email: manualEmail,
              planCode: manualPlan,
              durationDays: manualDays ? Number(manualDays) : void 0,
              deviceLimit: Number(manualDevices) || 1
            }
          });
          toast.success(`Código ${result.accessCode} enviado para ${result.email}.`);
          setManualEmail("");
          setManualDays("");
          await loadDashboard();
        } catch {
          toast.error("Não foi possível gerar o código manual.");
        } finally {
          setManualLoading(false);
        }
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "manual-email", children: "E-mail do cliente" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "manual-email", type: "email", value: manualEmail, onChange: (event) => setManualEmail(event.target.value), required: true })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "manual-plan", children: "Plano" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { id: "manual-plan", value: manualPlan, onChange: (e) => setManualPlan(e.target.value), className: "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "mensal", children: "Mensal (R$ 47 · 30 dias)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "anual", children: "Anual (R$ 147 · 365 dias)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "vitalicia", children: "Vitalícia (master · nunca expira)" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "manual-days", children: "Dias (opcional)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "manual-days", type: "number", min: 1, placeholder: "Auto", value: manualDays, onChange: (event) => setManualDays(event.target.value) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "manual-devices", children: "Dispositivos" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "manual-devices", type: "number", min: 1, max: 1e3, value: manualDevices, onChange: (event) => setManualDevices(event.target.value) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "submit", disabled: manualLoading, children: manualLoading ? "Gerando..." : "Gerar e enviar" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DataCard, { title: "Contas e códigos", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full max-w-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { type: "search", value: codeSearch, onChange: (event) => setCodeSearch(event.target.value), placeholder: "Pesquisar por e-mail, código ou telefone...", className: "pl-9" })
          ] }),
          codeSearch.trim() && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
            filteredCodes.length,
            " de ",
            dashboard.codes.length,
            " contas"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "E-mail" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Código" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Plano" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Status" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Expira" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Disp." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Online" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Sessão" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Origem" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-right", children: "Ações" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: filteredCodes.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "max-w-[180px] truncate", children: item.email }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "font-mono", children: item.access_code }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: item.plan_code ?? "-" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: item.status }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: formatDate(item.expires_at) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { type: "number", min: 1, max: 1e3, defaultValue: item.device_limit ?? 1, className: "h-8 w-20", onBlur: async (e) => {
              const v = Number(e.target.value);
              if (!v || v === (item.device_limit ?? 1)) return;
              try {
                await setDevices({
                  data: {
                    accessId: item.id,
                    deviceLimit: v
                  }
                });
                toast.success("Limite de dispositivos atualizado.");
                await loadDashboard();
              } catch {
                toast.error("Falha ao atualizar limite.");
              }
            } }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: (() => {
              const last = item.last_activity_at ? new Date(item.last_activity_at).getTime() : 0;
              const online = last > 0 && Date.now() - last < 9e4;
              return online ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 text-xs font-medium text-emerald-500", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-2 w-2 rounded-full bg-emerald-500 animate-pulse" }),
                "online"
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 text-xs text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-2 w-2 rounded-full bg-muted-foreground/40" }),
                "offline"
              ] });
            })() }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: item.active_session_token ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-amber-500", children: "em uso" }),
              item.active_session_ip && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-muted-foreground", title: item.active_session_user_agent ?? "", children: [
                "IP: ",
                item.active_session_ip
              ] }),
              item.active_session_user_agent && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-muted-foreground truncate max-w-[180px]", title: item.active_session_user_agent, children: [
                item.active_session_user_agent.slice(0, 28),
                "…"
              ] })
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "livre" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: item.affiliate_sale ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-300", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-amber-400" }),
              "Afiliado: ",
              item.affiliate_sale.affiliates?.full_name || item.affiliate_sale.customer_email
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Direta" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap justify-end gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", variant: "outline", onClick: async () => {
                const current = item.expires_at ? (() => {
                  const [y, m, d] = item.expires_at.slice(0, 10).split("-");
                  return y && m && d ? `${d}/${m}/${y}` : "";
                })() : "";
                const nextDateBr = window.prompt(`Nova data de expiração para ${item.email} (DD/MM/AAAA):`, current);
                if (!nextDateBr) return;
                const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(nextDateBr.trim());
                if (!match) {
                  toast.error("Use o formato DD/MM/AAAA (ex: 31/01/2027).");
                  return;
                }
                const [, dd, mm, yyyy] = match;
                const isoDate = `${yyyy}-${mm}-${dd}`;
                try {
                  await saveExpiry({
                    data: {
                      accessId: item.id,
                      expiresAt: isoDate,
                      planCode: item.plan_code === "anual" || item.plan_code === "teste" ? item.plan_code : "mensal"
                    }
                  });
                  toast.success(`Validade de ${item.email} alterada para ${nextDateBr.trim()}.`);
                  await loadDashboard();
                } catch {
                  toast.error("Falha ao atualizar a data de validade.");
                }
              }, children: "Alterar data" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", variant: "secondary", onClick: async () => {
                const msg = buildClientMessage(item);
                try {
                  await navigator.clipboard.writeText(msg);
                  toast.success("Mensagem copiada! Cole no WhatsApp do cliente.");
                } catch {
                  window.prompt("Copie a mensagem abaixo:", msg);
                }
              }, children: "Copiar msg" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", variant: "destructive", className: "font-semibold", disabled: !item.active_session_token, onClick: async () => {
                try {
                  await resetSession({
                    data: {
                      accessId: item.id
                    }
                  });
                  toast.success("Sessão liberada — cliente pode entrar em outro computador.");
                  await loadDashboard();
                } catch {
                  toast.error("Falha ao liberar sessão.");
                }
              }, children: "Liberar p/ outro computador" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", variant: "outline", className: "border-amber-500/40 text-amber-400 hover:bg-amber-500/10", onClick: async () => {
                const customMessage = window.prompt("Mensagem adicional (opcional) na advertência ao cliente:", "");
                if (customMessage === null) return;
                try {
                  await warnDevice({
                    data: {
                      accessId: item.id,
                      kind: "warning",
                      customMessage: customMessage || void 0
                    }
                  });
                  toast.success("Advertência enviada por e-mail ao cliente.");
                } catch {
                  toast.error("Falha ao enviar advertência.");
                }
              }, children: "Advertir" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", variant: "outline", className: "border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/10", onClick: async () => {
                const current = item.device_limit ?? 1;
                try {
                  await setDevices({
                    data: {
                      accessId: item.id,
                      deviceLimit: current + 1
                    }
                  });
                  await warnDevice({
                    data: {
                      accessId: item.id,
                      kind: "add"
                    }
                  });
                  toast.success(`Dispositivo adicionado (limite: ${current + 1}). Cliente avisado.`);
                  await loadDashboard();
                } catch {
                  toast.error("Falha ao adicionar dispositivo.");
                }
              }, children: "+ Dispositivo" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", variant: "outline", onClick: async () => {
                try {
                  await warnDevice({
                    data: {
                      accessId: item.id,
                      kind: "allow"
                    }
                  });
                  toast.success("Acesso liberado e validade renovada para o cliente.");
                  await loadDashboard();
                } catch {
                  toast.error("Falha ao notificar.");
                }
              }, children: "Permitir" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", variant: "outline", onClick: async () => {
                const current = item.expires_at ? (() => {
                  const [y, m, d] = item.expires_at.slice(0, 10).split("-");
                  return y && m && d ? `${d}/${m}/${y}` : "";
                })() : "";
                const nextDateBr = window.prompt(`Nova data de expiração para ${item.email} (DD/MM/AAAA):`, current);
                if (!nextDateBr) return;
                const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(nextDateBr.trim());
                if (!match) {
                  toast.error("Use o formato DD/MM/AAAA (ex: 31/01/2027).");
                  return;
                }
                const [, dd, mm, yyyy] = match;
                const isoDate = `${yyyy}-${mm}-${dd}`;
                try {
                  await saveExpiry({
                    data: {
                      accessId: item.id,
                      expiresAt: isoDate,
                      planCode: item.plan_code === "anual" || item.plan_code === "teste" ? item.plan_code : "mensal"
                    }
                  });
                  toast.success(`Validade de ${item.email} alterada para ${nextDateBr.trim()}.`);
                  await loadDashboard();
                } catch {
                  toast.error("Falha ao atualizar a data de validade.");
                }
              }, children: "Alterar data" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", variant: "secondary", onClick: async () => {
                if (!confirm(`Gerar um NOVO código para ${item.email}? O código atual deixará de funcionar.`)) return;
                try {
                  const r = await regenerateCode({
                    data: {
                      accessId: item.id
                    }
                  });
                  toast.success(`Novo código: ${r.accessCode}`);
                  await loadDashboard();
                } catch {
                  toast.error("Falha ao atualizar código.");
                }
              }, children: "Atualizar código" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", variant: "outline", disabled: item.status === "revoked", onClick: async () => {
                try {
                  await revoke({
                    data: {
                      accessId: item.id
                    }
                  });
                  toast.success("Acesso revogado.");
                  await loadDashboard();
                } catch {
                  toast.error("Falha ao revogar.");
                }
              }, children: "Revogar" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", variant: "destructive", onClick: async () => {
                if (!confirm(`Excluir conta ${item.email}? Essa ação é permanente.`)) return;
                try {
                  await removeAccount({
                    data: {
                      accessId: item.id
                    }
                  });
                  toast.success("Conta excluída.");
                  await loadDashboard();
                } catch {
                  toast.error("Falha ao excluir.");
                }
              }, children: "Excluir" })
            ] }) })
          ] }, item.id)) })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(DataCard, { title: "Tentativas de acesso em outro dispositivo (bloqueadas)", children: dashboard.deviceAttempts.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Nenhuma tentativa registrada." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "E-mail da conta" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "IP" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Dispositivo" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Quando" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: dashboard.deviceAttempts.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "max-w-[200px] truncate", children: a.email }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "font-mono text-xs", children: a.ip }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "max-w-[280px] truncate text-xs", children: a.user_agent }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: formatDate(a.created_at) })
        ] }, a.id)) })
      ] }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(DataCard, { title: "Últimos 50 registros de segurança", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Evento" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "IP" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Dispositivo" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Resultado" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Quando" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: dashboard.logs.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: item.event_type }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: item.ip ?? "-" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "max-w-[280px] truncate", children: item.user_agent ?? "-" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: item.success ? "Sucesso" : "Falha" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: formatDate(item.created_at) })
        ] }, item.id)) })
      ] }) }) })
    ] })
  ] }) });
}
function StatCard({
  title,
  value
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "rounded-lg bg-card/50 p-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: title }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-3xl font-semibold text-foreground", children: value })
  ] });
}
function DataCard({
  title,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "rounded-lg bg-card/50 p-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-4 text-lg font-medium text-foreground", children: title }),
    children
  ] });
}
function AffiliateDataCard({
  title,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "rounded-lg border-2 border-amber-500/30 bg-gradient-to-br from-amber-950/20 to-card/50 p-5 shadow-[0_0_30px_-5px_rgba(245,158,11,0.15)]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex h-2.5 w-2.5 rounded-full bg-amber-400 animate-pulse" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold text-amber-300", children: title })
    ] }),
    children
  ] });
}
function formatDate(value) {
  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short"
  }).format(new Date(value));
}
function buildClientMessage(item) {
  const plano = item.plan_code === "anual" ? "Plano Anual" : item.plan_code === "vitalicia" ? "Plano Vitalício (nunca expira)" : "Plano Mensal";
  const isLifetime = item.plan_code === "vitalicia";
  const validade = isLifetime ? "Vitalício — acesso permanente" : `Válido até: ${formatDate(item.expires_at)}`;
  const loginUrl = `https://dtflexpro2.netlify.app/login?email=${encodeURIComponent(item.email)}&code=${encodeURIComponent(item.access_code)}`;
  return ["🚀 *Seu acesso ao DTFlexPRO está liberado!*", "", `📦 ${plano}`, `📧 E-mail: ${item.email}`, `🔑 Código de acesso: *${item.access_code}*`, `⏰ ${validade}`, "", "👉 Entre direto pelo link (já vem com seu código preenchido):", loginUrl, "", "💡 *Você não precisa clicar sempre no link.* Basta abrir o site *dtflexpro2.netlify.app* e entrar com seu e-mail e código — seu acesso fica salvo neste navegador.", "", "⚠️ Importante: o acesso é vinculado a *1 dispositivo*. Se precisar trocar, fale com a gente por aqui.", "", "Equipe DTFlexPRO 💛"].join("\n");
}
const PLAN_CHECKOUT = {
  mensal: {
    price: "R$ 47",
    cadence: "30 dias",
    url: "https://dtflexpro2.netlify.app/pagamento?plano=mensal"
  },
  anual: {
    price: "R$ 147",
    cadence: "365 dias",
    url: "https://dtflexpro2.netlify.app/pagamento?plano=anual"
  }
};
function buildBillingMessage(item) {
  const expiresAt = new Date(item.expires_at);
  const now = Date.now();
  const diffDays = Math.ceil((expiresAt.getTime() - now) / 864e5);
  const status = diffDays < 0 ? `*venceu há ${Math.abs(diffDays)} dia(s)*` : diffDays === 0 ? "*vence hoje*" : `*vence em ${diffDays} dia(s)*`;
  const planKey = item.plan_code === "anual" ? "anual" : "mensal";
  const plan = PLAN_CHECKOUT[planKey];
  const planLabel = planKey === "anual" ? "Plano Anual" : "Plano Mensal";
  return ["Olá! 👋 Aqui é da *DTFlexPRO*.", "", `Sua assinatura ${planLabel} (${item.email}) ${status}.`, `📅 Vencimento: ${formatDate(item.expires_at)}`, "", `💳 Para renovar e manter o acesso ativo, é só pagar *${plan.price}* pelo link abaixo:`, plan.url, "", `Assim que confirmar, libero seu acesso por mais ${plan.cadence}. 🚀`, "", "Qualquer dúvida, é só responder aqui.", "Equipe DTFlexPRO 💛"].join("\n");
}
function ExpiringMonthlySection({
  codes,
  onRenew,
  onDelete
}) {
  const now = Date.now();
  const items = codes.filter((c) => (c.plan_code === "mensal" || c.plan_code === "anual") && c.status !== "revoked" && c.status !== "deleted").map((c) => {
    const exp = new Date(c.expires_at).getTime();
    const days = Math.ceil((exp - now) / 864e5);
    return {
      ...c,
      days
    };
  }).filter((c) => c.days <= 7 && c.days >= -30).sort((a, b) => a.days - b.days);
  const expired = items.filter((i) => i.days < 0).length;
  const today = items.filter((i) => i.days === 0).length;
  const soon = items.filter((i) => i.days > 0).length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(DataCard, { title: `Assinaturas a vencer / vencidas (${items.length})`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex flex-wrap gap-2 text-xs", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "rounded-md bg-destructive/15 px-3 py-1 font-semibold text-destructive", children: [
        "Vencidas: ",
        expired
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "rounded-md bg-amber-500/20 px-3 py-1 font-semibold text-amber-300", children: [
        "Vencem hoje: ",
        today
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "rounded-md bg-amber-500/10 px-3 py-1 font-semibold text-amber-200", children: [
        "Próximos 7 dias: ",
        soon
      ] })
    ] }),
    items.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Nenhuma assinatura próxima do vencimento. 🎉" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: items.map((item) => {
      const isExpired = item.days < 0;
      const isUrgent = item.days <= 0;
      const msg = buildBillingMessage(item);
      const waUrl = `https://wa.me/?text=${encodeURIComponent(msg)}`;
      const planLabel = item.plan_code === "anual" ? "Anual" : "Mensal";
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `flex flex-wrap items-center justify-between gap-3 rounded-lg border px-4 py-3 ${isExpired ? "border-destructive/60 bg-destructive/10" : isUrgent ? "border-amber-400/60 bg-amber-500/10" : "border-amber-300/40 bg-amber-500/5"}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            isExpired && /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-4 w-4 shrink-0 text-destructive" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate font-semibold text-foreground", children: item.email }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-full bg-background/60 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground", children: planLabel }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs text-muted-foreground", children: item.access_code })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: `mt-1 text-xs font-semibold ${isExpired ? "text-destructive" : isUrgent ? "text-amber-300" : "text-amber-200"}`, children: [
            isExpired ? `Venceu há ${Math.abs(item.days)} dia(s)` : item.days === 0 ? "Vence hoje" : `Vence em ${item.days} dia(s)`,
            " ",
            "· ",
            formatDate(item.expires_at)
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", variant: "outline", onClick: async () => {
            try {
              await navigator.clipboard.writeText(msg);
              toast.success("Mensagem de cobrança copiada!");
            } catch {
              window.prompt("Copie a mensagem:", msg);
            }
          }, children: "Copiar cobrança" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: waUrl, target: "_blank", rel: "noreferrer", className: "inline-flex h-8 items-center gap-1.5 rounded-md bg-[oklch(0.62_0.19_150)] px-3 text-xs font-semibold text-white hover:bg-[oklch(0.56_0.19_150)]", title: "Enviar cobrança via WhatsApp", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "h-4 w-4" }),
            "Cobrar no WhatsApp"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", className: "bg-emerald-600 text-white hover:bg-emerald-500", onClick: async () => {
            if (!confirm(`Renovar manualmente o acesso de ${item.email} (${planLabel})? Será gerado um novo código e enviado por e-mail.`)) return;
            await onRenew(item);
          }, children: "Renovar" }),
          isExpired && /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", variant: "destructive", onClick: () => onDelete(item), title: "Encerrar conta — ao tentar entrar, verá o convite para renovar", children: "Excluir conta" })
        ] })
      ] }, item.id);
    }) })
  ] });
}
function AffiliateAdminSection({
  forceOpen = false
}) {
  const fetchData = useServerFn(getAffiliateAdminData);
  const activate = useServerFn(activateAffiliateSale);
  const markPaid = useServerFn(markAffiliateSalePaid);
  const removeSale = useServerFn(deleteAffiliateSale);
  const [data, setData] = reactExports.useState(null);
  async function load() {
    try {
      const d = await fetchData();
      setData(d);
    } catch {
    }
  }
  reactExports.useEffect(() => {
    load();
  }, []);
  const [openState, setOpenState] = reactExports.useState(false);
  const open = forceOpen || openState;
  if (!data) return null;
  const pendingSales = data.sales.filter((s) => s.status === "pending");
  const activatedSales = data.sales.filter((s) => s.status === "activated" || s.status === "paid");
  const paidSales = data.sales.filter((s) => s.status === "paid");
  const awaitingPay = data.sales.filter((s) => s.status === "activated");
  const totalAwaitingCents = awaitingPay.reduce((sum, s) => sum + (s.commission_cents ?? 0), 0);
  const totalPaidCents = paidSales.reduce((sum, s) => sum + (s.commission_cents ?? 0), 0);
  const totalSalesValueCents = activatedSales.length * 14700;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "rounded-lg border-2 border-amber-500/30 bg-gradient-to-br from-amber-950/20 to-card/50 p-0 shadow-[0_0_30px_-5px_rgba(245,158,11,0.15)] overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => !forceOpen && setOpenState((v) => !v), className: "flex w-full items-center justify-between gap-4 px-5 py-4 hover:bg-amber-500/5 transition-colors", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        !forceOpen && (open ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-5 w-5 text-amber-300" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-5 w-5 text-amber-300" })),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-5 w-5 text-amber-300" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg font-semibold text-amber-300", children: "Afiliados" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "rounded-full bg-amber-400/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-300", children: [
          data.affiliates.length,
          " cadastrados"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden md:flex items-center gap-4 text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground", children: "Vendido (ativadas)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono font-bold text-amber-200", children: (totalSalesValueCents / 100).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
          }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground", children: "A pagar PIX" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono font-bold text-sky-300", children: (totalAwaitingCents / 100).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
          }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground", children: "Já pago" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono font-bold text-emerald-300", children: (totalPaidCents / 100).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
          }) })
        ] }),
        pendingSales.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "rounded-full bg-red-500/20 px-2.5 py-1 text-[11px] font-bold text-red-300 animate-pulse", children: [
          pendingSales.length,
          " aguardando ativação"
        ] })
      ] })
    ] }),
    open && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 border-t border-amber-500/20 bg-background/40 p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(AffiliateDataCard, { title: `Vendas de afiliados — pendentes de ativação (${pendingSales.length})`, children: pendingSales.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Nenhuma venda pendente." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { className: "border-amber-500/20 hover:bg-transparent", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-amber-200", children: "Afiliado" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-amber-200", children: "Cliente" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-amber-200", children: "E-mail" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-amber-200", children: "WhatsApp" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-amber-200", children: "PIX (obs)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-amber-200", children: "Registrada" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-right text-amber-200", children: "Ações" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: pendingSales.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { className: "bg-amber-500/5 hover:bg-amber-500/10 border-amber-500/10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TableCell, { className: "text-xs", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-amber-300", children: s.affiliates?.full_name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-full bg-amber-400/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-300", children: "AFILIADO" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-muted-foreground", children: [
              "@",
              s.affiliates?.slug
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: s.customer_name || "-" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "font-mono text-xs", children: s.customer_email }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-xs", children: s.customer_whatsapp || "-" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "max-w-[180px] truncate text-xs", children: s.pix_proof_note || "-" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-xs", children: formatDate(s.created_at) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap justify-end gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", className: "bg-amber-600 hover:bg-amber-500 text-white", onClick: async () => {
              try {
                const r = await activate({
                  data: {
                    saleId: s.id
                  }
                });
                if (r.accessCode) {
                  toast.success(`Acesso liberado: ${r.accessCode} → ${r.email}`);
                } else {
                  toast.success("Já estava ativada.");
                }
                await load();
              } catch {
                toast.error("Falha ao ativar.");
              }
            }, children: "Ativar (Plano Anual)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", variant: "destructive", onClick: async () => {
              if (!confirm("Excluir venda?")) return;
              try {
                await removeSale({
                  data: {
                    saleId: s.id
                  }
                });
                toast.success("Removida.");
                await load();
              } catch {
                toast.error("Falha.");
              }
            }, children: "Excluir" })
          ] }) })
        ] }, s.id)) })
      ] }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(AffiliateDataCard, { title: `Vendas de afiliados — ativadas / pagas (${activatedSales.length})`, children: activatedSales.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Nada ainda." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { className: "border-amber-500/20 hover:bg-transparent", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-amber-200", children: "Afiliado" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-amber-200", children: "Cliente" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-amber-200", children: "Comissão" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-amber-200", children: "Status" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-amber-200", children: "Ativada" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-right text-amber-200", children: "Ações" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: activatedSales.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { className: "bg-amber-500/5 hover:bg-amber-500/10 border-amber-500/10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TableCell, { className: "text-xs", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-amber-300", children: s.affiliates?.full_name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-full bg-amber-400/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-300", children: "AFILIADO" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-muted-foreground", children: [
              "PIX: ",
              s.affiliates?.pix_key || "não informado"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TableCell, { className: "text-xs", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: s.customer_name || s.customer_email }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground", children: s.customer_email })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "font-mono", children: ((s.commission_cents ?? 0) / 100).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
          }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `rounded-full px-2.5 py-1 text-xs font-bold ${s.status === "paid" ? "bg-emerald-500/20 text-emerald-300" : "bg-sky-500/20 text-sky-300"}`, children: s.status === "paid" ? "PAGA" : "Aguardando pagar PIX" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-xs", children: s.activated_at ? formatDate(s.activated_at) : "-" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right", children: s.status !== "paid" && /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", variant: "outline", className: "border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/20", onClick: async () => {
            try {
              await markPaid({
                data: {
                  saleId: s.id
                }
              });
              toast.success("Marcada como paga.");
              await load();
            } catch {
              toast.error("Falha.");
            }
          }, children: "Marcar PIX pago" }) })
        ] }, s.id)) })
      ] }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(AffiliateDataCard, { title: `Afiliados cadastrados (${data.affiliates.length})`, children: data.affiliates.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Nenhum afiliado ainda." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { className: "border-amber-500/20 hover:bg-transparent", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-amber-200", children: "Afiliado" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-amber-200", children: "Contato" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-amber-200", children: "PIX" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-amber-200 text-right", children: "Vendas ativadas" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-amber-200 text-right", children: "Em aberto" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-amber-200 text-right", children: "Já pago" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-amber-200 text-right", children: "Ações" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: data.affiliates.map((a) => {
          const mySales = data.sales.filter((s) => s.affiliate_id === a.id);
          const myOpen = mySales.filter((s) => s.status === "activated");
          const myPaid = mySales.filter((s) => s.status === "paid");
          const myActivated = mySales.filter((s) => s.status === "activated" || s.status === "paid");
          const openCents = myOpen.reduce((sum, s) => sum + (s.commission_cents ?? 0), 0);
          const paidCents = myPaid.reduce((sum, s) => sum + (s.commission_cents ?? 0), 0);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { className: "bg-amber-500/5 hover:bg-amber-500/10 border-amber-500/10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(TableCell, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-bold text-amber-300", children: a.full_name }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-mono text-xs text-muted-foreground", children: [
                "/",
                a.slug
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(TableCell, { className: "text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: a.email }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground", children: a.whatsapp || "-" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-xs", children: a.pix_key || "—" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right font-mono text-amber-200", children: myActivated.length }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `font-mono font-bold ${openCents > 0 ? "text-sky-300" : "text-muted-foreground"}`, children: (openCents / 100).toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL"
            }) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right font-mono text-emerald-300", children: (paidCents / 100).toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL"
            }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { size: "sm", disabled: myOpen.length === 0, className: "bg-emerald-600 hover:bg-emerald-500 text-white disabled:opacity-40", onClick: async () => {
              if (!confirm(`Dar baixa em ${myOpen.length} comissão(ões) de ${a.full_name} — total ${(openCents / 100).toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
              })}?`)) return;
              try {
                await Promise.all(myOpen.map((s) => markPaid({
                  data: {
                    saleId: s.id
                  }
                })));
                toast.success(`Baixa registrada em ${myOpen.length} comissão(ões).`);
                await load();
              } catch {
                toast.error("Falha ao dar baixa.");
              }
            }, children: [
              "Dar baixa (",
              myOpen.length,
              ")"
            ] }) })
          ] }, a.id);
        }) })
      ] }) }) })
    ] })
  ] });
}
function TrialSignupsSection({
  codes,
  onActivate,
  onDelete
}) {
  const now = Date.now();
  const sorted = [...codes].sort((a, b) => new Date(a.expires_at).getTime() - new Date(b.expires_at).getTime());
  if (sorted.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "rounded-lg bg-card/70 p-6 backdrop-blur", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Nenhum cadastro de teste ainda." }) });
  }
  function daysLeft(expiresAt) {
    return Math.ceil((new Date(expiresAt).getTime() - now) / (24 * 60 * 60 * 1e3));
  }
  const allEmails = sorted.map((c) => c.email).join("\n");
  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(label);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      toast.success(label);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { "data-allow-copy": true, className: "rounded-lg bg-card/70 p-6 backdrop-blur select-text", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-semibold", children: "Cadastros de teste (7 dias)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
          "Total: ",
          sorted.length,
          ". Ative manualmente o plano mensal ou anual quando o cliente pagar."
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", variant: "outline", onClick: () => copyText(allEmails, `${sorted.length} e-mails copiados`), children: "Copiar todos os e-mails" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", variant: "outline", onClick: () => copyText(sorted.map((c) => c.email).join(", "), "E-mails copiados (separados por vírgula)"), children: "Copiar separados por vírgula" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", variant: "outline", onClick: () => copyText(["email,whatsapp,codigo,criado,expira"].concat(sorted.map((c) => [c.email, c.phone ?? "", c.access_code, new Date(c.created_at).toLocaleDateString("pt-BR"), new Date(c.expires_at).toLocaleDateString("pt-BR")].join(","))).join("\n"), "Lista completa copiada (CSV)"), children: "Copiar lista (CSV)" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { readOnly: true, value: allEmails, onFocus: (e) => e.currentTarget.select(), className: "mb-4 h-24 w-full rounded-md border border-border/60 bg-background/60 p-2 font-mono text-xs text-foreground" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "E-mail" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "WhatsApp" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Código" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Criado" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Expira em" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "IP / Dispositivo" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-right", children: "Ações" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: sorted.map((item) => {
        const days = daysLeft(item.expires_at);
        const expired = days <= 0;
        const phone = (item.phone ?? "").replace(/\D/g, "");
        const waNumber = phone.length >= 10 ? phone.startsWith("55") ? phone : `55${phone}` : "";
        const waMsg = encodeURIComponent(`Olá! Aqui é da DTFLEXPRO 👋 Vi seu teste grátis (${item.email}). Posso liberar seu plano completo? Mensal R$47 ou Anual R$47/mês. Me avisa qual quer!`);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { className: expired ? "bg-red-500/5" : "", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "font-mono text-xs", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", title: "Copiar e-mail", className: "text-left underline decoration-dotted underline-offset-2 hover:text-primary", onClick: () => copyText(item.email, "E-mail copiado"), children: item.email }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "font-mono text-xs", children: item.phone ?? "-" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "font-mono text-xs", children: item.access_code }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-xs text-muted-foreground", children: new Date(item.created_at).toLocaleDateString("pt-BR") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-xs", children: expired ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded bg-red-500/20 px-2 py-0.5 font-semibold text-red-300", children: "Expirado" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `rounded px-2 py-0.5 font-semibold ${days <= 2 ? "bg-amber-500/20 text-amber-300" : "bg-emerald-500/15 text-emerald-300"}`, children: [
            days,
            " dia",
            days === 1 ? "" : "s"
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TableCell, { className: "text-[10px] text-muted-foreground max-w-[200px] truncate", children: [
            item.active_session_ip ?? "-",
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
            (item.active_session_user_agent ?? "").slice(0, 40)
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap justify-end gap-1", children: [
            waNumber && /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, size: "sm", variant: "outline", className: "h-7 border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: `https://wa.me/${waNumber}?text=${waMsg}`, target: "_blank", rel: "noopener noreferrer", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "h-3 w-3" }),
              "WhatsApp"
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", className: "h-7 bg-emerald-500 text-black hover:bg-emerald-400", onClick: () => onActivate(item, "mensal"), children: "Ativar mensal" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", className: "h-7 bg-amber-400 text-black hover:bg-amber-300", onClick: () => onActivate(item, "anual"), children: "Ativar anual" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", variant: "destructive", className: "h-7", onClick: () => onDelete(item), children: "Excluir" })
          ] }) })
        ] }, item.id);
      }) })
    ] }) })
  ] });
}
export {
  AdminPage as component
};
