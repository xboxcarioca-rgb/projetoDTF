import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useServerFn } from "./useServerFn-DL2oePlL.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { C as Card, L as Label, I as Input, B as Button, J as loginAffiliate, K as signupAffiliate, M as submitAffiliateSale, N as updateAffiliateProfile, T as Table, e as TableHeader, g as TableRow, h as TableHead, i as TableBody, j as TableCell, O as logoutAffiliate, P as getAffiliateDashboard } from "./router--LMxCWsG.mjs";
import { l as logo } from "./dtflexpro-logo.png.asset-kf4ft_4n.mjs";
import "./index.mjs";
import "../_libs/seroval.mjs";
import "../_libs/lovable.dev__mcp-js.mjs";
import "../_libs/zod-to-json-schema.mjs";
import "../_libs/modelcontextprotocol__server.mjs";
import { a8 as LogOut, Y as Copy, a as MessageCircle, a9 as Wallet } from "../_libs/lucide-react.mjs";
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
function AfiliadoPage() {
  const fetchDashboard = useServerFn(getAffiliateDashboard);
  const doLogin = useServerFn(loginAffiliate);
  const doSignup = useServerFn(signupAffiliate);
  const doLogout = useServerFn(logoutAffiliate);
  const [loading, setLoading] = reactExports.useState(true);
  const [data, setData] = reactExports.useState(null);
  const [mode, setMode] = reactExports.useState("login");
  async function load() {
    try {
      const d = await fetchDashboard();
      setData(d);
    } finally {
      setLoading(false);
    }
  }
  reactExports.useEffect(() => {
    load();
  }, []);
  if (loading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex min-h-screen items-center justify-center bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Carregando…" }) });
  }
  if (!data?.authenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(AuthForm, { mode, onToggle: () => setMode(mode === "login" ? "signup" : "login"), onSubmit: async (payload) => {
      if (mode === "login") {
        await doLogin({
          data: payload
        });
      } else {
        await doSignup({
          data: payload
        });
      }
      await load();
    } });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dashboard, { data, reload: load, onLogout: async () => {
    await doLogout();
    await load();
  } });
}
function AuthForm({
  mode,
  onToggle,
  onSubmit
}) {
  const [email, setEmail] = reactExports.useState(() => {
    if (typeof window === "undefined") return "";
    return localStorage.getItem("dtflexpro-aff-email") || "";
  });
  const [password, setPassword] = reactExports.useState("");
  const [remember, setRemember] = reactExports.useState(true);
  const [fullName, setFullName] = reactExports.useState("");
  const [preferredSlug, setPreferredSlug] = reactExports.useState("");
  const [pixKey, setPixKey] = reactExports.useState("");
  const [whatsapp, setWhatsapp] = reactExports.useState("");
  const [busy, setBusy] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex min-h-screen items-center justify-center bg-background px-6 py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "w-full max-w-md rounded-lg bg-card/70 p-6 backdrop-blur", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6 flex flex-col items-center gap-3 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: logo.url, alt: "DTFlexPRO", className: "h-12 w-auto" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-[0.28em] text-muted-foreground", children: "Programa de Afiliados" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-semibold tracking-tight", children: mode === "login" ? "Entrar" : "Cadastrar como afiliado" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
        "Indique o DTFlexPRO e ganhe ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: "R$ 40" }),
        " por venda do plano anual."
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { className: "space-y-4", onSubmit: async (e) => {
      e.preventDefault();
      try {
        setBusy(true);
        if (mode === "signup") {
          if (password.length < 6) {
            toast.error("Senha precisa ter ao menos 6 caracteres");
            return;
          }
          await onSubmit({
            email,
            password,
            fullName,
            preferredSlug,
            pixKey,
            whatsapp
          });
          toast.success("Cadastro criado!");
        } else {
          await onSubmit({
            email,
            password
          });
          toast.success("Bem-vindo de volta!");
        }
        if (typeof window !== "undefined") {
          if (remember) localStorage.setItem("dtflexpro-aff-email", email);
          else localStorage.removeItem("dtflexpro-aff-email");
        }
      } catch (err) {
        const msg = err?.message || "Erro";
        if (mode === "signup" && /já existe/i.test(msg)) {
          toast.info("E-mail já cadastrado. Faça login com sua senha.");
          onToggle();
        } else {
          toast.error(msg);
        }
      } finally {
        setBusy(false);
      }
    }, children: [
      mode === "signup" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "fname", children: "Nome completo" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "fname", value: fullName, onChange: (e) => setFullName(e.target.value), required: true })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "slug", children: "Nome do link (opcional)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "slug", placeholder: "ex: joao", value: preferredSlug, onChange: (e) => setPreferredSlug(e.target.value) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            "Seu link será dtflexpro.com/",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: preferredSlug || "seunome" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "email", children: "E-mail" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "email", type: "email", autoComplete: "email", value: email, onChange: (e) => setEmail(e.target.value), required: true })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "password", children: "Senha" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "password", type: "password", autoComplete: mode === "login" ? "current-password" : "new-password", value: password, onChange: (e) => setPassword(e.target.value), required: true })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 text-sm text-muted-foreground select-none", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", className: "h-4 w-4 rounded border-border accent-primary", checked: remember, onChange: (e) => setRemember(e.target.checked) }),
        "Lembrar de mim neste navegador"
      ] }),
      mode === "signup" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "pix", children: "Chave PIX (para receber)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "pix", value: pixKey, onChange: (e) => setPixKey(e.target.value), placeholder: "CPF, e-mail, celular ou chave aleatória" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "wa", children: "WhatsApp" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "wa", value: whatsapp, onChange: (e) => setWhatsapp(e.target.value), placeholder: "(11) 99999-9999" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "submit", className: "w-full", disabled: busy, children: busy ? "Aguarde…" : mode === "login" ? "Entrar" : "Criar cadastro" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex items-center justify-between text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: onToggle, className: "text-muted-foreground hover:text-foreground", children: mode === "login" ? "Não tem cadastro? Criar conta" : "Já tenho conta — entrar" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "text-muted-foreground hover:text-foreground", children: "Voltar" })
    ] })
  ] }) });
}
function fmtBRL(cents) {
  return (cents / 100).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}
function fmtDate(iso) {
  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short"
  }).format(new Date(iso));
}
function Dashboard({
  data,
  reload,
  onLogout
}) {
  const submitSale = useServerFn(submitAffiliateSale);
  const updateProfile = useServerFn(updateAffiliateProfile);
  const link = `https://dtflexpro.com/${data.affiliate.slug}`;
  const [customerEmail, setCustomerEmail] = reactExports.useState("");
  const [customerName, setCustomerName] = reactExports.useState("");
  const [customerWhatsapp, setCustomerWhatsapp] = reactExports.useState("");
  const [pixProofNote, setPixProofNote] = reactExports.useState("");
  const [busy, setBusy] = reactExports.useState(false);
  const [lastSubmitted, setLastSubmitted] = reactExports.useState(null);
  const [pixKey, setPixKey] = reactExports.useState(data.affiliate.pix_key ?? "");
  const [whatsapp, setWhatsapp] = reactExports.useState(data.affiliate.whatsapp ?? "");
  return /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "min-h-screen bg-background px-6 py-8 text-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-6xl space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: logo.url, alt: "DTFlexPRO", className: "h-10 w-auto" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-[0.28em] text-muted-foreground", children: "Painel do afiliado" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-2xl font-semibold", children: [
            "Olá, ",
            data.affiliate.full_name.split(" ")[0]
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            "Cadastrado em ",
            fmtDate(data.affiliate.created_at)
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", onClick: reload, children: "Atualizar" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "ghost", onClick: onLogout, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "h-4 w-4" }),
          " Sair"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "grid gap-4 md:grid-cols-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { title: "Vendas registradas", value: String(data.metrics.totalSales) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { title: "Ativadas", value: String(data.metrics.activated) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { title: "A receber", value: fmtBRL(data.metrics.commissionPendingCents) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { title: "Pago", value: fmtBRL(data.metrics.commissionPaidCents) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "rounded-lg bg-card/50 p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-2 text-lg font-medium", children: "Seu link de divulgação" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-3 text-xs text-muted-foreground", children: "Compartilhe esse link. Ele leva o cliente para a landing page do DTFlexPRO marcado com seu nome." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("code", { className: "flex-1 truncate rounded-md border border-border bg-muted px-3 py-2 font-mono text-sm", children: link }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "outline", onClick: async () => {
          try {
            await navigator.clipboard.writeText(link);
            toast.success("Link copiado!");
          } catch {
            window.prompt("Copie:", link);
          }
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "h-4 w-4" }),
          " Copiar"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-3 text-xs text-muted-foreground", children: [
        "Você só pode vender o ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Plano Anual (R$ 147)" }),
        ". Comissão fixa de",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: fmtBRL(data.affiliate.commission_cents) }),
        " por venda ativada."
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "rounded-lg border-primary/30 bg-primary/5 p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "mb-2 text-lg font-medium flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "h-5 w-5 text-primary" }),
        " Contato do administrador"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-3 text-sm text-muted-foreground", children: "Dúvidas, ativação de venda, pagamento de comissão ou suporte? Fale direto com o administrador da plataforma." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, className: "bg-[oklch(0.62_0.19_150)] text-white hover:bg-[oklch(0.56_0.19_150)]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "https://api.whatsapp.com/send?phone=5511943152441&text=Ol%C3%A1%2C%20sou%20afiliado%20DTFlexPRO%20e%20preciso%20de%20suporte.", target: "_blank", rel: "noopener noreferrer", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "h-4 w-4" }),
        " WhatsApp: (11) 94315-2441"
      ] }) }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "rounded-lg bg-card/50 p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-2 text-lg font-medium", children: "Registrar uma venda" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-3 text-xs text-muted-foreground", children: "Após o cliente fazer o PIX, registre aqui. O administrador receberá a notificação para liberar o acesso." }),
      lastSubmitted && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-100", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold", children: "✅ Venda registrada!" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-1", children: [
          "Envie o comprovante do PIX e confirme o e-mail da compra (",
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: lastSubmitted.email }),
          ") para o administrador via WhatsApp. Assim que o acesso for liberado, aparece aqui como ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: "ativada" }),
          "."
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { className: "grid gap-3 md:grid-cols-2", onSubmit: async (e) => {
        e.preventDefault();
        try {
          setBusy(true);
          await submitSale({
            data: {
              customerEmail,
              customerName: customerName || void 0,
              customerWhatsapp: customerWhatsapp || void 0,
              pixProofNote: pixProofNote || void 0
            }
          });
          toast.success("Venda registrada!");
          setLastSubmitted({
            email: customerEmail
          });
          setCustomerEmail("");
          setCustomerName("");
          setCustomerWhatsapp("");
          setPixProofNote("");
          await reload();
        } catch (err) {
          toast.error(err?.message || "Erro ao registrar");
        } finally {
          setBusy(false);
        }
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "E-mail do cliente *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { type: "email", value: customerEmail, onChange: (e) => setCustomerEmail(e.target.value), required: true })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Nome do cliente" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { value: customerName, onChange: (e) => setCustomerName(e.target.value) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "WhatsApp do cliente" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { value: customerWhatsapp, onChange: (e) => setCustomerWhatsapp(e.target.value) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Observação / comprovante PIX" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { value: pixProofNote, onChange: (e) => setPixProofNote(e.target.value), placeholder: "ID/horário do PIX" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "md:col-span-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "submit", disabled: busy, children: busy ? "Enviando…" : "Registrar venda do Plano Anual" }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "rounded-lg bg-card/50 p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-1 text-lg font-medium", children: "Minhas vendas em aberto" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-3 text-xs text-muted-foreground", children: "Mostra apenas vendas pendentes ou ativadas aguardando pagamento. Quando o administrador confirmar o PIX, a venda sai daqui." }),
      (() => {
        const openSales = data.sales.filter((s) => s.status !== "paid" && s.status !== "cancelled");
        return openSales.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Nenhuma venda em aberto." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Cliente" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "E-mail" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Status" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Comissão" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Registrada em" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Expira em" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: openSales.map((s) => {
            const expiresIso = s.activated_at ? new Date(new Date(s.activated_at).getTime() + 365 * 24 * 60 * 60 * 1e3).toISOString() : null;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: s.customer_name || "-" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "max-w-[180px] truncate", children: s.customer_email }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: s.status }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: fmtBRL(s.commission_cents) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-xs", children: fmtDate(s.created_at) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-xs", children: expiresIso ? fmtDate(expiresIso) : "—" })
            ] }, s.id);
          }) })
        ] }) });
      })()
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "rounded-lg bg-card/50 p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-1 text-lg font-medium", children: "Clientes ativados" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-3 text-xs text-muted-foreground", children: "Vendas que já foram liberadas pelo administrador, com data de registro e expiração do acesso." }),
      (() => {
        const activatedSales = data.sales.filter((s) => s.status === "activated" || s.status === "paid");
        return activatedSales.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Nenhum cliente ativado ainda." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Cliente" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "E-mail" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Registrada em" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Acesso expira em" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Status" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: activatedSales.map((s) => {
            const expiresIso = s.activated_at ? new Date(new Date(s.activated_at).getTime() + 365 * 24 * 60 * 60 * 1e3).toISOString() : null;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: s.customer_name || "—" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "max-w-[180px] truncate", children: s.customer_email }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-xs", children: fmtDate(s.created_at) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-xs", children: expiresIso ? fmtDate(expiresIso) : "—" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: s.status }) })
            ] }, s.id);
          }) })
        ] }) });
      })()
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "rounded-lg bg-card/50 p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "mb-3 text-lg font-medium flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "h-5 w-5" }),
        " Dados para pagamento"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { className: "grid gap-3 md:grid-cols-2", onSubmit: async (e) => {
        e.preventDefault();
        try {
          await updateProfile({
            data: {
              pixKey,
              whatsapp
            }
          });
          toast.success("Dados atualizados");
          await reload();
        } catch {
          toast.error("Falha ao salvar");
        }
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Chave PIX" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { value: pixKey, onChange: (e) => setPixKey(e.target.value) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "WhatsApp" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { value: whatsapp, onChange: (e) => setWhatsapp(e.target.value) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "md:col-span-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "submit", variant: "outline", children: "Salvar" }) })
      ] })
    ] })
  ] }) });
}
function Stat({
  title,
  value
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "rounded-lg bg-card/50 p-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: title }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-2xl font-semibold", children: value })
  ] });
}
function StatusBadge({
  status
}) {
  const map = {
    pending: {
      label: "Aguardando ativação",
      cls: "bg-amber-500/15 text-amber-300 border-amber-500/30"
    },
    activated: {
      label: "Ativada",
      cls: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
    },
    paid: {
      label: "Paga ✓",
      cls: "bg-sky-500/15 text-sky-300 border-sky-500/30"
    },
    cancelled: {
      label: "Cancelada",
      cls: "bg-red-500/15 text-red-300 border-red-500/30"
    }
  };
  const v = map[status] ?? {
    label: status,
    cls: "bg-muted text-muted-foreground border-border"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `inline-flex rounded-full border px-2 py-0.5 text-xs ${v.cls}`, children: v.label });
}
export {
  AfiliadoPage as component
};
