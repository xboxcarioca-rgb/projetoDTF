import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  CheckSquare,
  Cloud,
  Copy,
  Download,
  Edit3,
  FolderOpen,
  Grid3X3,
  Heart,
  Layers,
  List,
  Loader2,
  Maximize2,
  RefreshCw,
  Search,
  Send,
  Settings,
  Sparkles,
  Square,
  Trash2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import {
  getGalleryDashboard,
  organizeImagesAiFn,
  removeGalleryImagesFn,
  renameCategoryFn,
  saveCoverflowConfigFn,
  toggleFavoriteImageFn,
  updateImageMetaFn,
} from "@/lib/gallery.functions";
import {
  AI_CATEGORIES,
  DEFAULT_COVERFLOW_CONFIG,
  type CoverflowConfig,
  type EnvConfigStatus,
  type GalleryConnectionSummary,
  type GalleryImageItem,
} from "@/lib/gallery-types";
import { CoverflowStage } from "@/components/coverflow/CoverflowStage";
import { CoverflowSettingsPanel } from "@/components/coverflow/CoverflowSettingsPanel";
import { ConnectDriveModal } from "@/components/coverflow/ConnectDriveModal";
import { ConnectTelegramModal } from "@/components/coverflow/ConnectTelegramModal";

type ViewMode = "coverflow" | "grid" | "list";
type QuickFilter =
  | "all"
  | "google_drive"
  | "telegram"
  | "favorites"
  | "recent"
  | "uncategorized"
  | "duplicates";

interface SmartGalleryStudioProps {
  isAdminMode?: boolean;
  onClose?: () => void;
  onUseInHalftone?: (file: { url: string; name: string }) => void;
}

export function SmartGalleryStudio({ isAdminMode = false, onClose, onUseInHalftone }: SmartGalleryStudioProps) {
  const [loading, setLoading] = useState(true);
  const [authRequired, setAuthRequired] = useState(false);
  const [images, setImages] = useState<GalleryImageItem[]>([]);
  const [config, setConfig] = useState<CoverflowConfig>(DEFAULT_COVERFLOW_CONFIG);
  const [connections, setConnections] = useState<
    Record<"google_drive" | "telegram", GalleryConnectionSummary>
  >({
    google_drive: {
      provider: "google_drive",
      connected: false,
      accountLabel: null,
      lastSyncAt: null,
      selectedContainers: [],
      configuredInEnv: false,
    },
    telegram: {
      provider: "telegram",
      connected: false,
      accountLabel: null,
      lastSyncAt: null,
      selectedContainers: [],
      configuredInEnv: false,
    },
  });
  const [envStatus, setEnvStatus] = useState<EnvConfigStatus>({
    googleDriveConfigured: false,
    googlePickerConfigured: false,
    telegramMtprotoConfigured: false,
    telegramBotConfigured: false,
    aiConfigured: false,
    encryptionConfigured: false,
  });

  const [viewMode, setViewMode] = useState<ViewMode>("coverflow");
  const [quickFilter, setQuickFilter] = useState<QuickFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [containerFilter, setContainerFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState<"all" | "7d" | "30d">("all");

  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [showSettings, setShowSettings] = useState(false);
  const [showDriveModal, setShowDriveModal] = useState(false);
  const [showTelegramModal, setShowTelegramModal] = useState(false);
  const [organizingAi, setOrganizingAi] = useState(false);
  const [aiProgress, setAiProgress] = useState<{
    current: number;
    total: number;
    percent: number;
    currentName: string;
  } | null>(null);
  const [stats, setStats] = useState<{
    views: Record<string, number>;
    downloads: Record<string, number>;
  }>(() => {
    if (typeof window === "undefined") return { views: {}, downloads: {} };
    try {
      const saved = window.localStorage.getItem("dtflexdrive_stats_v1");
      if (saved) return JSON.parse(saved);
    } catch {}
    return { views: {}, downloads: {} };
  });
  const [fullscreenImg, setFullscreenImg] = useState<GalleryImageItem | null>(null);

  const trackView = useCallback((img: GalleryImageItem) => {
    setStats((prev) => {
      const next = {
        ...prev,
        views: { ...prev.views, [img.id]: (prev.views[img.id] || 0) + 1 },
      };
      try {
        window.localStorage.setItem("dtflexdrive_stats_v1", JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  const trackDownload = useCallback((img: GalleryImageItem) => {
    setStats((prev) => {
      const next = {
        ...prev,
        downloads: { ...prev.downloads, [img.id]: (prev.downloads[img.id] || 0) + 1 },
      };
      try {
        window.localStorage.setItem("dtflexdrive_stats_v1", JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);
  const [editingImg, setEditingImg] = useState<GalleryImageItem | null>(null);
  const [editCategory, setEditCategory] = useState("");
  const [editTags, setEditTags] = useState("");

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getGalleryDashboard();
      setImages(data.images);
      setConfig(data.config);
      setConnections(data.connections);
      setEnvStatus(data.envStatus);
      setAuthRequired(false);
    } catch (err: any) {
      if (String(err?.message || "").includes("não autorizado")) {
        setAuthRequired(true);
      } else {
        toast.error(err?.message || "Erro ao carregar Minha Biblioteca de Imagens.");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  // Exibe feedback após retorno do OAuth do Google Drive
  useEffect(() => {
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

  const duplicateHashes = useMemo(() => {
    const counts = new Map<string, number>();
    for (const img of images) {
      if (img.duplicateHash) {
        counts.set(img.duplicateHash, (counts.get(img.duplicateHash) || 0) + 1);
      }
    }
    const dups = new Set<string>();
    for (const [h, c] of counts.entries()) {
      if (c > 1) dups.add(h);
    }
    return dups;
  }, [images]);

  const categories = useMemo(() => {
    const set = new Set<string>();
    for (const img of images) {
      if (img.aiCategory) set.add(img.aiCategory);
    }
    return Array.from(set).sort();
  }, [images]);

  const containers = useMemo(() => {
    const set = new Set<string>();
    for (const img of images) {
      if (img.sourceContainer) set.add(img.sourceContainer);
    }
    return Array.from(set).sort();
  }, [images]);

  const filteredImages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const now = Date.now();
    const hasShirtPrintCategories = images.some((i) => i.aiCategory && i.aiCategory !== "Outros");
    return images.filter((img) => {
      // No modo cliente, exibe somente estampas de camisa quando houver imagens organizadas pela IA
      if (!isAdminMode && hasShirtPrintCategories && img.aiCategory === "Outros") return false;
      if (quickFilter === "google_drive" && img.source !== "google_drive") return false;
      if (quickFilter === "telegram" && img.source !== "telegram") return false;
      if (quickFilter === "favorites" && !img.isFavorite) return false;
      if (quickFilter === "uncategorized" && img.aiCategory) return false;
      if (quickFilter === "duplicates" && (!img.duplicateHash || !duplicateHashes.has(img.duplicateHash)))
        return false;
      if (quickFilter === "recent") {
        const ts = new Date(img.publishedAt || img.createdAt).getTime();
        if (now - ts > 7 * 86_400_000) return false;
      }

      if (categoryFilter !== "all" && img.aiCategory !== categoryFilter) return false;
      if (containerFilter !== "all" && img.sourceContainer !== containerFilter) return false;
      if (dateFilter !== "all") {
        const days = dateFilter === "7d" ? 7 : 30;
        const ts = new Date(img.publishedAt || img.createdAt).getTime();
        if (now - ts > days * 86_400_000) return false;
      }

      if (q) {
        const hay = [
          img.originalName,
          img.aiCategory || "",
          img.aiSubject || "",
          img.sourceContainer,
          ...(img.aiTags || []),
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [images, isAdminMode, quickFilter, categoryFilter, containerFilter, dateFilter, searchQuery, duplicateHashes]);

  const handleUpdateConfig = useCallback((patch: Partial<CoverflowConfig>) => {
    setConfig((prev) => {
      const next = { ...prev, ...patch };
      saveCoverflowConfigFn({ data: { config: next } }).catch(() => {});
      return next;
    });
  }, []);

  async function handleOrganizeWithAI() {
    const queue =
      selectedIds.size > 0
        ? images.filter((img) => selectedIds.has(img.id))
        : images.filter((img) => !img.aiCategory);

    if (queue.length === 0) {
      toast.info("Todas as imagens já estão organizadas pela IA.");
      return;
    }

    setOrganizingAi(true);
    let processed = 0;
    let firstError: string | null = null;
    try {
      for (let i = 0; i < queue.length; i += 1) {
        const current = queue[i];
        setAiProgress({
          current: i + 1,
          total: queue.length,
          percent: Math.round(((i) / queue.length) * 100),
          currentName: current.originalName,
        });
        try {
          const res = await organizeImagesAiFn({ data: { imageIds: [current.id] } });
          processed += res.processed ?? 1;
          if (res.errors?.length && !firstError) firstError = res.errors[0];
        } catch (err: any) {
          if (!firstError) firstError = `${current.originalName}: ${err?.message || "erro"}`;
        }
        setAiProgress({
          current: i + 1,
          total: queue.length,
          percent: Math.round(((i + 1) / queue.length) * 100),
          currentName: current.originalName,
        });
      }
      toast.success(`IA organizou ${processed} de ${queue.length} imagem(ns)!`);
      if (firstError) toast.error(`Falha em: ${firstError}`);
      await loadDashboard();
    } catch (err: any) {
      toast.error(err?.message || "Erro ao organizar imagens com IA.");
    } finally {
      setOrganizingAi(false);
      setTimeout(() => setAiProgress(null), 1500);
    }
  }

  async function handleToggleFavorite(img: GalleryImageItem) {
    const nextFav = !img.isFavorite;
    setImages((prev) => prev.map((x) => (x.id === img.id ? { ...x, isFavorite: nextFav } : x)));
    try {
      await toggleFavoriteImageFn({ data: { id: img.id, isFavorite: nextFav } });
    } catch {
      toast.error("Não foi possível atualizar favorito.");
    }
  }

  async function handleRemoveSelected(ids: string[]) {
    if (ids.length === 0) return;
    try {
      await removeGalleryImagesFn({ data: { ids } });
      setImages((prev) => prev.filter((x) => !ids.includes(x.id)));
      setSelectedIds(new Set());
      toast.success("Removido da biblioteca (arquivos originais preservados no Drive/Telegram).");
    } catch (err: any) {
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
    } catch (err: any) {
      toast.error(err?.message || "Erro ao renomear categoria.");
    }
  }

  async function handleSaveImageMeta(e: React.FormEvent) {
    e.preventDefault();
    if (!editingImg) return;
    const tags = editTags
      .split(",")
      .map((t) => t.trim().toLowerCase())
      .filter(Boolean);
    try {
      await updateImageMetaFn({
        data: { id: editingImg.id, aiCategory: editCategory || "Outros", aiTags: tags },
      });
      toast.success("Etiquetas atualizadas!");
      setEditingImg(null);
      await loadDashboard();
    } catch (err: any) {
      toast.error(err?.message || "Erro ao salvar etiquetas.");
    }
  }

  async function handleCopyImage(img: GalleryImageItem) {
    try {
      const res = await fetch(img.secureRef);
      const blob = await res.blob();
      await navigator.clipboard.write([new ClipboardItem({ [blob.type]: blob })]);
      toast.success("Imagem copiada para a área de transferência!");
    } catch {
      toast.error("Seu navegador bloqueou a cópia direta desta imagem.");
    }
  }

  const lastSync =
    connections.google_drive.lastSyncAt || connections.telegram.lastSyncAt
      ? new Date(
          connections.google_drive.lastSyncAt || connections.telegram.lastSyncAt || "",
        ).toLocaleString("pt-BR")
      : "Nunca sincronizado";

  const connectedContainersCount =
    connections.google_drive.selectedContainers.length +
    connections.telegram.selectedContainers.length;

  return (
    <div className="min-h-screen bg-[#060608] text-white">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#08090d]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-3">
            {onClose ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={onClose}
                className="h-9 gap-1.5 border-white/15 bg-white/5 text-xs"
              >
                <ArrowLeft className="h-4 w-4" />
                Voltar
              </Button>
            ) : (
              <a
                href="/app"
                className="inline-flex h-9 items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3 text-xs hover:bg-white/10"
              >
                <ArrowLeft className="h-4 w-4" />
                DTFLEXPRO
              </a>
            )}
            <div>
              <h1 className="text-base font-bold tracking-tight sm:text-lg">
                DTFlexDrive
              </h1>
            </div>
          </div>

          {isAdminMode && (
            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                size="sm"
                onClick={() => setShowDriveModal(true)}
                className="h-9 gap-1.5 bg-white/10 text-xs font-semibold text-white hover:bg-white/20"
              >
                <Cloud className="h-4 w-4 text-emerald-400" />
                CONECTAR GOOGLE DRIVE
              </Button>
              <Button
                type="button"
                size="sm"
                onClick={() => setShowTelegramModal(true)}
                className="h-9 gap-1.5 bg-sky-600/90 text-xs font-semibold text-white hover:bg-sky-500"
              >
                <Send className="h-4 w-4" />
                CONECTAR TELEGRAM
              </Button>
              <Button
                type="button"
                size="sm"
                onClick={handleOrganizeWithAI}
                disabled={organizingAi || images.length === 0}
                className="h-9 gap-1.5 bg-[#ea011a] text-xs font-semibold text-white hover:bg-[#c80016]"
              >
                {organizingAi ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="h-4 w-4" />
                )}
                ORGANIZAR IMAGENS COM IA
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => setShowSettings((s) => !s)}
                className="h-9 gap-1.5 border-white/15 bg-white/5 text-xs"
              >
                <Settings className="h-4 w-4" />
                Configurações
              </Button>
            </div>
          )}
        </div>

        {/* Status Indicators (somente Admin) */}
        {isAdminMode && (
          <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 border-t border-white/5 px-4 py-2 text-[11px] text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <span
                className={`h-2 w-2 rounded-full ${
                  connections.google_drive.connected ? "bg-emerald-400" : "bg-zinc-600"
                }`}
              />
              Google Drive: {connections.google_drive.connected ? "Conectado" : "Desconectado"}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className={`h-2 w-2 rounded-full ${
                  connections.telegram.connected ? "bg-sky-400" : "bg-zinc-600"
                }`}
              />
              Telegram: {connections.telegram.connected ? "Conectado" : "Desconectado"}
            </span>
            <span>Última sincronização: {lastSync}</span>
            <span>Imagens: {images.length}</span>
            <span>Pastas/Grupos: {connectedContainersCount}</span>
            <span>Categorias: {categories.length}</span>
          </div>
        )}
      </header>

      <main className="mx-auto max-w-7xl space-y-5 px-4 py-6">
        {authRequired && (
          <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-6 text-center">
            <p className="text-sm font-semibold text-amber-200">
              Faça login na sua conta DTFLEXPRO para acessar sua Biblioteca 3D privada
            </p>
            <p className="mt-1 text-xs text-amber-100/80">
              Suas conexões com Google Drive e Telegram são criptografadas por usuário.
            </p>
            <a
              href="/login"
              className="mt-3 inline-flex rounded-lg bg-[#ea011a] px-4 py-2 text-xs font-semibold text-white"
            >
              Entrar na minha conta
            </a>
          </div>
        )}

        {isAdminMode && (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-white/10 bg-[#0d0e13] p-3.5">
              <div className="text-[11px] uppercase tracking-wider text-zinc-400">Estampas Organizadas</div>
              <div className="mt-1 flex items-baseline justify-between">
                <span className="text-xl font-bold text-white">
                  {images.filter((i) => Boolean(i.aiCategory)).length} / {images.length}
                </span>
                <span className="text-xs font-semibold text-[#ff707e]">
                  {images.length > 0
                    ? `${Math.round((images.filter((i) => Boolean(i.aiCategory)).length / images.length) * 100)}%`
                    : "0%"}
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-[#ea011a] transition-all duration-300"
                  style={{
                    width:
                      images.length > 0
                        ? `${Math.round((images.filter((i) => Boolean(i.aiCategory)).length / images.length) * 100)}%`
                        : "0%",
                  }}
                />
              </div>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#0d0e13] p-3.5">
              <div className="text-[11px] uppercase tracking-wider text-zinc-400">Visualizações</div>
              <div className="mt-1 text-xl font-bold text-sky-400">
                {Object.values(stats.views).reduce((a, b) => a + b, 0)}
              </div>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#0d0e13] p-3.5">
              <div className="text-[11px] uppercase tracking-wider text-zinc-400">Downloads</div>
              <div className="mt-1 text-xl font-bold text-emerald-400">
                {Object.values(stats.downloads).reduce((a, b) => a + b, 0)}
              </div>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#0d0e13] p-3.5">
              <div className="text-[11px] uppercase tracking-wider text-zinc-400">Categorias Criadas</div>
              <div className="mt-1 text-xl font-bold text-white">{categories.length}</div>
            </div>
          </div>
        )}

        {organizingAi && (
          <div className="space-y-2 rounded-xl border border-[#ea011a]/40 bg-[#ea011a]/10 px-4 py-3 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin text-[#ea011a]" />
                <span className="font-semibold text-white">
                  {aiProgress
                    ? `Organizando ${aiProgress.current} de ${aiProgress.total}: ${aiProgress.currentName}`
                    : "Preparando análise visual com IA..."}
                </span>
              </div>
              <span className="font-mono font-bold text-[#ff707e]">
                {aiProgress?.percent ?? 0}%
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-black/50">
              <div
                className="h-full rounded-full bg-[#ea011a] transition-all duration-300"
                style={{ width: `${aiProgress?.percent ?? 0}%` }}
              />
            </div>
          </div>
        )}

        {showSettings && (
          <CoverflowSettingsPanel
            config={config}
            onChange={handleUpdateConfig}
            onReset={() => handleUpdateConfig(DEFAULT_COVERFLOW_CONFIG)}
            onClose={() => setShowSettings(false)}
          />
        )}

        {/* Toolbar de Filtros e Modos de Visualização */}
        <div className="space-y-3 rounded-2xl border border-white/10 bg-[#0d0e13] p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ["all", "Todas"],
                  ["google_drive", "Google Drive"],
                  ["telegram", "Telegram"],
                  ["favorites", "Favoritas"],
                  ["recent", "Recentes"],
                  ["uncategorized", "Não categorizadas"],
                  ["duplicates", "Duplicadas"],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setQuickFilter(key);
                    setActiveIndex(0);
                  }}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                    quickFilter === key
                      ? "bg-[#ea011a] text-white"
                      : "border border-white/10 bg-white/5 text-zinc-300 hover:bg-white/10"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-black/50 p-1">
              <button
                type="button"
                onClick={() => setViewMode("coverflow")}
                className={`inline-flex items-center gap-1 rounded px-2.5 py-1 text-xs ${
                  viewMode === "coverflow" ? "bg-[#ea011a] text-white" : "text-zinc-400 hover:text-white"
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                DTFlexDrive
              </button>
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={`inline-flex items-center gap-1 rounded px-2.5 py-1 text-xs ${
                  viewMode === "grid" ? "bg-[#ea011a] text-white" : "text-zinc-400 hover:text-white"
                }`}
              >
                <Grid3X3 className="h-3.5 w-3.5" />
                Grade
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                className={`inline-flex items-center gap-1 rounded px-2.5 py-1 text-xs ${
                  viewMode === "list" ? "bg-[#ea011a] text-white" : "text-zinc-400 hover:text-white"
                }`}
              >
                <List className="h-3.5 w-3.5" />
                Lista
              </button>
            </div>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-zinc-500" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Pesquisar por palavra, tag, nome..."
                className="border-white/15 bg-black/50 pl-9 text-xs text-white"
              />
            </div>

            <div className="flex gap-1.5">
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="h-9 flex-1 rounded-md border border-white/15 bg-black/50 px-2.5 text-xs text-white"
              >
                <option value="all">Todas as categorias</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              {categoryFilter !== "all" && (
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={handleRenameCategory}
                  className="h-9 border-white/15 bg-black/50 px-2.5 text-xs"
                  title="Renomear categoria"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                </Button>
              )}
            </div>

            <select
              value={containerFilter}
              onChange={(e) => setContainerFilter(e.target.value)}
              className="h-9 rounded-md border border-white/15 bg-black/50 px-2.5 text-xs text-white"
            >
              <option value="all">Todas as pastas e grupos</option>
              {containers.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <div className="flex gap-2">
              <select
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value as any)}
                className="h-9 flex-1 rounded-md border border-white/15 bg-black/50 px-2.5 text-xs text-white"
              >
                <option value="all">Qualquer data</option>
                <option value="7d">Últimos 7 dias</option>
                <option value="30d">Últimos 30 dias</option>
              </select>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={loadDashboard}
                className="h-9 border-white/15 bg-black/50 px-2.5 text-xs"
                title="Atualizar biblioteca"
              >
                <RefreshCw className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>

          {selectedIds.size > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs">
              <span>{selectedIds.size} imagem(ns) selecionada(s)</span>
              <div className="flex gap-2">
                <Button
                  type="button"
                  size="sm"
                  onClick={handleOrganizeWithAI}
                  className="h-7 bg-[#ea011a] text-xs"
                >
                  Organizar selecionadas com IA
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => handleRemoveSelected(Array.from(selectedIds))}
                  className="h-7 border-red-500/40 bg-red-500/10 text-xs text-red-300"
                >
                  <Trash2 className="mr-1 h-3.5 w-3.5" />
                  Remover da biblioteca
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Conteúdo Principal */}
        {loading ? (
          <div className="flex h-72 items-center justify-center rounded-2xl border border-white/10 bg-[#0d0e13] text-sm text-zinc-400">
            <Loader2 className="mr-2 h-5 w-5 animate-spin text-[#ea011a]" />
            Carregando biblioteca...
          </div>
        ) : viewMode === "coverflow" ? (
          <CoverflowStage
            images={filteredImages}
            config={config}
            activeIndex={activeIndex}
            onActiveIndexChange={setActiveIndex}
            onToggleFavorite={handleToggleFavorite}
            onOpenFullscreen={(img) => {
              trackView(img);
              setFullscreenImg(img);
            }}
            onTrackDownload={trackDownload}
            onUseInHalftone={
              onUseInHalftone
                ? (img) => onUseInHalftone({ url: img.secureRef, name: img.originalName })
                : undefined
            }
            onUpdateConfig={handleUpdateConfig}
          />
        ) : viewMode === "grid" ? (
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filteredImages.map((img) => {
              const checked = selectedIds.has(img.id);
              return (
                <div
                  key={img.id}
                  className="group overflow-hidden rounded-xl border border-white/10 bg-[#0d0e13] transition hover:border-[#ea011a]/60"
                >
                  <div className="relative aspect-square bg-black/60">
                    <img
                      src={img.thumbnailUrl || img.secureRef}
                      alt={img.originalName}
                      loading="lazy"
                      className="h-full w-full object-contain"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedIds((prev) => {
                          const next = new Set(prev);
                          if (next.has(img.id)) next.delete(img.id);
                          else next.add(img.id);
                          return next;
                        });
                      }}
                      className="absolute left-2 top-2 rounded bg-black/70 p-1 text-white"
                    >
                      {checked ? (
                        <CheckSquare className="h-4 w-4 text-[#ea011a]" />
                      ) : (
                        <Square className="h-4 w-4" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToggleFavorite(img)}
                      className="absolute right-2 top-2 rounded-full bg-black/70 p-1.5 text-white"
                    >
                      <Heart
                        className={`h-4 w-4 ${img.isFavorite ? "fill-[#ea011a] text-[#ea011a]" : ""}`}
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => setFullscreenImg(img)}
                      className="absolute bottom-2 right-2 rounded-full bg-black/70 p-1.5 text-white opacity-0 transition group-hover:opacity-100"
                    >
                      <Maximize2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="space-y-1.5 p-2.5 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate rounded bg-[#ea011a]/20 px-2 py-0.5 text-[11px] font-medium text-[#ff707e]">
                        {img.aiCategory || "Sem categoria"}
                      </span>
                      {isAdminMode && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingImg(img);
                            setEditCategory(img.aiCategory || "Camisas");
                            setEditTags((img.aiTags || []).join(", "));
                          }}
                          className="text-[11px] text-zinc-400 hover:text-white"
                        >
                          Categoria
                        </button>
                      )}
                    </div>
                    {img.aiSubject && (
                      <div className="truncate text-[11px] text-zinc-300" title={img.aiSubject}>
                        {img.aiSubject}
                      </div>
                    )}
                    <div className="flex items-center gap-1.5 pt-0.5">
                      <a
                        href={`${img.secureRef}&download=1`}
                        onClick={() => trackDownload(img)}
                        className="inline-flex flex-1 items-center justify-center gap-1 rounded border border-white/15 bg-white/5 px-2 py-1 text-[11px] text-white hover:border-emerald-400 hover:bg-emerald-500/20"
                      >
                        <Download className="h-3 w-3" />
                        Baixar
                      </a>
                      {onUseInHalftone && (
                        <button
                          type="button"
                          onClick={() => onUseInHalftone({ url: img.secureRef, name: img.aiSubject || img.originalName })}
                          className="flex-1 rounded bg-[#ea011a] px-2 py-1 text-[11px] font-semibold text-white hover:bg-[#c80016]"
                        >
                          Halftone
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0d0e13]">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-white/10 text-zinc-400">
                <tr>
                  <th className="p-3">Imagem</th>
                  <th className="p-3">Nome</th>
                  <th className="p-3">Fonte / Pasta ou Grupo</th>
                  <th className="p-3">Categoria IA</th>
                  <th className="p-3">Formato</th>
                  <th className="p-3 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredImages.map((img) => (
                  <tr key={img.id} className="hover:bg-white/[0.02]">
                    <td className="p-3">
                      <img
                        src={img.thumbnailUrl || img.secureRef}
                        alt={img.originalName}
                        loading="lazy"
                        className="h-12 w-12 rounded object-contain bg-black"
                      />
                    </td>
                    <td className="p-3 font-medium text-white">{img.originalName}</td>
                    <td className="p-3 text-zinc-400">
                      {img.source === "google_drive" ? "Google Drive" : "Telegram"} ·{" "}
                      {img.sourceContainer}
                    </td>
                    <td className="p-3">
                      <span className="rounded bg-[#ea011a]/20 px-2 py-0.5 text-[11px] text-[#ff707e]">
                        {img.aiCategory || "Não categorizada"}
                      </span>
                    </td>
                    <td className="p-3 uppercase text-zinc-400">{img.format}</td>
                    <td className="p-3 text-right">
                      <div className="inline-flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => setFullscreenImg(img)}
                          className="rounded border border-white/10 p-1.5 hover:bg-white/10"
                          title="Tela cheia"
                        >
                          <Maximize2 className="h-3.5 w-3.5" />
                        </button>
                        <a
                          href={`${img.secureRef}&download=1`}
                          className="rounded border border-white/10 p-1.5 hover:bg-white/10"
                          title="Baixar"
                        >
                          <Download className="h-3.5 w-3.5" />
                        </a>
                        <button
                          type="button"
                          onClick={() => handleRemoveSelected([img.id])}
                          className="rounded border border-red-500/30 p-1.5 text-red-400 hover:bg-red-500/10"
                          title="Remover da biblioteca"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>

      {/* Modais */}
      {showDriveModal && (
        <ConnectDriveModal
          connection={connections.google_drive}
          envStatus={envStatus}
          onClose={() => setShowDriveModal(false)}
          onImported={loadDashboard}
        />
      )}

      {showTelegramModal && (
        <ConnectTelegramModal
          connection={connections.telegram}
          envStatus={envStatus}
          onClose={() => setShowTelegramModal(false)}
          onImported={loadDashboard}
        />
      )}

      {/* Lightbox Tela Cheia */}
      {fullscreenImg && (
        <div className="fixed inset-0 z-[170] flex flex-col bg-black/95 p-4 backdrop-blur-md">
          <div className="flex items-center justify-between pb-3">
            <div>
              <h3 className="text-sm font-semibold text-white">{fullscreenImg.originalName}</h3>
              <p className="text-xs text-zinc-400">
                {fullscreenImg.source === "google_drive" ? "Google Drive" : "Telegram"} ·{" "}
                {fullscreenImg.sourceContainer}
                {fullscreenImg.aiCategory ? ` · ${fullscreenImg.aiCategory}` : ""}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => handleCopyImage(fullscreenImg)}
                className="h-8 gap-1.5 border-white/15 bg-white/5 text-xs"
              >
                <Copy className="h-3.5 w-3.5" />
                Copiar
              </Button>
              <a
                href={`${fullscreenImg.secureRef}&download=1`}
                onClick={() => trackDownload(fullscreenImg)}
                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3 text-xs text-white hover:bg-white/10"
              >
                <Download className="h-3.5 w-3.5" />
                Baixar
              </a>
              <button
                type="button"
                onClick={() => setFullscreenImg(null)}
                className="rounded-lg p-1.5 text-zinc-300 hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>
          <div className="flex flex-1 items-center justify-center overflow-hidden">
            <img
              src={fullscreenImg.secureRef}
              alt={fullscreenImg.originalName}
              className="max-h-full max-w-full object-contain"
            />
          </div>
        </div>
      )}

      {/* Modal Editar Categoria e Etiquetas */}
      {editingImg && (
        <div className="fixed inset-0 z-[170] flex items-center justify-center bg-black/80 p-4">
          <form
            onSubmit={handleSaveImageMeta}
            className="w-full max-w-md space-y-4 rounded-2xl border border-white/15 bg-[#0d0e13] p-5 text-white"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold">Editar Categoria e Etiquetas</h3>
              <button type="button" onClick={() => setEditingImg(null)}>
                <X className="h-4 w-4 text-zinc-400" />
              </button>
            </div>
            <div className="space-y-1">
              <label className="text-xs text-zinc-400">Categoria</label>
              <select
                value={editCategory}
                onChange={(e) => setEditCategory(e.target.value)}
                className="h-9 w-full rounded-md border border-white/15 bg-black/60 px-2.5 text-xs text-white"
              >
                {AI_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-xs text-zinc-400">Etiquetas (separadas por vírgula)</label>
              <Input
                value={editTags}
                onChange={(e) => setEditTags(e.target.value)}
                className="border-white/15 bg-black/60 text-xs text-white"
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" size="sm" onClick={() => setEditingImg(null)}>
                Cancelar
              </Button>
              <Button type="submit" size="sm" className="bg-[#ea011a] text-white">
                Salvar
              </Button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
