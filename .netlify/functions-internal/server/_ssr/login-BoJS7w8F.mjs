import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useServerFn } from "./useServerFn-DL2oePlL.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { W as Route$k, C as Card, B as Button, L as Label, I as Input, X as releaseOwnDeviceSession, Y as validateAccessCode } from "./router-BPY96wmU.mjs";
import { s as supabase } from "./client-Cw6Pc8wk.mjs";
import "./index.mjs";
import "../_libs/seroval.mjs";
import "../_libs/lovable.dev__mcp-js.mjs";
import "../_libs/zod-to-json-schema.mjs";
import "../_libs/modelcontextprotocol__server.mjs";
import { ah as ShieldAlert, ai as EyeOff, E as Eye } from "../_libs/lucide-react.mjs";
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
function LoginPage() {
  const search = Route$k.useSearch();
  const next = search.next ?? "/";
  const validateCode = useServerFn(validateAccessCode);
  const releaseDevice = useServerFn(releaseOwnDeviceSession);
  const [email, setEmail] = reactExports.useState(search.email);
  const [code, setCode] = reactExports.useState(search.code);
  const [loading, setLoading] = reactExports.useState(false);
  const [releasing, setReleasing] = reactExports.useState(false);
  const [showCode, setShowCode] = reactExports.useState(false);
  const [conflict, setConflict] = reactExports.useState(null);
  const [revoked, setRevoked] = reactExports.useState(null);
  const [deviceKey, setDeviceKey] = reactExports.useState("");
  reactExports.useEffect(() => {
    const storageKey = "dtflexpro-device-key";
    let stored = window.localStorage.getItem(storageKey);
    if (!stored) {
      stored = crypto.randomUUID();
      window.localStorage.setItem(storageKey, stored);
    }
    setDeviceKey(stored);
  }, []);
  async function handleRelease() {
    const trimmedEmail = email.trim();
    const trimmedCode = code.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail) || trimmedCode.length < 6) {
      toast.error("Preencha e-mail e código antes de liberar o acesso");
      return;
    }
    try {
      setReleasing(true);
      const result = await releaseDevice({
        data: {
          email: trimmedEmail,
          code: trimmedCode
        }
      });
      if (!result.ok) {
        toast.error(result.error ?? "Não foi possível liberar o acesso");
        return;
      }
      toast.success("Acesso liberado. Entrando neste dispositivo...");
      setConflict(null);
      const login = await validateCode({
        data: {
          email: trimmedEmail,
          code: trimmedCode,
          deviceKey
        }
      });
      if (!login.ok) {
        toast.error(login.error ?? "Falha ao entrar após liberar");
        return;
      }
      window.location.href = login.redirectTo;
    } catch (err) {
      console.error(err);
      toast.error("Erro ao liberar acesso");
    } finally {
      setReleasing(false);
    }
  }
  async function handleSubmit(event) {
    event.preventDefault();
    setConflict(null);
    const trimmedEmail = email.trim();
    const trimmedCode = code.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      toast.error("Informe um e-mail válido");
      return;
    }
    if (trimmedCode.length < 6) {
      toast.error("O código de acesso precisa ter ao menos 6 caracteres");
      return;
    }
    try {
      setLoading(true);
      setConflict(null);
      setRevoked(null);
      const result = await validateCode({
        data: {
          email: trimmedEmail,
          code: trimmedCode,
          deviceKey,
          oauth: next !== "/"
        }
      });
      if (!result.ok) {
        if (result.expired) {
          toast.error(result.error ?? "Seu acesso expirou", {
            duration: 1e4
          });
          window.location.href = `/login?expired=1&email=${encodeURIComponent(trimmedEmail)}`;
        } else if (result.revoked) {
          setRevoked(result.error ?? "Seu acesso foi revogado.");
          toast.error(result.error, {
            duration: 1e4
          });
        } else if (result.error && /dispositivo/i.test(result.error)) {
          setConflict(result.error);
          toast.error(result.error, {
            duration: 1e4
          });
        } else {
          toast.error(result.error);
        }
        return;
      }
      if (next !== "/") {
        const tokenHash = "oauthTokenHash" in result ? result.oauthTokenHash : void 0;
        const oauthType = "oauthType" in result ? result.oauthType : void 0;
        if (!tokenHash || !oauthType) {
          toast.error("Não foi possível autorizar a integração agora.");
          return;
        }
        const {
          error: authError
        } = await supabase.auth.verifyOtp({
          token_hash: tokenHash,
          type: oauthType
        });
        if (authError) {
          toast.error("Este código não pôde autorizar a integração. Solicite um novo código ao suporte.");
          return;
        }
        window.location.href = next;
        return;
      }
      window.location.href = result.redirectTo;
    } catch (error) {
      console.error(error);
      toast.error("Código inválido ou expirado");
    } finally {
      setLoading(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex min-h-screen items-center justify-center bg-background px-6 py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "w-full max-w-md rounded-lg bg-card/70 p-6 backdrop-blur", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6 space-y-2 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-[0.28em] text-muted-foreground", children: "DTFLEXPRO" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-semibold tracking-tight text-foreground", children: "Entrar com código" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Use o e-mail da compra e o código enviado após a confirmação do pagamento." })
    ] }),
    search.expired === "1" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4 rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-sm text-amber-100", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldAlert, { className: "mt-0.5 h-4 w-4 shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold", children: "Seu acesso expirou" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-amber-100/80", children: "Seu plano venceu. Escolha um plano para renovar. Contas revogadas continuam dependendo do administrador." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/pagamento?plano=mensal", className: "mt-3 inline-flex rounded-md bg-emerald-500 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-black hover:bg-emerald-400", children: "Renovar acesso" })
      ] })
    ] }) }),
    conflict && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 rounded-lg border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-200", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldAlert, { className: "mt-0.5 h-4 w-4 shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold", children: "Acesso já em uso em outro dispositivo" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-red-200/80", children: conflict }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-2 text-xs text-red-200/70", children: [
            "Plano permite apenas ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "1 dispositivo" }),
            ". Libere para usar aqui."
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", onClick: handleRelease, disabled: releasing || loading, variant: "destructive", children: releasing ? "Liberando..." : "Liberar p/ outro PC" }) })
    ] }),
    revoked && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4 rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-sm text-amber-100", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldAlert, { className: "mt-0.5 h-4 w-4 shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold", children: "Seu acesso foi revogado" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-amber-100/80", children: revoked }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-xs text-amber-100/70", children: "Somente o administrador pode reativar este acesso." })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, method: "post", action: "/login", className: "space-y-4", autoComplete: "on", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "email", children: "E-mail" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "email", name: "email", type: "email", value: email, onChange: (event) => setEmail(event.target.value), required: true, autoComplete: "username" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "code", children: "Código de Acesso" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "code", name: "password", type: showCode ? "text" : "password", value: code, onChange: (event) => setCode(event.target.value.toUpperCase()), required: true, autoComplete: "current-password", className: "pr-10" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setShowCode((v) => !v), className: "absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground", "aria-label": showCode ? "Ocultar código" : "Mostrar código", tabIndex: -1, children: showCode ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "h-4 w-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "h-4 w-4" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "💾 Seu navegador pode salvar o código com segurança. Você permanecerá conectado mesmo após reiniciar o computador." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "submit", className: "w-full", disabled: loading, children: loading ? "Validando..." : "Entrar na plataforma" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 text-center text-sm text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "text-foreground hover:text-primary", children: "Voltar para a landing page" }) })
  ] }) });
}
export {
  LoginPage as component
};
