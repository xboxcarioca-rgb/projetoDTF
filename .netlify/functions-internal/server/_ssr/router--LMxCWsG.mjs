import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { c as createRouter, u as useRouter, a as createRootRoute, b as createFileRoute, l as lazyRouteComponent, H as HeadContent, S as Scripts, O as Outlet, L as Link } from "../_libs/tanstack__react-router.mjs";
import { W as redirect } from "../_libs/tanstack__router-core.mjs";
import { T as Toaster$1 } from "../_libs/sonner.mjs";
import { u as useWebMCP } from "../_libs/use-webmcp-tool.mjs";
import { c as createServerFn, g as getStartContext, T as TSS_SERVER_FUNCTION, a as getServerFnById } from "./index.mjs";
import { S as Slot } from "../_libs/radix-ui__react-slot.mjs";
import { c as cva } from "../_libs/class-variance-authority.mjs";
import { c as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { R as Root } from "../_libs/radix-ui__react-label.mjs";
import { c as createTanStackOAuthProtectedResourceMetadataHandler, a as createTanStackMcpHandler, d as defineTool, T as ToolError, b as defineMcp, e as auth } from "../_libs/lovable.dev__mcp-js.mjs";
import { c as createClient } from "../_libs/supabase__supabase-js.mjs";
import { s as supabase } from "./client-Cw6Pc8wk.mjs";
import { createHmac } from "crypto";
import { supabaseAdmin } from "./client.server-BMj2q4-x.mjs";
import { P as PAYMENT_CATALOG } from "./payment-catalog-BI02nIC1.mjs";
import { s as sendLovableEmail } from "../_libs/lovable.dev__email-js.mjs";
import { o as objectType, a0 as stringType, $ as enumType, a2 as booleanType, a1 as numberType, a3 as arrayType } from "../_libs/zod.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "async_hooks";
import "stream";
import "node:stream";
import "../_libs/isbot.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/seroval.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "../_libs/radix-ui__react-compose-refs.mjs";
import "../_libs/radix-ui__react-primitive.mjs";
import "../_libs/jose.mjs";
import "../_libs/modelcontextprotocol__sdk.mjs";
import "../_libs/zod-to-json-schema.mjs";
import "../_libs/modelcontextprotocol__server.mjs";
import "../_libs/modelcontextprotocol__core.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
var getRouterInstance = () => getStartContext().getRouter();
const Toaster = ({ ...props }) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Toaster$1,
    {
      className: "toaster group",
      toastOptions: {
        classNames: {
          toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
          description: "group-[.toast]:text-muted-foreground",
          actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
        }
      },
      ...props
    }
  );
};
const proofBadge = "⭐ 4.9/5 · Usado por +1.200 criativos e estúdios";
const featureItems = [
  {
    icon: "zap",
    title: "Processamento em 288 ms",
    description: "Velocidade de placar: cada arte é renderizada em apenas 288 milissegundos, sem espera."
  },
  {
    icon: "sliders",
    title: "Motor universal para qualquer tecido",
    description: "A cor escolhida calcula contraste, underbase e halftone automaticamente, preservando pretos, olhos, cabelos, sombras, textos e detalhes da arte."
  },
  {
    icon: "package",
    title: "Montagem DTF (gang sheet)",
    description: "Monte folhas de 58x100 cm ou tamanho livre, organize automaticamente e exporte em PNG ou PDF no tamanho físico exato."
  },
  {
    icon: "shield",
    title: "Zoom de impressão em tempo real",
    description: "Preview com zoom até 1600% que simula fielmente a retícula escolhida, exatamente como o arquivo final vai imprimir."
  },
  {
    icon: "save",
    title: "PNG, JPEG, PDF, PSD e imagem por link",
    description: "Carregue os principais formatos, cole uma imagem, arraste um arquivo ou importe por link para iniciar a preparação sem etapas extras."
  },
  {
    icon: "printer",
    title: "Export A4 e A3 em 300 DPI real",
    description: "Salve em PNG A4 (2480x3508) ou A3 (3508x4961) com metadados pHYs cravados em 300 DPI, prontos para DTF."
  }
];
const testimonialItems = [
  {
    name: "Mariana Costa",
    role: "Designer Têxtil",
    avatar: "MC",
    quote: "Consegui reduzir o tempo entre aprovação e produção porque o preview mostra exatamente o impacto do halftone."
  },
  {
    name: "Rafael Nunes",
    role: "Estúdio de Serigrafia",
    avatar: "RN",
    quote: "A consistência dos presets ajudou a manter padrão em pedidos recorrentes sem retrabalho no fechamento dos arquivos."
  },
  {
    name: "Camila Freitas",
    role: "Direção de Arte",
    avatar: "CF",
    quote: "A ferramenta entrega velocidade real para testar variações e exportar rápido quando o cliente aprova a arte."
  }
];
const steps = [
  {
    icon: "upload",
    title: "Carregue ou escolha sua arte",
    description: "Envie PNG, JPEG, PDF ou PSD, importe por link ou escolha uma imagem organizada na sua Biblioteca de Artes."
  },
  {
    icon: "adjustments",
    title: "Escolha o tecido e ajuste",
    description: "O motor calcula o tratamento para tecido preto, branco ou colorido e permite refinar formato, densidade, ângulo, cor, sombras e brilho."
  },
  {
    icon: "download",
    title: "Visualize e exporte em 300 DPI",
    description: "Confira a retícula em zoom de impressão e baixe o PNG final em A4 ou A3 com tamanho físico e metadados reais de 300 DPI."
  }
];
const pricingOptions = [
  {
    billing: "mensal",
    label: "Plano Mensal",
    price: "R$ 47",
    cadence: "/mês",
    summary: "Ideal para produzir com Halftone, Biblioteca de Artes, Gestão DTF, montagem profissional e estúdio de mockups.",
    checkoutHref: "/pagamento?plano=mensal",
    benefits: [
      "Halftone inteligente para qualquer cor de tecido",
      "Exportação em PNG 300 DPI pronto para DTF",
      "Biblioteca, Gestão DTF, montagem e mockups",
      "Suporte via WhatsApp"
    ]
  },
  {
    billing: "anual",
    label: "Plano Anual",
    price: "R$ 147",
    cadence: "/ano",
    badge: "Melhor custo anual",
    summary: "A melhor escolha para estúdios e produção contínua durante todo o ano, com economia significativa.",
    checkoutHref: "/pagamento?plano=anual",
    benefits: [
      "Todas as ferramentas da plataforma com economia anual",
      "Acesso contínuo durante 12 meses",
      "Prioridade no suporte via WhatsApp",
      "Ideal para operação comercial recorrente"
    ]
  }
];
const faqItems = [
  {
    question: "Posso usar os halftones em projetos comerciais?",
    answer: "Sim. Enquanto o plano estiver ativo, você pode usar os arquivos exportados em projetos comerciais normalmente."
  },
  {
    question: "Funciona offline?",
    answer: "Não. O uso da plataforma depende de conexão online para acessar a ferramenta e o fluxo de liberação."
  },
  {
    question: "Quais formatos são aceitos?",
    answer: "PNG, JPEG, PDF e PSD. Você também pode importar imagens por link e enviar artes da Biblioteca diretamente para o Halftone."
  },
  {
    question: "A plataforma funciona em qualquer cor de camiseta?",
    answer: "Sim. O motor universal usa a cor real do tecido para calcular contraste, underbase e retícula, sem usar a cor da camisa como borracha para apagar detalhes internos."
  },
  {
    question: "O que está incluído além do Halftone?",
    answer: "Biblioteca de Artes, montagem DTF em tamanho livre, estúdio de mockups e Gestão DTF com produção, pedidos, clientes, estoque, financeiro, impostos e relatórios."
  },
  {
    question: "Como funciona o suporte?",
    answer: "O atendimento acontece pelo botão flutuante de WhatsApp para agilizar dúvidas operacionais e comerciais."
  }
];
function AgentBrowserTools() {
  useWebMCP({
    name: "read_current_page",
    description: "Read the title and address of the DTFLEXPRO page currently open in this tab.",
    annotations: { readOnlyHint: true },
    execute: () => ({ content: [{ type: "text", text: `Página atual: ${document.title}
Endereço: ${window.location.pathname}${window.location.search}` }] })
  });
  useWebMCP({
    name: "read_available_plans",
    description: "Read the DTFLEXPRO plans currently presented in the app without starting a purchase.",
    annotations: { readOnlyHint: true },
    execute: () => ({ content: [{ type: "text", text: pricingOptions.map((plan) => `${plan.label}: ${plan.price}${plan.cadence}`).join("\n") }] })
  });
  return null;
}
const appCss = "/assets/styles-aJGAUCWk.css";
function NotFoundComponent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-7xl font-bold text-foreground", children: "404" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-xl font-semibold text-foreground", children: "Página não encontrada" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "O endereço que você tentou acessar não está disponível." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Link,
      {
        to: "/",
        className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
        children: "Ir para a home"
      }
    ) })
  ] }) });
}
const Route$t = createRootRoute({
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content"
      },
      {
        name: "robots",
        content: "noindex, nofollow, noarchive, nosnippet, noimageindex"
      },
      {
        name: "googlebot",
        content: "noindex, nofollow, noarchive, nosnippet, noimageindex"
      },
      {
        name: "GPTBot",
        content: "noindex, nofollow"
      },
      {
        name: "Google-Extended",
        content: "noindex, nofollow"
      },
      {
        name: "ClaudeBot",
        content: "noindex, nofollow"
      },
      {
        name: "CCBot",
        content: "noindex, nofollow"
      },
      { title: "DTFLEXPRO" },
      {
        name: "description",
        content: "DTFLEXPRO com landing pública, checkout integrado, login por código e painel administrativo protegido."
      },
      { property: "og:title", content: "DTFLEXPRO" },
      {
        property: "og:description",
        content: "Checkout, liberação por código e painel administrativo seguro em uma operação única."
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "DTFLEXPRO" },
      { name: "description", content: "Para quem é o dtflexpro.com? Profissionais de DTF (halftone) que precisam preparar artes com retículas (LPI) perfeitas para tirar o efeito plastificado." },
      { property: "og:description", content: "Para quem é o dtflexpro.com? Profissionais de DTF (halftone) que precisam preparar artes com retículas (LPI) perfeitas para tirar o efeito plastificado." },
      { name: "twitter:description", content: "Para quem é o dtflexpro.com? Profissionais de DTF (halftone) que precisam preparar artes com retículas (LPI) perfeitas para tirar o efeito plastificado." },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/HqcOtKknNuVBb6VR55JOqjij9vw1/social-images/social-1782385388593-ChatGPT_Image_25_de_jun._de_2026,_08_02_36.webp" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/HqcOtKknNuVBb6VR55JOqjij9vw1/social-images/social-1782385388593-ChatGPT_Image_25_de_jun._de_2026,_08_02_36.webp" }
    ],
    links: [
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Anton&family=Rajdhani:wght@500;600;700&display=swap" },
      {
        rel: "stylesheet",
        href: appCss
      }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("html", { lang: "pt-BR", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("head", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(HeadContent, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "style",
        {
          dangerouslySetInnerHTML: {
            __html: `
              @media print { html, body { display: none !important; visibility: hidden !important; background: #000 !important; } }
              html, body { -webkit-touch-callout: none; }
              img, video, canvas { -webkit-user-drag: none; user-select: none; }
            `
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "script",
        {
          dangerouslySetInnerHTML: {
            __html: `
              (function(){
                try {
                  var isEditable = function(t){
                    var tag = (t && t.tagName) || '';
                    return tag === 'INPUT' || tag === 'TEXTAREA' || (t && t.isContentEditable) || (t && t.closest && t.closest('[data-allow-copy]'));
                  };
                  var block = function(e){ e.preventDefault(); };
                  document.addEventListener('contextmenu', block);
                  document.addEventListener('dragstart', block);
                  document.addEventListener('copy', function(e){ if (!isEditable(e.target)) e.preventDefault(); });
                  document.addEventListener('cut', function(e){ if (!isEditable(e.target)) e.preventDefault(); });
                  document.addEventListener('keydown', function(e){
                    var k = e.key;
                    if (k === 'PrintScreen') { try{navigator.clipboard.writeText('')}catch(_){}; e.preventDefault(); return; }
                    if (k === 'F12') { e.preventDefault(); return; }
                    if ((e.ctrlKey || e.metaKey) && e.shiftKey && ['i','I','j','J','c','C'].indexOf(k) !== -1) { e.preventDefault(); return; }
                    if ((e.ctrlKey || e.metaKey) && (k === 'p' || k === 'P' || k === 's' || k === 'S' || k === 'u' || k === 'U')) { e.preventDefault(); return; }
                  }, true);
                  window.addEventListener('beforeprint', function(){ document.body.style.visibility='hidden'; });
                  window.addEventListener('afterprint', function(){ document.body.style.visibility=''; });
                } catch(_) {}
              })();
            `
          }
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("body", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(AgentBrowserTools, {}),
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Toaster, { richColors: true, position: "top-right" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {});
}
var createSsrRpc = (functionId) => {
  const url = "/_serverFn/" + functionId;
  const serverFnMeta = { id: functionId };
  const fn = async (...args) => {
    return (await getServerFnById(functionId))(...args);
  };
  return Object.assign(fn, {
    url,
    serverFnMeta,
    [TSS_SERVER_FUNCTION]: true
  });
};
const adminPasswordSchema = objectType({
  password: stringType().trim().min(1).max(255)
});
const accessCodeSchema = objectType({
  email: stringType().trim().email().max(255),
  code: stringType().trim().min(6).max(32),
  deviceKey: stringType().trim().min(16).max(256).optional(),
  oauth: booleanType().optional()
});
const revokeSchema = objectType({
  accessId: stringType().uuid()
});
const deleteSchema = objectType({
  accessId: stringType().uuid()
});
const deviceLimitSchema = objectType({
  accessId: stringType().uuid(),
  deviceLimit: numberType().int().min(1).max(20)
});
const manualAccessSchema = objectType({
  email: stringType().trim().email().max(255),
  planCode: enumType(["mensal", "anual", "vitalicia"]),
  durationDays: numberType().int().min(1).max(36500).optional(),
  deviceLimit: numberType().int().min(1).max(20).optional()
});
const trialSignupSchema = objectType({
  email: stringType().trim().email().max(255),
  phone: stringType().trim().min(8).max(32),
  deviceFp: stringType().trim().min(8).max(2048)
});
const activateTrialSchema = objectType({
  accessId: stringType().uuid(),
  planCode: enumType(["mensal", "anual", "vitalicia"]),
  durationDays: numberType().int().min(1).max(36500).optional()
});
const provisionalAccessSchema = objectType({
  email: stringType().trim().email().max(255),
  planCode: enumType(["mensal", "anual", "vitalicia"]),
  deviceLimit: numberType().int().min(1).max(20).optional()
});
const getAdminSession = createServerFn({
  method: "GET"
}).handler(createSsrRpc("94e5acd314ad1bf7479c4d219b01c38ebbd8e285d7ca56958748cc34aab1ddff"));
const verifyAdminPassword = createServerFn({
  method: "POST"
}).inputValidator(adminPasswordSchema).handler(createSsrRpc("7f37c1832de77245f1f763d9d6c225540193057106650b1ad2324df30be427ba"));
const logoutAdminSession = createServerFn({
  method: "POST"
}).handler(createSsrRpc("a02348d73f89ce0c26a498bdc249a321fb0051be9f6395343e67c2115ed8b926"));
const validateAccessCode = createServerFn({
  method: "POST"
}).inputValidator(accessCodeSchema).handler(createSsrRpc("d2326831423f9ef20d21698653d59a40922cffbfcd150bbb030d8429d4b00ee7"));
const getAccessSession = createServerFn({
  method: "GET"
}).handler(createSsrRpc("a46d385830c3f5b0b7576b4cb2a901c74b17a7154b1b32a6f2ad8234d8a7d223"));
const logoutAccessSession = createServerFn({
  method: "POST"
}).handler(createSsrRpc("3d68559b9bf9e0e416fd6b39fbc352a729fe0538ada96cd3847496c4147dae6e"));
const getAdminDashboardData = createServerFn({
  method: "GET"
}).handler(createSsrRpc("30cba8c5ab02cce507b709196ceb8f29231e2b04bc4591551beec9c920158986"));
const setExpirySchema = objectType({
  accessId: stringType().uuid(),
  expiresAt: stringType().min(8).max(40),
  planCode: enumType(["mensal", "anual", "teste"]).optional()
});
const setAccessExpiry = createServerFn({
  method: "POST"
}).inputValidator(setExpirySchema).handler(createSsrRpc("b105406e644aaeb6a295349ba05cac7fecaae97603ed7edef40e9b8248be7e67"));
const revokeAccess = createServerFn({
  method: "POST"
}).inputValidator(revokeSchema).handler(createSsrRpc("64bcbdef389c94837355292e082e9ac44d64fd872b6f520ed685421c8a6f8c90"));
const deleteAccess = createServerFn({
  method: "POST"
}).inputValidator(deleteSchema).handler(createSsrRpc("253443b78da90135d7fb3901fd9780e14dad9f09fc0034c0ba87a43559c56a21"));
const updateDeviceLimit = createServerFn({
  method: "POST"
}).inputValidator(deviceLimitSchema).handler(createSsrRpc("d3ec6af030918eb48ca63d5daffab9016dfaeaf9d5228251ba38f4b0623fa5ef"));
const resetActiveSession = createServerFn({
  method: "POST"
}).inputValidator(revokeSchema).handler(createSsrRpc("ab942fcb3a007a5bdf778f8b1e0790e889bac576e17534d252ea29ada681952d"));
const regenerateAccessCode = createServerFn({
  method: "POST"
}).inputValidator(revokeSchema).handler(createSsrRpc("9de46db314c6cf0098a4ef9716f066cde8a74cb3f9ebeaadcf4638a663c4c865"));
const generateManualAccessCode = createServerFn({
  method: "POST"
}).inputValidator(manualAccessSchema).handler(createSsrRpc("36c2c49ef9055bcefe5f6d16fcba467247f8473f64198b1dace2854d027fc54d"));
const registerProvisionalAccess = createServerFn({
  method: "POST"
}).inputValidator(provisionalAccessSchema).handler(createSsrRpc("2e9e9eafb7c02310a295e77a4b41a74020a56742f1bf485b27792323488b51da"));
const releaseOwnDeviceSession = createServerFn({
  method: "POST"
}).inputValidator(accessCodeSchema).handler(createSsrRpc("41c6196eb35b15249fef5091c4cf8ebe91eb4a07e5db73d4aa0b7e9c68298320"));
const pingAccessSession = createServerFn({
  method: "POST"
}).handler(createSsrRpc("66b78eed13fcab4aa9799bfc470dd3573239c2f854efa6ec133277aecbc84535"));
const deviceWarningSchema = objectType({
  accessId: stringType().uuid(),
  kind: enumType(["warning", "allow", "remove", "add"]),
  customMessage: stringType().trim().max(2e3).optional()
});
const sendDeviceWarning = createServerFn({
  method: "POST"
}).inputValidator(deviceWarningSchema).handler(createSsrRpc("c15909df5be23ebcf8ba7bf29d3ac8f77d241630222251ef3ac49dba649553e8"));
const registerTrialAccess = createServerFn({
  method: "POST"
}).inputValidator(trialSignupSchema).handler(createSsrRpc("934a5d709896f5735851412a11d4c4588b0582627324d452b313347c47ea5a45"));
const activateTrialAsPaid = createServerFn({
  method: "POST"
}).inputValidator(activateTrialSchema).handler(createSsrRpc("e14529d315452822e1b205eb9f9a784371259618cbb2041627fecbbc4d57bb21"));
const $$splitComponentImporter$e = () => import("./index-JVvjd1lr.mjs");
const Route$s = createFileRoute()({
  beforeLoad: async () => {
    const session = await getAccessSession();
    if (!session.authenticated) {
      throw redirect({
        to: "/login",
        search: {
          code: "",
          email: "",
          expired: "",
          next: "/"
        }
      });
    }
  },
  staticData: {
    sitemap: true
  },
  head: () => ({
    meta: [{
      title: "DTFLEXPRO | Halftone profissional em segundos"
    }, {
      name: "description",
      content: "Crie halftone profissional, organize artes, monte arquivos DTF, faça mockups e gerencie sua produção em uma plataforma completa."
    }, {
      property: "og:title",
      content: "DTFLEXPRO | Halftone profissional em segundos"
    }, {
      property: "og:description",
      content: "Halftone para qualquer cor de tecido, Biblioteca de Artes, Gestão DTF, montagem profissional e mockups em uma só plataforma."
    }, {
      property: "og:type",
      content: "website"
    }, {
      name: "twitter:card",
      content: "summary"
    }],
    links: [{
      rel: "canonical",
      href: "https://www.dtflexpro.com"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$e, "component")
});
const signupSchema = objectType({
  email: stringType().trim().email().max(255),
  password: stringType().min(6).max(128),
  fullName: stringType().trim().min(2).max(120),
  preferredSlug: stringType().trim().max(32).optional(),
  pixKey: stringType().trim().max(200).optional(),
  whatsapp: stringType().trim().max(40).optional()
});
const signupAffiliate = createServerFn({
  method: "POST"
}).inputValidator(signupSchema).handler(createSsrRpc("b7d38a039aedf65382181256120e8a26891fe9ca47a0b1c22e45b78f144ecc75"));
const loginSchema = objectType({
  email: stringType().trim().email().max(255),
  password: stringType().min(1).max(128)
});
const loginAffiliate = createServerFn({
  method: "POST"
}).inputValidator(loginSchema).handler(createSsrRpc("74de52b800f3d9c056f1f54b066979d82353f668bed0e5c2456e8b0c878da9b8"));
const logoutAffiliate = createServerFn({
  method: "POST"
}).handler(createSsrRpc("c1375fbb6a25dffab7c4f29542fd4ac031712355c65058f3796429381f544e32"));
const getAffiliateDashboard = createServerFn({
  method: "GET"
}).handler(createSsrRpc("988f62272a7e3d03030f08da325dfca0bd5d6751ec70e734233372553ba0564b"));
const saleSchema = objectType({
  customerEmail: stringType().trim().email().max(255),
  customerName: stringType().trim().min(2).max(120).optional(),
  customerWhatsapp: stringType().trim().max(40).optional(),
  pixProofNote: stringType().trim().max(500).optional()
});
const submitAffiliateSale = createServerFn({
  method: "POST"
}).inputValidator(saleSchema).handler(createSsrRpc("4af7eb38892b02088cae0f2788c088d62d76137b922354f8a233bfdaee56480b"));
const updateAffiliateProfile = createServerFn({
  method: "POST"
}).inputValidator(objectType({
  pixKey: stringType().trim().max(200).optional(),
  whatsapp: stringType().trim().max(40).optional()
})).handler(createSsrRpc("a6102f3d7653a67eb229b4cd69e8f95dff832f11909306a673b4e6dffd629d05"));
const getAffiliateAdminData = createServerFn({
  method: "GET"
}).handler(createSsrRpc("d15b1140503ae904288588bac53fd4298da5a33d436b6234169ca43679205e3e"));
const activateSaleSchema = objectType({
  saleId: stringType().uuid(),
  deviceLimit: numberType().int().min(1).max(20).optional()
});
const activateAffiliateSale = createServerFn({
  method: "POST"
}).inputValidator(activateSaleSchema).handler(createSsrRpc("5e3b996a9fbfc5bd684d3dff605a770f2e853e3f40ee66ddc95089e46b34dbd9"));
const markAffiliateSalePaid = createServerFn({
  method: "POST"
}).inputValidator(objectType({
  saleId: stringType().uuid(),
  note: stringType().max(500).optional()
})).handler(createSsrRpc("d88710b0f1c053eb07dcb40e4c9a6026d2e9ffa8cc21913765235a06d23396f3"));
const deleteAffiliateSale = createServerFn({
  method: "POST"
}).inputValidator(objectType({
  saleId: stringType().uuid()
})).handler(createSsrRpc("8367ca7c981f4d64bb3683045d106e8e0f61d2f660f59c050a16ac7c59237975"));
const lookupAffiliateBySlug = createServerFn({
  method: "GET"
}).inputValidator(objectType({
  slug: stringType().trim().min(1).max(40)
})).handler(createSsrRpc("d7f7c0cfd3d0870a0d2570a8a9a211b5d5ec61ac27f9c5bd16894e4faedca0d1"));
const $$splitNotFoundComponentImporter$1 = () => import("../_slug-nvaBB6p6.mjs");
const $$splitErrorComponentImporter$3 = () => import("../_slug-DgvdqjvY.mjs");
const $$splitComponentImporter$d = () => import("../_slug-KQCX357m.mjs");
const RESERVED = /* @__PURE__ */ new Set(["admin", "app", "login", "afiliado", "afiliados", "api", "auth", "logout", "register", "signup", "checkout", "dashboard", "painel", "lovable", "validate-access-code", "verify-admin", "r", "favicon.ico", "robots.txt", "sitemap.xml"]);
const Route$r = createFileRoute()({
  staticData: {
    sitemap: false
  },
  beforeLoad: async ({
    params
  }) => {
    const s = params.slug.toLowerCase();
    if (RESERVED.has(s) || s.includes(".")) {
      throw redirect({
        to: "/"
      });
    }
  },
  loader: async ({
    params
  }) => {
    const res = await lookupAffiliateBySlug({
      data: {
        slug: params.slug
      }
    });
    if (!res.found) {
      throw redirect({
        to: "/"
      });
    }
    return res;
  },
  head: ({
    loaderData
  }) => ({
    meta: [{
      title: `DTFLEXPRO | Indicado por ${loaderData?.fullName ?? ""}`
    }, {
      name: "description",
      content: "Halftone profissional para DTF — indicação de afiliado."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$d, "component"),
  errorComponent: lazyRouteComponent($$splitErrorComponentImporter$3, "errorComponent"),
  notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter$1, "notFoundComponent")
});
const $$splitComponentImporter$c = () => import("./admin-3rHAORsf.mjs");
const Route$q = createFileRoute()({
  staticData: {
    sitemap: false
  },
  head: () => ({
    meta: [{
      title: "DTFLEXPRO | Painel admin"
    }, {
      name: "description",
      content: "Painel administrativo protegido da DTFLEXPRO."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$c, "component")
});
function cn(...inputs) {
  return twMerge(clsx(inputs));
}
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline"
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-8",
        icon: "h-9 w-9"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);
const Button = reactExports.forwardRef(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Comp, { className: cn(buttonVariants({ variant, size, className })), ref, ...props });
  }
);
Button.displayName = "Button";
const Card = reactExports.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      ref,
      className: cn("rounded-xl border bg-card text-card-foreground shadow", className),
      ...props
    }
  )
);
Card.displayName = "Card";
const CardHeader = reactExports.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref, className: cn("flex flex-col space-y-1.5 p-6", className), ...props })
);
CardHeader.displayName = "CardHeader";
const CardTitle = reactExports.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      ref,
      className: cn("font-semibold leading-none tracking-tight", className),
      ...props
    }
  )
);
CardTitle.displayName = "CardTitle";
const CardDescription = reactExports.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref, className: cn("text-sm text-muted-foreground", className), ...props })
);
CardDescription.displayName = "CardDescription";
const CardContent = reactExports.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref, className: cn("p-6 pt-0", className), ...props })
);
CardContent.displayName = "CardContent";
const CardFooter = reactExports.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref, className: cn("flex items-center p-6 pt-0", className), ...props })
);
CardFooter.displayName = "CardFooter";
const Input = reactExports.forwardRef(
  ({ className, type, ...props }, ref) => {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        type,
        className: cn(
          "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          className
        ),
        ref,
        ...props
      }
    );
  }
);
Input.displayName = "Input";
const labelVariants = cva(
  "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
);
const Label = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(Root, { ref, className: cn(labelVariants(), className), ...props }));
Label.displayName = Root.displayName;
const Table = reactExports.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative w-full overflow-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx("table", { ref, className: cn("w-full caption-bottom text-sm", className), ...props }) })
);
Table.displayName = "Table";
const TableHeader = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { ref, className: cn("[&_tr]:border-b", className), ...props }));
TableHeader.displayName = "TableHeader";
const TableBody = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { ref, className: cn("[&_tr:last-child]:border-0", className), ...props }));
TableBody.displayName = "TableBody";
const TableFooter = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  "tfoot",
  {
    ref,
    className: cn("border-t bg-muted/50 font-medium [&>tr]:last:border-b-0", className),
    ...props
  }
));
TableFooter.displayName = "TableFooter";
const TableRow = reactExports.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    "tr",
    {
      ref,
      className: cn(
        "border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted",
        className
      ),
      ...props
    }
  )
);
TableRow.displayName = "TableRow";
const TableHead = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  "th",
  {
    ref,
    className: cn(
      "h-10 px-2 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
      className
    ),
    ...props
  }
));
TableHead.displayName = "TableHead";
const TableCell = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  "td",
  {
    ref,
    className: cn(
      "p-2 align-middle [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
      className
    ),
    ...props
  }
));
TableCell.displayName = "TableCell";
const TableCaption = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx("caption", { ref, className: cn("mt-4 text-sm text-muted-foreground", className), ...props }));
TableCaption.displayName = "TableCaption";
const $$splitComponentImporter$b = () => import("./afiliado-CxajyHp9.mjs");
const Route$p = createFileRoute()({
  staticData: {
    sitemap: true
  },
  head: () => ({
    meta: [{
      title: "DTFLEXPRO | Programa de Afiliados"
    }, {
      name: "description",
      content: "Cadastre-se como afiliado DTFLEXPRO, gere seu link de divulgação e ganhe R$ 40 por venda do plano anual."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$b, "component")
});
const $$splitComponentImporter$a = () => import("./app-DFK-Tfsa.mjs");
const $$splitNotFoundComponentImporter = () => import("./app-CFzJppqd.mjs");
const $$splitErrorComponentImporter$2 = () => import("./app-obCAAhUr.mjs");
const Route$o = createFileRoute()({
  beforeLoad: async () => {
    const session = await getAccessSession();
    if (!session.authenticated) {
      throw redirect({
        to: "/login",
        search: {
          code: "",
          email: "",
          expired: "",
          next: "/app"
        }
      });
    }
  },
  staticData: {
    sitemap: false
  },
  head: () => ({
    meta: [{
      title: "DTFLEXPRO Halftone Engine"
    }, {
      name: "description",
      content: "Ferramenta profissional DTFLEXPRO Halftone Engine para retículas DTF — Rosette CMYK e Round Clean."
    }, {
      property: "og:title",
      content: "DTFLEXPRO | Biblioteca e Halftone"
    }, {
      property: "og:description",
      content: "Biblioteca de artes e ferramentas profissionais DTFLEXPRO para impressão DTF."
    }, {
      property: "og:type",
      content: "website"
    }, {
      name: "twitter:card",
      content: "summary"
    }]
  }),
  errorComponent: lazyRouteComponent($$splitErrorComponentImporter$2, "errorComponent"),
  notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent"),
  component: lazyRouteComponent($$splitComponentImporter$a, "component")
});
const $$splitComponentImporter$9 = () => import("./confirmar-compra-CTdVj4xg.mjs");
const Route$n = createFileRoute()({
  staticData: {
    sitemap: false
  },
  validateSearch: (search) => ({
    token: typeof search.token === "string" ? search.token : ""
  }),
  head: () => ({
    meta: [{
      name: "robots",
      content: "noindex"
    }, {
      title: "Confirmar compra — DTFLEXPRO"
    }, {
      name: "description",
      content: "Confirme sua compra e continue para o pagamento seguro DTFLEXPRO."
    }, {
      property: "og:title",
      content: "Confirmar compra — DTFLEXPRO"
    }, {
      property: "og:description",
      content: "Confirmação segura para renovar ou alterar o acesso DTFLEXPRO."
    }, {
      property: "og:type",
      content: "website"
    }, {
      name: "twitter:card",
      content: "summary"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
const $$splitComponentImporter$8 = () => import("./galeria-3d-B9M5YbF1.mjs");
const Route$m = createFileRoute()({
  beforeLoad: async () => {
    const session = await getAccessSession();
    if (!session.authenticated) {
      throw redirect({
        to: "/login",
        search: {
          code: "",
          email: "",
          expired: "",
          next: "/galeria-3d"
        }
      });
    }
  },
  staticData: {
    sitemap: false
  },
  head: () => ({
    meta: [{
      title: "DTFLEXPRO | DTFlexDrive"
    }, {
      name: "description",
      content: "DTFlexDrive — Galeria de estampas organizadas por categoria."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
const $$splitComponentImporter$7 = () => import("./inspetor-dtf-BYjmjeIy.mjs");
const Route$l = createFileRoute()({
  staticData: {
    sitemap: false
  },
  head: () => ({
    meta: [{
      title: "DTFLEXPRO | Inspetor de Arte DTF"
    }, {
      name: "description",
      content: "Visualizador e Inspetor de Arte DTF com zoom 25%–1000%, semitransparências, áreas finas e fundos de tecido."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
function oauthReturnPath(value) {
  if (typeof value !== "string" || !value.startsWith("/") || value.startsWith("//") || /[\\\u0000-\u001f\u007f]/.test(value)) return "/";
  const origin = "https://app.invalid";
  try {
    const target = new URL(value, origin);
    if (target.origin !== origin || target.pathname.startsWith("//")) return "/";
    return target.pathname + target.search + target.hash;
  } catch {
    return "/";
  }
}
const $$splitComponentImporter$6 = () => import("./login-Dnf7xEj9.mjs");
const Route$k = createFileRoute()({
  staticData: {
    sitemap: false
  },
  validateSearch: (search) => ({
    code: typeof search.code === "string" ? search.code : "",
    email: typeof search.email === "string" ? search.email : "",
    expired: typeof search.expired === "string" ? search.expired : "",
    ...typeof search.next === "string" ? {
      next: oauthReturnPath(search.next)
    } : {}
  }),
  head: () => ({
    meta: [{
      title: "DTFLEXPRO | Validar código"
    }, {
      name: "description",
      content: "Valide seu código de acesso para entrar na plataforma."
    }, {
      property: "og:title",
      content: "DTFLEXPRO | Validar código"
    }, {
      property: "og:description",
      content: "Valide seu código de acesso para entrar na plataforma."
    }, {
      property: "og:type",
      content: "website"
    }, {
      name: "twitter:card",
      content: "summary"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
function runtimeEnv(name) {
  const runtime = globalThis;
  return runtime.Deno?.env?.get?.(name) ?? runtime.process?.env?.[name];
}
function configuredEnv(names) {
  for (const name of names) {
    const value = runtimeEnv(name)?.trim();
    if (value) return value;
  }
  return void 0;
}
function projectUrl() {
  const value = configuredEnv(["SUPABASE_URL", "VITE_SUPABASE_URL"]);
  if (!value) throw new Error("Database URL is not configured");
  return value;
}
function publishableKey() {
  const direct = configuredEnv(["SUPABASE_PUBLISHABLE_KEY", "VITE_SUPABASE_PUBLISHABLE_KEY"]);
  if (direct) return direct;
  const keyset = runtimeEnv("SUPABASE_PUBLISHABLE_KEYS");
  if (keyset) {
    try {
      const parsed = JSON.parse(keyset);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        const values = Object.values(parsed);
        const key = values.find((value) => typeof value === "string" && value.trim().startsWith("sb_publishable_"));
        if (key) return key.trim();
      }
    } catch {
    }
  }
  const legacy = configuredEnv(["SUPABASE_ANON_KEY", "VITE_SUPABASE_ANON_KEY"]);
  if (legacy) return legacy;
  throw new Error("Database publishable key is not configured");
}
function supabaseForUser(ctx) {
  const token = ctx.getToken();
  if (!token) throw new Error("Authenticated caller required");
  return createClient(projectUrl(), publishableKey(), {
    global: { headers: { Authorization: `Bearer ${token}` } },
    auth: { persistSession: false, autoRefreshToken: false }
  });
}
const getAccountAccessTool = defineTool({
  name: "get_account_access",
  title: "Consultar acesso",
  description: "Consulta o plano, estado e validade do acesso DTFLEXPRO da pessoa conectada.",
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async (_input, ctx) => {
    if (!ctx.isAuthenticated() || !ctx.getUserEmail()) throw new ToolError("Conecte sua conta DTFLEXPRO primeiro.");
    const db2 = supabaseForUser(ctx);
    const { data, error } = await db2.from("user_access").select("status, expires_at, plan_code, device_limit, is_trial").eq("email", ctx.getUserEmail() ?? "").order("created_at", { ascending: false }).limit(1).maybeSingle();
    if (error) throw new ToolError("Não foi possível consultar o acesso agora.");
    if (!data) return { content: [{ type: "text", text: "Nenhum acesso DTFLEXPRO foi encontrado para esta conta." }] };
    if (data.status !== "active" || data.expires_at && new Date(data.expires_at).getTime() <= Date.now()) {
      throw new ToolError("Seu acesso DTFLEXPRO não está ativo. Renove ou fale com o suporte antes de usar a integração.");
    }
    const access = {
      status: data.status,
      plan: data.plan_code,
      expiresAt: data.expires_at,
      deviceLimit: data.device_limit,
      trial: data.is_trial
    };
    return {
      content: [{ type: "text", text: `Acesso ${access.status}; plano ${access.plan ?? "não informado"}; validade ${access.expiresAt ?? "não informada"}.` }],
      structuredContent: { access }
    };
  }
});
const getSubscriptionTool = defineTool({
  name: "get_subscription",
  title: "Consultar assinatura",
  description: "Consulta a assinatura mais recente e a próxima data de renovação da pessoa conectada.",
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async (_input, ctx) => {
    if (!ctx.isAuthenticated() || !ctx.getUserEmail()) throw new ToolError("Conecte sua conta DTFLEXPRO primeiro.");
    const db2 = supabaseForUser(ctx);
    const { data: access } = await db2.from("user_access").select("status, expires_at").eq("email", ctx.getUserEmail() ?? "").order("created_at", { ascending: false }).limit(1).maybeSingle();
    if (!access || access.status !== "active" || access.expires_at && new Date(access.expires_at).getTime() <= Date.now()) {
      throw new ToolError("Seu acesso DTFLEXPRO não está ativo.");
    }
    const { data, error } = await db2.from("access_subscriptions").select("price_id, status, current_period_end, cancel_at_period_end, scheduled_price_id, environment").eq("email", ctx.getUserEmail() ?? "").order("created_at", { ascending: false }).limit(1).maybeSingle();
    if (error) throw new ToolError("Não foi possível consultar a assinatura agora.");
    if (!data) return { content: [{ type: "text", text: "Nenhuma assinatura renovável foi encontrada. Compras por PIX são acessos avulsos." }] };
    const subscription = {
      priceId: data.price_id,
      status: data.status,
      currentPeriodEnd: data.current_period_end,
      cancelsAtPeriodEnd: data.cancel_at_period_end,
      scheduledPriceId: data.scheduled_price_id,
      environment: data.environment
    };
    return {
      content: [{ type: "text", text: `Assinatura ${subscription.status}; período atual até ${subscription.currentPeriodEnd ?? "data não informada"}.` }],
      structuredContent: { subscription }
    };
  }
});
const plans = [
  { id: "mensal", name: "Plano Mensal", price: "R$ 47", period: "mês", card: "renovável", pix: "30 dias" },
  { id: "anual", name: "Plano Anual", price: "R$ 147", period: "ano", card: "renovável", pix: "365 dias" }
];
const listPlansTool = defineTool({
  name: "list_plans",
  title: "Listar planos",
  description: "Lista os planos oficiais DTFLEXPRO e as modalidades cartão e PIX.",
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async () => ({
    content: [{ type: "text", text: plans.map((plan) => `${plan.name}: ${plan.price}/${plan.period}; cartão ${plan.card}; PIX dá ${plan.pix} de acesso.`).join("\n") }],
    structuredContent: { plans }
  })
});
const projectRef = "ifollbyypwxnkddepxae";
const mcp = defineMcp({
  name: "halftonedtflexpro",
  title: "HalftoneDTFLEXPRO",
  version: "0.1.0",
  instructions: "Ferramentas protegidas para consultar planos, acesso e assinatura DTFLEXPRO. As permissões da conta continuam valendo.",
  auth: auth.oauth.issuer({
    issuer: `https://${projectRef}.supabase.co/auth/v1`,
    acceptedAudiences: "authenticated",
    requireOAuthClientClaim: true
  }),
  tools: [listPlansTool, getAccountAccessTool, getSubscriptionTool]
});
const Route$j = createFileRoute()({
  server: {
    handlers: {
      ANY: createTanStackMcpHandler(mcp, {
        resourcePath: "/mcp",
        metadataPath: "/.well-known/oauth-protected-resource",
        trustForwardedHost: true,
        trustForwardedProto: true
      })
    }
  }
});
const $$splitComponentImporter$5 = () => import("./pagamento-CLlpwVr4.mjs");
const searchSchema = objectType({
  plano: enumType(["mensal", "anual"]).catch("anual")
});
const Route$i = createFileRoute()({
  staticData: {
    sitemap: false
  },
  validateSearch: searchSchema,
  head: () => ({
    meta: [{
      name: "robots",
      content: "noindex"
    }, {
      title: "Assinar DTFLEXPRO"
    }, {
      name: "description",
      content: "Assine o plano mensal ou anual DTFLEXPRO com liberação automática do acesso."
    }, {
      property: "og:title",
      content: "Assinar DTFLEXPRO"
    }, {
      property: "og:description",
      content: "Pagamento seguro dos planos DTFLEXPRO com liberação automática."
    }, {
      property: "og:type",
      content: "website"
    }, {
      name: "twitter:card",
      content: "summary"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const $$splitComponentImporter$4 = () => import("./pagamento-retorno-D0P8SqFW.mjs");
const Route$h = createFileRoute()({
  staticData: {
    sitemap: false
  },
  validateSearch: (search) => ({
    session_id: typeof search.session_id === "string" ? search.session_id : void 0,
    status_token: typeof search.status_token === "string" ? search.status_token : void 0
  }),
  head: () => ({
    meta: [{
      name: "robots",
      content: "noindex"
    }, {
      title: "Pagamento recebido — DTFLEXPRO"
    }, {
      name: "description",
      content: "Confirmação do pagamento e liberação automática do acesso DTFLEXPRO."
    }, {
      property: "og:title",
      content: "Pagamento recebido — DTFLEXPRO"
    }, {
      property: "og:description",
      content: "Pagamento processado e acesso DTFLEXPRO em liberação automática."
    }, {
      property: "og:type",
      content: "website"
    }, {
      name: "twitter:card",
      content: "summary"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("./pedido-CXer2JRf.mjs");
const Route$g = createFileRoute()({
  staticData: {
    sitemap: true
  },
  head: () => ({
    meta: [{
      title: "Peça seu Halftone Pronto · R$ 5 · DTFLEXPRO"
    }, {
      name: "description",
      content: "Envie sua arte, pague R$ 5,00 via Pix e receba o arquivo halftone pronto para DTF no WhatsApp."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
function isSitemapRouteIncluded(route) {
  if (!route || route.isRoot || route.options.staticData?.sitemap !== true) return false;
  for (let ancestor = route.parentRoute; ancestor; ancestor = ancestor.parentRoute) {
    if (ancestor.options.staticData?.sitemap === "exclude-subtree") return false;
  }
  return true;
}
function sitemapStaticPaths(router2) {
  const paths = /* @__PURE__ */ new Set();
  for (const route of Object.values(router2.routesById)) {
    if (!isSitemapRouteIncluded(route) || /[$*]/.test(route.fullPath)) continue;
    const location = router2.buildLocation({ to: route.fullPath });
    const path = sitemapPathForLocation(router2, location, route.id);
    if (path !== void 0) paths.add(path);
  }
  return [...paths].sort();
}
function sitemapPathForLocation(router2, location, routeId) {
  if (!isSafeSitemapPath(location.pathname) || !isSafeSitemapPath(location.publicHref)) return void 0;
  const result = router2.getMatchedRoutes(location.pathname);
  const [params, foundRoute] = Array.isArray(result) ? [result[1], result[2]] : [result.routeParams, result.parseError ? void 0 : result.foundRoute];
  return params["**"] === void 0 && foundRoute?.id === routeId && isSitemapRouteIncluded(foundRoute) ? location.publicHref : void 0;
}
function isSafeSitemapPath(pathname) {
  if (!pathname.startsWith("/") || pathname.startsWith("//") || /[?#\\]/.test(pathname)) return false;
  try {
    return decodeURI(new URL(pathname, "https://sitemap.invalid").pathname) === decodeURI(pathname);
  } catch {
    return false;
  }
}
function sitemapXML(baseURL, entries) {
  const origin = new URL(baseURL);
  if (!/^https?:$/.test(origin.protocol) || origin.username || origin.password || origin.pathname !== "/" || origin.search || origin.hash) {
    throw new Error("The sitemap base URL must be the public site origin");
  }
  const escape = (value) => value.replace(
    /[&<>"']/g,
    (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[character]
  );
  const seen = /* @__PURE__ */ new Set();
  const urls = [];
  for (const entry of entries) {
    if (!isSafeSitemapPath(entry.path)) throw new Error("Invalid sitemap path");
    const url = new URL(entry.path, origin);
    if (seen.has(url.href)) continue;
    seen.add(url.href);
    urls.push(
      `<url><loc>${escape(url.href)}</loc>${entry.lastmod ? `<lastmod>${escape(entry.lastmod)}</lastmod>` : ""}</url>`
    );
  }
  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join("")}</urlset>`;
}
const BASE_URL = "https://dtflexpro.com";
const Route$f = createFileRoute()({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () => {
        const router2 = await getRouterInstance();
        const entries = sitemapStaticPaths(router2).map((path) => ({ path }));
        if (entries.length === 0) {
          return new Response(
            'No pages are included in this sitemap. Check route decisions and ancestor exclusions. Setting "exclude-subtree" on the root excludes the entire site.',
            { status: 404, headers: { "Cache-Control": "no-store" } }
          );
        }
        return new Response(sitemapXML(BASE_URL, entries), {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" }
        });
      }
    }
  }
});
const $$splitComponentImporter$2 = () => import("./sobre-halftone-BbB1T_nN.mjs");
const Route$e = createFileRoute()({
  staticData: {
    sitemap: true
  },
  head: () => ({
    meta: [{
      title: "Sobre Halftone | DTFLEXPRO"
    }, {
      name: "description",
      content: "Conheça o dtflexpro.com: o gerador de halftone online mais rápido do mercado. Converta imagens em retículas profissionais em segundos."
    }, {
      property: "og:title",
      content: "Sobre Halftone | DTFLEXPRO"
    }, {
      property: "og:description",
      content: "O dtflexpro.com é a principal ferramenta online para conversão de imagens em efeitos halftone (retícula)."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const Route$d = createFileRoute()({
  staticData: { sitemap: false },
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const body = await request.json();
          const result = await validateAccessCode({
            data: {
              email: body.email ?? "",
              code: body.code ?? ""
            }
          });
          if (!result.ok) {
            return Response.json({ message: result.error }, { status: 400 });
          }
          return Response.json(result);
        } catch {
          return Response.json({ message: "Código inválido ou expirado" }, { status: 400 });
        }
      }
    }
  }
});
const Route$c = createFileRoute()({
  staticData: { sitemap: false },
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const body = await request.json();
          await verifyAdminPassword({ data: { password: body.password ?? "" } });
          return Response.json({ ok: true });
        } catch {
          return Response.json({ message: "Credenciais inválidas" }, { status: 401 });
        }
      }
    }
  }
});
const Route$b = createFileRoute()({
  server: {
    handlers: {
      ANY: createTanStackOAuthProtectedResourceMetadataHandler(mcp, {
        resourcePath: "/mcp",
        metadataPath: "/.well-known/oauth-protected-resource",
        // Trusting X-Forwarded-Host/-Proto is safe on Lovable hosting only (its
        // proxies overwrite both headers); remove these options behind other proxies.
        trustForwardedHost: true,
        forwardedHostTrustedByPlatform: true,
        trustForwardedProto: true
      })
    }
  }
});
function safeName(name) {
  return name.replace(/[\\/\r\n";]/g, "_").slice(0, 180) || "arte-dtflexpro";
}
const Route$a = createFileRoute()({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async ({ request }) => {
        try {
          const { assertAccessAuthenticated } = await import("./access-guard.server-BCiAOUgT.mjs");
          await assertAccessAuthenticated();
          const { assertFileInFolderPath, driveFetch, findDriveFolderCover, readDriveFile } = await import("./drive-library.server-5EaeXdD3.mjs");
          const url = new URL(request.url);
          const requestedId = url.searchParams.get("id");
          const coverFolderId = url.searchParams.get("coverFolder");
          const pathParam = url.searchParams.get("path");
          const path = pathParam?.split(",").filter(Boolean) ?? [];
          const download = url.searchParams.get("download") === "1";
          let fileId = requestedId;
          let validationPath = path;
          let thumbnailLink;
          if (coverFolderId) {
            const coverIndex = Number(url.searchParams.get("coverIndex") ?? "0");
            if (!Number.isSafeInteger(coverIndex) || coverIndex < 0 || coverIndex > 1e9)
              return new Response("Prévia inválida.", { status: 400 });
            const image = await findDriveFolderCover(path, coverFolderId, coverIndex);
            fileId = image?.id ?? null;
            thumbnailLink = image?.thumbnailLink;
            validationPath = image?.libraryPath ?? [...path, coverFolderId];
            if (!fileId) return new Response(null, { status: 404 });
          }
          if (!fileId) return new Response("Arquivo não informado.", { status: 400 });
          await assertFileInFolderPath(fileId, validationPath);
          const metadata = await readDriveFile(fileId);
          const actualId = metadata.shortcutDetails?.targetId ?? fileId;
          const actualMime = metadata.shortcutDetails?.targetMimeType ?? metadata.mimeType;
          if (actualMime === "application/vnd.google-apps.folder") {
            return new Response("Pastas não podem ser baixadas.", { status: 400 });
          }
          const previewThumbnail = download ? void 0 : thumbnailLink ?? metadata.thumbnailLink;
          const response = previewThumbnail ? await fetch(previewThumbnail) : await driveFetch(
            `/files/${encodeURIComponent(actualId)}?alt=media&supportsAllDrives=true`
          );
          if (!response.ok || !response.body) {
            const message = await response.text();
            return new Response(`Arquivo indisponível (${response.status}): ${message}`, {
              status: response.status
            });
          }
          const headers = new Headers();
          headers.set(
            "Content-Type",
            response.headers.get("content-type") ?? actualMime ?? "application/octet-stream"
          );
          headers.set(
            "Cache-Control",
            download ? "private, no-store" : "private, max-age=300, stale-while-revalidate=600"
          );
          if (download)
            headers.set("Content-Disposition", `attachment; filename="${safeName(metadata.name)}"`);
          return new Response(response.body, { status: 200, headers });
        } catch (error) {
          console.error("Falha ao acessar arquivo da biblioteca:", error);
          return new Response("Não foi possível abrir este item da biblioteca.", { status: 400 });
        }
      }
    }
  }
});
const Route$9 = createFileRoute()({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const code = url.searchParams.get("code");
        const state = url.searchParams.get("state");
        const oauthError = url.searchParams.get("error");
        if (oauthError) {
          return Response.redirect(`${url.origin}/galeria-3d?driveError=${encodeURIComponent(oauthError)}`, 302);
        }
        if (!code || !state) {
          return Response.redirect(`${url.origin}/galeria-3d?driveError=missing_code`, 302);
        }
        try {
          const { verifyOAuthState } = await import("./gallery-crypto.server-Bhal9Rlc.mjs");
          const { exchangeGoogleDriveCode } = await import("./gallery-drive.server-BJU8gy9a.mjs");
          const parsedState = verifyOAuthState(state);
          await exchangeGoogleDriveCode(code, url.origin, parsedState.ownerKey);
          const target = parsedState.returnTo?.startsWith("/") ? parsedState.returnTo : "/galeria-3d";
          return Response.redirect(`${url.origin}${target}?drive=connected`, 302);
        } catch (err) {
          return Response.redirect(
            `${url.origin}/galeria-3d?driveError=${encodeURIComponent(err?.message || "oauth_failed")}`,
            302
          );
        }
      }
    }
  }
});
const Route$8 = createFileRoute()({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async ({ request }) => {
        try {
          const { getGalleryOwnerKey } = await import("./gallery-crypto.server-Bhal9Rlc.mjs");
          const ownerKey = await getGalleryOwnerKey();
          const url = new URL(request.url);
          const id = url.searchParams.get("id");
          const download = url.searchParams.get("download") === "1";
          if (!id) return new Response("ID não informado.", { status: 400 });
          const { supabaseAdmin: supabaseAdmin2 } = await import("./client.server-BMj2q4-x.mjs");
          const { data: item, error } = await supabaseAdmin2.from("gallery_images").select("*").eq("id", id).eq("owner_key", ownerKey).maybeSingle();
          if (error || !item) {
            return new Response("Imagem não encontrada.", { status: 404 });
          }
          let fetched;
          if (item.source === "google_drive") {
            const { fetchGoogleDriveFileBytes } = await import("./gallery-drive.server-BJU8gy9a.mjs");
            fetched = await fetchGoogleDriveFileBytes(ownerKey, item.source_file_id);
          } else {
            const { fetchTelegramMediaBytes } = await import("./gallery-telegram.server-DGS9x75i.mjs");
            fetched = await fetchTelegramMediaBytes(
              ownerKey,
              item.source_container_id,
              item.source_message_id
            );
          }
          const headers = {
            "Content-Type": fetched.contentType,
            "Cache-Control": "private, max-age=3600",
            "X-Content-Type-Options": "nosniff"
          };
          if (download) {
            const safeName2 = String(item.original_name || "imagem").replace(/[\\/\r\n";]/g, "_");
            headers["Content-Disposition"] = `attachment; filename="${safeName2}"`;
          }
          return new Response(new Uint8Array(fetched.buffer), { status: 200, headers });
        } catch (err) {
          return new Response(err?.message || "Erro ao carregar mídia.", { status: 403 });
        }
      }
    }
  }
});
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
createServerFn({
  method: "POST"
}).inputValidator((input) => objectType({
  name: stringType().min(2).max(100),
  total: numberType().int().min(20).max(100),
  settings: settingsSchema
}).parse(input)).handler(createSsrRpc("08f0c8ac00de7b505eda903512d2045f30c06b47b6d035f9778692cf98381fe3"));
createServerFn({
  method: "POST"
}).inputValidator((input) => objectType({
  batchId: stringType().uuid(),
  code: stringType().min(3).max(30),
  originalName: stringType().min(1).max(180),
  mockupCount: numberType().int().min(1).max(24)
}).parse(input)).handler(createSsrRpc("ab0d08b122383c87533d2f2a4c11ee9627a7b9b7abe0a4340d951d4960ca125c"));
createServerFn({
  method: "POST"
}).inputValidator((input) => objectType({
  batchId: stringType().uuid(),
  code: stringType().min(3).max(30),
  order: numberType().int().min(0).max(99),
  originalName: stringType().min(1).max(180),
  originalPath: stringType().min(10).max(500),
  mockupPaths: arrayType(stringType().min(10).max(500)).min(1).max(24),
  settings: settingsSchema
}).parse(input)).handler(createSsrRpc("39a802c24140efc0eef1b068dfa3a76f11b84e09cba4d5dc0be58282a36b1942"));
createServerFn({
  method: "POST"
}).inputValidator((input) => objectType({
  id: stringType().uuid(),
  completed: numberType().int(),
  failed: numberType().int()
}).parse(input)).handler(createSsrRpc("c016d20695c3727ebd225d68d89601dd0444a0baebe450111bc1124699da0311"));
createServerFn({
  method: "POST"
}).inputValidator((input) => objectType({
  id: stringType().uuid()
}).parse(input)).handler(createSsrRpc("ba9cbc99ebf39757b9f8fa2665919e234c2d50f5cdf90cc37e1dd9cae8141c6f"));
createServerFn({
  method: "POST"
}).inputValidator((input) => objectType({
  name: stringType().min(2).max(80),
  settings: settingsSchema
}).parse(input)).handler(createSsrRpc("01fbaede1e213e4f08ffc002065bc9df9b0173f5d19369dfff6058900e7a68f0"));
createServerFn({
  method: "GET"
}).handler(createSsrRpc("f1d91b35194014828a6fb1a350bd46069a5108ee3bce5d4e992f2e665acd4ec0"));
createServerFn({
  method: "GET"
}).inputValidator((input) => objectType({
  id: stringType().uuid()
}).parse(input)).handler(createSsrRpc("9009ab728d22da2e44fe7d531b48361a614905bb79f577bd22afe9e27a29c4b3"));
const getPublishedCatalog = createServerFn({
  method: "GET"
}).inputValidator((input) => objectType({
  token: stringType().uuid()
}).parse(input)).handler(createSsrRpc("16a6f59270851bf2c89ae54bfc8708b0370a0dc31f4a70a2a95091936814d8f5"));
const $$splitComponentImporter$1 = () => import("./catalogo._token-B07X9bSW.mjs");
const $$splitErrorComponentImporter$1 = () => import("./catalogo._token-o8k-CwXW.mjs");
const Route$7 = createFileRoute()({
  staticData: {
    sitemap: false
  },
  loader: ({
    params
  }) => getPublishedCatalog({
    data: {
      token: params.token
    }
  }),
  head: ({
    loaderData
  }) => {
    const name = loaderData?.batch.name ?? "Catálogo indisponível";
    const description = loaderData ? `Confira ${loaderData.products.length} produtos no catálogo ${name}.` : "Este catálogo não está disponível.";
    return {
      meta: [{
        title: `${name} | DTFLEXPRO`
      }, {
        name: "description",
        content: description
      }, {
        property: "og:title",
        content: `${name} | DTFLEXPRO`
      }, {
        property: "og:description",
        content: description
      }, {
        property: "og:type",
        content: "website"
      }, {
        name: "twitter:card",
        content: "summary"
      }]
    };
  },
  errorComponent: lazyRouteComponent($$splitErrorComponentImporter$1, "errorComponent"),
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
function oauthApi() {
  return supabase.auth.oauth;
}
const $$splitErrorComponentImporter = () => import("../_._lovable.oauth.consent-BG_pEDyy.mjs");
const $$splitComponentImporter = () => import("../_._lovable.oauth.consent-DXKyEVQe.mjs");
const Route$6 = createFileRoute()({
  staticData: {
    sitemap: false
  },
  ssr: false,
  validateSearch: (search) => ({
    authorization_id: typeof search.authorization_id === "string" ? search.authorization_id : ""
  }),
  beforeLoad: async ({
    search,
    location
  }) => {
    if (!search.authorization_id) throw new Error("Solicitação de conexão inválida.");
    const {
      data
    } = await supabase.auth.getSession();
    if (!data.session) {
      const next = location.pathname + location.searchStr;
      throw redirect({
        to: "/login",
        search: {
          code: "",
          email: "",
          expired: "",
          next
        }
      });
    }
  },
  loader: async () => {
    const authorizationId = new URL(window.location.href).searchParams.get("authorization_id");
    if (!authorizationId) throw new Error("Solicitação de conexão inválida.");
    const {
      data,
      error
    } = await oauthApi().getAuthorizationDetails(authorizationId);
    if (error) throw error;
    if (data && "redirect_url" in data) {
      window.location.href = data.redirect_url;
      return null;
    }
    return data;
  },
  head: () => ({
    meta: [{
      title: "Conectar agente — DTFLEXPRO"
    }, {
      name: "description",
      content: "Autorize um agente a consultar sua conta DTFLEXPRO."
    }, {
      property: "og:title",
      content: "Conectar agente — DTFLEXPRO"
    }, {
      property: "og:description",
      content: "Consentimento protegido para integrações de agentes DTFLEXPRO."
    }, {
      property: "og:type",
      content: "website"
    }, {
      name: "twitter:card",
      content: "summary"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter, "component"),
  errorComponent: lazyRouteComponent($$splitErrorComponentImporter, "errorComponent")
});
const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" }
});
function normalizeCode(raw) {
  return raw.trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
}
const Route$5 = createFileRoute()({
  staticData: { sitemap: false },
  server: {
    handlers: {
      OPTIONS: async () => new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type"
        }
      }),
      POST: async ({ request }) => {
        let body;
        try {
          body = await request.json();
        } catch {
          return json({ ok: false, error: "Requisição inválida" }, 400);
        }
        const email = (body.email ?? "").trim().toLowerCase();
        const code = normalizeCode(body.code ?? "");
        const deviceId = (body.deviceId ?? "").trim().slice(0, 128);
        const forwarded = request.headers.get("x-forwarded-for");
        const ip = forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
        if (!email || code.length < 4 || !deviceId) {
          return json({ ok: false, error: "Informe e-mail e código de ativação." }, 400);
        }
        const { supabaseAdmin: supabaseAdmin2 } = await import("./client.server-BMj2q4-x.mjs");
        const db2 = supabaseAdmin2;
        const since = new Date(Date.now() - 15 * 60 * 1e3).toISOString();
        const { count: failures } = await db2.from("security_logs").select("id", { count: "exact", head: true }).eq("event_type", `desktop_activation_failure:${email}`).eq("ip", ip).gte("created_at", since);
        if ((failures ?? 0) >= 8) return json({ ok: false, error: "Muitas tentativas. Aguarde alguns minutos." }, 429);
        const { data: row } = await supabaseAdmin2.from("user_access").select("id, email, access_code, status, expires_at, plan_code, device_limit").eq("email", email).order("created_at", { ascending: false }).limit(1).maybeSingle();
        if (!row || normalizeCode(row.access_code ?? "") !== code) {
          await db2.from("security_logs").insert({ event_type: `desktop_activation_failure:${email}`, success: false, ip, user_agent: request.headers.get("user-agent") || "desktop" });
          return json({ ok: false, error: "Código de ativação inválido para este e-mail." }, 403);
        }
        if (row.status === "deleted" || row.status === "revoked") {
          return json(
            { ok: false, error: "Acesso bloqueado. Fale com o administrador para renovar." },
            403
          );
        }
        if (row.expires_at && new Date(row.expires_at).getTime() <= Date.now()) {
          return json(
            { ok: false, error: "Plano expirado. Renove para continuar usando o software." },
            403
          );
        }
        const secret = process.env["SESSION_SECRET"];
        if (!secret) return json({ ok: false, error: "Servidor indisponível" }, 500);
        const hashedDevice = createHmac("sha256", secret).update(deviceId).digest("hex");
        let usedDeviceTable = false;
        try {
          const { data: knownDevice, error: knownErr } = await db2.from("access_device_sessions").select("id").eq("access_id", row.id).eq("device_key_hash", hashedDevice).eq("device_type", "desktop").maybeSingle();
          if (!knownErr) {
            usedDeviceTable = true;
            const { count: activeDevices } = await db2.from("access_device_sessions").select("id", { count: "exact", head: true }).eq("access_id", row.id).eq("active", true);
            if (!knownDevice && (activeDevices ?? 0) >= (row.device_limit ?? 1)) {
              return json(
                { ok: false, error: "Este código já está instalado e ativado em outro computador." },
                409
              );
            }
            await db2.from("access_device_sessions").upsert({
              access_id: row.id,
              device_key_hash: hashedDevice,
              device_type: "desktop",
              label: `Windows ${deviceId.slice(-8)}`,
              user_agent: request.headers.get("user-agent") || "desktop",
              last_ip: ip,
              active: true,
              last_seen_at: (/* @__PURE__ */ new Date()).toISOString(),
              revoked_at: null
            }, { onConflict: "access_id,device_key_hash,device_type" });
          }
        } catch {
          usedDeviceTable = false;
        }
        if (!usedDeviceTable) {
          const { data: tokenRow } = await db2.from("user_access").select("active_session_token").eq("id", row.id).maybeSingle();
          const currentToken = tokenRow?.active_session_token ?? null;
          const desktopToken = `desktop:${hashedDevice}`;
          if (currentToken && currentToken.startsWith("desktop:") && currentToken !== desktopToken) {
            return json(
              { ok: false, error: "Este código já está instalado e ativado em outro computador." },
              409
            );
          }
          await db2.from("user_access").update({
            active_session_token: desktopToken,
            active_session_started_at: (/* @__PURE__ */ new Date()).toISOString(),
            active_session_ip: ip,
            active_session_user_agent: request.headers.get("user-agent") || "desktop"
          }).eq("id", row.id);
        }
        const expiresAt = row.expires_at ?? new Date(Date.now() + 30 * 24 * 3600 * 1e3).toISOString();
        const payload = `${email}|${deviceId}|${expiresAt}|${row.plan_code ?? ""}`;
        const signature = createHmac("sha256", secret).update(payload).digest("hex");
        return json({
          ok: true,
          email,
          deviceId,
          expiresAt,
          plan: row.plan_code ?? null,
          signature
        });
      }
    }
  }
});
const FILE = "DTFLEXPRO-Studio-win64.zip";
const Route$4 = createFileRoute()({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () => {
        const { data, error } = await supabaseAdmin.storage.from("downloads").createSignedUrl(FILE, 60 * 60 * 6, { download: FILE });
        if (error || !data?.signedUrl) {
          return new Response("Download indisponível no momento.", { status: 503 });
        }
        return new Response(null, {
          status: 302,
          headers: {
            Location: data.signedUrl,
            "Cache-Control": "no-store",
            "Referrer-Policy": "no-referrer"
          }
        });
      }
    }
  }
});
const db = supabaseAdmin;
const Route$3 = createFileRoute()({
  staticData: { sitemap: false },
  server: {
    handlers: {
      POST: async ({ request }) => {
        const secret = process.env.INFINITEPAY_WEBHOOK_SECRET;
        if (!secret) {
          await log$1("infinitepay_webhook_misconfigured", false, request);
          return new Response("Server misconfigured", { status: 500 });
        }
        const url = new URL(request.url);
        const provided = url.searchParams.get("token") ?? request.headers.get("x-webhook-token") ?? "";
        if (provided !== secret) {
          await log$1("infinitepay_webhook_unauthorized", false, request);
          return new Response("Unauthorized", { status: 401 });
        }
        let payload = {};
        try {
          payload = await request.json();
        } catch {
          return new Response("Invalid payload", { status: 400 });
        }
        const email = String(
          payload.email ?? payload.customer_email ?? payload.customer?.email ?? payload.buyer?.email ?? payload.data?.email ?? payload.data?.customer?.email ?? ""
        ).trim().toLowerCase();
        const status = String(
          payload.status ?? payload.event ?? payload.data?.status ?? payload.type ?? ""
        ).toLowerCase();
        const isPaid = status.includes("paid") || status.includes("aprovad") || status.includes("approved") || status.includes("success") || status.includes("completed");
        let amount = Number(
          payload.amount ?? payload.total ?? payload.value ?? payload.data?.amount ?? payload.data?.total ?? 0
        );
        if (amount > 1e3) amount = amount / 100;
        const transactionId = String(
          payload.transaction_id ?? payload.id ?? payload.nsu ?? payload.order_nsu ?? payload.data?.id ?? `inf-${crypto.randomUUID()}`
        );
        const orderCode = String(payload.order_code ?? payload.order?.code ?? payload.data?.order_code ?? "").trim();
        if (!email || !orderCode || !transactionId || transactionId.startsWith("inf-")) {
          await log$1("infinitepay_webhook_missing_email", false, request);
          return Response.json({ received: true, ignored: "missing_verified_order_identity" });
        }
        if (!isPaid) {
          await log$1("infinitepay_webhook_not_paid", true, request);
          return Response.json({ received: true, ignored: "not_paid", status });
        }
        if (amount >= 4 && amount <= 6) {
          await db.from("payments").upsert(
            { email, stripe_session_id: transactionId, amount, status: "paid" },
            { onConflict: "stripe_session_id" }
          );
          const { data: pendingOrder } = await db.from("halftone_orders").select("id, order_code, payment_status").eq("customer_email", email).eq("order_code", orderCode).eq("payment_status", "pending").order("created_at", { ascending: false }).limit(1).maybeSingle();
          if (pendingOrder) {
            await db.from("halftone_orders").update({
              payment_status: "paid",
              delivery_status: "aguardando_envio",
              paid_at: (/* @__PURE__ */ new Date()).toISOString(),
              infinitepay_transaction_id: transactionId
            }).eq("id", pendingOrder.id);
            await log$1("infinitepay_webhook_halftone_paid", true, request);
            return Response.json({ received: true, kind: "halftone_order", order_code: pendingOrder.order_code });
          }
          await log$1("infinitepay_webhook_halftone_no_order", true, request);
          return Response.json({ received: true, kind: "halftone_order", ignored: "no_pending_order" });
        }
        await log$1("infinitepay_webhook_non_service_payment", true, request);
        return Response.json({ received: true, ignored: "plan_sales_use_stripe" });
      }
    }
  }
});
async function log$1(eventType, success, request) {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
  await db.from("security_logs").insert({ event_type: eventType, success, ip, user_agent: request.headers.get("user-agent") || "unknown" });
}
function toHex(buffer) {
  return Array.from(new Uint8Array(buffer), (b) => b.toString(16).padStart(2, "0")).join("");
}
async function hmacSha1Hex(message, token) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(token), { name: "HMAC", hash: "SHA-1" }, false, ["sign"]);
  return toHex(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(message)));
}
function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
async function verifyKiwifySignature(rawBody, signature, token) {
  const provided = String(signature ?? "").trim().toLowerCase();
  if (!token || !/^[0-9a-f]{40}$/.test(provided)) return false;
  const candidates = [rawBody];
  try {
    const normalized = JSON.stringify(JSON.parse(rawBody));
    if (normalized !== rawBody) candidates.push(normalized);
  } catch {
    return false;
  }
  for (const candidate of candidates) {
    if (safeEqual(await hmacSha1Hex(candidate, token), provided)) return true;
  }
  return false;
}
function kiwifyPlan(input) {
  const frequency = String(input.frequency ?? "").toLowerCase();
  if (/year|annual|anual/.test(frequency)) return "anual";
  if (/month|mensal/.test(frequency)) return "mensal";
  const names = (input.names ?? []).join(" ").toLowerCase();
  if (/anual|annual|yearly|12 meses/.test(names)) return "anual";
  if (/mensal|monthly|30 dias/.test(names)) return "mensal";
  const amount = Number(input.amount ?? 0);
  if (amount >= 100) return "anual";
  if (amount >= 20) return "mensal";
  return null;
}
function kiwifyAccessDays(plan) {
  return plan === "anual" ? PAYMENT_CATALOG.dtflexpro_anual_pix.accessDays : PAYMENT_CATALOG.dtflexpro_mensal_pix.accessDays;
}
function unwrapKiwifyPayload(payload) {
  let current = payload;
  for (let depth = 0; depth < 3; depth += 1) {
    if (current && typeof current === "object" && !current.order_id && !current.webhook_event_type) {
      const inner = current.order ?? current.Order ?? current.data ?? current.payload;
      if (inner && typeof inner === "object") {
        current = inner;
        continue;
      }
    }
    break;
  }
  return current ?? {};
}
const PAID_STATUSES = /* @__PURE__ */ new Set(["paid", "approved", "completed", "complete"]);
function isKiwifyApproved(order) {
  const approvedEvent = order.eventType === "order_approved" || order.eventType === "compra_aprovada";
  if (order.orderStatus) return PAID_STATUSES.has(order.orderStatus) && (approvedEvent || !order.eventType);
  return approvedEvent;
}
function parseKiwifyOrder(rawPayload) {
  const payload = unwrapKiwifyPayload(rawPayload);
  const customer = payload?.Customer ?? payload?.customer ?? {};
  const product = payload?.Product ?? payload?.product ?? {};
  const subscription = payload?.Subscription ?? payload?.subscription ?? {};
  const commissions = payload?.Commissions ?? payload?.commissions ?? {};
  const cents = Number(commissions.charge_amount ?? commissions.product_base_price ?? 0);
  const amount = Number.isFinite(cents) ? cents / 100 : 0;
  return {
    eventType: String(payload?.webhook_event_type ?? rawPayload?.webhook_event_type ?? rawPayload?.event ?? "").trim().toLowerCase(),
    orderId: String(payload?.order_id ?? payload?.order_ref ?? "").trim(),
    orderStatus: String(payload?.order_status ?? "").toLowerCase(),
    email: String(customer.email ?? "").trim().toLowerCase(),
    name: String(customer.full_name ?? customer.first_name ?? "").trim().slice(0, 120),
    phone: customer.mobile ? String(customer.mobile).slice(0, 30) : null,
    amount,
    plan: kiwifyPlan({
      frequency: subscription?.plan?.frequency,
      names: [subscription?.plan?.name, product.product_name, payload?.product_name].filter(Boolean),
      amount
    })
  };
}
function accessCode$1() {
  const bytes = crypto.getRandomValues(new Uint8Array(8));
  return Array.from(bytes, (value) => value.toString(36).toUpperCase()).join("").slice(0, 8);
}
function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}
async function sendWelcomeEmail(opts) {
  const apiKey = process.env["RESEND_API_KEY"];
  if (!apiKey) throw new Error("missing_resend_key");
  const from = process.env["RESEND_FROM_EMAIL"] || "DTFLEXPRO <onboarding@resend.dev>";
  const loginUrl = `${opts.origin}/login?email=${encodeURIComponent(opts.email)}&code=${encodeURIComponent(opts.code)}`;
  const planLabel = opts.plan === "anual" ? "Plano Anual" : "Plano Mensal";
  const firstName = escapeHtml(opts.name.split(" ")[0] || "cliente");
  const until = new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeZone: "America/Sao_Paulo" }).format(new Date(opts.expiresAt));
  const html = `<div style="background:#f4f4f5;padding:32px;font-family:Arial,sans-serif;color:#111"><div style="max-width:560px;margin:0 auto;background:#fff;border-radius:12px;padding:32px;border:1px solid #e4e4e7">
<p style="font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:#e50914;margin:0 0 8px">DTFLEXPRO · ${planLabel}</p>
<h1 style="font-size:26px;margin:0 0 12px">Bem-vindo, ${firstName}!</h1>
<p style="color:#52525b;line-height:1.6">Sua compra foi aprovada e seu acesso já está liberado. Para entrar, use os dados abaixo:</p>
<table style="width:100%;margin:20px 0;border-collapse:collapse"><tr><td style="padding:10px 0;color:#71717a">E-mail de login</td><td style="padding:10px 0;font-weight:700;text-align:right">${escapeHtml(opts.email)}</td></tr>
<tr><td style="padding:10px 0;color:#71717a">Código de acesso</td><td style="padding:10px 0;text-align:right"><span style="font-family:monospace;font-size:22px;letter-spacing:.15em;background:#111;color:#fff;padding:6px 12px;border-radius:6px">${opts.code}</span></td></tr></table>
<a href="${loginUrl}" style="display:inline-block;background:#e50914;color:#fff;text-decoration:none;padding:14px 22px;border-radius:8px;font-weight:700">Entrar na plataforma</a>
<p style="font-size:13px;color:#71717a;margin-top:24px">Acesso válido até ${until}. Guarde este e-mail.</p></div></div>`;
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [opts.email], subject: "Seu acesso DTFLEXPRO está liberado", html })
  });
  if (!response.ok) throw new Error(`Resend ${response.status}: ${(await response.text()).slice(0, 300)}`);
}
async function log(db2, eventType, success, request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("cf-connecting-ip") || "unknown";
  await db2.from("security_logs").insert({ event_type: eventType, success, ip, user_agent: request.headers.get("user-agent") || "unknown" });
}
const Route$2 = createFileRoute()({
  staticData: { sitemap: false },
  server: {
    handlers: {
      POST: async ({ request }) => {
        const token = process.env["KIWIFY_WEBHOOK_TOKEN"];
        if (!token) return new Response("Webhook not configured", { status: 503 });
        const rawBody = await request.text();
        if (rawBody.length > 2e5) return new Response("Payload too large", { status: 413 });
        const signature = new URL(request.url).searchParams.get("signature");
        const { supabaseAdmin: supabaseAdmin2 } = await import("./client.server-BMj2q4-x.mjs");
        const db2 = supabaseAdmin2;
        if (!await verifyKiwifySignature(rawBody, signature, token)) {
          await log(db2, "kiwify_webhook_invalid_signature", false, request);
          return new Response("Invalid signature", { status: 401 });
        }
        const payload = JSON.parse(rawBody);
        const order = parseKiwifyOrder(payload);
        if (!isKiwifyApproved(order)) {
          const clean = (value) => value.toLowerCase().replace(/[^a-z0-9_]/g, "").slice(0, 30) || "none";
          const keys = payload && typeof payload === "object" ? Object.keys(payload).slice(0, 8).map(clean).join(".") : "none";
          await log(db2, `kiwify_webhook_ignored:${clean(order.eventType)}:${clean(order.orderStatus)}:${keys}`.slice(0, 200), true, request);
          return Response.json({ received: true, ignored: order.eventType || "unknown_event" });
        }
        if (!order.orderId || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(order.email) || order.email.length > 254) {
          await log(db2, "kiwify_webhook_missing_identity", false, request);
          return Response.json({ received: true, ignored: "missing_order_or_email" });
        }
        if (!order.plan) {
          await log(db2, "kiwify_webhook_unknown_plan", false, request);
          return Response.json({ received: true, ignored: "not_a_plan" });
        }
        const eventId = `kiwify:${order.orderId}`;
        const { data: prior } = await db2.from("payment_webhook_events").select("status, attempts").eq("event_id", eventId).eq("environment", "live").maybeSingle();
        if (prior?.status === "processed") return Response.json({ received: true, duplicate: true });
        await db2.from("payment_webhook_events").upsert({
          event_id: eventId,
          environment: "live",
          event_type: "kiwify.order_approved",
          status: "processing",
          attempts: Number(prior?.attempts ?? 0) + 1,
          last_error: null,
          updated_at: (/* @__PURE__ */ new Date()).toISOString()
        }, { onConflict: "event_id,environment" });
        try {
          const { data: payment } = await db2.from("payments").select("entitlement_status, email_delivery_status, access_id").eq("stripe_session_id", eventId).maybeSingle();
          let access = null;
          if (payment?.entitlement_status !== "granted") {
            const { data: existing } = await db2.from("user_access").select("id, access_code, expires_at, device_limit, phone").eq("email", order.email).order("created_at", { ascending: false }).limit(1).maybeSingle();
            const code = existing?.access_code || accessCode$1();
            const currentExpiry = existing?.expires_at ? new Date(existing.expires_at).getTime() : 0;
            const expiresAt = new Date(Math.max(Date.now(), currentExpiry) + kiwifyAccessDays(order.plan) * 864e5).toISOString();
            const values = {
              email: order.email,
              access_code: code,
              status: "active",
              expires_at: expiresAt,
              plan_code: order.plan,
              device_limit: existing?.device_limit ?? 1,
              is_trial: false,
              cancel_at_period_end: false,
              phone: existing?.phone || order.phone
            };
            let accessId = existing?.id;
            if (accessId) {
              const { error } = await db2.from("user_access").update(values).eq("id", accessId);
              if (error) throw error;
            } else {
              const { data: inserted, error } = await db2.from("user_access").insert(values).select("id").single();
              if (error) throw error;
              accessId = inserted.id;
            }
            const { error: payError } = await db2.from("payments").upsert({
              email: order.email,
              stripe_session_id: eventId,
              amount: order.amount,
              status: "paid",
              environment: "live",
              payment_kind: "kiwify",
              price_id: `dtflexpro_${order.plan}_kiwify`,
              access_id: accessId,
              entitlement_status: "granted",
              updated_at: (/* @__PURE__ */ new Date()).toISOString()
            }, { onConflict: "stripe_session_id" });
            if (payError) throw payError;
            access = { id: accessId, code, expiresAt };
          }
          if (payment?.email_delivery_status !== "sent") {
            if (!access) {
              const { data: row } = await db2.from("user_access").select("id, access_code, expires_at").eq("id", payment?.access_id).maybeSingle();
              if (row) access = { id: row.id, code: row.access_code, expiresAt: row.expires_at };
            }
            if (access) {
              try {
                await sendWelcomeEmail({ email: order.email, name: order.name, code: access.code, expiresAt: access.expiresAt, plan: order.plan, origin: new URL(request.url).origin });
                await db2.from("payments").update({ email_delivery_status: "sent", email_delivery_error: null }).eq("stripe_session_id", eventId);
              } catch (emailError) {
                console.error("Kiwify welcome email failed", emailError);
                await db2.from("payments").update({ email_delivery_status: "failed", email_delivery_error: String(emailError instanceof Error ? emailError.message : emailError).slice(0, 500) }).eq("stripe_session_id", eventId);
              }
            }
          }
          await db2.from("payment_webhook_events").update({ status: "processed", completed_at: (/* @__PURE__ */ new Date()).toISOString(), updated_at: (/* @__PURE__ */ new Date()).toISOString() }).eq("event_id", eventId).eq("environment", "live");
          await log(db2, "kiwify_webhook_access_granted", true, request);
          return Response.json({ received: true });
        } catch (error) {
          console.error("Kiwify webhook error", error);
          await db2.from("payment_webhook_events").update({ status: "failed", last_error: String(error instanceof Error ? error.message : error).slice(0, 500), updated_at: (/* @__PURE__ */ new Date()).toISOString() }).eq("event_id", eventId).eq("environment", "live");
          return new Response("Processing error", { status: 500 });
        }
      }
    }
  }
});
function planCodeFromPrice(priceId) {
  return priceId === "dtflexpro_anual" ? "anual" : "mensal";
}
function accessCode() {
  const bytes = crypto.getRandomValues(new Uint8Array(8));
  return Array.from(bytes, (value) => value.toString(36).toUpperCase()).join("").slice(0, 8);
}
function period(subscription) {
  const item = subscription?.items?.data?.[0];
  const start = item?.current_period_start ?? subscription?.current_period_start;
  const end = item?.current_period_end ?? subscription?.current_period_end;
  return {
    start: start ? new Date(start * 1e3).toISOString() : null,
    end: end ? new Date(end * 1e3).toISOString() : null
  };
}
function priceDetails(subscription) {
  const price = subscription?.items?.data?.[0]?.price;
  return {
    priceId: price?.lookup_key || price?.metadata?.lovable_external_id || price?.id || "unknown",
    productId: typeof price?.product === "string" ? price.product : price?.product?.id || "unknown"
  };
}
async function sendAccessEmail(email, code, expiresAt, planCode, origin) {
  const apiKey = process.env["RESEND_API_KEY"];
  if (!apiKey) return;
  const accessUrl = `${origin}/login?email=${encodeURIComponent(email)}&code=${encodeURIComponent(code)}`;
  const plan = planCode === "anual" ? "Plano Anual" : "Plano Mensal";
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "DTFLEXPRO <onboarding@resend.dev>",
      to: [email],
      subject: "Seu acesso DTFLEXPRO está liberado",
      html: `<div style="background:#fff;padding:32px;font-family:Arial,sans-serif;color:#111827"><div style="max-width:560px;margin:0 auto;border:1px solid #e5e7eb;border-radius:12px;padding:32px"><p style="font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:#6b7280">DTFLEXPRO · ${plan}</p><h1 style="font-size:26px">Pagamento confirmado</h1><p style="color:#4b5563;line-height:1.7">Seu plano foi ativado automaticamente. Use o código abaixo com o e-mail da compra.</p><div style="margin:24px 0;padding:20px;border-radius:10px;background:#111827;color:#f9fafb;text-align:center;font-family:monospace;font-size:30px;letter-spacing:.18em">${code}</div><a href="${accessUrl}" style="display:inline-block;background:#f2c94c;color:#111827;text-decoration:none;padding:14px 20px;border-radius:8px;font-weight:700">Acessar plataforma</a><p style="font-size:13px;color:#6b7280;margin-top:24px">Acesso vigente até ${new Intl.DateTimeFormat("pt-BR", { dateStyle: "short" }).format(new Date(expiresAt))}.</p></div></div>`
    })
  });
  if (!response.ok) throw new Error(`Access email failed with status ${response.status}`);
}
async function processEvent(request, env) {
  const { verifyWebhook, createStripeClient } = await import("./stripe.server-Bvyq6DCq.mjs");
  const { supabaseAdmin: supabaseAdmin2 } = await import("./client.server-BMj2q4-x.mjs");
  const db2 = supabaseAdmin2;
  const event = await verifyWebhook(request, env);
  const { data: priorEvent } = await db2.from("payment_webhook_events").select("status, attempts").eq("event_id", event.id).eq("environment", env).maybeSingle();
  if (priorEvent?.status === "processed") return;
  const { error: eventError } = await db2.from("payment_webhook_events").upsert({
    event_id: event.id,
    environment: env,
    event_type: event.type,
    status: "processing",
    attempts: Number(priorEvent?.attempts ?? 0) + 1,
    last_error: null,
    updated_at: (/* @__PURE__ */ new Date()).toISOString()
  }, { onConflict: "event_id,environment" });
  if (eventError) throw eventError;
  const markProcessed = async () => {
    await db2.from("payment_webhook_events").update({
      status: "processed",
      completed_at: (/* @__PURE__ */ new Date()).toISOString(),
      updated_at: (/* @__PURE__ */ new Date()).toISOString(),
      last_error: null
    }).eq("event_id", event.id).eq("environment", env);
  };
  const recordPayment = async (session, status, failureReason) => {
    const email = String(session?.metadata?.accessEmail ?? session?.customer_details?.email ?? session?.customer_email ?? "").trim().toLowerCase();
    await db2.from("payments").upsert({
      email: email || `customer:${session?.customer ?? "unknown"}`,
      stripe_session_id: String(session.id),
      amount: Number(session.amount_total ?? 0) / 100,
      status,
      environment: env,
      payment_kind: session?.metadata?.paymentKind ?? null,
      price_id: session?.metadata?.planCode ? `dtflexpro_${session.metadata.planCode}${session?.metadata?.paymentKind === "pix" ? "_pix" : ""}` : null,
      failure_reason: failureReason ?? null,
      status_token_hash: session?.metadata?.statusTokenHash ?? null,
      updated_at: (/* @__PURE__ */ new Date()).toISOString()
    }, { onConflict: "stripe_session_id" });
  };
  const syncSubscription = async (subscription) => {
    const email = String(subscription?.metadata?.accessEmail ?? "").trim().toLowerCase();
    const { priceId, productId } = priceDetails(subscription);
    const dates = period(subscription);
    const { data: access } = email ? await db2.from("user_access").select("id, manual_expiry_override").eq("email", email).order("created_at", { ascending: false }).limit(1).maybeSingle() : { data: null };
    const { data: stored } = await db2.from("access_subscriptions").select("scheduled_price_id, price_id").eq("stripe_subscription_id", subscription.id).eq("environment", env).maybeSingle();
    const scheduledApplied = stored?.scheduled_price_id && stored.scheduled_price_id === priceId;
    await db2.from("access_subscriptions").upsert({
      access_id: access?.id ?? null,
      email: email || `customer:${subscription.customer}`,
      stripe_subscription_id: subscription.id,
      stripe_customer_id: String(subscription.customer),
      product_id: productId,
      price_id: priceId,
      status: subscription.status,
      current_period_start: dates.start,
      current_period_end: dates.end,
      cancel_at_period_end: Boolean(subscription.cancel_at_period_end),
      scheduled_price_id: subscription.status === "canceled" || subscription.cancel_at_period_end ? null : scheduledApplied ? null : stored?.scheduled_price_id ?? null,
      environment: env,
      updated_at: (/* @__PURE__ */ new Date()).toISOString()
    }, { onConflict: "stripe_subscription_id,environment" });
    if (access?.id) {
      await db2.from("user_access").update({
        payment_customer_id: String(subscription.customer),
        payment_subscription_id: subscription.id,
        cancel_at_period_end: Boolean(subscription.cancel_at_period_end),
        plan_code: planCodeFromPrice(priceId)
      }).eq("id", access.id);
    }
  };
  const activate = async (subscription, fallbackEmail) => {
    const { priceId } = priceDetails(subscription);
    const planCode = planCodeFromPrice(priceId);
    const dates = period(subscription);
    const email = String(subscription?.metadata?.accessEmail ?? fallbackEmail ?? "").trim().toLowerCase();
    if (!email || !dates.end) throw new Error("Subscription is missing access email or period end");
    const { data: existing } = await db2.from("user_access").select("id, access_code, device_limit, manual_expiry_override, expires_at").eq("email", email).order("created_at", { ascending: false }).limit(1).maybeSingle();
    const code = existing?.access_code || accessCode();
    let accessId = existing?.id;
    if (existing?.id) {
      await db2.from("user_access").update({
        access_code: code,
        status: "active",
        expires_at: existing.manual_expiry_override && existing.expires_at && new Date(existing.expires_at).getTime() > new Date(dates.end).getTime() ? existing.expires_at : dates.end,
        payment_synced_expires_at: dates.end,
        plan_code: planCode,
        device_limit: existing.device_limit ?? 1,
        is_trial: false,
        payment_customer_id: String(subscription.customer),
        payment_subscription_id: subscription.id,
        cancel_at_period_end: Boolean(subscription.cancel_at_period_end)
      }).eq("id", existing.id);
    } else {
      const { data: inserted, error } = await db2.from("user_access").insert({
        email,
        access_code: code,
        status: "active",
        expires_at: dates.end,
        payment_synced_expires_at: dates.end,
        plan_code: planCode,
        device_limit: 1,
        is_trial: false,
        payment_customer_id: String(subscription.customer),
        payment_subscription_id: subscription.id,
        cancel_at_period_end: Boolean(subscription.cancel_at_period_end)
      }).select("id").single();
      if (error) throw error;
      accessId = inserted.id;
    }
    await syncSubscription(subscription);
    if (accessId) {
      await db2.from("access_subscriptions").update({ access_id: accessId, email }).eq("stripe_subscription_id", subscription.id).eq("environment", env);
    }
    return { email, code, expiresAt: dates.end, planCode, accessId };
  };
  const activatePix = async (session) => {
    const email = String(session?.metadata?.accessEmail ?? session?.customer_details?.email ?? session?.customer_email ?? "").trim().toLowerCase();
    const planCode = session?.metadata?.planCode === "anual" ? "anual" : "mensal";
    const accessDays = planCode === "anual" ? 365 : 30;
    if (!email) throw new Error("PIX payment is missing access email");
    const { data: existing } = await db2.from("user_access").select("id, access_code, expires_at, device_limit").eq("email", email).order("created_at", { ascending: false }).limit(1).maybeSingle();
    const code = existing?.access_code || accessCode();
    const currentExpiry = existing?.expires_at ? new Date(existing.expires_at).getTime() : 0;
    const startsAt = Math.max(Date.now(), currentExpiry);
    const expiresAt = new Date(startsAt + accessDays * 24 * 60 * 60 * 1e3).toISOString();
    const accessValues = {
      email,
      access_code: code,
      status: "active",
      expires_at: expiresAt,
      plan_code: planCode,
      device_limit: existing?.device_limit ?? 1,
      is_trial: false,
      cancel_at_period_end: false
    };
    if (existing?.id) {
      await db2.from("user_access").update(accessValues).eq("id", existing.id);
    } else {
      const { error } = await db2.from("user_access").insert(accessValues);
      if (error) throw error;
    }
    return { email, code, expiresAt, planCode, accessId: existing?.id };
  };
  const stripe = createStripeClient(env);
  const object = event.data.object;
  try {
    if (event.type === "customer.subscription.created" || event.type === "customer.subscription.updated") {
      await syncSubscription(object);
    } else if (event.type === "customer.subscription.deleted") {
      await syncSubscription(object);
      const dates = period(object);
      await db2.from("user_access").update({
        status: dates.end && new Date(dates.end).getTime() > Date.now() ? "active" : "expired",
        expires_at: dates.end ?? (/* @__PURE__ */ new Date()).toISOString(),
        payment_synced_expires_at: dates.end,
        cancel_at_period_end: true
      }).eq("payment_subscription_id", object.id);
    } else if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
      if (object.payment_status === "unpaid" && event.type === "checkout.session.completed") {
        await recordPayment(object, "pending");
      } else {
        const { data: recorded } = await db2.from("payments").select("entitlement_status, email_delivery_status").eq("stripe_session_id", String(object.id)).maybeSingle();
        let access;
        if (recorded?.entitlement_status !== "granted") {
          await recordPayment(object, "pending");
          if (object.metadata?.paymentKind === "pix") {
            access = await activatePix(object);
          } else if (typeof object.subscription === "string") {
            const subscription = await stripe.subscriptions.retrieve(object.subscription, { expand: ["items.data.price"] });
            access = await activate(subscription, object.customer_details?.email ?? object.customer_email);
          }
          await db2.from("payments").update({ entitlement_status: "granted", access_id: access?.accessId ?? null }).eq("stripe_session_id", String(object.id));
        }
        await recordPayment(object, "paid");
        if (access && recorded?.email_delivery_status !== "sent") {
          try {
            await sendAccessEmail(access.email, access.code, access.expiresAt, access.planCode, new URL(request.url).origin);
            await db2.from("payments").update({ email_delivery_status: "sent", email_delivery_error: null }).eq("stripe_session_id", String(object.id));
          } catch (emailError) {
            await db2.from("payments").update({ email_delivery_status: "failed", email_delivery_error: emailError instanceof Error ? emailError.message : String(emailError) }).eq("stripe_session_id", String(object.id));
          }
        }
      }
    } else if (event.type === "checkout.session.async_payment_failed") {
      await recordPayment(object, "failed", "async_payment_failed");
    } else if (event.type === "checkout.session.expired") {
      await recordPayment(object, "expired", "checkout_expired");
    } else if (event.type === "invoice.paid") {
      const subscriptionId = typeof object.subscription === "string" ? object.subscription : object.parent?.subscription_details?.subscription;
      if (subscriptionId) {
        const subscription = await stripe.subscriptions.retrieve(subscriptionId, { expand: ["items.data.price"] });
        const access = await activate(subscription, object.customer_email);
        try {
          await sendAccessEmail(access.email, access.code, access.expiresAt, access.planCode, new URL(request.url).origin);
        } catch (emailError) {
          console.error("Renewal access email failed", emailError);
        }
      }
    } else if (event.type === "invoice.payment_failed") {
      const subscriptionId = typeof object.subscription === "string" ? object.subscription : object.parent?.subscription_details?.subscription;
      if (subscriptionId) {
        await db2.from("access_subscriptions").update({ status: "past_due" }).eq("stripe_subscription_id", subscriptionId).eq("environment", env);
      }
    } else if (event.type === "charge.refunded" || event.type === "charge.dispute.created") {
      const paymentIntent = typeof object.payment_intent === "string" ? object.payment_intent : object.payment_intent?.id;
      if (paymentIntent) {
        const sessions = await stripe.checkout.sessions.list({ payment_intent: paymentIntent, limit: 1 });
        const session = sessions.data[0];
        if (session) {
          await recordPayment(session, "failed", event.type === "charge.refunded" ? "refunded" : "disputed");
          const { data: payment } = await db2.from("payments").select("access_id").eq("stripe_session_id", session.id).maybeSingle();
          if (payment?.access_id) {
            await db2.from("user_access").update({
              status: "revoked",
              active_session_token: null,
              active_session_started_at: null
            }).eq("id", payment.access_id);
            await db2.from("access_device_sessions").update({ active: false, revoked_at: (/* @__PURE__ */ new Date()).toISOString() }).eq("access_id", payment.access_id);
          }
        }
      }
    }
    await markProcessed();
  } catch (error) {
    await db2.from("payment_webhook_events").update({
      status: "failed",
      last_error: error instanceof Error ? error.message : String(error),
      updated_at: (/* @__PURE__ */ new Date()).toISOString()
    }).eq("event_id", event.id).eq("environment", env);
    throw error;
  }
}
const Route$1 = createFileRoute()({
  staticData: { sitemap: false },
  server: {
    handlers: {
      POST: async ({ request }) => {
        const rawEnv = new URL(request.url).searchParams.get("env");
        if (rawEnv !== "sandbox" && rawEnv !== "live") return Response.json({ received: true, ignored: "invalid env" });
        try {
          await processEvent(request, rawEnv);
          return Response.json({ received: true });
        } catch (error) {
          console.error("Payment webhook error", error);
          return new Response("Webhook error", { status: 400 });
        }
      }
    }
  }
});
const MAX_RETRIES = 5;
const DEFAULT_BATCH_SIZE = 10;
const DEFAULT_SEND_DELAY_MS = 200;
const DEFAULT_AUTH_TTL_MINUTES = 15;
const DEFAULT_TRANSACTIONAL_TTL_MINUTES = 60;
function isRateLimited(error) {
  if (error && typeof error === "object" && "status" in error) {
    return error.status === 429;
  }
  return error instanceof Error && error.message.includes("429");
}
function isForbidden(error) {
  if (error && typeof error === "object" && "status" in error) {
    return error.status === 403;
  }
  return error instanceof Error && error.message.includes("403");
}
function getRetryAfterSeconds(error) {
  if (error && typeof error === "object" && "retryAfterSeconds" in error) {
    return error.retryAfterSeconds ?? 60;
  }
  return 60;
}
async function moveToDlq(supabase2, queue, msg, reason) {
  const payload = msg.message;
  await supabase2.from("email_send_log").insert({
    message_id: payload.message_id,
    template_name: payload.label || queue,
    recipient_email: payload.to,
    status: "dlq",
    error_message: reason
  });
  const { error } = await supabase2.rpc("move_to_dlq", {
    source_queue: queue,
    dlq_name: `${queue}_dlq`,
    message_id: msg.msg_id,
    payload
  });
  if (error) {
    console.error("Failed to move message to DLQ", { queue, msg_id: msg.msg_id, reason, error });
  }
}
const Route = createFileRoute()({
  staticData: { sitemap: false },
  server: {
    handlers: {
      POST: async ({ request }) => {
        const apiKey = process.env.LOVABLE_API_KEY;
        const supabaseUrl = "https://ifollbyypwxnkddepxae.supabase.co";
        const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
        if (!apiKey || !supabaseUrl || !supabaseServiceKey) {
          console.error("Missing required environment variables");
          return Response.json(
            { error: "Server configuration error" },
            { status: 500 }
          );
        }
        const authHeader = request.headers.get("Authorization");
        if (!authHeader?.startsWith("Bearer ")) {
          return Response.json({ error: "Unauthorized" }, { status: 401 });
        }
        const token = authHeader.slice("Bearer ".length).trim();
        if (token !== supabaseServiceKey) {
          return Response.json({ error: "Forbidden" }, { status: 403 });
        }
        const supabase2 = createClient(supabaseUrl, supabaseServiceKey);
        const { data: state } = await supabase2.from("email_send_state").select("retry_after_until, batch_size, send_delay_ms, auth_email_ttl_minutes, transactional_email_ttl_minutes").single();
        if (state?.retry_after_until && new Date(state.retry_after_until) > /* @__PURE__ */ new Date()) {
          return Response.json({ skipped: true, reason: "rate_limited" });
        }
        const batchSize = state?.batch_size ?? DEFAULT_BATCH_SIZE;
        const sendDelayMs = state?.send_delay_ms ?? DEFAULT_SEND_DELAY_MS;
        const ttlMinutes = {
          auth_emails: state?.auth_email_ttl_minutes ?? DEFAULT_AUTH_TTL_MINUTES,
          transactional_emails: state?.transactional_email_ttl_minutes ?? DEFAULT_TRANSACTIONAL_TTL_MINUTES
        };
        let totalProcessed = 0;
        for (const queue of ["auth_emails", "transactional_emails"]) {
          const { data: messages, error: readError } = await supabase2.rpc("read_email_batch", {
            queue_name: queue,
            batch_size: batchSize,
            vt: 30
          });
          if (readError) {
            console.error("Failed to read email batch", { queue, error: readError });
            continue;
          }
          if (!messages?.length) continue;
          const messageIds = Array.from(
            new Set(
              messages.map(
                (msg) => msg?.message?.message_id && typeof msg.message.message_id === "string" ? msg.message.message_id : null
              ).filter((id) => Boolean(id))
            )
          );
          const failedAttemptsByMessageId = /* @__PURE__ */ new Map();
          if (messageIds.length > 0) {
            const { data: failedRows, error: failedRowsError } = await supabase2.from("email_send_log").select("message_id").in("message_id", messageIds).eq("status", "failed");
            if (failedRowsError) {
              console.error("Failed to load failed-attempt counters", {
                queue,
                error: failedRowsError
              });
            } else {
              for (const row of failedRows ?? []) {
                const messageId = row?.message_id;
                if (typeof messageId !== "string" || !messageId) continue;
                failedAttemptsByMessageId.set(
                  messageId,
                  (failedAttemptsByMessageId.get(messageId) ?? 0) + 1
                );
              }
            }
          }
          for (let i = 0; i < messages.length; i++) {
            const msg = messages[i];
            const payload = msg.message;
            const failedAttempts = payload?.message_id && typeof payload.message_id === "string" ? failedAttemptsByMessageId.get(payload.message_id) ?? 0 : msg.read_ct ?? 0;
            const queuedAt = payload.queued_at ?? msg.enqueued_at;
            if (queuedAt) {
              const ageMs = Date.now() - new Date(queuedAt).getTime();
              const maxAgeMs = ttlMinutes[queue] * 60 * 1e3;
              if (ageMs > maxAgeMs) {
                console.warn("Email expired (TTL exceeded)", {
                  queue,
                  msg_id: msg.msg_id,
                  queued_at: queuedAt,
                  ttl_minutes: ttlMinutes[queue]
                });
                await moveToDlq(supabase2, queue, msg, `TTL exceeded (${ttlMinutes[queue]} minutes)`);
                continue;
              }
            }
            if (failedAttempts >= MAX_RETRIES) {
              await moveToDlq(supabase2, queue, msg, `Max retries (${MAX_RETRIES}) exceeded (attempted ${failedAttempts} times)`);
              continue;
            }
            if (payload.message_id) {
              const { data: alreadySent } = await supabase2.from("email_send_log").select("id").eq("message_id", payload.message_id).eq("status", "sent").maybeSingle();
              if (alreadySent) {
                console.warn("Skipping duplicate send (already sent)", {
                  queue,
                  msg_id: msg.msg_id,
                  message_id: payload.message_id
                });
                const { error: dupDelError } = await supabase2.rpc("delete_email", {
                  queue_name: queue,
                  message_id: msg.msg_id
                });
                if (dupDelError) {
                  console.error("Failed to delete duplicate message from queue", { queue, msg_id: msg.msg_id, error: dupDelError });
                }
                continue;
              }
            }
            try {
              await sendLovableEmail(
                {
                  run_id: payload.run_id,
                  to: payload.to,
                  from: payload.from,
                  sender_domain: payload.sender_domain,
                  subject: payload.subject,
                  html: payload.html,
                  text: payload.text,
                  purpose: payload.purpose,
                  label: payload.label,
                  idempotency_key: payload.idempotency_key,
                  unsubscribe_token: payload.unsubscribe_token,
                  message_id: payload.message_id
                },
                { apiKey, sendUrl: process.env.LOVABLE_SEND_URL }
              );
              await supabase2.from("email_send_log").insert({
                message_id: payload.message_id,
                template_name: payload.label || queue,
                recipient_email: payload.to,
                status: "sent"
              });
              const { error: delError } = await supabase2.rpc("delete_email", {
                queue_name: queue,
                message_id: msg.msg_id
              });
              if (delError) {
                console.error("Failed to delete sent message from queue", { queue, msg_id: msg.msg_id, error: delError });
              }
              totalProcessed++;
            } catch (error) {
              const errorMsg = error instanceof Error ? error.message : String(error);
              console.error("Email send failed", {
                queue,
                msg_id: msg.msg_id,
                read_ct: msg.read_ct,
                failed_attempts: failedAttempts,
                error: errorMsg
              });
              if (isRateLimited(error)) {
                await supabase2.from("email_send_log").insert({
                  message_id: payload.message_id,
                  template_name: payload.label || queue,
                  recipient_email: payload.to,
                  status: "failed",
                  error_message: errorMsg.slice(0, 1e3)
                });
                const retryAfterSecs = getRetryAfterSeconds(error);
                await supabase2.from("email_send_state").update({
                  retry_after_until: new Date(
                    Date.now() + retryAfterSecs * 1e3
                  ).toISOString(),
                  updated_at: (/* @__PURE__ */ new Date()).toISOString()
                }).eq("id", 1);
                return Response.json({ processed: totalProcessed, stopped: "rate_limited" });
              }
              if (isForbidden(error)) {
                await moveToDlq(supabase2, queue, msg, "Emails disabled for this project");
                return Response.json({ processed: totalProcessed, stopped: "emails_disabled" });
              }
              await supabase2.from("email_send_log").insert({
                message_id: payload.message_id,
                template_name: payload.label || queue,
                recipient_email: payload.to,
                status: "failed",
                error_message: errorMsg.slice(0, 1e3)
              });
              if (payload?.message_id && typeof payload.message_id === "string") {
                failedAttemptsByMessageId.set(payload.message_id, failedAttempts + 1);
              }
            }
            if (i < messages.length - 1) {
              await new Promise((r) => setTimeout(r, sendDelayMs));
            }
          }
        }
        return Response.json({ processed: totalProcessed });
      }
    }
  }
});
const IndexRoute = Route$s.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$t
});
const SlugRoute = Route$r.update({
  id: "/$slug",
  path: "/$slug",
  getParentRoute: () => Route$t
});
const AdminRoute = Route$q.update({
  id: "/admin",
  path: "/admin",
  getParentRoute: () => Route$t
});
const AfiliadoRoute = Route$p.update({
  id: "/afiliado",
  path: "/afiliado",
  getParentRoute: () => Route$t
});
const AppRoute = Route$o.update({
  id: "/app",
  path: "/app",
  getParentRoute: () => Route$t
});
const ConfirmarCompraRoute = Route$n.update({
  id: "/confirmar-compra",
  path: "/confirmar-compra",
  getParentRoute: () => Route$t
});
const Galeria3dRoute = Route$m.update({
  id: "/galeria-3d",
  path: "/galeria-3d",
  getParentRoute: () => Route$t
});
const InspetorDtfRoute = Route$l.update({
  id: "/inspetor-dtf",
  path: "/inspetor-dtf",
  getParentRoute: () => Route$t
});
const LoginRoute = Route$k.update({
  id: "/login",
  path: "/login",
  getParentRoute: () => Route$t
});
const McpRoute = Route$j.update({
  id: "/mcp",
  path: "/mcp",
  getParentRoute: () => Route$t
});
const PagamentoRoute = Route$i.update({
  id: "/pagamento",
  path: "/pagamento",
  getParentRoute: () => Route$t
});
const PagamentoRetornoRoute = Route$h.update({
  id: "/pagamento-retorno",
  path: "/pagamento-retorno",
  getParentRoute: () => Route$t
});
const PedidoRoute = Route$g.update({
  id: "/pedido",
  path: "/pedido",
  getParentRoute: () => Route$t
});
const SitemapDotxmlRoute = Route$f.update({
  id: "/sitemap.xml",
  path: "/sitemap.xml",
  getParentRoute: () => Route$t
});
const SobreHalftoneRoute = Route$e.update({
  id: "/sobre-halftone",
  path: "/sobre-halftone",
  getParentRoute: () => Route$t
});
const ValidateAccessCodeRoute = Route$d.update({
  id: "/validate-access-code",
  path: "/validate-access-code",
  getParentRoute: () => Route$t
});
const VerifyAdminRoute = Route$c.update({
  id: "/verify-admin",
  path: "/verify-admin",
  getParentRoute: () => Route$t
});
const Char91DotwellKnownChar93OauthProtectedResourceRoute = Route$b.update({
  id: "/.well-known/oauth-protected-resource",
  path: "/.well-known/oauth-protected-resource",
  getParentRoute: () => Route$t
});
const ApiDriveFileRoute = Route$a.update({
  id: "/api/drive-file",
  path: "/api/drive-file",
  getParentRoute: () => Route$t
});
const ApiGalleryDriveCallbackRoute = Route$9.update({
  id: "/api/gallery-drive-callback",
  path: "/api/gallery-drive-callback",
  getParentRoute: () => Route$t
});
const ApiGalleryMediaRoute = Route$8.update({
  id: "/api/gallery-media",
  path: "/api/gallery-media",
  getParentRoute: () => Route$t
});
const CatalogoTokenRoute = Route$7.update({
  id: "/catalogo/$token",
  path: "/catalogo/$token",
  getParentRoute: () => Route$t
});
const DotlovableOauthConsentRoute = Route$6.update({
  id: "/.lovable/oauth/consent",
  path: "/.lovable/oauth/consent",
  getParentRoute: () => Route$t
});
const ApiPublicDesktopActivateRoute = Route$5.update({
  id: "/api/public/desktop-activate",
  path: "/api/public/desktop-activate",
  getParentRoute: () => Route$t
});
const ApiPublicDownloadWindowsRoute = Route$4.update({
  id: "/api/public/download-windows",
  path: "/api/public/download-windows",
  getParentRoute: () => Route$t
});
const ApiPublicInfinitepayWebhookRoute = Route$3.update({
  id: "/api/public/infinitepay-webhook",
  path: "/api/public/infinitepay-webhook",
  getParentRoute: () => Route$t
});
const ApiPublicKiwifyWebhookRoute = Route$2.update({
  id: "/api/public/kiwify-webhook",
  path: "/api/public/kiwify-webhook",
  getParentRoute: () => Route$t
});
const ApiPublicPaymentsWebhookRoute = Route$1.update({
  id: "/api/public/payments/webhook",
  path: "/api/public/payments/webhook",
  getParentRoute: () => Route$t
});
const LovableEmailQueueProcessRoute = Route.update({
  id: "/lovable/email/queue/process",
  path: "/lovable/email/queue/process",
  getParentRoute: () => Route$t
});
const rootRouteChildren = {
  IndexRoute,
  SlugRoute,
  AdminRoute,
  AfiliadoRoute,
  AppRoute,
  ConfirmarCompraRoute,
  Galeria3dRoute,
  InspetorDtfRoute,
  LoginRoute,
  McpRoute,
  PagamentoRoute,
  PagamentoRetornoRoute,
  PedidoRoute,
  SitemapDotxmlRoute,
  SobreHalftoneRoute,
  ValidateAccessCodeRoute,
  VerifyAdminRoute,
  Char91DotwellKnownChar93OauthProtectedResourceRoute,
  ApiDriveFileRoute,
  ApiGalleryDriveCallbackRoute,
  ApiGalleryMediaRoute,
  CatalogoTokenRoute,
  DotlovableOauthConsentRoute,
  ApiPublicDesktopActivateRoute,
  ApiPublicDownloadWindowsRoute,
  ApiPublicInfinitepayWebhookRoute,
  ApiPublicKiwifyWebhookRoute,
  ApiPublicPaymentsWebhookRoute,
  LovableEmailQueueProcessRoute
};
const routeTree = Route$t._addFileChildren(rootRouteChildren)._addFileTypes();
function DefaultErrorComponent({ error, reset }) {
  const router2 = useRouter();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "svg",
      {
        xmlns: "http://www.w3.org/2000/svg",
        className: "h-8 w-8 text-destructive",
        fill: "none",
        viewBox: "0 0 24 24",
        stroke: "currentColor",
        strokeWidth: 2,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            strokeLinecap: "round",
            strokeLinejoin: "round",
            d: "M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
          }
        )
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold tracking-tight text-foreground", children: "Something went wrong" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "An unexpected error occurred. Please try again." }),
    false,
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex items-center justify-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => {
            router2.invalidate();
            reset();
          },
          className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
          children: "Try again"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: "/",
          className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
          children: "Go home"
        }
      )
    ] })
  ] }) });
}
const getRouter = () => {
  const router2 = createRouter({
    routeTree,
    context: {},
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
    defaultErrorComponent: DefaultErrorComponent
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  Route$7 as $,
  updateDeviceLimit as A,
  Button as B,
  Card as C,
  resetActiveSession as D,
  sendDeviceWarning as E,
  regenerateAccessCode as F,
  revokeAccess as G,
  getAdminDashboardData as H,
  Input as I,
  loginAffiliate as J,
  signupAffiliate as K,
  Label as L,
  submitAffiliateSale as M,
  updateAffiliateProfile as N,
  logoutAffiliate as O,
  getAffiliateDashboard as P,
  pingAccessSession as Q,
  Route$r as R,
  logoutAccessSession as S,
  Table as T,
  getAccessSession as U,
  Route$n as V,
  Route$k as W,
  releaseOwnDeviceSession as X,
  validateAccessCode as Y,
  Route$i as Z,
  Route$h as _,
  featureItems as a,
  Route$6 as a0,
  oauthApi as a1,
  router as a2,
  proofBadge as b,
  cn as c,
  createSsrRpc as d,
  TableHeader as e,
  faqItems as f,
  TableRow as g,
  TableHead as h,
  TableBody as i,
  TableCell as j,
  getAdminSession as k,
  logoutAdminSession as l,
  deleteAccess as m,
  activateTrialAsPaid as n,
  getAffiliateAdminData as o,
  pricingOptions as p,
  activateAffiliateSale as q,
  registerTrialAccess as r,
  steps as s,
  testimonialItems as t,
  markAffiliateSalePaid as u,
  verifyAdminPassword as v,
  deleteAffiliateSale as w,
  generateManualAccessCode as x,
  setAccessExpiry as y,
  registerProvisionalAccess as z
};
