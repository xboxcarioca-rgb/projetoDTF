import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { createFileRoute, redirect, ClientOnly } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import {
  LogOut,
  Calculator,
  Scissors,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Shirt,
  LayoutGrid,
  Library,
  BriefcaseBusiness,
  Images,
  Lock,
  CreditCard,
  Film,
  Sparkles,
  MapPin,
} from "lucide-react";
import { toast } from "sonner";
import { getAccessSession, pingAccessSession, logoutAccessSession } from "@/lib/access.functions";
import { DTFCalculatorDialog } from "@/components/DTFCalculatorDialog";
import { Button } from "@/components/ui/button";

const ShirtStudioCanvas = lazy(() => import("@/components/landing/shirt-studio/ShirtStudioCanvas"));
const DTFGangSheetStudio = lazy(() => import("@/components/DTFGangSheetStudio"));
const ArtLibrary = lazy(() => import("@/components/ArtLibrary"));
const DTFBusinessManager = lazy(() => import("@/components/DTFBusinessManager"));
const BatchCatalogStudio = lazy(() => import("@/components/BatchCatalogStudio"));
const AnimatedShirtStudio = lazy(() => import("@/components/animated-shirt/AnimatedShirtStudio"));
const SmartCutoutStudio = lazy(() => import("@/components/SmartCutoutStudio").then((m) => ({ default: m.SmartCutoutStudio })));
import { AmigosParceiros } from "@/components/AmigosParceiros";
import { DtfArtInspector } from "@/components/DtfArtInspector";
const SmartGalleryStudio = lazy(() =>
  import("@/components/coverflow/SmartGalleryStudio").then((m) => ({ default: m.SmartGalleryStudio })),
);
const SubscriptionManager = lazy(() => import("@/components/SubscriptionManager").then((module) => ({ default: module.SubscriptionManager })));

function AppError() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 text-center">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Acesso indisponível</h1>
        <p className="mt-2 text-muted-foreground">
          Recarregue a página para abrir a ferramenta novamente.
        </p>
      </div>
    </div>
  );
}

export const Route = createFileRoute("/app")({
  beforeLoad: async () => {
    const session = await getAccessSession();
    if (!session.authenticated) {
      throw redirect({ to: "/login", search: { code: "", email: "", expired: "", next: "/app" } });
    }
  },
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { title: "DTFLEXPRO Halftone Engine" },
      {
        name: "description",
        content:
          "Ferramenta profissional DTFLEXPRO Halftone Engine para retículas DTF — Rosette CMYK e Round Clean.",
      },
      { property: "og:title", content: "DTFLEXPRO | Biblioteca e Halftone" },
      {
        property: "og:description",
        content: "Biblioteca de artes e ferramentas profissionais DTFLEXPRO para impressão DTF.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  errorComponent: () => <AppError />,
  notFoundComponent: () => <AppError />,
  component: AppPage,
});

function formatExpiry(iso: string | null): {
  label: string;
  tone: "ok" | "warn" | "danger";
  daysLeft: number | null;
} {
  if (!iso) return { label: "Acesso vitalício", tone: "ok", daysLeft: null };
  const ms = new Date(iso).getTime() - Date.now();
  if (ms <= 0) return { label: "Acesso expirado", tone: "danger", daysLeft: 0 };
  const days = Math.floor(ms / 86_400_000);
  // Vitalício = expira muito longe (>10 anos)
  if (days > 3650) return { label: "Acesso vitalício", tone: "ok", daysLeft: null };
  const date = new Date(iso).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
  const tone: "ok" | "warn" | "danger" = days <= 3 ? "danger" : days <= 7 ? "warn" : "ok";
  const restante =
    days === 0 ? "expira hoje" : days === 1 ? "1 dia restante" : `${days} dias restantes`;
  return { label: `Expira em ${date} · ${restante}`, tone, daysLeft: days };
}

const ADMIN_WHATSAPP = "5511943152441";

function AppPage() {
  const ping = useServerFn(pingAccessSession);
  const readSession = useServerFn(getAccessSession);
  const logout = useServerFn(logoutAccessSession);
  const [expiry] = useState<{
    email: string | null;
    expiresAt: string | null;
    isTrial: boolean;
  }>({ email: null, expiresAt: null, isTrial: false });
  const [showRemover, setShowRemover] = useState(false);
  const [showStudio, setShowStudio] = useState(false);
  const [showGang, setShowGang] = useState(false);
  const [showLibrary, setShowLibrary] = useState(false);
  const [showManagement, setShowManagement] = useState(false);
  const [showBatchCatalog, setShowBatchCatalog] = useState(false);
  const [showAnimatedShirt, setShowAnimatedShirt] = useState(false);
  const [showSubscription, setShowSubscription] = useState(false);
  const [showClassicHalftone, setShowClassicHalftone] = useState(false);
  const [showPartners, setShowPartners] = useState(false);
  const [showSmartGallery, setShowSmartGallery] = useState(false);
  const [showInspector, setShowInspector] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [cropOpen, setCropOpen] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  function useLibraryArt(file: { url: string; name: string }) {
    setShowLibrary(false);
    iframeRef.current?.contentWindow?.postMessage(
      { type: "DTFLEXPRO_IMPORT_ART", url: file.url, name: file.name },
      window.location.origin,
    );
  }

  async function handleLogout() {
    try {
      await logout();
    } catch {}
    window.location.href = "/login";
  }

  // Heartbeat — marca o usuário como online no painel admin
  useEffect(() => {
    ping().catch(() => {});
    const id = setInterval(() => {
      ping().catch(() => {});
    }, 30_000);
    return () => clearInterval(id);
  }, [ping]);

  // Buscar dados da sessão desativado — acesso livre sem login/senha
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.data?.type === "DTFLEXPRO_TOGGLE_TOOLS") {
        setToolsOpen((v) => !v);
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  // Esconde os botões flutuantes enquanto o modal de recorte da ferramenta está aberto
  useEffect(() => {
    const id = setInterval(() => {
      try {
        const doc = iframeRef.current?.contentDocument;
        setCropOpen(!!doc?.querySelector("#dtf-upcrop-stage"));
      } catch {}
    }, 600);
    return () => clearInterval(id);
  }, []);

  // Proteção anti-print: bloqueia PrintScreen, contexto, atalhos de captura
  // e esconde a tela quando o usuário tenta imprimir.
  useEffect(() => {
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

    const blockContext = (e: MouseEvent) => e.preventDefault();
    const blockKeys = (e: KeyboardEvent) => {
      const k = e.key;
      // PrintScreen
      if (k === "PrintScreen") {
        try {
          navigator.clipboard.writeText("");
        } catch {}
        e.preventDefault();
        alert("Captura de tela bloqueada nesta ferramenta.");
        return;
      }
      // Ctrl/Cmd+P (print), Ctrl/Cmd+S (save), Ctrl+Shift+S (screenshot Firefox)
      if ((e.ctrlKey || e.metaKey) && (k === "p" || k === "P" || k === "s" || k === "S")) {
        e.preventDefault();
        return;
      }
      // Ctrl+Shift+I/J/C (devtools), F12
      if (
        k === "F12" ||
        ((e.ctrlKey || e.metaKey) && e.shiftKey && ["i", "I", "j", "J", "c", "C"].includes(k))
      ) {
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
  const toneBg =
    exp?.tone === "danger"
      ? "bg-red-600/95 text-white"
      : exp?.tone === "warn"
        ? "bg-amber-500/95 text-black"
        : "bg-emerald-600/95 text-white";

  const showRenewBanner = exp ? exp.tone === "warn" || exp.tone === "danger" : false;
  const renewMsg = encodeURIComponent(
    `Olá! Sou ${expiry?.email ?? ""} e quero renovar meu acesso ao DTFlexPRO. ${exp?.label ?? ""}`,
  );
  const topOffset = (exp ? 28 : 0) + (showRenewBanner ? 36 : 0);

  return (
    <>
      {exp && (
        <div
          className={`fixed left-0 right-0 top-0 z-50 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 px-2 py-1.5 text-xs font-medium shadow sm:px-4 ${toneBg}`}
        >
          <span className="truncate">
            {expiry?.email ? `${expiry.email} · ` : ""}
            {exp.label}
          </span>
          <button
            type="button"
            onClick={handleLogout}
            className="flex shrink-0 items-center gap-1 rounded-md bg-black/30 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide hover:bg-black/50"
          >
            <LogOut className="h-3 w-3" />
            Sair
          </button>
        </div>
      )}
      {showRenewBanner && (
        <div
          className="fixed left-0 right-0 z-50 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 bg-amber-500 px-2 py-1.5 text-xs font-semibold text-black shadow sm:px-4"
          style={{ top: 28 }}
        >
          <span className="min-w-0 truncate">
            ⚠️ Seu acesso está{" "}
            {exp?.tone === "danger" ? "expirado/quase expirando" : "perto de expirar"}. Entre em
            escolha um plano para renovar.
          </span>
          <a
            href="/pagamento?plano=mensal"
            className="flex shrink-0 items-center gap-1 rounded-md bg-black/80 px-2 py-0.5 text-[10px] font-bold uppercase text-white hover:bg-black sm:text-[11px]"
          >
            Renovar acesso
          </a>
        </div>
      )}
      <iframe
        ref={iframeRef}
        src="/dtflex-tool/index.html#studio"
        title="DTFLEXPRO Halftone Engine"
        style={{
          position: "fixed",
          left: 0,
          right: 0,
          bottom: 0,
          top: topOffset,
          width: "100vw",
          height: `calc(100dvh - ${topOffset}px)`,
          border: "none",
          background: "#0a0c10",
        }}
      />
      {/* Menu de ferramentas aberto pelo botão "Ferramentas" no cabeçalho ao lado de Reload sample & settings */}
      {!cropOpen && toolsOpen && (
        <div className="fixed right-4 top-16 z-50 flex w-64 flex-col items-stretch gap-2 rounded-xl border border-border bg-card/95 p-3 shadow-2xl backdrop-blur-md">
          <Button
            className="h-10 justify-start px-3 text-xs font-semibold shadow-sm bg-[oklch(0.55_0.22_25)] hover:bg-[oklch(0.49_0.22_25)] text-white"
            onClick={() => { setToolsOpen(false); setShowClassicHalftone(true); }}
          >
            <Sparkles className="h-4 w-4" />
            Halftone DTFlexPRO (Clássico)
          </Button>
          <Button
            className="h-10 justify-start px-3 text-xs font-semibold shadow-sm bg-[oklch(0.58_0.25_27)] hover:bg-[oklch(0.52_0.25_27)] text-white"
            onClick={() => { setToolsOpen(false); setShowRemover(true); }}
          >
            <Scissors className="h-4 w-4" />
            Removedor de fundos
          </Button>
          <Button
            className="h-10 justify-start px-3 text-xs font-semibold shadow-sm bg-[oklch(0.6_0.16_150)] hover:bg-[oklch(0.53_0.16_150)] text-white"
            onClick={() => { setToolsOpen(false); setShowStudio(true); }}
          >
            <Shirt className="h-4 w-4" />
            Crie seu mockup
          </Button>
          <Button variant="outline" className="h-10 justify-start px-3 text-xs font-semibold shadow-sm" onClick={() => { setToolsOpen(false); setShowAnimatedShirt(true); }}>
            <Film className="h-4 w-4" />
            Camisa 3D animada
          </Button>
          <Button
            className="h-10 justify-start px-3 text-xs font-semibold shadow-sm bg-[oklch(0.55_0.18_260)] hover:bg-[oklch(0.48_0.18_260)] text-white"
            onClick={() => { setToolsOpen(false); setShowGang(true); }}
          >
            <LayoutGrid className="h-4 w-4" />
            Montagem DTF
          </Button>
          <Button
            className="h-10 justify-start px-3 text-xs font-semibold shadow-sm"
            onClick={() => { setToolsOpen(false); setShowLibrary(true); }}
          >
            <Library className="h-4 w-4" />
            Biblioteca de artes
          </Button>
          <Button
            variant="outline"
            className="h-10 justify-start px-3 text-xs font-semibold shadow-sm"
            onClick={() => { setToolsOpen(false); setShowManagement(true); }}
          >
            <BriefcaseBusiness className="h-4 w-4" />
            Gestão DTF
          </Button>
          <Button
            className="h-10 justify-start bg-primary px-3 text-xs font-semibold text-primary-foreground shadow-sm"
            onClick={() => { setToolsOpen(false); setShowBatchCatalog(true); }}
          >
            <Images className="h-4 w-4" />
            Catálogo em lote
          </Button>
          <DTFCalculatorDialog
            trigger={
              <Button variant="secondary" className="h-10 w-full justify-start px-3 text-xs font-semibold shadow-sm">
                <Calculator className="h-4 w-4" />
                Calculadora DTF
              </Button>
            }
          />
          <Button
            className="h-10 justify-start px-3 text-xs font-semibold shadow-sm bg-blue-600 hover:bg-blue-500 text-white"
            onClick={() => { setToolsOpen(false); setShowInspector(true); }}
          >
            <Images className="h-4 w-4" />
            Inspetor DTF (Zoom 1000%)
          </Button>
          <Button
            className="h-10 justify-start px-3 text-xs font-semibold shadow-sm bg-[#ea011a] hover:bg-[#c80016] text-white"
            onClick={() => { setToolsOpen(false); setShowSmartGallery(true); }}
          >
            <Sparkles className="h-4 w-4" />
            DTFlexDrive
          </Button>
          <Button
            className="h-10 justify-start px-3 text-xs font-semibold shadow-sm bg-[#25D366] hover:bg-[#1ebe57] text-white"
            onClick={() => { setToolsOpen(false); setShowPartners(true); }}
          >
            <MapPin className="h-4 w-4" />
            Amigos Parceiros
          </Button>
          <Button
            variant="outline"
            className="h-10 justify-start px-3 text-xs font-semibold shadow-sm"
            onClick={() => { setToolsOpen(false); setShowSubscription(true); }}
          >
            <CreditCard className="h-4 w-4" />
            Minha assinatura
          </Button>
        </div>
      )}

      {showGang && (
        <ClientOnly fallback={null}>
          <Suspense fallback={null}>
            <DTFGangSheetStudio onClose={() => setShowGang(false)} />
          </Suspense>
        </ClientOnly>
      )}

      {showAnimatedShirt && (
        <ClientOnly fallback={null}>
          <Suspense fallback={<div className="fixed inset-0 z-[130] grid place-items-center bg-background text-muted-foreground">Carregando camisa 3D…</div>}>
            <AnimatedShirtStudio onClose={() => setShowAnimatedShirt(false)} />
          </Suspense>
        </ClientOnly>
      )}

      {showLibrary && (
        <ClientOnly fallback={null}>
          <Suspense
            fallback={
              <div className="fixed inset-0 z-[100] grid place-items-center bg-background text-muted-foreground">
                Carregando biblioteca…
              </div>
            }
          >
            <ArtLibrary
              onOpenHalftone={() => setShowLibrary(false)}
              onUseInHalftone={useLibraryArt}
            />
          </Suspense>
        </ClientOnly>
      )}

      {showManagement && (
        <ClientOnly fallback={null}>
          <Suspense
            fallback={
              <div className="fixed inset-0 z-[110] grid place-items-center bg-background text-muted-foreground">
                Carregando gestão…
              </div>
            }
          >
            <DTFBusinessManager
              onClose={() => setShowManagement(false)}
              accountEmail={expiry?.email ?? "conta"}
            />
          </Suspense>
        </ClientOnly>
      )}

      {showBatchCatalog && (
        <ClientOnly fallback={null}>
          <Suspense
            fallback={
              <div className="fixed inset-0 z-[120] grid place-items-center bg-background text-muted-foreground">
                Carregando catálogo em lote…
              </div>
            }
          >
            <BatchCatalogStudio onClose={() => setShowBatchCatalog(false)} />
          </Suspense>
        </ClientOnly>
      )}

      {showSubscription && (
        <ClientOnly fallback={null}>
          <Suspense fallback={null}>
            <SubscriptionManager onClose={() => setShowSubscription(false)} />
          </Suspense>
        </ClientOnly>
      )}

      {showPartners && (
        <ClientOnly fallback={null}>
          <Suspense fallback={null}>
            <AmigosParceiros onClose={() => setShowPartners(false)} />
          </Suspense>
        </ClientOnly>
      )}

      {showInspector && (
        <ClientOnly fallback={null}>
          <div className="fixed inset-0 z-[140] bg-zinc-950">
            <DtfArtInspector allowUpload onClose={() => setShowInspector(false)} />
          </div>
        </ClientOnly>
      )}

      {showSmartGallery && (
        <ClientOnly fallback={null}>
          <Suspense
            fallback={
              <div className="fixed inset-0 z-[130] grid place-items-center bg-background text-muted-foreground">
                Carregando DTFlexDrive…
              </div>
            }
          >
            <div className="fixed inset-0 z-[130] overflow-y-auto bg-[#060608]">
              <SmartGalleryStudio
                onClose={() => setShowSmartGallery(false)}
                onUseInHalftone={(file) => {
                  setShowSmartGallery(false);
                  useLibraryArt(file);
                }}
              />
            </div>
          </Suspense>
        </ClientOnly>
      )}

      {/* Overlay do Halftone Clássico original do projeto dtflex.zip */}
      {showClassicHalftone && (
        <div className="fixed inset-0 z-[100] flex flex-col bg-background">
          <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-2 border-b px-2 py-2 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:px-4">
            <Button
              variant="outline"
              size="sm"
              className="h-11 gap-1 font-semibold sm:h-9"
              onClick={() => setShowClassicHalftone(false)}
            >
              <ArrowLeft className="h-4 w-4" />
              Voltar para ferramenta
            </Button>
            <span className="min-w-0 truncate text-right text-sm text-muted-foreground sm:text-center">
              Halftone DTFlexPRO (Clássico)
            </span>
            <div className="hidden w-20 sm:block" />
          </div>
          <div className="flex-1 w-full overflow-hidden bg-[#0a0c10]">
            <iframe
              src="/dtflex-tool-classic/index.html"
              title="Halftone DTFlexPRO (Clássico)"
              className="h-full w-full border-0"
            />
          </div>
        </div>
      )}

      {/* Overlay do Removedor de Fundos local (SmartCutoutStudio) */}
      {showRemover && (
        <ClientOnly fallback={null}>
          <Suspense
            fallback={
              <div className="fixed inset-0 z-[120] grid place-items-center bg-background text-muted-foreground">
                Carregando removedor de fundos…
              </div>
            }
          >
            <SmartCutoutStudio onClose={() => setShowRemover(false)} />
          </Suspense>
        </ClientOnly>
      )}

      {/* Estúdio de mockup (sem marca d'água) */}
      {showStudio && (
        <div className="fixed inset-0 z-[100] flex flex-col bg-background">
          <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-2 border-b px-2 py-2 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:px-4">
            <Button
              variant="outline"
              size="sm"
              className="h-11 gap-1 font-semibold sm:h-9"
              onClick={() => setShowStudio(false)}
            >
              <ArrowLeft className="h-4 w-4" />
              Voltar para ferramenta
            </Button>
            <span className="min-w-0 truncate text-right text-sm text-muted-foreground sm:text-center">Crie seu mockup</span>
            <div className="hidden w-20 sm:block" />
          </div>
          <div className="flex-1 overflow-auto overscroll-contain p-2 pb-[max(.5rem,env(safe-area-inset-bottom))] sm:p-4">
            <ClientOnly
              fallback={<div className="h-[560px] animate-pulse rounded-3xl bg-card/50" />}
            >
              <Suspense
                fallback={<div className="h-[560px] animate-pulse rounded-3xl bg-card/50" />}
              >
                <ShirtStudioCanvas watermark={false} />
              </Suspense>
            </ClientOnly>
          </div>
        </div>
      )}
    </>
  );
}

function ExternalToolOverlay({
  title,
  src,
  offsetTop,
  onClose,
}: {
  title: string;
  src: string;
  offsetTop: number;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-[100] flex min-w-0 flex-col overflow-hidden bg-white">
      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-2 border-b bg-white px-2 py-2 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:px-4">
        <Button variant="outline" size="sm" className="h-11 gap-1 font-semibold sm:h-9" onClick={onClose}>
          <ArrowLeft className="h-4 w-4" />
          Voltar para ferramenta
        </Button>
        <span className="min-w-0 truncate text-right text-sm text-muted-foreground sm:text-center">{title}</span>
        <div className="hidden w-20 sm:block" />
      </div>
      <div className="relative flex-1 w-full overflow-hidden bg-white">
        <iframe
          src={src}
          title={title}
          style={{
            position: "absolute",
            left: 0,
            top: -offsetTop,
            width: "100%",
            height: `calc(100% + ${offsetTop}px)`,
            border: "none",
          }}
          referrerPolicy="no-referrer"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-downloads"
        />
      </div>
    </div>
  );
}
