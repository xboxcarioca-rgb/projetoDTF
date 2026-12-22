import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { L as Link, C as ClientOnly } from "../_libs/tanstack__react-router.mjs";
import { B as Button, I as Input, C as Card, a as featureItems, b as proofBadge, t as testimonialItems, s as steps, p as pricingOptions, f as faqItems, r as registerTrialAccess, L as Label, c as cn } from "./router--LMxCWsG.mjs";
import { u as useServerFn } from "./useServerFn-DL2oePlL.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { D as Dialog, a as DialogTrigger, b as DialogContent, c as DialogHeader, d as DialogTitle, e as DialogDescription } from "./dialog-DO8ZZNKD.mjs";
import { l as logo } from "./dtflexpro-logo.png.asset-kf4ft_4n.mjs";
import { b as brazilMap } from "../_libs/svg-maps__brazil.mjs";
import { R as Root2, I as Item, H as Header$1, T as Trigger2, C as Content2 } from "../_libs/radix-ui__react-accordion.mjs";
import { P as Provider, R as Root3, T as Trigger, a as Portal, C as Content2$1 } from "../_libs/radix-ui__react-tooltip.mjs";
import { M as MapPin, S as Shirt, a as MessageCircle, U as Users, G as Gift, A as ArrowUpRight, P as Play, b as ArrowDown, Z as Zap, c as Plus, d as Minus, R as RotateCcw, T as Trash2, e as ArrowLeft, C as ChevronRight, F as Flame, f as Palette, g as FolderSearch2, h as ChartColumn, i as FileStack, I as Image, B as Boxes, j as Calculator, k as Printer, l as Save, m as Shield, n as Package, o as SlidersHorizontal, p as Star, D as Download, q as Upload, r as ArrowRight, s as MessageCircleMore, t as CircleCheck, L as LoaderCircle, u as ChevronDown } from "../_libs/lucide-react.mjs";
function Footer() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "mx-auto max-w-7xl px-6 py-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-6 border-t border-border/60 pt-8 md:flex-row md:items-center md:justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold tracking-[0.18em] text-foreground", children: "DTFLEXPRO" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Feito para criativos que exigem precisão." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-4 text-sm text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "story-link", children: "Termos de Uso" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "story-link", children: "Política de Privacidade" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-6 text-xs text-muted-foreground", children: [
      "© ",
      (/* @__PURE__ */ new Date()).getFullYear(),
      " DTFLEXPRO. Todos os direitos reservados."
    ] })
  ] });
}
function computeDeviceFingerprint() {
  try {
    const nav = typeof navigator !== "undefined" ? navigator : {};
    const scr = typeof screen !== "undefined" ? screen : {};
    const parts = [
      nav.userAgent ?? "",
      nav.language ?? "",
      nav.hardwareConcurrency ?? "",
      nav.platform ?? "",
      scr.width ?? "",
      scr.height ?? "",
      scr.colorDepth ?? "",
      (/* @__PURE__ */ new Date()).getTimezoneOffset()
    ].join("|");
    try {
      const c = document.createElement("canvas");
      c.width = 200;
      c.height = 40;
      const ctx = c.getContext("2d");
      if (ctx) {
        ctx.textBaseline = "top";
        ctx.font = "14px 'Arial'";
        ctx.fillStyle = "#f60";
        ctx.fillRect(0, 0, 200, 40);
        ctx.fillStyle = "#069";
        ctx.fillText("dtflex-fp-🎨", 2, 2);
        return `${parts}|${c.toDataURL().slice(-64)}`;
      }
    } catch {
    }
    return parts;
  } catch {
    return `fallback-${Math.random().toString(36).slice(2)}`;
  }
}
function TrialSignupDialog({ trigger }) {
  const register = useServerFn(registerTrialAccess);
  const [open, setOpen] = reactExports.useState(false);
  const [email, setEmail] = reactExports.useState("");
  const [phone, setPhone] = reactExports.useState("");
  const [loading, setLoading] = reactExports.useState(false);
  async function handleSubmit(e) {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      toast.error("Informe um e-mail válido");
      return;
    }
    if (trimmedPhone.replace(/\D/g, "").length < 10) {
      toast.error("Informe um número de WhatsApp válido");
      return;
    }
    try {
      setLoading(true);
      const deviceFp = computeDeviceFingerprint();
      const result = await register({ data: { email: trimmedEmail, phone: trimmedPhone, deviceFp } });
      if (!result.ok) {
        toast.error(result.error ?? "Não foi possível criar seu teste");
        return;
      }
      toast.success("Teste liberado! Entrando na plataforma...");
      window.location.href = result.redirectTo;
    } catch {
      toast.error("Erro ao criar seu teste. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Dialog, { open, onOpenChange: setOpen, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTrigger, { asChild: true, children: trigger ?? /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { size: "sm", className: "bg-emerald-500 text-black hover:bg-emerald-400 shadow-[0_0_18px_rgba(16,185,129,0.55)]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Gift, { className: "h-4 w-4" }),
      "Testar 7 dias grátis"
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-md", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogHeader, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Teste grátis por 7 dias" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogDescription, { children: "Sem cartão de crédito. Após 7 dias, escolha um plano para continuar usando. Limitado a 1 teste por dispositivo." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "trial-email", children: "E-mail" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "trial-email",
              type: "email",
              value: email,
              onChange: (e) => setEmail(e.target.value),
              placeholder: "seu@email.com",
              required: true,
              autoComplete: "email"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "trial-phone", children: "WhatsApp (com DDD)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "trial-phone",
              type: "tel",
              value: phone,
              onChange: (e) => setPhone(e.target.value),
              placeholder: "(11) 99999-9999",
              required: true,
              autoComplete: "tel"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "submit", className: "w-full", disabled: loading, children: [
          loading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Gift, { className: "h-4 w-4" }),
          loading ? "Liberando..." : "Começar meus 7 dias grátis"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-xs text-muted-foreground", children: "Ao continuar, você aceita nossos termos de uso." })
      ] })
    ] })
  ] });
}
function Header({ affiliateMode = false } = {}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-2 px-3 py-2 sm:gap-4 sm:px-6 sm:py-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Link,
      {
        to: "/",
        className: "inline-flex min-w-0 items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: logo.url,
            alt: "DTFlexPRO",
            className: "h-auto w-28 object-contain sm:w-44 md:w-56"
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex shrink-0 items-center gap-1.5 sm:gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "icon",
          variant: "secondary",
          className: "size-11 sm:h-9 sm:w-auto sm:px-3",
          onClick: () => document.getElementById("amigos-parceiros")?.scrollIntoView({ behavior: "smooth", block: "start" }),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-4 w-4 text-[#ea011a]" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Amigos Parceiros" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "icon",
          variant: "secondary",
          className: "size-11 sm:h-9 sm:w-auto sm:px-3",
          onClick: () => document.getElementById("estudio")?.scrollIntoView({ behavior: "smooth", block: "start" }),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Shirt, { className: "h-4 w-4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Crie seu mockup" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          asChild: true,
          size: "icon",
          className: "size-11 bg-[#25D366] text-white shadow-[0_0_18px_#25D36680] hover:bg-[#1ebe57] sm:h-9 sm:w-auto sm:px-3",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href: "https://chat.whatsapp.com/D8RHqGnmh0bBkMoPCcAkBY",
              target: "_blank",
              rel: "noopener noreferrer",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "h-4 w-4" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Entre no nosso grupo" })
              ]
            }
          )
        }
      ),
      !affiliateMode && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, variant: "ghost", size: "sm", className: "hidden lg:inline-flex", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/afiliado", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-4 w-4" }),
          "Afiliados"
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          TrialSignupDialog,
          {
            trigger: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { size: "icon", className: "size-11 sm:h-9 sm:w-auto sm:px-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Gift, { className: "h-4 w-4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Teste grátis 7 dias" })
            ] })
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, variant: "outline", size: "icon", className: "size-11 sm:h-9 sm:w-auto sm:px-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Acessar" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { className: "h-4 w-4" })
      ] }) })
    ] })
  ] }) });
}
const __vite_glob_0_0$2 = "/assets/cover-01-DqRpJJWK.jpg";
const __vite_glob_0_1$2 = "/assets/cover-02-DdGPnIhV.jpg";
const __vite_glob_0_2$2 = "/assets/cover-03-BUwo3QzW.jpg";
const __vite_glob_0_3$2 = "/assets/cover-04-8xj_Dyd6.jpg";
const __vite_glob_0_4$2 = "/assets/cover-05-Dx4QdrUi.jpg";
const __vite_glob_0_5$1 = "/assets/cover-06-BeeqSYBa.jpg";
const __vite_glob_1_0 = "/assets/print-a-01-CMEBfaAl.jpg";
const __vite_glob_1_1 = "/assets/print-a-02-Ce63R1PN.jpg";
const __vite_glob_1_2 = "/assets/print-a-03-CiMbHPZT.jpg";
const __vite_glob_1_3 = "/assets/print-a-04-BEyzyifq.jpg";
const __vite_glob_1_4 = "/assets/print-a-05-CrE04WmB.jpg";
const __vite_glob_1_5 = "/assets/print-a-06-CEWErM63.jpg";
const __vite_glob_1_6 = "/assets/print-a-07-CvDovc6o.jpg";
const __vite_glob_1_7 = "/assets/print-a-08-DFfDe29c.jpg";
const __vite_glob_1_8 = "/assets/print-a-09-Bm58fa9E.jpg";
const __vite_glob_1_9 = "/assets/print-a-10-C2gSWiQc.jpg";
const __vite_glob_1_10 = "/assets/print-a-11-B-UYw7ub.jpg";
const __vite_glob_1_11 = "/assets/print-a-12-BPmXFtd0.jpg";
const __vite_glob_1_12 = "/assets/print-a-13-Cqim4tvv.jpg";
const __vite_glob_1_13 = "/assets/print-a-14-H2L6rk1_.jpg";
const __vite_glob_1_14 = "/assets/print-a-15-CIJixnXT.jpg";
const __vite_glob_1_15 = "/assets/print-a-16-BV8g0wgo.jpg";
const __vite_glob_1_16 = "/assets/print-a-17-D5g-CyRN.jpg";
const __vite_glob_1_17 = "/assets/print-a-18-PEl70s2r.jpg";
const __vite_glob_1_18 = "/assets/print-a-19-uvVjq5rI.jpg";
const __vite_glob_1_19 = "/assets/print-a-20-BI0-2li9.jpg";
const __vite_glob_1_20 = "/assets/print-a-21-C7GNcFBd.jpg";
const __vite_glob_1_21 = "/assets/print-a-22-CcELCh0M.jpg";
const __vite_glob_1_22 = "/assets/print-a-23-Bc8VWMHk.jpg";
const __vite_glob_1_23 = "/assets/print-a-24-CGMx2R0L.jpg";
const __vite_glob_1_24 = "/assets/print-a-25-Dtedxq29.jpg";
const __vite_glob_1_25 = "/assets/print-b-01-DodSa8HL.jpg";
const __vite_glob_1_26 = "/assets/print-b-02-DrRvltG2.jpg";
const __vite_glob_1_27 = "/assets/print-b-03-Vtb3rT1T.jpg";
const __vite_glob_1_28 = "/assets/print-b-04-X9aSAtGJ.jpg";
const __vite_glob_1_29 = "/assets/print-b-05-De5dR-_s.jpg";
const __vite_glob_1_30 = "/assets/print-b-06-BfdtNV08.jpg";
const __vite_glob_1_31 = "/assets/print-b-07-B0G8pyEv.jpg";
const __vite_glob_1_32 = "/assets/print-b-08-CJpuA-bz.jpg";
const __vite_glob_1_33 = "/assets/print-b-09-Bdk0O3ZN.jpg";
const __vite_glob_1_34 = "/assets/print-b-10-p0pkUse9.jpg";
const __vite_glob_1_35 = "/assets/print-b-11-C3y23CNq.jpg";
const __vite_glob_1_36 = "/assets/print-b-12-DotWOpH7.jpg";
const __vite_glob_1_37 = "/assets/print-b-13-CWTPsXa-.jpg";
const __vite_glob_1_38 = "/assets/print-b-14-DhDUsmYI.jpg";
const __vite_glob_1_39 = "/assets/print-b-15-Cmlrpx28.jpg";
const __vite_glob_1_40 = "/assets/print-b-16-C6ewQTSR.jpg";
const __vite_glob_1_41 = "/assets/print-b-17-2Kg2Ux8f.jpg";
const __vite_glob_1_42 = "/assets/print-b-18-C82saWCo.jpg";
const __vite_glob_1_43 = "/assets/print-b-19-Cy8Z9HJp.jpg";
const __vite_glob_1_44 = "/assets/print-b-20-CX2CSuh6.jpg";
const __vite_glob_1_45 = "/assets/print-b-21-kESxSsFc.jpg";
const __vite_glob_1_46 = "/assets/print-b-22-C3wRSuop.jpg";
const __vite_glob_1_47 = "/assets/print-b-23-BgMgK0ni.jpg";
const __vite_glob_1_48 = "/assets/print-b-24-I3O-LfdV.jpg";
const __vite_glob_1_49 = "/assets/print-b-25-nLg2QRCW.jpg";
const __vite_glob_0_0$1 = "/assets/library-01-DOVqGXuJ.jpg";
const __vite_glob_0_1$1 = "/assets/library-02-BIMdaI57.jpg";
const __vite_glob_0_2$1 = "/assets/library-03-CnFS9cxf.jpg";
const __vite_glob_0_3$1 = "/assets/library-04-CeEll95v.jpg";
const __vite_glob_0_4$1 = "/assets/library-05-BheG8URp.jpg";
const __vite_glob_0_5 = "/assets/library-06-BzFOQuXA.jpg";
const __vite_glob_0_6 = "/assets/library-07-DMGapyR1.jpg";
const __vite_glob_0_7 = "/assets/library-08-CvuYtLDL.jpg";
const __vite_glob_0_8 = "/assets/library-09-OYcJ87lO.jpg";
const __vite_glob_0_9 = "/assets/library-10-CeMLYs9d.jpg";
const __vite_glob_0_10 = "/assets/library-11-CYIfTWDh.jpg";
const __vite_glob_0_11 = "/assets/library-12-BPILVx-5.jpg";
const __vite_glob_0_12 = "/assets/library-13-Bfgof9pX.jpg";
const __vite_glob_0_13 = "/assets/library-14-Cw48L4Pl.jpg";
const __vite_glob_0_14 = "/assets/library-15-foajI0AS.jpg";
const __vite_glob_0_15 = "/assets/library-16-4MqNti_G.jpg";
const __vite_glob_0_16 = "/assets/library-17-D4G7jDNt.jpg";
const __vite_glob_0_17 = "/assets/library-18-CIL7eflN.jpg";
const __vite_glob_0_18 = "/assets/library-19-B9NPVrX2.jpg";
const __vite_glob_0_19 = "/assets/library-20-DSK_NRVr.jpg";
const covers = Object.entries(/* @__PURE__ */ Object.assign({ "/src/assets/catalog/cover-01.jpg": __vite_glob_0_0$2, "/src/assets/catalog/cover-02.jpg": __vite_glob_0_1$2, "/src/assets/catalog/cover-03.jpg": __vite_glob_0_2$2, "/src/assets/catalog/cover-04.jpg": __vite_glob_0_3$2, "/src/assets/catalog/cover-05.jpg": __vite_glob_0_4$2, "/src/assets/catalog/cover-06.jpg": __vite_glob_0_5$1 })).sort(([a], [b]) => a.localeCompare(b)).map(([, src]) => src);
const prints = Object.entries(/* @__PURE__ */ Object.assign({ "/src/assets/catalog/print-a-01.jpg": __vite_glob_1_0, "/src/assets/catalog/print-a-02.jpg": __vite_glob_1_1, "/src/assets/catalog/print-a-03.jpg": __vite_glob_1_2, "/src/assets/catalog/print-a-04.jpg": __vite_glob_1_3, "/src/assets/catalog/print-a-05.jpg": __vite_glob_1_4, "/src/assets/catalog/print-a-06.jpg": __vite_glob_1_5, "/src/assets/catalog/print-a-07.jpg": __vite_glob_1_6, "/src/assets/catalog/print-a-08.jpg": __vite_glob_1_7, "/src/assets/catalog/print-a-09.jpg": __vite_glob_1_8, "/src/assets/catalog/print-a-10.jpg": __vite_glob_1_9, "/src/assets/catalog/print-a-11.jpg": __vite_glob_1_10, "/src/assets/catalog/print-a-12.jpg": __vite_glob_1_11, "/src/assets/catalog/print-a-13.jpg": __vite_glob_1_12, "/src/assets/catalog/print-a-14.jpg": __vite_glob_1_13, "/src/assets/catalog/print-a-15.jpg": __vite_glob_1_14, "/src/assets/catalog/print-a-16.jpg": __vite_glob_1_15, "/src/assets/catalog/print-a-17.jpg": __vite_glob_1_16, "/src/assets/catalog/print-a-18.jpg": __vite_glob_1_17, "/src/assets/catalog/print-a-19.jpg": __vite_glob_1_18, "/src/assets/catalog/print-a-20.jpg": __vite_glob_1_19, "/src/assets/catalog/print-a-21.jpg": __vite_glob_1_20, "/src/assets/catalog/print-a-22.jpg": __vite_glob_1_21, "/src/assets/catalog/print-a-23.jpg": __vite_glob_1_22, "/src/assets/catalog/print-a-24.jpg": __vite_glob_1_23, "/src/assets/catalog/print-a-25.jpg": __vite_glob_1_24, "/src/assets/catalog/print-b-01.jpg": __vite_glob_1_25, "/src/assets/catalog/print-b-02.jpg": __vite_glob_1_26, "/src/assets/catalog/print-b-03.jpg": __vite_glob_1_27, "/src/assets/catalog/print-b-04.jpg": __vite_glob_1_28, "/src/assets/catalog/print-b-05.jpg": __vite_glob_1_29, "/src/assets/catalog/print-b-06.jpg": __vite_glob_1_30, "/src/assets/catalog/print-b-07.jpg": __vite_glob_1_31, "/src/assets/catalog/print-b-08.jpg": __vite_glob_1_32, "/src/assets/catalog/print-b-09.jpg": __vite_glob_1_33, "/src/assets/catalog/print-b-10.jpg": __vite_glob_1_34, "/src/assets/catalog/print-b-11.jpg": __vite_glob_1_35, "/src/assets/catalog/print-b-12.jpg": __vite_glob_1_36, "/src/assets/catalog/print-b-13.jpg": __vite_glob_1_37, "/src/assets/catalog/print-b-14.jpg": __vite_glob_1_38, "/src/assets/catalog/print-b-15.jpg": __vite_glob_1_39, "/src/assets/catalog/print-b-16.jpg": __vite_glob_1_40, "/src/assets/catalog/print-b-17.jpg": __vite_glob_1_41, "/src/assets/catalog/print-b-18.jpg": __vite_glob_1_42, "/src/assets/catalog/print-b-19.jpg": __vite_glob_1_43, "/src/assets/catalog/print-b-20.jpg": __vite_glob_1_44, "/src/assets/catalog/print-b-21.jpg": __vite_glob_1_45, "/src/assets/catalog/print-b-22.jpg": __vite_glob_1_46, "/src/assets/catalog/print-b-23.jpg": __vite_glob_1_47, "/src/assets/catalog/print-b-24.jpg": __vite_glob_1_48, "/src/assets/catalog/print-b-25.jpg": __vite_glob_1_49 })).sort(([a], [b]) => a.localeCompare(b)).map(([, src]) => src);
const libraryArts$1 = Object.entries(/* @__PURE__ */ Object.assign({ "/src/assets/library-showcase/library-01.jpg": __vite_glob_0_0$1, "/src/assets/library-showcase/library-02.jpg": __vite_glob_0_1$1, "/src/assets/library-showcase/library-03.jpg": __vite_glob_0_2$1, "/src/assets/library-showcase/library-04.jpg": __vite_glob_0_3$1, "/src/assets/library-showcase/library-05.jpg": __vite_glob_0_4$1, "/src/assets/library-showcase/library-06.jpg": __vite_glob_0_5, "/src/assets/library-showcase/library-07.jpg": __vite_glob_0_6, "/src/assets/library-showcase/library-08.jpg": __vite_glob_0_7, "/src/assets/library-showcase/library-09.jpg": __vite_glob_0_8, "/src/assets/library-showcase/library-10.jpg": __vite_glob_0_9, "/src/assets/library-showcase/library-11.jpg": __vite_glob_0_10, "/src/assets/library-showcase/library-12.jpg": __vite_glob_0_11, "/src/assets/library-showcase/library-13.jpg": __vite_glob_0_12, "/src/assets/library-showcase/library-14.jpg": __vite_glob_0_13, "/src/assets/library-showcase/library-15.jpg": __vite_glob_0_14, "/src/assets/library-showcase/library-16.jpg": __vite_glob_0_15, "/src/assets/library-showcase/library-17.jpg": __vite_glob_0_16, "/src/assets/library-showcase/library-18.jpg": __vite_glob_0_17, "/src/assets/library-showcase/library-19.jpg": __vite_glob_0_18, "/src/assets/library-showcase/library-20.jpg": __vite_glob_0_19 })).sort(([a], [b]) => a.localeCompare(b)).map(([, src]) => src);
const libraryFolders = [
  "Religiosas",
  "Religiosas",
  "Religiosas",
  "Religiosas",
  "Filmes e séries",
  "Filmes e séries",
  "Filmes e séries",
  "Filmes e séries",
  "Kids",
  "Kids",
  "Kids",
  "Kids",
  "Artistas BR",
  "Artistas BR",
  "Artistas BR",
  "Artistas BR",
  "Hip-hop",
  "Hip-hop",
  "Hip-hop",
  "Hip-hop"
];
function mix() {
  const lib = libraryArts$1.map((src, i) => ({ src, title: libraryFolders[i] ?? "Biblioteca", label: "Biblioteca DTFLEXPRO", library: true }));
  const demo = prints.map((src, i) => ({ src, title: `Estampa ${String(i + 1).padStart(2, "0")}`, label: "Demonstração · DTF", library: false }));
  const out = [];
  let l = 0;
  let d = 0;
  while (l < lib.length || d < demo.length) {
    if (l < lib.length) out.push(lib[l++]);
    for (let k = 0; k < 2 && d < demo.length; k++) out.push(demo[d++]);
  }
  return out;
}
const mixed = mix();
const half = Math.ceil(mixed.length / 2);
const rowA = mixed.slice(0, half);
const rowB = mixed.slice(half);
function CarouselRow({ items, reverse = false }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "art-carousel relative overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `art-carousel-track flex w-max gap-3 sm:gap-4 ${reverse ? "art-carousel-reverse" : ""}`, children: [...items, ...items].map((art, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app", "aria-hidden": i >= items.length, tabIndex: i >= items.length ? -1 : void 0, className: "group w-32 shrink-0 sm:w-40 lg:w-44", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "gta-folder relative aspect-[4/5] overflow-hidden rounded-sm border border-border bg-background", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: art.src, alt: art.library ? `Arte da biblioteca: ${art.title}` : art.title, width: 320, height: 400, loading: "lazy", className: "h-full w-full object-contain transition-transform duration-500 group-hover:scale-110" }),
      art.library && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-2 top-2 rounded-sm bg-primary px-1.5 py-0.5 text-[10px] font-bold uppercase text-primary-foreground", children: "Biblioteca" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 truncate text-sm font-semibold", children: art.title }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "truncate text-xs text-muted-foreground", children: art.label })
  ] }, i)) }) });
}
const categories = ["Jogos", "Artistas", "Esportes", "Anime", "Streetwear", "Automotivo"];
function PrintCatalog() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14", "aria-label": "Coleções de estampas", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6 flex items-end justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-2 text-xs font-bold uppercase text-primary", children: "Universo DTFLEXPRO" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl sm:text-3xl", children: "Sua próxima coleção começa aqui." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, variant: "ghost", className: "hidden sm:inline-flex", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/login", search: { code: "", email: "", expired: "" }, children: [
        "Explorar biblioteca ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "size-4" })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "art-carousel art-carousel-slow relative overflow-hidden pb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "art-carousel-track flex w-max gap-3 sm:gap-4", children: [...covers, ...covers].map((src, i) => {
      const dup = i >= covers.length;
      const idx = i % covers.length;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/login", search: { code: "", email: "", expired: "" }, "aria-hidden": dup, tabIndex: dup ? -1 : void 0, className: "gta-folder group relative aspect-[2/3] w-36 shrink-0 overflow-hidden rounded-sm bg-card sm:w-44 lg:w-52", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src, alt: dup ? "" : `Coleção ${categories[idx]}`, width: 512, height: 512, loading: "lazy", className: "h-full w-full object-cover" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-3 top-3 text-xl font-bold text-primary", children: "D" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-x-3 bottom-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-1 text-[10px] font-semibold uppercase text-muted-foreground", children: "Coleção exclusiva" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl uppercase sm:text-2xl", children: categories[idx] })
        ] })
      ] }, i);
    }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4 mt-8 flex items-center justify-between gap-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "flex items-center gap-2 text-xl sm:text-2xl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "size-5 text-primary" }),
        " Em destaque"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Artes da biblioteca misturadas com estampas demonstrativas · sem ranking real de downloads" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "aria-label": "Carrossel de artes", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CarouselRow, { items: rowA }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CarouselRow, { items: rowB, reverse: true })
    ] })
  ] });
}
const __vite_glob_0_0 = "/assets/banner-01-Ddsua-NF.jpg";
const __vite_glob_0_1 = "/assets/banner-02-DF39k-3e.jpg";
const __vite_glob_0_2 = "/assets/banner-03-Dp6UDHZi.jpg";
const __vite_glob_0_3 = "/assets/banner-04-WHjAiO-_.jpg";
const __vite_glob_0_4 = "/assets/banner-05-1E1AhsVI.jpg";
const heroImage = "/assets/collection-covers-D-rCtHHy.jpg";
const banners = Object.entries(/* @__PURE__ */ Object.assign({ "/src/assets/hero-banners/banner-01.jpg": __vite_glob_0_0, "/src/assets/hero-banners/banner-02.jpg": __vite_glob_0_1, "/src/assets/hero-banners/banner-03.jpg": __vite_glob_0_2, "/src/assets/hero-banners/banner-04.jpg": __vite_glob_0_3, "/src/assets/hero-banners/banner-05.jpg": __vite_glob_0_4 })).sort(([a], [b]) => a.localeCompare(b)).map(([, src]) => src);
const slides = [heroImage, ...banners];
function Hero() {
  const [active, setActive] = reactExports.useState(0);
  reactExports.useEffect(() => {
    const id = window.setInterval(() => setActive((i) => (i + 1) % slides.length), 5e3);
    return () => window.clearInterval(id);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative isolate overflow-hidden bg-background", children: [
    slides.map((src, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src, alt: i === 0 ? "Coleções de estampas gaming, música, esportes e streetwear" : "Artes da biblioteca DTFLEXPRO", width: 1536, height: i === 0 ? 1024 : 640, fetchPriority: i === 0 ? "high" : void 0, loading: i === 0 ? void 0 : "lazy", "aria-hidden": i !== active, className: `absolute inset-0 -z-20 h-full w-full object-cover transition-opacity duration-1000 ${i === active ? "opacity-100" : "opacity-0"}` }, src)),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "catalog-hero-shade absolute inset-0 -z-10" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mb-5 flex items-center gap-3 text-xs font-bold uppercase", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl text-primary", children: "D" }),
        " Artes. Estampas. Possibilidades."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-5xl leading-tight sm:text-7xl", children: "DTFLEXPRO" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-xl font-bold sm:text-2xl", children: "Da sua ideia à próxima grande estampa." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 max-w-md text-base leading-7 text-foreground/80", children: "Halftone profissional, coleções de artes e mockups para dar vida à sua produção. Tudo em um só lugar." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-7 flex flex-wrap gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, size: "lg", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "#precos", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "size-4 fill-current" }),
          " Escolher meu plano ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowDown, { className: "size-4" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, size: "lg", variant: "secondary", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app", children: [
          "Acessar plataforma ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { className: "size-4" })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Halftone profissional" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent", children: "300 DPI" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Mockups & biblioteca" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2", children: slides.map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", "aria-label": `Ver imagem ${i + 1}`, onClick: () => setActive(i), className: `h-1.5 rounded-full transition-all duration-500 ${i === active ? "w-6 bg-primary" : "w-1.5 bg-foreground/40 hover:bg-foreground/70"}` }, i)) })
  ] });
}
const url = "/__l5e/assets-v1/b8387222-2f51-4617-a34a-1d608c3165ad/hero-video.mp4";
const heroVideo = {
  url
};
function VideoDemo() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "relative border-y border-border/60 bg-background py-14 sm:py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_auto]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-xl space-y-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-primary", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-4 w-4" }),
        " Demonstração"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-3xl leading-tight sm:text-5xl", children: "Veja o halftone em ação" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "max-w-md text-base leading-7 text-foreground/80", children: "Assista à ferramenta transformando uma imagem comum em arte pronta para impressão DTF — direto no navegador, sem instalar nada." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Processamento em segundos" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent", children: "300 DPI" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Sem software pesado" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mx-auto w-full max-w-xs sm:max-w-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute -inset-3 rounded-2xl border border-primary/40 opacity-60" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "relative overflow-hidden rounded-xl border border-border/70 bg-card shadow-[var(--shadow-panel)]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3 border-b border-border/60 px-4 py-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold uppercase tracking-[0.22em] text-muted-foreground", children: "Vídeo real" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5 rounded-full bg-primary/15 px-2.5 py-1 text-[11px] font-bold text-primary", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "h-3 w-3 fill-current" }),
            " Halftone"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-[9/16] max-h-[520px] w-full bg-black", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "video",
          {
            src: heroVideo.url,
            autoPlay: true,
            loop: true,
            muted: true,
            playsInline: true,
            controls: true,
            preload: "metadata",
            className: "h-full w-full object-cover object-center"
          }
        ) })
      ] })
    ] })
  ] }) });
}
const libraryArts = Object.entries(
  /* @__PURE__ */ Object.assign({
    "/src/assets/library-showcase/library-01.jpg": __vite_glob_0_0$1,
    "/src/assets/library-showcase/library-02.jpg": __vite_glob_0_1$1,
    "/src/assets/library-showcase/library-03.jpg": __vite_glob_0_2$1,
    "/src/assets/library-showcase/library-04.jpg": __vite_glob_0_3$1,
    "/src/assets/library-showcase/library-05.jpg": __vite_glob_0_4$1,
    "/src/assets/library-showcase/library-06.jpg": __vite_glob_0_5,
    "/src/assets/library-showcase/library-07.jpg": __vite_glob_0_6,
    "/src/assets/library-showcase/library-08.jpg": __vite_glob_0_7,
    "/src/assets/library-showcase/library-09.jpg": __vite_glob_0_8,
    "/src/assets/library-showcase/library-10.jpg": __vite_glob_0_9,
    "/src/assets/library-showcase/library-11.jpg": __vite_glob_0_10,
    "/src/assets/library-showcase/library-12.jpg": __vite_glob_0_11,
    "/src/assets/library-showcase/library-13.jpg": __vite_glob_0_12,
    "/src/assets/library-showcase/library-14.jpg": __vite_glob_0_13,
    "/src/assets/library-showcase/library-15.jpg": __vite_glob_0_14,
    "/src/assets/library-showcase/library-16.jpg": __vite_glob_0_15,
    "/src/assets/library-showcase/library-17.jpg": __vite_glob_0_16,
    "/src/assets/library-showcase/library-18.jpg": __vite_glob_0_17,
    "/src/assets/library-showcase/library-19.jpg": __vite_glob_0_18,
    "/src/assets/library-showcase/library-20.jpg": __vite_glob_0_19
  })
).sort(([a], [b]) => a.localeCompare(b)).map(([, src]) => src);
const fallbackPrints = Object.entries(
  /* @__PURE__ */ Object.assign({
    "/src/assets/catalog/print-a-01.jpg": __vite_glob_1_0,
    "/src/assets/catalog/print-a-02.jpg": __vite_glob_1_1,
    "/src/assets/catalog/print-a-03.jpg": __vite_glob_1_2,
    "/src/assets/catalog/print-a-04.jpg": __vite_glob_1_3,
    "/src/assets/catalog/print-a-05.jpg": __vite_glob_1_4,
    "/src/assets/catalog/print-a-06.jpg": __vite_glob_1_5,
    "/src/assets/catalog/print-a-07.jpg": __vite_glob_1_6,
    "/src/assets/catalog/print-a-08.jpg": __vite_glob_1_7,
    "/src/assets/catalog/print-a-09.jpg": __vite_glob_1_8,
    "/src/assets/catalog/print-a-10.jpg": __vite_glob_1_9,
    "/src/assets/catalog/print-a-11.jpg": __vite_glob_1_10,
    "/src/assets/catalog/print-a-12.jpg": __vite_glob_1_11,
    "/src/assets/catalog/print-a-13.jpg": __vite_glob_1_12,
    "/src/assets/catalog/print-a-14.jpg": __vite_glob_1_13,
    "/src/assets/catalog/print-a-15.jpg": __vite_glob_1_14,
    "/src/assets/catalog/print-a-16.jpg": __vite_glob_1_15,
    "/src/assets/catalog/print-a-17.jpg": __vite_glob_1_16,
    "/src/assets/catalog/print-a-18.jpg": __vite_glob_1_17,
    "/src/assets/catalog/print-a-19.jpg": __vite_glob_1_18,
    "/src/assets/catalog/print-a-20.jpg": __vite_glob_1_19,
    "/src/assets/catalog/print-a-21.jpg": __vite_glob_1_20,
    "/src/assets/catalog/print-a-22.jpg": __vite_glob_1_21,
    "/src/assets/catalog/print-a-23.jpg": __vite_glob_1_22,
    "/src/assets/catalog/print-a-24.jpg": __vite_glob_1_23,
    "/src/assets/catalog/print-a-25.jpg": __vite_glob_1_24,
    "/src/assets/catalog/print-b-01.jpg": __vite_glob_1_25,
    "/src/assets/catalog/print-b-02.jpg": __vite_glob_1_26,
    "/src/assets/catalog/print-b-03.jpg": __vite_glob_1_27,
    "/src/assets/catalog/print-b-04.jpg": __vite_glob_1_28,
    "/src/assets/catalog/print-b-05.jpg": __vite_glob_1_29,
    "/src/assets/catalog/print-b-06.jpg": __vite_glob_1_30,
    "/src/assets/catalog/print-b-07.jpg": __vite_glob_1_31,
    "/src/assets/catalog/print-b-08.jpg": __vite_glob_1_32,
    "/src/assets/catalog/print-b-09.jpg": __vite_glob_1_33,
    "/src/assets/catalog/print-b-10.jpg": __vite_glob_1_34,
    "/src/assets/catalog/print-b-11.jpg": __vite_glob_1_35,
    "/src/assets/catalog/print-b-12.jpg": __vite_glob_1_36,
    "/src/assets/catalog/print-b-13.jpg": __vite_glob_1_37,
    "/src/assets/catalog/print-b-14.jpg": __vite_glob_1_38,
    "/src/assets/catalog/print-b-15.jpg": __vite_glob_1_39,
    "/src/assets/catalog/print-b-16.jpg": __vite_glob_1_40,
    "/src/assets/catalog/print-b-17.jpg": __vite_glob_1_41,
    "/src/assets/catalog/print-b-18.jpg": __vite_glob_1_42,
    "/src/assets/catalog/print-b-19.jpg": __vite_glob_1_43,
    "/src/assets/catalog/print-b-20.jpg": __vite_glob_1_44,
    "/src/assets/catalog/print-b-21.jpg": __vite_glob_1_45,
    "/src/assets/catalog/print-b-22.jpg": __vite_glob_1_46,
    "/src/assets/catalog/print-b-23.jpg": __vite_glob_1_47,
    "/src/assets/catalog/print-b-24.jpg": __vite_glob_1_48,
    "/src/assets/catalog/print-b-25.jpg": __vite_glob_1_49
  })
).sort(([a], [b]) => a.localeCompare(b)).map(([, src]) => src);
const LABELS = [
  "Religiosas",
  "Religiosas",
  "Religiosas",
  "Religiosas",
  "Filmes e Séries",
  "Filmes e Séries",
  "Filmes e Séries",
  "Filmes e Séries",
  "Kids",
  "Kids",
  "Kids",
  "Kids",
  "Artistas BR",
  "Artistas BR",
  "Artistas BR",
  "Artistas BR",
  "Hip-hop",
  "Hip-hop",
  "Hip-hop",
  "Hip-hop"
];
const SHOWCASE_ITEMS = (libraryArts.length >= 20 ? libraryArts : [...libraryArts, ...fallbackPrints]).slice(0, 20).map((src, i) => ({
  id: `showcase-${i + 1}`,
  src,
  category: LABELS[i] ?? "Estampa DTF",
  code: `#${String(i + 1).padStart(3, "0")}`
}));
function LandingShowcaseGallery() {
  const [activeIndex, setActiveIndex] = reactExports.useState(0);
  reactExports.useEffect(() => {
    if (SHOWCASE_ITEMS.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SHOWCASE_ITEMS.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, []);
  if (SHOWCASE_ITEMS.length === 0) return null;
  const total = SHOWCASE_ITEMS.length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "section",
    {
      id: "vitrine-3d",
      className: "relative overflow-hidden border-b border-border/60 bg-[#060608] py-14 select-none",
      onContextMenu: (e) => e.preventDefault(),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-4 text-center sm:px-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center gap-1.5 rounded-full border border-[#ea011a]/40 bg-[#ea011a]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#ff707e]", children: "DTFlexDrive · Preview Exclusivo" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "mt-3 text-2xl font-extrabold uppercase tracking-tight text-white sm:text-3xl", children: [
            "+20 Estampas Prontas ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#ea011a]", children: "em Destaque" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mx-auto mt-1.5 max-w-xl text-xs text-zinc-400 sm:text-sm", children: "Visualização protegida das estampas organizadas por categoria dentro da plataforma." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "relative mx-auto mt-8 flex h-[340px] w-full max-w-6xl items-center justify-center overflow-hidden sm:h-[420px]",
            style: { perspective: "1200px", perspectiveOrigin: "50% 50%" },
            onContextMenu: (e) => e.preventDefault(),
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "relative flex h-full w-full items-center justify-center",
                style: { transformStyle: "preserve-3d" },
                children: SHOWCASE_ITEMS.map((item, idx) => {
                  let offset = idx - activeIndex;
                  if (offset > total / 2) offset -= total;
                  if (offset < -total / 2) offset += total;
                  const absOffset = Math.abs(offset);
                  if (absOffset > 3) return null;
                  const isCenter = offset === 0;
                  const sign = offset < 0 ? -1 : 1;
                  const translateX = isCenter ? 0 : sign * (135 + absOffset * 92);
                  const translateZ = isCenter ? 45 : -140 - (absOffset - 1) * 48;
                  const rotateY = isCenter ? 0 : -sign * 42;
                  const scale = isCenter ? 1.05 : Math.max(0.68, 0.88 - (absOffset - 1) * 0.09);
                  const opacity = isCenter ? 1 : Math.max(0.32, 0.86 - absOffset * 0.18);
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "pointer-events-none absolute overflow-hidden rounded-2xl border border-[#ea011a]/45 bg-zinc-950 shadow-[0_24px_55px_rgba(234,1,26,0.22)]",
                      style: {
                        width: 240,
                        height: 300,
                        transform: `translate3d(${translateX}px, 0px, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                        opacity,
                        zIndex: 50 - absOffset,
                        transition: "transform 650ms cubic-bezier(0.22, 1, 0.36, 1), opacity 650ms ease",
                        willChange: "transform, opacity"
                      },
                      onContextMenu: (e) => e.preventDefault(),
                      onDragStart: (e) => e.preventDefault(),
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "img",
                          {
                            src: item.src,
                            alt: `${item.code} - ${item.category}`,
                            loading: absOffset <= 1 ? "eager" : "lazy",
                            decoding: "async",
                            draggable: false,
                            className: "pointer-events-none h-full w-full select-none object-cover",
                            style: { WebkitUserDrag: "none" }
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: "pointer-events-auto absolute inset-0 z-20",
                            onContextMenu: (e) => e.preventDefault(),
                            onDragStart: (e) => e.preventDefault()
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-x-0 bottom-0 z-30 flex items-center justify-between bg-gradient-to-t from-black/90 via-black/55 to-transparent px-3 py-2 text-[11px] font-semibold text-white", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: item.code }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded bg-[#ea011a]/80 px-1.5 py-0.5 text-[10px]", children: item.category })
                        ] })
                      ]
                    },
                    item.id
                  );
                })
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 flex items-center justify-center gap-1.5", children: SHOWCASE_ITEMS.map((item, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `h-1.5 rounded-full transition-all duration-300 ${idx === activeIndex ? "w-5 bg-[#ea011a]" : "w-1.5 bg-white/20"}`
          },
          item.id
        )) })
      ]
    }
  );
}
const STORAGE_KEY = "dtflexpro_amigos_parceiros_v1";
const STATE_META = {
  AC: { name: "Acre", region: "Norte", cx: 70, cy: 235 },
  AL: { name: "Alagoas", region: "Nordeste", cx: 575, cy: 230 },
  AP: { name: "Amapá", region: "Norte", cx: 345, cy: 65 },
  AM: { name: "Amazonas", region: "Norte", cx: 165, cy: 145 },
  BA: { name: "Bahia", region: "Nordeste", cx: 495, cy: 280 },
  CE: { name: "Ceará", region: "Nordeste", cx: 540, cy: 165 },
  DF: { name: "Distrito Federal", region: "Centro-Oeste", cx: 408, cy: 330 },
  ES: { name: "Espírito Santo", region: "Sudeste", cx: 512, cy: 392 },
  GO: { name: "Goiás", region: "Centro-Oeste", cx: 375, cy: 345 },
  MA: { name: "Maranhão", region: "Nordeste", cx: 455, cy: 165 },
  MT: { name: "Mato Grosso", region: "Centro-Oeste", cx: 280, cy: 295 },
  MS: { name: "Mato Grosso do Sul", region: "Centro-Oeste", cx: 295, cy: 405 },
  MG: { name: "Minas Gerais", region: "Sudeste", cx: 455, cy: 380 },
  PA: { name: "Pará", region: "Norte", cx: 335, cy: 155 },
  PB: { name: "Paraíba", region: "Nordeste", cx: 585, cy: 196 },
  PR: { name: "Paraná", region: "Sul", cx: 345, cy: 478 },
  PE: { name: "Pernambuco", region: "Nordeste", cx: 565, cy: 213 },
  PI: { name: "Piauí", region: "Nordeste", cx: 490, cy: 200 },
  RJ: { name: "Rio de Janeiro", region: "Sudeste", cx: 472, cy: 440 },
  RN: { name: "Rio Grande do Norte", region: "Nordeste", cx: 585, cy: 173 },
  RS: { name: "Rio Grande do Sul", region: "Sul", cx: 315, cy: 565 },
  RO: { name: "Rondônia", region: "Norte", cx: 155, cy: 265 },
  RR: { name: "Roraima", region: "Norte", cx: 210, cy: 50 },
  SC: { name: "Santa Catarina", region: "Sul", cx: 360, cy: 515 },
  SP: { name: "São Paulo", region: "Sudeste", cx: 390, cy: 440 },
  SE: { name: "Sergipe", region: "Nordeste", cx: 560, cy: 248 },
  TO: { name: "Tocantins", region: "Norte", cx: 405, cy: 235 }
};
const INITIAL_PARTNERS = [
  {
    id: "seed-sp",
    company: "DTFLEXPRO Matriz SP",
    whatsapp: "5511943152441",
    state: "SP",
    city: "São Paulo",
    services: "Impressão DTF, Metro corrido, Halftone 300 DPI",
    isDefault: true
  },
  {
    id: "seed-rj",
    company: "Carioca Print DTF",
    whatsapp: "5521999990001",
    state: "RJ",
    city: "Rio de Janeiro",
    services: "DTF Têxtil, Camisetas personalizadas",
    isDefault: true
  },
  {
    id: "seed-mg",
    company: "Minas Transfer DTF",
    whatsapp: "5531999990002",
    state: "MG",
    city: "Belo Horizonte",
    services: "Impressão DTF e UV DTF",
    isDefault: true
  },
  {
    id: "seed-ba",
    company: "Bahia Estampas DTF",
    whatsapp: "5571999990003",
    state: "BA",
    city: "Salvador",
    services: "DTF Metro corrido e aplicação",
    isDefault: true
  },
  {
    id: "seed-pr",
    company: "Sul Brasil DTF",
    whatsapp: "5541999990004",
    state: "PR",
    city: "Curitiba",
    services: "DTF Profissional e uniformes",
    isDefault: true
  }
];
function cleanPhone(raw) {
  const digits = raw.replace(/\D/g, "");
  if (!digits) return "";
  return digits.startsWith("55") ? digits : `55${digits}`;
}
function AmigosParceiros({ onClose }) {
  const [partners, setPartners] = reactExports.useState(INITIAL_PARTNERS);
  const [selectedUf, setSelectedUf] = reactExports.useState("SP");
  const [selectedCity, setSelectedCity] = reactExports.useState("Todas");
  const [regionFilter, setRegionFilter] = reactExports.useState("Todos");
  const [zoom, setZoom] = reactExports.useState(1);
  const [showForm, setShowForm] = reactExports.useState(false);
  const [company, setCompany] = reactExports.useState("");
  const [whatsapp, setWhatsapp] = reactExports.useState("");
  const [stateUf, setStateUf] = reactExports.useState("SP");
  const [city, setCity] = reactExports.useState("");
  const [services, setServices] = reactExports.useState("");
  reactExports.useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setPartners(parsed);
        }
      }
    } catch {
    }
  }, []);
  const persist = (next) => {
    setPartners(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
    }
  };
  const partnersByState = reactExports.useMemo(() => {
    const map = /* @__PURE__ */ new Map();
    for (const p of partners) {
      const arr = map.get(p.state) || [];
      arr.push(p);
      map.set(p.state, arr);
    }
    return map;
  }, [partners]);
  const statePartners = partnersByState.get(selectedUf) || [];
  const availableCities = reactExports.useMemo(() => {
    const set = /* @__PURE__ */ new Set();
    for (const p of statePartners) {
      if (p.city) set.add(p.city);
    }
    return Array.from(set).sort();
  }, [statePartners]);
  const filteredPartners = selectedCity === "Todas" ? statePartners : statePartners.filter((p) => p.city === selectedCity);
  const selectedMeta = STATE_META[selectedUf];
  function handleSelectState(uf) {
    setSelectedUf(uf);
    setSelectedCity("Todas");
  }
  function handleRegister(e) {
    e.preventDefault();
    const digits = cleanPhone(whatsapp);
    if (!company.trim() || digits.length < 12 || !services.trim()) {
      toast.error("Preencha o nome da empresa, WhatsApp com DDD e serviços.");
      return;
    }
    const created = {
      id: `p-${Date.now()}`,
      company: company.trim(),
      whatsapp: digits,
      state: stateUf,
      city: city.trim() || STATE_META[stateUf]?.name || stateUf,
      services: services.trim()
    };
    const next = [created, ...partners];
    persist(next);
    setSelectedUf(stateUf);
    setSelectedCity("Todas");
    setCompany("");
    setWhatsapp("");
    setCity("");
    setServices("");
    setShowForm(false);
    toast.success(`Empresa cadastrada! O estado ${stateUf} já está pulsando no mapa.`);
  }
  function handleRemove(id) {
    persist(partners.filter((p) => p.id !== id));
  }
  const content = /* @__PURE__ */ jsxRuntimeExports.jsx(
    "section",
    {
      id: "amigos-parceiros",
      className: "relative overflow-hidden border-b border-border/60 py-14",
      style: {
        backgroundColor: "#060608",
        backgroundImage: "radial-gradient(circle at 50% 42%, rgba(234, 1, 26, 0.14), transparent 58%), linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
        backgroundSize: "100% 100%, 36px 36px, 36px 36px"
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-6xl px-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 inline-flex items-center gap-2 rounded-full border border-[#ea011a]/40 bg-[#ea011a]/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#ff4d5a]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-3.5 w-3.5" }),
            "Amigos Parceiros"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-3xl font-semibold tracking-tight text-white sm:text-4xl", children: [
            "MAPA DE ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#ea011a]", children: "PARCEIROS" }),
            " - BRASIL"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-zinc-400", children: "Clique no estado no mapa para ver os parceiros cadastrados e chamar direto no WhatsApp" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6 flex flex-wrap items-center justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap items-center gap-1.5", children: ["Todos", "Sudeste", "Sul", "Nordeste", "Centro-Oeste", "Norte"].map((reg) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setRegionFilter(reg),
              className: `rounded-md border px-3 py-1.5 text-xs font-medium transition ${regionFilter === reg ? "border-[#ea011a] bg-[#ea011a] text-white" : "border-white/10 bg-black/50 text-zinc-300 hover:border-white/30"}`,
              children: reg
            },
            reg
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              onClick: () => setShowForm((v) => !v),
              className: "gap-2 bg-[#ea011a] font-semibold text-white hover:bg-[#c80015]",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
                showForm ? "Fechar cadastro" : "Cadastrar minha empresa DTF"
              ]
            }
          )
        ] }),
        showForm && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "form",
          {
            onSubmit: handleRegister,
            className: "mb-8 grid gap-3 rounded-xl border border-[#ea011a]/30 bg-black/80 p-5 shadow-2xl backdrop-blur sm:grid-cols-2 lg:grid-cols-5",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mb-1 block text-xs text-zinc-400", children: "Empresa DTF *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    value: company,
                    onChange: (e) => setCompany(e.target.value),
                    placeholder: "Ex: Estamparia Silva",
                    required: true
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mb-1 block text-xs text-zinc-400", children: "WhatsApp (com DDD) *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    value: whatsapp,
                    onChange: (e) => setWhatsapp(e.target.value),
                    placeholder: "(11) 99999-9999",
                    required: true
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mb-1 block text-xs text-zinc-400", children: "Estado (UF) *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "select",
                  {
                    value: stateUf,
                    onChange: (e) => setStateUf(e.target.value),
                    className: "flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm text-foreground",
                    children: Object.entries(STATE_META).map(([uf, info]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: uf, children: [
                      uf,
                      " — ",
                      info.name
                    ] }, uf))
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mb-1 block text-xs text-zinc-400", children: "Cidade" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    value: city,
                    onChange: (e) => setCity(e.target.value),
                    placeholder: "Ex: Campinas"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mb-1 block text-xs text-zinc-400", children: "Serviços DTF *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    value: services,
                    onChange: (e) => setServices(e.target.value),
                    placeholder: "DTF metro, camisas...",
                    required: true
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end sm:col-span-2 lg:col-span-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "submit", className: "bg-[#25D366] font-semibold text-white hover:bg-[#1ebe57]", children: "Salvar e pulsar no mapa" }) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex min-h-[440px] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-black/50 p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute left-4 top-4 z-10 flex flex-col gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setZoom((z) => Math.min(1.6, +(z + 0.15).toFixed(2))),
                className: "flex h-8 w-8 items-center justify-center rounded border border-white/15 bg-black/80 text-zinc-200 hover:border-[#ea011a]",
                title: "Aumentar zoom",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setZoom((z) => Math.max(0.85, +(z - 0.15).toFixed(2))),
                className: "flex h-8 w-8 items-center justify-center rounded border border-white/15 bg-black/80 text-zinc-200 hover:border-[#ea011a]",
                title: "Diminuir zoom",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "h-4 w-4" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setZoom(1),
                className: "flex h-8 w-8 items-center justify-center rounded border border-white/15 bg-black/80 text-zinc-200 hover:border-[#ea011a]",
                title: "Resetar zoom",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "h-3.5 w-3.5" })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-full max-w-[520px] transition-transform duration-200",
              style: { transform: `scale(${zoom})`, aspectRatio: "613 / 639" },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "svg",
                {
                  viewBox: brazilMap.viewBox,
                  className: "block h-full w-full min-h-[300px] select-none",
                  style: { filter: "drop-shadow(0 0 18px rgba(234, 1, 26, 0.35))" },
                  role: "img",
                  "aria-label": "Mapa do Brasil Amigos Parceiros",
                  children: brazilMap.locations.map((loc) => {
                    const uf = loc.id.toUpperCase();
                    const meta = STATE_META[uf];
                    const matchesRegion = regionFilter === "Todos" || meta?.region === regionFilter;
                    const count = partnersByState.get(uf)?.length || 0;
                    const isSelected = selectedUf === uf;
                    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "g",
                      {
                        onClick: () => handleSelectState(uf),
                        className: "cursor-pointer transition-opacity",
                        style: { opacity: matchesRegion ? 1 : 0.22 },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "path",
                            {
                              d: loc.path,
                              fill: isSelected ? "rgba(234, 1, 26, 0.55)" : count > 0 ? "rgba(234, 1, 26, 0.24)" : "rgba(35, 8, 12, 0.55)",
                              stroke: isSelected ? "#ff4d5a" : "#ea011a",
                              strokeWidth: isSelected ? 1.8 : 0.9
                            }
                          ),
                          meta && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "text",
                              {
                                x: meta.cx,
                                y: meta.cy,
                                textAnchor: "middle",
                                dominantBaseline: "central",
                                fill: "#f5f5f5",
                                fontSize: "11",
                                fontWeight: "600",
                                className: "pointer-events-none",
                                children: uf
                              }
                            ),
                            count > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { className: "pointer-events-none", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsxs("circle", { cx: meta.cx + 12, cy: meta.cy - 9, r: "6", fill: "#ea011a", opacity: "0.45", children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx("animate", { attributeName: "r", values: "4;11;4", dur: "1.8s", repeatCount: "indefinite" }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx("animate", { attributeName: "opacity", values: "0.75;0;0.75", dur: "1.8s", repeatCount: "indefinite" })
                              ] }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: meta.cx + 12, cy: meta.cy - 9, r: "3.5", fill: "#ff3b4e", stroke: "#ffffff", strokeWidth: "0.8" })
                            ] })
                          ] })
                        ]
                      },
                      uf
                    );
                  })
                }
              )
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 rounded-xl border border-white/10 bg-black/75 p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-5 w-5 text-[#ea011a]" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-lg font-semibold text-white", children: [
                  selectedMeta?.name || selectedUf,
                  " (",
                  selectedUf,
                  ")"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-400", children: "Selecione o estado e a cidade para ver os contatos cadastrados" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "select",
                {
                  "aria-label": "Escolher Estado",
                  value: selectedUf,
                  onChange: (e) => handleSelectState(e.target.value),
                  className: "h-9 rounded-md border border-white/15 bg-zinc-950 px-3 text-sm text-zinc-100",
                  children: Object.entries(STATE_META).map(([uf, info]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: uf, children: [
                    uf,
                    " — ",
                    info.name
                  ] }, uf))
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "select",
                {
                  "aria-label": "Escolher Cidade",
                  value: selectedCity,
                  onChange: (e) => setSelectedCity(e.target.value),
                  className: "h-9 rounded-md border border-white/15 bg-zinc-950 px-3 text-sm text-zinc-100",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Todas", children: "Todas as cidades" }),
                    availableCities.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: c, children: c }, c))
                  ]
                }
              )
            ] })
          ] }),
          filteredPartners.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-6 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-zinc-400", children: [
              "Nenhum parceiro cadastrado em ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-white", children: selectedMeta?.name }),
              " ainda."
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                variant: "outline",
                size: "sm",
                className: "mt-3 border-[#ea011a]/50 text-white hover:bg-[#ea011a]/20",
                onClick: () => {
                  setStateUf(selectedUf);
                  setShowForm(true);
                },
                children: [
                  "Cadastrar empresa em ",
                  selectedUf
                ]
              }
            )
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-3", children: filteredPartners.map((p) => {
            const waText = encodeURIComponent(
              `Olá ${p.company}! Vi seu contato no mapa Amigos Parceiros da DTFLEXPRO e gostaria de um orçamento de DTF.`
            );
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex flex-col justify-between gap-3 rounded-lg border border-white/10 bg-zinc-950/90 p-4",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold text-white", children: p.company }),
                      !p.isDefault && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => handleRemove(p.id),
                          className: "text-zinc-500 hover:text-[#ea011a]",
                          title: "Remover cadastro",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4" })
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-0.5 text-xs text-zinc-400", children: [
                      p.city,
                      " · ",
                      p.state
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-xs text-zinc-300", children: p.services })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "a",
                    {
                      href: `https://wa.me/${p.whatsapp}?text=${waText}`,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: "inline-flex h-9 items-center justify-center gap-2 rounded-md bg-[#25D366] px-3 text-xs font-semibold text-white transition hover:bg-[#1ebe57]",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "h-4 w-4" }),
                        "Chamar no WhatsApp (",
                        p.whatsapp.replace(/^55/, ""),
                        ")"
                      ]
                    }
                  )
                ]
              },
              p.id
            );
          }) })
        ] })
      ] })
    }
  );
  if (onClose) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed inset-0 z-[110] flex flex-col overflow-hidden bg-[#060608]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-[auto_minmax(0,1fr)] items-center gap-2 border-b border-white/10 bg-black px-2 py-2 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:px-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "outline", size: "sm", className: "h-11 gap-1 font-semibold sm:h-9", onClick: onClose, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" }),
          "Voltar para ferramenta"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "min-w-0 truncate text-right text-sm text-zinc-400 sm:text-center", children: "Amigos Parceiros · Brasil" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden w-20 sm:block" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-y-auto", children: content })
    ] });
  }
  return content;
}
const Accordion = Root2;
const AccordionItem = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(Item, { ref, className: cn("border-b", className), ...props }));
AccordionItem.displayName = "AccordionItem";
const AccordionTrigger = reactExports.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(Header$1, { className: "flex", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
  Trigger2,
  {
    ref,
    className: cn(
      "flex flex-1 items-center justify-between py-4 text-sm font-medium transition-all hover:underline text-left [&[data-state=open]>svg]:rotate-180",
      className
    ),
    ...props,
    children: [
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" })
    ]
  }
) }));
AccordionTrigger.displayName = Trigger2.displayName;
const AccordionContent = reactExports.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  Content2,
  {
    ref,
    className: "overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down",
    ...props,
    children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn("pb-4 pt-0", className), children })
  }
));
AccordionContent.displayName = Content2.displayName;
function FAQ() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "border-b border-border/60", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-5xl px-6 py-16", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-10 max-w-3xl space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm uppercase tracking-[0.24em] text-brand", children: "FAQ" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-3xl font-semibold tracking-tight md:text-4xl", children: "Perguntas frequentes" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base leading-7 text-muted-foreground", children: "Respostas rápidas para dúvidas comuns sobre uso, formatos e suporte." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Accordion, { type: "single", collapsible: true, className: "rounded-lg border border-border/70 bg-card/50 px-6", children: faqItems.map((item, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs(AccordionItem, { value: `item-${index}`, className: "border-border/70", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(AccordionTrigger, { className: "py-5 text-base hover:no-underline", children: item.question }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(AccordionContent, { className: "pb-5 text-sm leading-7 text-muted-foreground", children: item.answer })
    ] }, item.question)) })
  ] }) });
}
const iconMap$1 = {
  zap: Zap,
  sliders: SlidersHorizontal,
  package: Package,
  shield: Shield,
  save: Save,
  printer: Printer
};
function Features() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "border-b border-border/60", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-6 py-16", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-10 max-w-3xl space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm uppercase tracking-[0.24em] text-brand", children: "O que a ferramenta faz" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-3xl font-semibold tracking-tight md:text-4xl", children: "Velocidade, precisão e controle para fechar arte com confiança" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base leading-7 text-muted-foreground", children: "Cada recurso foi pensado para transformar imagens em halftone com consistência visual e agilidade no fluxo de produção." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-4 md:grid-cols-2 xl:grid-cols-3", children: featureItems.map((item) => {
      const Icon = iconMap$1[item.icon];
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "rounded-lg border-border/70 bg-card/55 p-6 backdrop-blur transition-transform duration-200 hover:-translate-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4 flex h-11 w-11 items-center justify-center rounded-md border border-brand/30 bg-brand-muted text-brand", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-5 w-5" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-medium", children: item.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-sm leading-7 text-muted-foreground", children: item.description })
      ] }, item.title);
    }) })
  ] }) });
}
const iconMap = {
  upload: Upload,
  adjustments: SlidersHorizontal,
  download: Download
};
function HowItWorks() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "border-b border-border/60", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-6 py-16", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-10 max-w-3xl space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm uppercase tracking-[0.24em] text-brand", children: "Como funciona" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-3xl font-semibold tracking-tight md:text-4xl", children: "Simples como 1, 2, 3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base leading-7 text-muted-foreground", children: "Um fluxo enxuto para sair da imagem original até o arquivo final sem travar sua operação criativa." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-4 md:grid-cols-3", children: steps.map((step, index) => {
      const Icon = iconMap[step.icon];
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative rounded-lg border border-border/70 bg-card/55 p-6 backdrop-blur", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-5 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex h-11 w-11 items-center justify-center rounded-md border border-brand/25 bg-brand-muted text-brand", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-5 w-5" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-medium text-muted-foreground", children: [
            "0",
            index + 1
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-medium", children: step.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-sm leading-7 text-muted-foreground", children: step.description }),
        index < steps.length - 1 ? /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "absolute -right-3 top-10 hidden h-6 w-6 text-brand md:block" }) : null
      ] }, step.title);
    }) })
  ] }) });
}
const speedBenefits = [
  "⚡ Gere efeitos halftone profissionais em segundos",
  "🎨 Motor universal para qualquer cor de tecido",
  "🖤 Preservação de olhos, cabelos, roupas, textos e sombras",
  "🌈 Underbase adaptativa e pontos mais definidos",
  "📁 Biblioteca organizada com envio direto ao Halftone",
  "📐 Montagem DTF em tamanho livre e 300 DPI",
  "📊 Gestão de produção, clientes, estoque e financeiro",
  "👕 Mockups masculinos, femininos, infantis e camisa dobrada"
];
const reticulas = [
  { glyph: "●", label: "Círculo" },
  { glyph: "◆", label: "Losango" },
  { glyph: "▬", label: "Linha" },
  { glyph: "❖", label: "Diamante" },
  { glyph: "⬭", label: "Elipse" },
  { glyph: "✿", label: "Roseta" }
];
const checks = [
  "Halftone para camisas pretas",
  "Halftone para camisas brancas",
  "Halftone para camisas coloridas",
  "PNG A3 e A4 com metadados em 300 DPI",
  "12 formatos de retícula, incluindo Ben-Day",
  "Biblioteca, Gestão DTF, montagem e mockups"
];
function MarketingPitch() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "border-b border-border/60", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-6 py-16", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-10 max-w-3xl space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm uppercase tracking-[0.24em] text-brand", children: "DTFlexPRO" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-3xl font-semibold tracking-tight md:text-4xl", children: "🔥 Transforme suas estampas com a potência da DTFlexPRO" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base leading-7 text-muted-foreground", children: "A ferramenta definitiva de halftone automático para DTF, criada para quem busca velocidade, qualidade profissional e resultados impressionantes em camisetas pretas e coloridas." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-4 md:grid-cols-2", children: speedBenefits.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      Card,
      {
        className: "rounded-lg border-border/70 bg-card/55 p-4 text-sm leading-7 text-muted-foreground backdrop-blur",
        children: item
      },
      item
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 grid gap-6 lg:grid-cols-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "rounded-lg border-border/70 bg-card/60 p-6 backdrop-blur", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm uppercase tracking-[0.2em] text-brand", children: "Reticulas disponíveis" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm leading-7 text-muted-foreground", children: "Escolha o ponto perfeito e simule o resultado com zoom de impressão." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3", children: reticulas.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center gap-3 rounded-md border border-border/70 bg-background/60 px-3 py-2 text-sm",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl text-brand", children: r.glyph }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: r.label })
            ]
          },
          r.label
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "rounded-lg border-border/70 bg-card/60 p-6 backdrop-blur", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm uppercase tracking-[0.2em] text-brand", children: "Tudo que você ganha" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-4 space-y-3 text-sm leading-7 text-muted-foreground", children: checks.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-brand", children: "✅" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: c })
        ] }, c)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-sm font-semibold text-foreground", children: "DTFlexPRO — O halftone mais rápido do mercado." })
      ] })
    ] })
  ] }) });
}
const KIWIFY_LINKS = {
  mensal: "https://pay.kiwify.com.br/Fgy8j0i",
  anual: "https://pay.kiwify.com.br/SppG0CG"
};
const SUPPORT_WHATSAPP = "https://api.whatsapp.com/send?phone=5511943152441&text=Ol%C3%A1%21%20Acabei%20de%20comprar%2C%20como%20fa%C3%A7o%20para%20ter%20acesso%3F";
function Pricing({ affiliateMode = false } = {}) {
  const [billing, setBilling] = reactExports.useState("anual");
  const [showSupport, setShowSupport] = reactExports.useState(false);
  const effectiveBilling = affiliateMode ? "anual" : billing;
  const selectedPlan = reactExports.useMemo(
    () => pricingOptions.find((option) => option.billing === effectiveBilling) ?? pricingOptions[0],
    [effectiveBilling]
  );
  reactExports.useEffect(() => {
    if (new URLSearchParams(window.location.search).get("comprou") === "1") {
      setShowSupport(true);
      document.getElementById("precos")?.scrollIntoView();
    }
  }, []);
  function handleCheckout() {
    const opened = window.open(KIWIFY_LINKS[effectiveBilling], "_blank", "noopener,noreferrer");
    if (!opened) return;
    const url2 = new URL(window.location.href);
    url2.searchParams.set("comprou", "1");
    url2.hash = "precos";
    window.location.assign(url2.toString());
    window.location.reload();
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "precos", className: "border-b border-border/60 scroll-mt-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-6 py-16", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8 max-w-3xl space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm uppercase tracking-[0.24em] text-brand", children: "Planos" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-3xl font-semibold tracking-tight md:text-4xl", children: "Escolha a assinatura que combina com o seu ritmo de produção" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base leading-7 text-muted-foreground", children: "Pagamento seguro dentro do site. Seu acesso é liberado automaticamente após a confirmação." })
    ] }),
    !affiliateMode && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-8 inline-flex rounded-md border border-border/70 bg-card/65 p-1", children: ["mensal", "anual"].map((option) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: () => setBilling(option),
        className: `rounded-md px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${billing === option ? "bg-[oklch(0.58_0.25_27)] text-white shadow-[0_0_18px_oklch(0.58_0.25_27/0.55)]" : "text-muted-foreground hover:text-foreground"}`,
        children: option === "mensal" ? "Mensal" : "Anual"
      },
      option
    )) }),
    showSupport && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8 max-w-3xl rounded-lg border border-brand/40 bg-brand-muted p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: "Se você comprou, entre em contato para liberar seu acesso." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, className: "mt-3 bg-success text-success-foreground hover:bg-success/90", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: SUPPORT_WHATSAPP, target: "_blank", rel: "noreferrer", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircleMore, { className: "h-4 w-4" }),
        " Acabei de comprar"
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "max-w-3xl rounded-lg border-border/70 bg-card/60 p-8 shadow-[var(--shadow-panel)] backdrop-blur-xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4 border-b border-border/70 pb-6 md:flex-row md:items-start md:justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-2xl font-semibold", children: selectedPlan.label }),
            selectedPlan.badge ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-full border border-brand/25 bg-brand-muted px-3 py-1 text-xs font-medium text-brand", children: selectedPlan.badge }) : null
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "max-w-xl text-sm leading-7 text-muted-foreground", children: selectedPlan.summary })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-4xl font-semibold tracking-tight text-[oklch(0.86_0.18_92)]", children: selectedPlan.price }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-sm text-[oklch(0.86_0.18_92)]/80", children: selectedPlan.cadence })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-3 py-6", children: selectedPlan.benefits.map((benefit) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 text-sm text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "mt-0.5 h-4 w-4 shrink-0 text-brand" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "leading-7", children: benefit })
      ] }, benefit)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-3 border-t border-border/70 pt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "lg",
            className: "w-full bg-[oklch(0.86_0.18_92)] text-black hover:bg-[oklch(0.80_0.18_92)] shadow-[0_0_24px_oklch(0.86_0.18_92/0.45)]",
            onClick: handleCheckout,
            children: [
              "Assinar ",
              selectedPlan.label,
              " (",
              selectedPlan.price,
              ")"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            asChild: true,
            size: "lg",
            className: "w-full bg-success text-success-foreground hover:bg-success/90 shadow-[0_0_24px_oklch(0.70_0.17_152/0.35)]",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: SUPPORT_WHATSAPP, target: "_blank", rel: "noreferrer", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircleMore, { className: "h-4 w-4" }),
              " Acabei de comprar"
            ] })
          }
        )
      ] }) })
    ] })
  ] }) });
}
const platformTools = [
  {
    icon: Palette,
    title: "Halftone inteligente",
    description: "Prepare artes para tecidos pretos, brancos ou qualquer cor. O motor calcula contraste, underbase e retícula sem apagar olhos, cabelos, roupas, sombras, textos e detalhes internos."
  },
  {
    icon: FolderSearch2,
    title: "Biblioteca de artes",
    description: "Encontre arquivos em pastas com capas, busca e categorias automáticas. Envie uma arte da biblioteca diretamente para o Halftone sem baixar e subir novamente."
  },
  {
    icon: ChartColumn,
    title: "Gestão DTF",
    description: "Controle produção, pedidos, clientes, estoque, financeiro, impostos, relatórios e usuários. Cada conta começa zerada e mantém suas próprias informações."
  },
  {
    icon: FileStack,
    title: "Montagem DTF profissional",
    description: "Organize várias artes em folhas de 58 × 100 cm ou tamanho livre, com medidas reais, distribuição automática e exportação em PNG ou PDF a 300 DPI."
  },
  {
    icon: Image,
    title: "Estúdio de mockups",
    description: "Monte apresentações em camisas masculinas, femininas, infantis e dobradas, ajuste frente ou costas, altere a cor do tecido e use seu próprio fundo."
  },
  {
    icon: Boxes,
    title: "Fluxo completo em um só lugar",
    description: "Importe PNG, JPEG, PDF ou PSD, use imagens por link, prepare a impressão, organize seus arquivos e acompanhe o negócio sem sair da plataforma."
  },
  {
    icon: Calculator,
    title: "Calculadora DTF",
    description: "Calcule medidas e custos da produção com rapidez para preparar orçamentos e tomar decisões sem sair da área de ferramentas."
  }
];
function PlatformSuite() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "border-b border-border/60", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-6 py-16", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-10 max-w-4xl space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm uppercase tracking-[0.24em] text-brand", children: "Plataforma completa" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-3xl font-semibold tracking-tight md:text-4xl", children: "Da biblioteca de artes à gestão da sua produção DTF" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base leading-7 text-muted-foreground", children: "Crie, organize, prepare, apresente e gerencie seus trabalhos com ferramentas conectadas pelo mesmo acesso." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-4 md:grid-cols-2 xl:grid-cols-3", children: platformTools.map(({ icon: Icon, title, description }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "rounded-lg border-border/70 bg-card/55 p-6 backdrop-blur", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4 flex h-11 w-11 items-center justify-center rounded-md border border-brand/30 bg-brand-muted text-brand", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-5 w-5", "aria-hidden": "true" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-medium", children: title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-sm leading-7 text-muted-foreground", children: description })
    ] }, title)) })
  ] }) });
}
function StudioSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto aspect-[297/420] w-full max-w-[420px] animate-pulse rounded-lg border border-border bg-card/50 sm:max-w-none sm:aspect-auto sm:h-[560px]" });
}
function ShirtStudio() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "estudio", className: "mx-auto w-full max-w-6xl px-3 py-14 sm:px-4 sm:py-20", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-10 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary", children: "Novo · Estúdio de personalização" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-3xl font-black tracking-tight sm:text-4xl", children: "Monte sua camisa online" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mx-auto mt-3 max-w-2xl text-muted-foreground", children: "Escolha modelos masculinos, femininos, infantis ou camisa dobrada, defina a cor e o lado da peça, posicione a arte sem ultrapassar o mockup e use uma imagem própria como fundo." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ClientOnly, { fallback: /* @__PURE__ */ jsxRuntimeExports.jsx(StudioSkeleton, {}) })
  ] });
}
function SocialProof() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "border-b border-border/60", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-6 py-16", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-10 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex items-center rounded-full border border-brand/25 bg-brand-muted px-4 py-2 text-sm text-brand", children: proofBadge }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-3xl font-semibold tracking-tight md:text-4xl", children: "Clientes que já aceleram aprovação e produção com a DTFLEXPRO" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base leading-7 text-muted-foreground", children: "A ferramenta foi pensada para acelerar aprovação, manter consistência e reduzir retrabalho em operações criativas." })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-4 md:grid-cols-3", children: testimonialItems.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "rounded-lg border-border/70 bg-card/55 p-6 backdrop-blur", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-5 flex items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-12 w-12 items-center justify-center rounded-full border border-brand/25 bg-brand-muted text-sm font-semibold text-brand", children: item.avatar }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-medium text-foreground", children: item.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: item.role })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4 flex gap-1 text-brand", "aria-label": "5 estrelas", children: Array.from({ length: 5 }).map((_, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-4 w-4 fill-current" }, index)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "whitespace-pre-line text-sm leading-7 text-muted-foreground", children: item.quote })
    ] }, item.name)) })
  ] }) });
}
const TooltipProvider = Provider;
const Tooltip = Root3;
const TooltipTrigger = Trigger;
const TooltipContent = reactExports.forwardRef(({ className, sideOffset = 4, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(Portal, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
  Content2$1,
  {
    ref,
    sideOffset,
    className: cn(
      "z-50 overflow-hidden rounded-md bg-primary px-3 py-1.5 text-xs text-primary-foreground animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-tooltip-content-transform-origin)",
      className
    ),
    ...props
  }
) }));
TooltipContent.displayName = Content2$1.displayName;
const DEFAULT_PHONE = "5511943152441";
function sanitizePhone(input) {
  if (!input) return null;
  const digits = input.replace(/\D/g, "");
  if (!digits) return null;
  return digits.length <= 11 ? `55${digits}` : digits;
}
function WhatsAppFloat({ phone } = {}) {
  const number = sanitizePhone(phone) ?? DEFAULT_PHONE;
  const href = `https://api.whatsapp.com/send?phone=${number}&text=Ol%C3%A1%21%20Quero%20pedir%20um%20halftone%20pronto%20%28R%24%205%29%20na%20DTFLEXPRO.`;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(TooltipProvider, { delayDuration: 120, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Tooltip, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(TooltipTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "a",
      {
        href,
        target: "_blank",
        rel: "noreferrer",
        "aria-label": "Fale com o suporte pelo WhatsApp",
        className: "fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full border border-brand/30 bg-brand text-brand-foreground shadow-[var(--shadow-glow)] transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircleMore, { className: "h-6 w-6" })
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TooltipContent, { side: "left", children: "Fale com o Suporte" })
  ] }) });
}
function LandingPage({
  affiliateMode = false,
  affiliateWhatsapp = null
} = {}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "relative min-h-screen overflow-hidden bg-background text-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Header, { affiliateMode }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Hero, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(VideoDemo, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(LandingShowcaseGallery, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AmigosParceiros, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(PrintCatalog, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(MarketingPitch, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(PlatformSuite, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Features, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SocialProof, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ShirtStudio, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(HowItWorks, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Pricing, { affiliateMode }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(FAQ, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Footer, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(WhatsAppFloat, { phone: affiliateMode ? affiliateWhatsapp : null })
  ] }) });
}
export {
  LandingPage as L
};
