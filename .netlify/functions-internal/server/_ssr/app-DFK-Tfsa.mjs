import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { C as ClientOnly } from "../_libs/tanstack__react-router.mjs";
import { u as useServerFn } from "./useServerFn-DL2oePlL.mjs";
import { B as Button, Q as pingAccessSession, L as Label, I as Input, S as logoutAccessSession, U as getAccessSession } from "./router--LMxCWsG.mjs";
import { D as Dialog, a as DialogTrigger, b as DialogContent, c as DialogHeader, d as DialogTitle, e as DialogDescription } from "./dialog-DO8ZZNKD.mjs";
import "../_libs/sonner.mjs";
import "./index.mjs";
import "../_libs/seroval.mjs";
import "../_libs/lovable.dev__mcp-js.mjs";
import "../_libs/zod-to-json-schema.mjs";
import "../_libs/modelcontextprotocol__server.mjs";
import { a8 as LogOut, z as Sparkles, aa as Scissors, S as Shirt, ab as Film, ac as LayoutGrid, ad as Library, ae as BriefcaseBusiness, af as Images, j as Calculator, M as MapPin, ag as CreditCard, e as ArrowLeft } from "../_libs/lucide-react.mjs";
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
import "../_libs/radix-ui__react-dialog.mjs";
import "../_libs/radix-ui__primitive.mjs";
import "../_libs/radix-ui__react-context.mjs";
import "../_libs/radix-ui__react-id.mjs";
import "../_libs/@radix-ui/react-use-layout-effect+[...].mjs";
import "../_libs/@radix-ui/react-use-controllable-state+[...].mjs";
import "../_libs/@radix-ui/react-dismissable-layer+[...].mjs";
import "../_libs/@radix-ui/react-use-callback-ref+[...].mjs";
import "../_libs/@radix-ui/react-use-escape-keydown+[...].mjs";
import "../_libs/radix-ui__react-focus-scope.mjs";
import "../_libs/radix-ui__react-portal.mjs";
import "../_libs/radix-ui__react-presence.mjs";
import "../_libs/radix-ui__react-focus-guards.mjs";
import "../_libs/react-remove-scroll.mjs";
import "../_libs/react-remove-scroll-bar.mjs";
import "../_libs/react-style-singleton.mjs";
import "../_libs/get-nonce.mjs";
import "../_libs/use-sidecar.mjs";
import "../_libs/use-callback-ref.mjs";
import "../_libs/aria-hidden.mjs";
function DTFCalculatorDialog({ trigger }) {
  const [open, setOpen] = reactExports.useState(false);
  const [largura, setLargura] = reactExports.useState("10");
  const [altura, setAltura] = reactExports.useState("10");
  const [precoCm2, setPrecoCm2] = reactExports.useState("0.10");
  const [qtd, setQtd] = reactExports.useState("1");
  const [margem, setMargem] = reactExports.useState("30");
  const calc = reactExports.useMemo(() => {
    const L = parseFloat(largura) || 0;
    const A = parseFloat(altura) || 0;
    const p = parseFloat(precoCm2) || 0;
    const q = parseInt(qtd) || 0;
    const m = parseFloat(margem) || 0;
    const area = L * A;
    const custoUnit = area * p;
    const custoTotal = custoUnit * q;
    const venda = custoTotal * (1 + m / 100);
    const lucro = venda - custoTotal;
    return { area, custoUnit, custoTotal, venda, lucro };
  }, [largura, altura, precoCm2, qtd, margem]);
  const brl = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Dialog, { open, onOpenChange: setOpen, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTrigger, { asChild: true, children: trigger }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-md", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogHeader, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Calculator, { className: "h-5 w-5" }),
          " Calculadora DTF"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogDescription, { children: "Calcule o custo e o preço de venda da sua estampa em DTF." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Largura (cm)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { type: "number", inputMode: "decimal", value: largura, onChange: (e) => setLargura(e.target.value) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Altura (cm)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { type: "number", inputMode: "decimal", value: altura, onChange: (e) => setAltura(e.target.value) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Preço por cm² (R$)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { type: "number", inputMode: "decimal", step: "0.01", value: precoCm2, onChange: (e) => setPrecoCm2(e.target.value) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Quantidade" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { type: "number", inputMode: "numeric", value: qtd, onChange: (e) => setQtd(e.target.value) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Margem de lucro (%)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { type: "number", inputMode: "decimal", value: margem, onChange: (e) => setMargem(e.target.value) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 rounded-lg border bg-muted/30 p-3 text-sm space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Área:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
            calc.area.toFixed(2),
            " cm²"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Custo unitário:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: brl(calc.custoUnit) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Custo total:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: brl(calc.custoTotal) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-emerald-600", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Preço de venda:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: brl(calc.venda) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-primary", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Lucro:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: brl(calc.lucro) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: () => setOpen(false), className: "mt-2", children: "Fechar" })
    ] })
  ] });
}
function formatExpiry(iso) {
  if (!iso) return {
    label: "Acesso vitalício",
    tone: "ok",
    daysLeft: null
  };
  const ms = new Date(iso).getTime() - Date.now();
  if (ms <= 0) return {
    label: "Acesso expirado",
    tone: "danger",
    daysLeft: 0
  };
  const days = Math.floor(ms / 864e5);
  if (days > 3650) return {
    label: "Acesso vitalício",
    tone: "ok",
    daysLeft: null
  };
  const date = new Date(iso).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  });
  const tone = days <= 3 ? "danger" : days <= 7 ? "warn" : "ok";
  const restante = days === 0 ? "expira hoje" : days === 1 ? "1 dia restante" : `${days} dias restantes`;
  return {
    label: `Expira em ${date} · ${restante}`,
    tone,
    daysLeft: days
  };
}
function AppPage() {
  const ping = useServerFn(pingAccessSession);
  useServerFn(getAccessSession);
  const logout = useServerFn(logoutAccessSession);
  const [expiry] = reactExports.useState({
    email: null,
    expiresAt: null,
    isTrial: false
  });
  const [showRemover, setShowRemover] = reactExports.useState(false);
  const [showStudio, setShowStudio] = reactExports.useState(false);
  const [showGang, setShowGang] = reactExports.useState(false);
  const [showLibrary, setShowLibrary] = reactExports.useState(false);
  const [showManagement, setShowManagement] = reactExports.useState(false);
  const [showBatchCatalog, setShowBatchCatalog] = reactExports.useState(false);
  const [showAnimatedShirt, setShowAnimatedShirt] = reactExports.useState(false);
  const [showSubscription, setShowSubscription] = reactExports.useState(false);
  const [showClassicHalftone, setShowClassicHalftone] = reactExports.useState(false);
  const [showPartners, setShowPartners] = reactExports.useState(false);
  const [showSmartGallery, setShowSmartGallery] = reactExports.useState(false);
  const [showInspector, setShowInspector] = reactExports.useState(false);
  const [toolsOpen, setToolsOpen] = reactExports.useState(false);
  const [cropOpen, setCropOpen] = reactExports.useState(false);
  const iframeRef = reactExports.useRef(null);
  async function handleLogout() {
    try {
      await logout();
    } catch {
    }
    window.location.href = "/login";
  }
  reactExports.useEffect(() => {
    ping().catch(() => {
    });
    const id = setInterval(() => {
      ping().catch(() => {
      });
    }, 3e4);
    return () => clearInterval(id);
  }, [ping]);
  reactExports.useEffect(() => {
    const onMessage = (event) => {
      if (event.data?.type === "DTFLEXPRO_TOGGLE_TOOLS") {
        setToolsOpen((v) => !v);
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);
  reactExports.useEffect(() => {
    const id = setInterval(() => {
      try {
        const doc = iframeRef.current?.contentDocument;
        setCropOpen(!!doc?.querySelector("#dtf-upcrop-stage"));
      } catch {
      }
    }, 600);
    return () => clearInterval(id);
  }, []);
  reactExports.useEffect(() => {
    const styleEl = document.createElement("style");
    styleEl.setAttribute("data-dtflex-antiprint", "true");
    styleEl.textContent = `
      @media print {
        html, body { display: none !important; visibility: hidden !important; background: #000 !important; }
      }
      body { -webkit-user-select: none; user-select: none; -webkit-touch-callout: none; }
      iframe[title="DTFLEXPRO Halftone Engine"] { -webkit-user-select: none; user-select: none; }
    `;
    document.head.appendChild(styleEl);
    const blockContext = (e) => e.preventDefault();
    const blockKeys = (e) => {
      const k = e.key;
      if (k === "PrintScreen") {
        try {
          navigator.clipboard.writeText("");
        } catch {
        }
        e.preventDefault();
        alert("Captura de tela bloqueada nesta ferramenta.");
        return;
      }
      if ((e.ctrlKey || e.metaKey) && (k === "p" || k === "P" || k === "s" || k === "S")) {
        e.preventDefault();
        return;
      }
      if (k === "F12" || (e.ctrlKey || e.metaKey) && e.shiftKey && ["i", "I", "j", "J", "c", "C"].includes(k)) {
        e.preventDefault();
        return;
      }
    };
    const beforePrint = () => {
      document.body.style.visibility = "hidden";
    };
    const afterPrint = () => {
      document.body.style.visibility = "";
    };
    document.addEventListener("contextmenu", blockContext);
    document.addEventListener("keydown", blockKeys, true);
    window.addEventListener("beforeprint", beforePrint);
    window.addEventListener("afterprint", afterPrint);
    return () => {
      document.removeEventListener("contextmenu", blockContext);
      document.removeEventListener("keydown", blockKeys, true);
      window.removeEventListener("beforeprint", beforePrint);
      window.removeEventListener("afterprint", afterPrint);
      styleEl.remove();
    };
  }, []);
  const exp = expiry?.email ? formatExpiry(expiry.expiresAt) : null;
  const toneBg = exp?.tone === "danger" ? "bg-red-600/95 text-white" : exp?.tone === "warn" ? "bg-amber-500/95 text-black" : "bg-emerald-600/95 text-white";
  const showRenewBanner = exp ? exp.tone === "warn" || exp.tone === "danger" : false;
  encodeURIComponent(`Olá! Sou ${expiry?.email ?? ""} e quero renovar meu acesso ao DTFlexPRO. ${exp?.label ?? ""}`);
  const topOffset = (exp ? 28 : 0) + (showRenewBanner ? 36 : 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    exp && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `fixed left-0 right-0 top-0 z-50 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 px-2 py-1.5 text-xs font-medium shadow sm:px-4 ${toneBg}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "truncate", children: [
        expiry?.email ? `${expiry.email} · ` : "",
        exp.label
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: handleLogout, className: "flex shrink-0 items-center gap-1 rounded-md bg-black/30 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide hover:bg-black/50", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "h-3 w-3" }),
        "Sair"
      ] })
    ] }),
    showRenewBanner && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed left-0 right-0 z-50 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 bg-amber-500 px-2 py-1.5 text-xs font-semibold text-black shadow sm:px-4", style: {
      top: 28
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "min-w-0 truncate", children: [
        "⚠️ Seu acesso está",
        " ",
        exp?.tone === "danger" ? "expirado/quase expirando" : "perto de expirar",
        ". Entre em escolha um plano para renovar."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/pagamento?plano=mensal", className: "flex shrink-0 items-center gap-1 rounded-md bg-black/80 px-2 py-0.5 text-[10px] font-bold uppercase text-white hover:bg-black sm:text-[11px]", children: "Renovar acesso" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("iframe", { ref: iframeRef, src: "/dtflex-tool/index.html#studio", title: "DTFLEXPRO Halftone Engine", style: {
      position: "fixed",
      left: 0,
      right: 0,
      bottom: 0,
      top: topOffset,
      width: "100vw",
      height: `calc(100dvh - ${topOffset}px)`,
      border: "none",
      background: "#0a0c10"
    } }),
    !cropOpen && toolsOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed right-4 top-16 z-50 flex w-64 flex-col items-stretch gap-2 rounded-xl border border-border bg-card/95 p-3 shadow-2xl backdrop-blur-md", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { className: "h-10 justify-start px-3 text-xs font-semibold shadow-sm bg-[oklch(0.55_0.22_25)] hover:bg-[oklch(0.49_0.22_25)] text-white", onClick: () => {
        setToolsOpen(false);
        setShowClassicHalftone(true);
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-4 w-4" }),
        "Halftone DTFlexPRO (Clássico)"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { className: "h-10 justify-start px-3 text-xs font-semibold shadow-sm bg-[oklch(0.58_0.25_27)] hover:bg-[oklch(0.52_0.25_27)] text-white", onClick: () => {
        setToolsOpen(false);
        setShowRemover(true);
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Scissors, { className: "h-4 w-4" }),
        "Removedor de fundos"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { className: "h-10 justify-start px-3 text-xs font-semibold shadow-sm bg-[oklch(0.6_0.16_150)] hover:bg-[oklch(0.53_0.16_150)] text-white", onClick: () => {
        setToolsOpen(false);
        setShowStudio(true);
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Shirt, { className: "h-4 w-4" }),
        "Crie seu mockup"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "outline", className: "h-10 justify-start px-3 text-xs font-semibold shadow-sm", onClick: () => {
        setToolsOpen(false);
        setShowAnimatedShirt(true);
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Film, { className: "h-4 w-4" }),
        "Camisa 3D animada"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { className: "h-10 justify-start px-3 text-xs font-semibold shadow-sm bg-[oklch(0.55_0.18_260)] hover:bg-[oklch(0.48_0.18_260)] text-white", onClick: () => {
        setToolsOpen(false);
        setShowGang(true);
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutGrid, { className: "h-4 w-4" }),
        "Montagem DTF"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { className: "h-10 justify-start px-3 text-xs font-semibold shadow-sm", onClick: () => {
        setToolsOpen(false);
        setShowLibrary(true);
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Library, { className: "h-4 w-4" }),
        "Biblioteca de artes"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "outline", className: "h-10 justify-start px-3 text-xs font-semibold shadow-sm", onClick: () => {
        setToolsOpen(false);
        setShowManagement(true);
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(BriefcaseBusiness, { className: "h-4 w-4" }),
        "Gestão DTF"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { className: "h-10 justify-start bg-primary px-3 text-xs font-semibold text-primary-foreground shadow-sm", onClick: () => {
        setToolsOpen(false);
        setShowBatchCatalog(true);
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Images, { className: "h-4 w-4" }),
        "Catálogo em lote"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(DTFCalculatorDialog, { trigger: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "secondary", className: "h-10 w-full justify-start px-3 text-xs font-semibold shadow-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Calculator, { className: "h-4 w-4" }),
        "Calculadora DTF"
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { className: "h-10 justify-start px-3 text-xs font-semibold shadow-sm bg-blue-600 hover:bg-blue-500 text-white", onClick: () => {
        setToolsOpen(false);
        setShowInspector(true);
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Images, { className: "h-4 w-4" }),
        "Inspetor DTF (Zoom 1000%)"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { className: "h-10 justify-start px-3 text-xs font-semibold shadow-sm bg-[#ea011a] hover:bg-[#c80016] text-white", onClick: () => {
        setToolsOpen(false);
        setShowSmartGallery(true);
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-4 w-4" }),
        "DTFlexDrive"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { className: "h-10 justify-start px-3 text-xs font-semibold shadow-sm bg-[#25D366] hover:bg-[#1ebe57] text-white", onClick: () => {
        setToolsOpen(false);
        setShowPartners(true);
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-4 w-4" }),
        "Amigos Parceiros"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "outline", className: "h-10 justify-start px-3 text-xs font-semibold shadow-sm", onClick: () => {
        setToolsOpen(false);
        setShowSubscription(true);
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "h-4 w-4" }),
        "Minha assinatura"
      ] })
    ] }),
    showGang && /* @__PURE__ */ jsxRuntimeExports.jsx(ClientOnly, { fallback: null }),
    showAnimatedShirt && /* @__PURE__ */ jsxRuntimeExports.jsx(ClientOnly, { fallback: null }),
    showLibrary && /* @__PURE__ */ jsxRuntimeExports.jsx(ClientOnly, { fallback: null }),
    showManagement && /* @__PURE__ */ jsxRuntimeExports.jsx(ClientOnly, { fallback: null }),
    showBatchCatalog && /* @__PURE__ */ jsxRuntimeExports.jsx(ClientOnly, { fallback: null }),
    showSubscription && /* @__PURE__ */ jsxRuntimeExports.jsx(ClientOnly, { fallback: null }),
    showPartners && /* @__PURE__ */ jsxRuntimeExports.jsx(ClientOnly, { fallback: null }),
    showInspector && /* @__PURE__ */ jsxRuntimeExports.jsx(ClientOnly, { fallback: null }),
    showSmartGallery && /* @__PURE__ */ jsxRuntimeExports.jsx(ClientOnly, { fallback: null }),
    showClassicHalftone && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed inset-0 z-[100] flex flex-col bg-background", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-[auto_minmax(0,1fr)] items-center gap-2 border-b px-2 py-2 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:px-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "outline", size: "sm", className: "h-11 gap-1 font-semibold sm:h-9", onClick: () => setShowClassicHalftone(false), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" }),
          "Voltar para ferramenta"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "min-w-0 truncate text-right text-sm text-muted-foreground sm:text-center", children: "Halftone DTFlexPRO (Clássico)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden w-20 sm:block" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 w-full overflow-hidden bg-[#0a0c10]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("iframe", { src: "/dtflex-tool-classic/index.html", title: "Halftone DTFlexPRO (Clássico)", className: "h-full w-full border-0" }) })
    ] }),
    showRemover && /* @__PURE__ */ jsxRuntimeExports.jsx(ClientOnly, { fallback: null }),
    showStudio && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed inset-0 z-[100] flex flex-col bg-background", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-[auto_minmax(0,1fr)] items-center gap-2 border-b px-2 py-2 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:px-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "outline", size: "sm", className: "h-11 gap-1 font-semibold sm:h-9", onClick: () => setShowStudio(false), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" }),
          "Voltar para ferramenta"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "min-w-0 truncate text-right text-sm text-muted-foreground sm:text-center", children: "Crie seu mockup" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden w-20 sm:block" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-auto overscroll-contain p-2 pb-[max(.5rem,env(safe-area-inset-bottom))] sm:p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ClientOnly, { fallback: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-[560px] animate-pulse rounded-3xl bg-card/50" }) }) })
    ] })
  ] });
}
export {
  AppPage as component
};
