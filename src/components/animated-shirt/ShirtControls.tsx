import { Download, Film, Footprints, ImagePlus, LoaderCircle, Palette, Pause, Play, Shirt, Trash2, ZoomIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { BackgroundFit, Garment, PrintPlacement, PrintSettings } from "./ShirtScene";

const PLACEMENTS: [PrintPlacement, string][] = [["front", "Frente"], ["back", "Costas"], ["sleeveLeft", "Manga esquerda"], ["sleeveRight", "Manga direita"], ["pocket", "Bolso"]];
const GARMENTS: [Garment, string, boolean?][] = [["tshirt", "Camiseta"], ["tank", "Aguarde", true]];
import type { ShirtEffect } from "./shirt-data";

export type ShirtControlsProps = {
  shirtColor: string;
  backgroundColor: string;
  backgroundName: string;
  backgroundMode: "solid" | "image";
  printName: string;
  print: PrintSettings;
  effect: ShirtEffect;
  playing: boolean;
  ready: boolean;
  recording: boolean;
  progress: number;
  video: Blob | null;
  error: string;
  supported: boolean;
  setShirtColor: (color: string) => void;
  setBackgroundColor: (color: string) => void;
  setBackgroundMode: (mode: "solid" | "image") => void;
  setPrint: (patch: Partial<PrintSettings>) => void;
  setEffect: (effect: ShirtEffect) => void;
  setPlaying: (playing: boolean) => void;
  onUploadBackground: (file: File) => void;
  onRemoveBackground: () => void;
  bgFit: BackgroundFit;
  setBgFit: (patch: Partial<BackgroundFit>) => void;
  onUploadPrint: (file: File) => void;
  onRemovePrint: () => void;
  onRecord: () => void;
  onDownload: () => void;
};

function UploadBox({ label, hint, disabled, onFile }: { label: string; hint: string; disabled: boolean; onFile: (file: File) => void }) {
  return (
    <label className="flex min-h-24 cursor-pointer flex-col items-center justify-center gap-2 rounded-md border border-dashed border-border p-4 text-center text-sm hover:bg-muted/50">
      <ImagePlus className="size-6 text-primary" />
      <span className="font-medium">{label}</span>
      <span className="text-xs text-muted-foreground">{hint}</span>
      <input type="file" accept="image/png,image/jpeg,image/webp" aria-label={label} disabled={disabled} className="sr-only" onChange={e => { const f = e.target.files?.[0]; if (f) onFile(f); e.target.value = ""; }} />
    </label>
  );
}

export function ShirtControls(p: ShirtControlsProps) {
  return (
    <aside className="min-w-0 overflow-y-auto border-t bg-background p-5 lg:border-l lg:border-t-0" aria-label="Personalização da camisa">
      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-1">
        <section>
          <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold"><Palette className="size-4 text-primary" />Cor da camisa</h2>
          <label className="flex items-center gap-3 text-sm">
            <input type="color" aria-label="Cor da camisa" value={p.shirtColor} disabled={p.recording} onInput={e => p.setShirtColor(e.currentTarget.value)} onChange={e => p.setShirtColor(e.target.value)} className="h-11 w-14 cursor-pointer rounded border border-border bg-transparent p-1" />
            <span className="font-mono uppercase text-muted-foreground">{p.shirtColor}</span>
          </label>
          <h3 className="mb-2 mt-4 text-xs font-medium text-muted-foreground">Modelo</h3>
          <div className="grid grid-cols-2 gap-1">
            {GARMENTS.map(([id, label, comingSoon]) => <Button key={id} size="sm" variant={p.print.garment === id ? "secondary" : "outline"} disabled={p.recording || comingSoon} title={comingSoon ? "Em breve" : undefined} onClick={() => p.setPrint({ garment: id })}>{label}</Button>)}
          </div>
        </section>
        <section className="space-y-3">
          <h2 className="flex items-center gap-2 text-sm font-semibold"><Shirt className="size-4 text-primary" />Estampa na camisa</h2>
          <div className="grid grid-cols-2 gap-1">
            {PLACEMENTS.map(([id, label]) => <Button key={id} size="sm" variant={p.print.placement === id ? "secondary" : "outline"} disabled={p.recording} onClick={() => p.setPrint({ placement: id })}>{label}</Button>)}
          </div>
          {p.print.image ? (
            <>
              <div className="flex items-center gap-2"><span className="min-w-0 flex-1 truncate text-xs text-muted-foreground">{p.printName}</span><Button size="icon" variant="ghost" aria-label="Remover estampa" title="Remover estampa" disabled={p.recording} onClick={p.onRemovePrint}><Trash2 /></Button></div>
              <label className="block text-xs text-muted-foreground">Tamanho
                <input type="range" min={0.5} max={1.5} step={0.05} value={p.print.size} disabled={p.recording} onChange={e => p.setPrint({ size: Number(e.target.value) })} className="mt-1 w-full accent-primary" />
              </label>
              <label className="block text-xs text-muted-foreground">Altura
                <input type="range" min={-0.12} max={0.25} step={0.01} value={-p.print.offsetY} disabled={p.recording} onChange={e => p.setPrint({ offsetY: -Number(e.target.value) })} className="mt-1 w-full accent-primary" />
              </label>
            </>
          ) : (
            <UploadBox label="Envie a estampa" hint="PNG com fundo transparente, JPG ou WebP" disabled={p.recording} onFile={p.onUploadPrint} />
          )}
        </section>
        <section>
          <h2 className="mb-4 text-sm font-semibold">Cenário</h2>
          <div className="mb-4 grid grid-cols-2 gap-1">
            <Button variant={p.backgroundMode === "solid" ? "secondary" : "outline"} disabled={p.recording} onClick={() => p.setBackgroundMode("solid")}><Palette />Cor sólida</Button>
            <Button variant={p.backgroundMode === "image" ? "secondary" : "outline"} disabled={p.recording} onClick={() => p.setBackgroundMode("image")}><ImagePlus />Imagem</Button>
          </div>
          {p.backgroundMode === "solid" ? (
            <label className="flex items-center gap-3 text-sm">
              <input type="color" aria-label="Cor do cenário" value={p.backgroundColor} disabled={p.recording} onInput={e => p.setBackgroundColor(e.currentTarget.value)} onChange={e => p.setBackgroundColor(e.target.value)} className="h-11 w-14 cursor-pointer rounded border border-border bg-transparent p-1" />
              <span className="font-mono uppercase text-muted-foreground">{p.backgroundColor}</span>
            </label>
          ) : (
            <div className="space-y-3">
              <UploadBox label="Envie uma imagem para o fundo" hint="PNG, JPG ou WebP" disabled={p.recording} onFile={p.onUploadBackground} />
              {p.backgroundName && <div className="flex items-center gap-2"><span className="min-w-0 flex-1 truncate text-xs text-muted-foreground">{p.backgroundName}</span><Button size="icon" variant="ghost" aria-label="Remover imagem de fundo" title="Remover imagem de fundo" disabled={p.recording} onClick={p.onRemoveBackground}><Trash2 /></Button></div>}
              {p.backgroundName && (
                <div className="space-y-2 rounded-md border border-border p-3 text-xs">
                  <div className="flex items-center justify-between font-medium"><span>Ajustar cenário</span><Button size="sm" variant="ghost" disabled={p.recording} onClick={() => p.setBgFit({ zoom: 1, x: 0, y: 0 })}>Centralizar</Button></div>
                  {([["zoom", "Zoom", 1, 3, 0.05], ["x", "Horizontal", -1, 1, 0.02], ["y", "Vertical", -1, 1, 0.02]] as const).map(([k, label, min, max, step]) => (
                    <label key={k} className="flex items-center gap-2"><span className="w-20 text-muted-foreground">{label}</span><input type="range" min={min} max={max} step={step} value={p.bgFit[k]} disabled={p.recording} onChange={e => p.setBgFit({ [k]: Number(e.target.value) })} className="flex-1 accent-primary" /></label>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>
        <section className="space-y-3">
          <h2 className="text-sm font-semibold">Efeito</h2>
          <div className="grid grid-cols-2 gap-1">
            <Button variant={p.effect === "walk" ? "secondary" : "outline"} disabled={p.recording} onClick={() => p.setEffect("walk")}><Footprints />Andando</Button>
            <Button variant={p.effect === "zoom" ? "secondary" : "outline"} disabled={p.recording} onClick={() => p.setEffect("zoom")}><ZoomIn />Zoom lento</Button>
          </div>
          <Button variant="outline" className="w-full" disabled={!p.ready || p.recording} onClick={() => p.setPlaying(!p.playing)}>{p.playing ? <Pause /> : <Play />}{p.playing ? "Pausar animação" : "Continuar animação"}</Button>
        </section>
        <section className="space-y-3 sm:col-span-2 lg:col-span-1">
          <h2 className="text-sm font-semibold">Vídeo</h2>
          <Button className="w-full" disabled={!p.ready || p.recording || !p.supported} onClick={p.onRecord}>{p.recording ? <LoaderCircle className="animate-spin" /> : <Film />}{p.recording ? `Gerando MP4 · ${p.progress}%` : "Gerar vídeo"}</Button>
          {p.recording && <progress className="h-1 w-full accent-primary" value={p.progress} max={100} aria-label="Progresso do vídeo" />}
          {p.recording && <p className="text-xs text-muted-foreground">Gerando o vídeo para WhatsApp. Não feche nem troque de tela.</p>}
          {p.video && <Button className="w-full bg-success text-success-foreground hover:bg-success/90" onClick={p.onDownload}><Download />Baixar vídeo pronto</Button>}
          {p.video && (p.video.type.startsWith("video/mp4")
            ? <p className="text-xs text-muted-foreground">MP4 em Full HD a 60 fps, compatível com WhatsApp. Envie como documento para não perder qualidade.</p>
            : <p className="text-xs text-warning">Este navegador só gera WebM, que o WhatsApp não aceita. Use o Chrome ou Safari atualizado para MP4.</p>)}
          {!p.supported && <p className="text-sm text-warning">Este navegador não permite gravar vídeo. Abra no Chrome ou Safari atualizado.</p>}
          {p.error && <p role="alert" className="text-sm text-destructive">{p.error}</p>}
        </section>
      </div>
    </aside>
  );
}
