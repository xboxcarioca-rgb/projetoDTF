import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useServerFn } from "./useServerFn-DL2oePlL.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { C as Card, L as Label, I as Input, B as Button, c as cn } from "./router-DNovGc9p.mjs";
import { c as createHalftoneOrder } from "./halftone-orders.functions-DB24a7ri.mjs";
import "./index.mjs";
import "../_libs/seroval.mjs";
import "../_libs/lovable.dev__mcp-js.mjs";
import "../_libs/zod-to-json-schema.mjs";
import "../_libs/modelcontextprotocol__server.mjs";
import { e as ArrowLeft, q as Upload, I as Image, L as LoaderCircle, M as MessageCircle, t as CircleCheck } from "../_libs/lucide-react.mjs";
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
const Textarea = reactExports.forwardRef(
  ({ className, ...props }, ref) => {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "textarea",
      {
        className: cn(
          "flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          className
        ),
        ref,
        ...props
      }
    );
  }
);
Textarea.displayName = "Textarea";
const WHATSAPP = "5511943152441";
function PedidoPage() {
  const createFn = useServerFn(createHalftoneOrder);
  const [step, setStep] = reactExports.useState("form");
  const [submitting, setSubmitting] = reactExports.useState(false);
  const [order, setOrder] = reactExports.useState(null);
  const [name, setName] = reactExports.useState("");
  const [phone, setPhone] = reactExports.useState("");
  const [email, setEmail] = reactExports.useState("");
  const [notes, setNotes] = reactExports.useState("");
  const [file, setFile] = reactExports.useState(null);
  const previewUrl = reactExports.useMemo(() => file ? URL.createObjectURL(file) : null, [file]);
  const fileInputRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);
  function onPickFile(f) {
    if (!f) return;
    if (!/^image\/(png|jpe?g|webp)$/.test(f.type)) {
      toast.error("Envie uma imagem PNG, JPG ou WEBP.");
      return;
    }
    if (f.size > 20 * 1024 * 1024) {
      toast.error("Imagem maior que 20MB.");
      return;
    }
    setFile(f);
  }
  async function fileToBase64(f) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = reject;
      reader.readAsDataURL(f);
    });
  }
  async function handleSubmit(e) {
    e.preventDefault();
    if (!file) {
      toast.error("Envie a imagem que você quer transformar em halftone.");
      return;
    }
    if (name.trim().length < 2) return toast.error("Informe seu nome.");
    if (phone.replace(/\D/g, "").length < 10) return toast.error("Informe um WhatsApp válido.");
    if (!/^\S+@\S+\.\S+$/.test(email)) return toast.error("Informe um e-mail válido.");
    setSubmitting(true);
    try {
      const image_base64 = await fileToBase64(file);
      const result = await createFn({
        data: {
          customer_name: name.trim(),
          customer_phone: phone.trim(),
          customer_email: email.trim().toLowerCase(),
          notes: notes.trim(),
          image_base64,
          image_mime: file.type,
          image_name: file.name
        }
      });
      setOrder(result);
      setStep("pagar");
      toast.success(`Pedido ${result.order_code} criado!`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Erro ao criar pedido.";
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  }
  function whatsAppLink(text) {
    return `https://api.whatsapp.com/send?phone=${WHATSAPP}&text=${encodeURIComponent(text)}`;
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "min-h-screen bg-background text-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-3xl px-5 py-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" }),
      " Voltar para o site"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "mb-8 space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.24em] text-brand", children: "Atendimento Express" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-3xl font-semibold tracking-tight md:text-4xl", children: [
        "Peça seu Halftone pronto por ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[oklch(0.86_0.18_92)]", children: "R$ 5" }),
        " o arquivo"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base leading-7 text-muted-foreground", children: "Envie sua imagem, faça o Pix de R$ 5,00 e receba o arquivo halftone pronto para DTF no seu WhatsApp." })
    ] }),
    step === "form" && /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "rounded-lg border-border/70 bg-card/60 p-6 shadow-[var(--shadow-panel)] backdrop-blur-xl md:p-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "mb-2 block", children: "Imagem para halftone *" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => fileInputRef.current?.click(), className: "flex w-full flex-col items-center justify-center gap-2 rounded-md border border-dashed border-border/70 bg-background/40 px-4 py-8 text-center transition hover:border-brand hover:bg-brand-muted/30", children: previewUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: previewUrl, alt: "Pré-visualização", className: "max-h-48 rounded-md border border-border/60 object-contain" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "h-8 w-8 text-brand" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium", children: "Clique para enviar a imagem" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "PNG, JPG ou WEBP — até 20MB" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { ref: fileInputRef, type: "file", accept: "image/png,image/jpeg,image/webp", className: "hidden", onChange: (e) => onPickFile(e.target.files?.[0] ?? null) }),
        file && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex items-center gap-2 text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "h-3 w-3" }),
          " ",
          file.name,
          " · ",
          (file.size / 1024 / 1024).toFixed(2),
          " MB"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "name", children: "Nome *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "name", value: name, onChange: (e) => setName(e.target.value), required: true, maxLength: 80 })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "phone", children: "WhatsApp *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "phone", placeholder: "(11) 99999-9999", value: phone, onChange: (e) => setPhone(e.target.value), required: true, maxLength: 20 })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "email", children: "E-mail *" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "email", type: "email", value: email, onChange: (e) => setEmail(e.target.value), required: true, maxLength: 255 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-muted-foreground", children: "Use o mesmo e-mail no pagamento Pix. É como identificamos seu pedido." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "notes", children: "Observações (opcional)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Textarea, { id: "notes", placeholder: "Ex: halftone para camisa preta, tamanho A3, estilo redondo...", value: notes, onChange: (e) => setNotes(e.target.value), maxLength: 500, rows: 3 })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "submit", size: "lg", disabled: submitting, className: "w-full bg-[oklch(0.86_0.18_92)] text-black hover:bg-[oklch(0.80_0.18_92)] shadow-[0_0_24px_oklch(0.86_0.18_92/0.45)]", children: submitting ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }),
        " Enviando..."
      ] }) : "Continuar para pagamento" })
    ] }) }),
    step === "pagar" && order && /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "rounded-lg border-border/70 bg-card/60 p-6 shadow-[var(--shadow-panel)] backdrop-blur-xl md:p-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-md border border-brand/30 bg-brand-muted/30 p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-[0.2em] text-brand", children: "Seu pedido" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-2xl font-semibold tracking-wider text-foreground", children: order.order_code }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-muted-foreground", children: "Anote ou tire um print. Você vai informar este código no WhatsApp." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("ol", { className: "space-y-3 text-sm leading-7 text-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "1." }),
          " Clique em ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: "“Pagar R$ 5,00 via Pix”" }),
          " e finalize o pagamento na página do InfinitePay."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "2." }),
          " Volte aqui, clique em ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: "“Enviar comprovante no WhatsApp”" }),
          " e mande a foto do comprovante."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "3." }),
          " Em até alguns minutos você recebe o arquivo halftone pronto no WhatsApp."
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3 sm:flex-row", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "lg", className: "w-full sm:w-auto bg-[oklch(0.86_0.18_92)] text-black hover:bg-[oklch(0.80_0.18_92)] shadow-[0_0_24px_oklch(0.86_0.18_92/0.45)]", onClick: () => window.open(order.checkout_url, "_blank", "noopener,noreferrer"), children: "Pagar R$ 5,00 via Pix (InfinitePay)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { size: "lg", className: "w-full sm:w-auto bg-[oklch(0.62_0.19_150)] text-white hover:bg-[oklch(0.56_0.19_150)] shadow-[0_0_24px_oklch(0.62_0.19_150/0.45)]", onClick: () => window.open(whatsAppLink(`Olá! Acabei de pagar o pedido ${order.order_code} (R$ 5,00) na DTFLEXPRO. Segue o comprovante.`), "_blank", "noopener,noreferrer"), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "h-4 w-4" }),
          " Enviar comprovante no WhatsApp"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "CNPJ: 63.468.735/0001-64 · Pagamento processado pela InfinitePay." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setStep("pronto"), className: "text-xs text-muted-foreground underline hover:text-foreground", children: "Já enviei o comprovante" })
    ] }) }),
    step === "pronto" && order && /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "rounded-lg border-border/70 bg-card/60 p-6 shadow-[var(--shadow-panel)] backdrop-blur-xl md:p-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "mx-auto h-12 w-12 text-emerald-500" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-semibold", children: "Tudo certo!" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground", children: [
        "Seu pedido ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold text-foreground", children: order.order_code }),
        " está na fila. Em poucos minutos sua atendente envia o arquivo halftone pronto no WhatsApp."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { size: "lg", className: "w-full bg-[oklch(0.62_0.19_150)] text-white hover:bg-[oklch(0.56_0.19_150)]", onClick: () => window.open(whatsAppLink(`Oi! Estou aguardando o arquivo do pedido ${order.order_code}.`), "_blank", "noopener,noreferrer"), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "h-4 w-4" }),
        " Abrir conversa no WhatsApp"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/pedido", className: "block text-sm text-muted-foreground underline hover:text-foreground", children: "Fazer outro pedido" })
    ] }) })
  ] }) });
}
export {
  PedidoPage as component
};
