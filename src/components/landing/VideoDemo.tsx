import { Play, Zap } from "lucide-react";
import heroVideo from "@/assets/hero-video.mp4.asset.json";

export function VideoDemo() {
  return (
    <section className="relative border-y border-border/60 bg-background py-14 sm:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_auto]">
        <div className="max-w-xl space-y-5">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-primary">
            <Zap className="h-4 w-4" /> Demonstração
          </p>
          <h2 className="text-3xl leading-tight sm:text-5xl">Veja o halftone em ação</h2>
          <p className="max-w-md text-base leading-7 text-foreground/80">
            Assista à ferramenta transformando uma imagem comum em arte pronta para impressão DTF — direto no navegador, sem instalar nada.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
            <span>Processamento em segundos</span>
            <span className="text-accent">300 DPI</span>
            <span>Sem software pesado</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xs sm:max-w-sm">
          <div className="pointer-events-none absolute -inset-3 rounded-2xl border border-primary/40 opacity-60" />
          <article className="relative overflow-hidden rounded-xl border border-border/70 bg-card shadow-[var(--shadow-panel)]">
            <div className="flex items-center justify-between gap-3 border-b border-border/60 px-4 py-3">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-muted-foreground">Vídeo real</p>
              <span className="flex items-center gap-1.5 rounded-full bg-primary/15 px-2.5 py-1 text-[11px] font-bold text-primary">
                <Play className="h-3 w-3 fill-current" /> Halftone
              </span>
            </div>
            <div className="aspect-[9/16] max-h-[520px] w-full bg-black">
              <video
                src={heroVideo.url}
                autoPlay
                loop
                muted
                playsInline
                controls
                preload="metadata"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
