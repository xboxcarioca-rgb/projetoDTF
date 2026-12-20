import { useEffect, useState } from "react";
import QRCode from "qrcode";
import {
  CheckSquare,
  Info,
  Loader2,
  QrCode,
  RefreshCw,
  Send,
  Square,
  Unplug,
  Users,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import {
  disconnectTelegramFn,
  importTelegramGroupsFn,
  listTelegramGroupsFn,
  pollTelegramQrFn,
  startTelegramQrFn,
  submitTelegram2faFn,
} from "@/lib/gallery.functions";
import type { EnvConfigStatus, GalleryConnectionSummary, TelegramDialogItem } from "@/lib/gallery-types";

interface ConnectTelegramModalProps {
  connection: GalleryConnectionSummary;
  envStatus: EnvConfigStatus;
  onClose: () => void;
  onImported: () => Promise<void>;
}

export function ConnectTelegramModal({
  connection,
  envStatus,
  onClose,
  onImported,
}: ConnectTelegramModalProps) {
  const [loginId, setLoginId] = useState<string | null>(null);
  const [qrUrl, setQrUrl] = useState<string | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [need2fa, setNeed2fa] = useState(false);
  const [password2fa, setPassword2fa] = useState("");
  const [startingQr, setStartingQr] = useState(false);

  const [groups, setGroups] = useState<TelegramDialogItem[]>([]);
  const [loadingGroups, setLoadingGroups] = useState(false);
  const [selectedGroups, setSelectedGroups] = useState<Map<string, string>>(new Map());
  const [importing, setImporting] = useState(false);

  useEffect(() => {
    if (!qrUrl) {
      setQrDataUrl(null);
      return;
    }
    QRCode.toDataURL(qrUrl, { width: 220, margin: 2 }).then(setQrDataUrl).catch(() => {});
  }, [qrUrl]);

  useEffect(() => {
    if (!loginId || connection.connected) return;
    const timer = window.setInterval(async () => {
      try {
        const res = await pollTelegramQrFn({ data: { loginId } });
        if (res.qrUrl && res.qrUrl !== qrUrl) setQrUrl(res.qrUrl);
        if (res.status === "need_password") {
          setNeed2fa(true);
        } else if (res.status === "authorized") {
          toast.success(`Telegram conectado (${res.accountLabel || "conta oficial"})!`);
          setLoginId(null);
          await onImported();
        } else if (res.status === "error" && res.error) {
          toast.error(res.error);
          setLoginId(null);
        }
      } catch {}
    }, 2200);
    return () => window.clearInterval(timer);
  }, [loginId, qrUrl, connection.connected, onImported]);

  async function loadGroups() {
    setLoadingGroups(true);
    try {
      const list = await listTelegramGroupsFn();
      setGroups(list);
    } catch (err: any) {
      toast.error(err?.message || "Erro ao listar grupos do Telegram.");
    } finally {
      setLoadingGroups(false);
    }
  }

  useEffect(() => {
    if (connection.connected) {
      loadGroups();
    }
  }, [connection.connected]);

  async function handleStartQr() {
    setStartingQr(true);
    setNeed2fa(false);
    try {
      const res = await startTelegramQrFn();
      setLoginId(res.loginId);
      setQrUrl(res.qrUrl);
    } catch (err: any) {
      toast.error(err?.message || "Erro ao iniciar QR Code do Telegram.");
    } finally {
      setStartingQr(false);
    }
  }

  async function handleSubmit2fa(e: React.FormEvent) {
    e.preventDefault();
    if (!loginId || !password2fa) return;
    try {
      const res = await submitTelegram2faFn({ data: { loginId, password: password2fa } });
      if (res.authorized) {
        toast.success(`Telegram conectado (${res.accountLabel})!`);
        setLoginId(null);
        setPassword2fa("");
        await onImported();
      }
    } catch (err: any) {
      toast.error(err?.message || "Senha 2FA inválida.");
    }
  }

  async function handleImportGroups() {
    setImporting(true);
    try {
      const payload = Array.from(selectedGroups.entries()).map(([id, title]) => ({ id, title }));
      const res = await importTelegramGroupsFn({ data: { groups: payload } });
      toast.success(`${res.importedCount} mídia(s) importada(s) dos grupos do Telegram!`);
      setSelectedGroups(new Map());
      await onImported();
    } catch (err: any) {
      toast.error(err?.message || "Erro ao importar mídias dos grupos.");
    } finally {
      setImporting(false);
    }
  }

  async function handleDisconnect() {
    try {
      await disconnectTelegramFn();
      toast.success("Conta Telegram desconectada.");
      await onImported();
      onClose();
    } catch (err: any) {
      toast.error(err?.message || "Erro ao desconectar Telegram.");
    }
  }

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0b0c10] text-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <Send className="h-5 w-5 text-sky-400" />
            <div>
              <h2 className="text-base font-semibold">Conectar Telegram</h2>
              <p className="text-xs text-zinc-400">
                Autenticação oficial MTProto por QR Code no app do Telegram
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
          {!envStatus.telegramMtprotoConfigured ? (
            <div className="space-y-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-200">
              <p className="font-semibold">Configuração de API oficial do Telegram necessária</p>
              <p className="text-xs text-amber-100/80">
                Para autenticação oficial MTProto por QR Code (que acessa seus grupos e histórico permitido),
                obtenha suas chaves em <span className="underline">https://my.telegram.org</span> e adicione
                no Netlify:
              </p>
              <ul className="list-disc space-y-1 pl-5 font-mono text-xs">
                <li>TELEGRAM_API_ID</li>
                <li>TELEGRAM_API_HASH</li>
              </ul>
              <p className="text-xs text-amber-100/80">
                Alternativa: <code className="rounded bg-black/40 px-1">TELEGRAM_BOT_TOKEN</code> para receber
                apenas novas mídias em grupos onde o bot for adicionado (Bot API não importa histórico antigo).
              </p>
            </div>
          ) : !connection.connected ? (
            <div className="space-y-4 rounded-xl border border-white/10 bg-white/[0.03] p-5">
              <div className="flex items-start gap-2.5 text-xs text-zinc-300">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                <div className="space-y-1">
                  <p>
                    No aplicativo oficial do Telegram no celular, vá em{" "}
                    <strong>Configurações → Dispositivos → Conectar Desktop</strong> e escaneie o QR Code
                    abaixo. A sessão fica criptografada exclusivamente no servidor.
                  </p>
                  <p className="text-[11px] text-amber-300/90">
                    Nota técnica: no plano serverless do Netlify, o QR Code MTProto pode expirar se a conexão
                    WebSocket for encerrada entre requisições. Caso o QR não conclua após escanear, utilize um
                    servidor dedicado com sessão persistente ou o Bot oficial (<code>TELEGRAM_BOT_TOKEN</code>)
                    para receber novas mídias automaticamente.
                  </p>
                </div>
              </div>

              {!loginId ? (
                <Button
                  type="button"
                  onClick={handleStartQr}
                  disabled={startingQr}
                  className="w-full gap-2 bg-sky-600 font-semibold text-white hover:bg-sky-500"
                >
                  {startingQr ? <Loader2 className="h-4 w-4 animate-spin" /> : <QrCode className="h-4 w-4" />}
                  GERAR QR CODE OFICIAL DO TELEGRAM
                </Button>
              ) : need2fa ? (
                <form onSubmit={handleSubmit2fa} className="space-y-3">
                  <p className="text-xs text-zinc-300">
                    Sua conta possui verificação em duas etapas (2FA) no Telegram. Informe sua senha 2FA:
                  </p>
                  <Input
                    type="password"
                    value={password2fa}
                    onChange={(e) => setPassword2fa(e.target.value)}
                    placeholder="Senha 2FA do Telegram"
                    className="border-white/15 bg-black/60 text-white"
                  />
                  <Button type="submit" className="w-full bg-sky-600 text-white hover:bg-sky-500">
                    Confirmar 2FA
                  </Button>
                </form>
              ) : (
                <div className="flex flex-col items-center gap-3 py-2">
                  {qrDataUrl && (
                    <img
                      src={qrDataUrl}
                      alt="QR Code oficial do Telegram"
                      className="rounded-xl border border-white/15 bg-white p-2"
                    />
                  )}
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <Loader2 className="h-3.5 w-3.5 animate-spin text-sky-400" />
                    Aguardando autorização no aplicativo do Telegram...
                  </div>
                </div>
              )}
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-sky-500/30 bg-sky-500/10 px-4 py-3 text-xs">
                <div>
                  <span className="font-semibold text-sky-300">Conectado:</span>{" "}
                  <span className="text-white">{connection.accountLabel}</span>
                </div>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={loadGroups}
                    disabled={loadingGroups}
                    className="h-8 gap-1.5 border-white/15 bg-black/40 text-xs"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Atualizar grupos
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

              <div className="max-h-72 space-y-1.5 overflow-y-auto rounded-xl border border-white/10 bg-black/40 p-3">
                {loadingGroups ? (
                  <div className="flex items-center justify-center py-10 text-xs text-zinc-400">
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Consultando grupos e canais...
                  </div>
                ) : groups.length === 0 ? (
                  <p className="py-8 text-center text-xs text-zinc-500">
                    Nenhum grupo ou canal encontrado nesta conta.
                  </p>
                ) : (
                  groups.map((grp) => {
                    const checked = selectedGroups.has(grp.id);
                    return (
                      <div
                        key={grp.id}
                        onClick={() => {
                          setSelectedGroups((prev) => {
                            const next = new Map(prev);
                            if (next.has(grp.id)) next.delete(grp.id);
                            else next.set(grp.id, grp.title);
                            return next;
                          });
                        }}
                        className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2.5 text-xs hover:border-white/20"
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          {checked ? (
                            <CheckSquare className="h-4 w-4 shrink-0 text-sky-400" />
                          ) : (
                            <Square className="h-4 w-4 shrink-0 text-zinc-400" />
                          )}
                          <Users className="h-4 w-4 shrink-0 text-zinc-400" />
                          <div className="min-w-0">
                            <div className="truncate font-medium text-white">{grp.title}</div>
                            <div className="text-[11px] text-zinc-500">
                              {grp.type}
                              {grp.participantsCount ? ` · ${grp.participantsCount} membros` : ""}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              <div className="flex justify-end">
                <Button
                  type="button"
                  onClick={handleImportGroups}
                  disabled={importing || selectedGroups.size === 0}
                  className="bg-sky-600 text-xs font-semibold text-white hover:bg-sky-500"
                >
                  {importing ? "Importando mídias..." : `Importar dos grupos selecionados (${selectedGroups.size})`}
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
