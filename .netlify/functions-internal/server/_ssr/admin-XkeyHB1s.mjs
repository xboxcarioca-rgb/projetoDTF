import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useServerFn } from "./useServerFn-DL2oePlL.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { C as Card, L as Label, I as Input, B as Button, T as Table, d as TableHeader, e as TableRow, g as TableHead, h as TableBody, i as TableCell, j as getAdminSession, v as verifyAdminPassword, l as logoutAdminSession, k as deleteAccess, m as activateTrialAsPaid, n as getAffiliateAdminData, o as activateAffiliateSale, q as markAffiliateSalePaid, u as deleteAffiliateSale, w as generateManualAccessCode, x as setAccessExpiry, y as registerProvisionalAccess, z as updateDeviceLimit, A as resetActiveSession, D as sendDeviceWarning, E as regenerateAccessCode, F as revokeAccess, G as getAdminDashboardData } from "./router-CiGpnuHW.mjs";
import { l as logo } from "./dtflexpro-logo.png.asset-kf4ft_4n.mjs";
import { l as listHalftoneOrders, g as getHalftoneImageUrl, m as markHalftoneOrderDelivered, a as markHalftoneOrderPaidManual, d as deleteHalftoneOrder } from "./halftone-orders.functions-Vbnv4UMa.mjs";
import "./index.mjs";
import "../_libs/seroval.mjs";
import "../_libs/lovable.dev__mcp-js.mjs";
import "../_libs/zod-to-json-schema.mjs";
import "../_libs/modelcontextprotocol__server.mjs";
import { v as Search, L as LoaderCircle, w as RefreshCw, E as Eye, D as Download, M as MessageCircle, t as CircleCheck, T as Trash2, u as ChevronDown, C as ChevronRight, U as Users, x as TriangleAlert } from "../_libs/lucide-react.mjs";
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
import "../_libs/zod.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "../_libs/jose.mjs";
import "../_libs/modelcontextprotocol__sdk.mjs";
import "../_libs/modelcontextprotocol__core.mjs";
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
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setTab("halftone"), className: `px-4 py-2 text-sm font-medium border-b-2 transition-colors ${tab === "halftone" ? "border-[oklch(0.86_0.18_92)] text-[oklch(0.86_0.18_92)]" : "border-transparent text-muted-foreground hover:text-foreground"}`, children: "Pedidos Halftone" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => setTab("testes"), className: `px-4 py-2 text-sm font-medium border-b-2 transition-colors ${tab === "testes" ? "border-emerald-400 text-emerald-300" : "border-transparent text-muted-foreground hover:text-emerald-200"}`, children: [
        "Testes 7 dias (",
        dashboard.codes.filter((c) => c.is_trial).length,
        ")"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setTab("afiliados"), className: `px-4 py-2 text-sm font-medium border-b-2 transition-colors ${tab === "afiliados" ? "border-amber-400 text-amber-300" : "border-transparent text-muted-foreground hover:text-amber-200"}`, children: "Afiliados" })
    ] }),
    tab === "halftone" && /* @__PURE__ */ jsxRuntimeExports.jsx(HalftoneOrdersAdmin, {}),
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
  const loginUrl = `https://dtflexpro.com/login?email=${encodeURIComponent(item.email)}&code=${encodeURIComponent(item.access_code)}`;
  return ["🚀 *Seu acesso ao DTFlexPRO está liberado!*", "", `📦 ${plano}`, `📧 E-mail: ${item.email}`, `🔑 Código de acesso: *${item.access_code}*`, `⏰ ${validade}`, "", "👉 Entre direto pelo link (já vem com seu código preenchido):", loginUrl, "", "💡 *Você não precisa clicar sempre no link.* Basta abrir o site *dtflexpro.com* e entrar na *Área do Cliente* — seu acesso fica salvo neste navegador.", "", "⚠️ Importante: o acesso é vinculado a *1 dispositivo*. Se precisar trocar, fale com a gente por aqui.", "", "Equipe DTFlexPRO 💛"].join("\n");
}
const PLAN_CHECKOUT = {
  mensal: {
    price: "R$ 47",
    cadence: "30 dias",
    url: "https://www.dtflexpro.com/pagamento?plano=mensal"
  },
  anual: {
    price: "R$ 147",
    cadence: "365 dias",
    url: "https://www.dtflexpro.com/pagamento?plano=anual"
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
