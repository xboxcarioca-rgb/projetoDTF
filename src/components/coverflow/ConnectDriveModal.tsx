import { useEffect, useState } from "react";
import {
  CheckSquare,
  Cloud,
  Folder,
  FolderOpen,
  Image as ImageIcon,
  Loader2,
  RefreshCw,
  ShieldCheck,
  Square,
  Unplug,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  browseGoogleDriveFn,
  disconnectGoogleDriveFn,
  findGoogleDriveFoldersFn,
  getGoogleDriveAuthUrlFn,
  importGoogleDriveSelectionFn,
  syncGoogleDriveFn,
} from "@/lib/gallery.functions";
import {
  DEFAULT_GEEK_DRIVE_FOLDER,
  type DriveBrowserItem,
  type EnvConfigStatus,
  type GalleryConnectionSummary,
} from "@/lib/gallery-types";

interface ConnectDriveModalProps {
  connection: GalleryConnectionSummary;
  envStatus: EnvConfigStatus;
  onClose: () => void;
  onImported: () => Promise<void>;
}

export function ConnectDriveModal({
  connection,
  envStatus,
  onClose,
  onImported,
}: ConnectDriveModalProps) {
  const [breadcrumbs, setBreadcrumbs] = useState<Array<{ id: string; name: string }>>([
    { id: "root", name: "Meu Drive" },
  ]);
  const [items, setItems] = useState<DriveBrowserItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [importing, setImporting] = useState(false);
  const [progressText, setProgressText] = useState<string | null>(null);
  const [selectedFolders, setSelectedFolders] = useState<Map<string, string>>(new Map());
  const [selectedFiles, setSelectedFiles] = useState<Map<string, DriveBrowserItem>>(new Map());

  const currentFolder = breadcrumbs[breadcrumbs.length - 1];

  async function loadFolder(folderId: string) {
    setLoading(true);
    try {
      const list = await browseGoogleDriveFn({ data: { folderId } });
      setItems(list);
    } catch (err: any) {
      toast.error(err?.message || "Erro ao listar pastas do Google Drive.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (connection.connected) {
      loadFolder(currentFolder.id);
    }
  }, [connection.connected, currentFolder.id]);

  async function handleStartOAuth() {
    try {
      const res = await getGoogleDriveAuthUrlFn({ data: { origin: window.location.origin } });
      window.location.href = res.url;
    } catch (err: any) {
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
        height: f.height,
      }));
      const res = await importGoogleDriveSelectionFn({ data: { folderIds, files } });
      toast.success(`${res.importedCount} imagem(ns) importada(s) do Google Drive!`);
      setSelectedFolders(new Map());
      setSelectedFiles(new Map());
      await onImported();
    } catch (err: any) {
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
        data: { folderIds: [{ id: currentFolder.id, name: currentFolder.name }] },
      });
      toast.success(`${res.importedCount} imagem(ns) importada(s) da pasta!`);
      await onImported();
    } catch (err: any) {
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
      const res: any = await syncGoogleDriveFn();
      toast.success(
        res.message || `Sincronização concluída: ${res.importedCount ?? 0} imagem(ns) atualizada(s).`,
      );
      await onImported();
    } catch (err: any) {
      toast.error(err?.message || "Erro ao sincronizar.");
    } finally {
      setImporting(false);
      setProgressText(null);
    }
  }

  async function handleQuickFindFolder(query: string, label: string) {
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
          { id: found[0].id, name: found[0].name },
        ]);
        toast.success(`Pasta "${found[0].name}" aberta!`);
      } else {
        setItems(found);
        toast.success(`${found.length} pastas encontradas para "${label}". Selecione abaixo.`);
      }
    } catch (err: any) {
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
    } catch (err: any) {
      toast.error(err?.message || "Erro ao desconectar.");
    }
  }

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0b0c10] text-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <Cloud className="h-5 w-5 text-[#ea011a]" />
            <div>
              <h2 className="text-base font-semibold">Conectar Google Drive</h2>
              <p className="text-xs text-zinc-400">
                OAuth 2.0 oficial do Google · Escopo somente leitura
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {!envStatus.googleDriveConfigured ? (
            <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-200">
              <p className="font-semibold">Configuração de credenciais Google OAuth necessária</p>
              <p className="mt-1 text-xs text-amber-100/80">
                Para habilitar o login oficial com Google Drive no servidor, adicione estas variáveis de
                ambiente no Netlify:
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 font-mono text-xs">
                <li>GOOGLE_CLIENT_ID</li>
                <li>GOOGLE_CLIENT_SECRET</li>
                <li>
                  Redirect URI autorizado no Google Cloud Console:{" "}
                  {typeof window !== "undefined" ? `${window.location.origin}/api/gallery-drive-callback` : "/api/gallery-drive-callback"}
                </li>
              </ul>
            </div>
          ) : !connection.connected ? (
            <div className="space-y-4 rounded-xl border border-white/10 bg-white/[0.03] p-5">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                <div className="space-y-1 text-xs text-zinc-300">
                  <p className="text-sm font-semibold text-white">Por que solicitamos acesso de leitura?</p>
                  <p>
                    Para listar suas pastas existentes no Google Drive e importar apenas as imagens escolhidas
                    (PNG, JPG, WEBP e compatíveis), utilizamos o escopo oficial{" "}
                    <code className="rounded bg-black/50 px-1 py-0.5">drive.readonly</code>.
                  </p>
                  <p className="text-zinc-400">
                    Não solicitamos permissão para editar, mover ou excluir seus arquivos originais.
                  </p>
                </div>
              </div>
              <Button
                type="button"
                onClick={handleStartOAuth}
                className="w-full bg-[#ea011a] font-semibold text-white hover:bg-[#c80016]"
              >
                CONECTAR GOOGLE DRIVE (OAuth 2.0 Oficial)
              </Button>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs">
                <div>
                  <span className="font-semibold text-emerald-300">Conectado:</span>{" "}
                  <span className="text-white">{connection.accountLabel}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={handleResync}
                    disabled={importing}
                    className="h-8 gap-1.5 border-white/15 bg-black/40 text-xs"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Sincronizar novamente
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={handleDisconnect}
                    className="h-8 gap-1.5 border-red-500/40 bg-red-500/10 text-xs text-red-300 hover:bg-red-500/20"
                  >
                    <Unplug className="h-3.5 w-3.5" />
                    Desconectar
                  </Button>
                </div>
              </div>

              {/* Breadcrumbs + Atalhos Pastas (Drive Geek Digital, Comunidade Ghost, Dr Geek) */}
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-1.5 text-xs text-zinc-400">
                  {breadcrumbs.map((b, idx) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setBreadcrumbs((prev) => prev.slice(0, idx + 1))}
                      className="rounded px-2 py-1 hover:bg-white/10 hover:text-white"
                    >
                      {idx > 0 ? `/ ${b.name}` : b.name}
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      setBreadcrumbs([
                        { id: "root", name: "Meu Drive" },
                        { id: DEFAULT_GEEK_DRIVE_FOLDER.id, name: DEFAULT_GEEK_DRIVE_FOLDER.name },
                      ])
                    }
                    className="h-7 gap-1 border-[#ea011a]/40 bg-[#ea011a]/10 text-[11px] text-[#ff707e] hover:bg-[#ea011a]/20"
                  >
                    <FolderOpen className="h-3.5 w-3.5" />
                    {DEFAULT_GEEK_DRIVE_FOLDER.name}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => handleQuickFindFolder("Ghost", "Comunidade Ghost")}
                    className="h-7 gap-1 border-purple-500/40 bg-purple-500/10 text-[11px] text-purple-300 hover:bg-purple-500/20"
                  >
                    <FolderOpen className="h-3.5 w-3.5" />
                    Comunidade Ghost
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => handleQuickFindFolder("Dr", "Dr Geek")}
                    className="h-7 gap-1 border-sky-500/40 bg-sky-500/10 text-[11px] text-sky-300 hover:bg-sky-500/20"
                  >
                    <FolderOpen className="h-3.5 w-3.5" />
                    Dr Geek
                  </Button>
                </div>
              </div>

              {progressText && (
                <div className="flex items-center gap-2 rounded-lg border border-[#ea011a]/40 bg-[#ea011a]/10 px-3 py-2 text-xs text-white">
                  <Loader2 className="h-4 w-4 animate-spin text-[#ea011a]" />
                  <span>{progressText}</span>
                </div>
              )}

              {/* Lista de pastas e imagens */}
              <div className="max-h-72 space-y-1.5 overflow-y-auto rounded-xl border border-white/10 bg-black/40 p-3">
                {loading ? (
                  <div className="flex items-center justify-center py-10 text-xs text-zinc-400">
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Carregando pastas e imagens...
                  </div>
                ) : items.length === 0 ? (
                  <p className="py-8 text-center text-xs text-zinc-500">
                    Nenhuma pasta ou imagem compatível encontrada aqui.
                  </p>
                ) : (
                  items.map((item) => {
                    const isChecked = item.isFolder
                      ? selectedFolders.has(item.id)
                      : selectedFiles.has(item.id);
                    return (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-2 rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2 text-xs hover:border-white/15"
                      >
                        <div className="flex min-w-0 flex-1 items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => {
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
                            }}
                            className="text-zinc-300 hover:text-[#ea011a]"
                          >
                            {isChecked ? (
                              <CheckSquare className="h-4 w-4 text-[#ea011a]" />
                            ) : (
                              <Square className="h-4 w-4" />
                            )}
                          </button>

                          {item.isFolder ? (
                            <Folder className="h-4 w-4 shrink-0 text-amber-400" />
                          ) : (
                            <ImageIcon className="h-4 w-4 shrink-0 text-sky-400" />
                          )}

                          <span className="truncate font-medium text-white">{item.name}</span>
                        </div>

                        {item.isFolder && (
                          <Button
                            type="button"
                            size="sm"
                            variant="ghost"
                            onClick={() => setBreadcrumbs((prev) => [...prev, { id: item.id, name: item.name }])}
                            className="h-7 gap-1 px-2 text-xs text-zinc-300 hover:text-white"
                          >
                            <FolderOpen className="h-3.5 w-3.5" />
                            Abrir
                          </Button>
                        )}
                      </div>
                    );
                  })
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleImportCurrentFolder}
                  disabled={importing}
                  className="border-white/15 bg-white/5 text-xs"
                >
                  Importar pasta inteira ({currentFolder.name})
                </Button>
                <Button
                  type="button"
                  onClick={handleImportSelected}
                  disabled={importing || (selectedFolders.size === 0 && selectedFiles.size === 0)}
                  className="bg-[#ea011a] text-xs font-semibold text-white hover:bg-[#c80016]"
                >
                  Importar selecionadas ({selectedFolders.size + selectedFiles.size})
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
