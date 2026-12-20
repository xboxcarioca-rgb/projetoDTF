import { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Heart,
  Maximize2,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";
import type { CoverflowConfig, GalleryImageItem } from "@/lib/gallery-types";

interface CoverflowStageProps {
  images: GalleryImageItem[];
  config: CoverflowConfig;
  activeIndex: number;
  onActiveIndexChange: (index: number) => void;
  onToggleFavorite: (img: GalleryImageItem) => void;
  onOpenFullscreen: (img: GalleryImageItem) => void;
  onUseInHalftone?: (img: GalleryImageItem) => void;
  onTrackDownload?: (img: GalleryImageItem) => void;
  onUpdateConfig: (patch: Partial<CoverflowConfig>) => void;
}

export function CoverflowStage({
  images,
  config,
  activeIndex,
  onActiveIndexChange,
  onToggleFavorite,
  onOpenFullscreen,
  onUseInHalftone,
  onTrackDownload,
  onUpdateConfig,
}: CoverflowStageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const [stageWidth, setStageWidth] = useState(1100);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setStageWidth(entry.contentRect.width);
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const safeIndex = images.length === 0 ? 0 : Math.max(0, Math.min(activeIndex, images.length - 1));

  const goNext = () => {
    if (images.length === 0) return;
    if (safeIndex < images.length - 1) {
      onActiveIndexChange(safeIndex + 1);
    } else if (config.loop) {
      onActiveIndexChange(0);
    }
  };

  const goPrev = () => {
    if (images.length === 0) return;
    if (safeIndex > 0) {
      onActiveIndexChange(safeIndex - 1);
    } else if (config.loop) {
      onActiveIndexChange(images.length - 1);
    }
  };

  // Navegação por teclado (setas esquerda/direita)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  // Autoplay com suporte a direção e loop
  useEffect(() => {
    if (!config.autoplay || images.length <= 1) return;
    const timer = window.setInterval(() => {
      if (config.autoplayDirection === "forward") {
        if (safeIndex < images.length - 1) {
          onActiveIndexChange(safeIndex + 1);
        } else if (config.loop) {
          onActiveIndexChange(0);
        } else {
          onUpdateConfig({ autoplay: false });
        }
      } else {
        if (safeIndex > 0) {
          onActiveIndexChange(safeIndex - 1);
        } else if (config.loop) {
          onActiveIndexChange(images.length - 1);
        } else {
          onUpdateConfig({ autoplay: false });
        }
      }
    }, config.autoplayIntervalMs);
    return () => window.clearInterval(timer);
  }, [
    config.autoplay,
    config.autoplayIntervalMs,
    config.autoplayDirection,
    config.loop,
    safeIndex,
    images.length,
    onActiveIndexChange,
    onUpdateConfig,
  ]);

  // Adapta tamanho do cartão em telas menores sem deformar
  const responsiveCardWidth = Math.min(config.cardWidth, Math.max(170, stageWidth - 88));
  const responsiveSpacing =
    stageWidth < 640 ? Math.min(config.cardSpacing, 58) : config.cardSpacing;
  const cardHeight = Math.min(config.galleryHeight - 76, Math.round(responsiveCardWidth * 1.18));

  const titleFontClass =
    config.titleFont === "display"
      ? "font-bold tracking-wide uppercase"
      : config.titleFont === "mono"
        ? "font-mono text-xs"
        : "font-medium";

  const borderShadowClass =
    config.cardBorderAndShadow === "neon"
      ? "border border-[#ea011a]/60 shadow-[0_24px_55px_rgba(234,1,26,0.28)]"
      : config.cardBorderAndShadow === "glass"
        ? "border border-white/25 shadow-[0_20px_50px_rgba(0,0,0,0.75)]"
        : config.cardBorderAndShadow === "minimal"
          ? "border border-white/10 shadow-xl"
          : "border-0 shadow-none";

  if (images.length === 0) {
    return (
      <div
        className="flex flex-col items-center justify-center rounded-2xl border border-white/10 p-8 text-center"
        style={{ height: config.galleryHeight, backgroundColor: config.backgroundColor }}
      >
        <Sparkles className="mb-3 h-10 w-10 text-[#ea011a]" />
        <h3 className="text-lg font-semibold text-white">Nenhuma imagem no DTFlexDrive ainda</h3>
        <p className="mt-1 max-w-md text-sm text-zinc-400">
          As estampas organizadas por categoria aparecerão aqui para visualização, download e uso no Halftone.
        </p>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative flex w-full select-none flex-col justify-between overflow-hidden rounded-2xl border border-white/10"
      style={{ height: config.galleryHeight, backgroundColor: config.backgroundColor }}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
        if (dx > 40) goPrev();
        else if (dx < -40) goNext();
        touchStartX.current = null;
      }}
    >
      {/* Palco 3D Coverflow */}
      <div
        className="relative flex flex-1 items-center justify-center overflow-hidden"
        style={{
          perspective: `${config.perspective}px`,
          perspectiveOrigin: "50% 50%",
        }}
      >
        <div
          className="relative flex h-full w-full items-center justify-center"
          style={{ transformStyle: "preserve-3d" }}
        >
          {images.map((img, idx) => {
            const offset = idx - safeIndex;
            const absOffset = Math.abs(offset);
            if (absOffset > config.visibleSideCount + 1) return null;

            const isCenter = offset === 0;
            const sign = offset < 0 ? -1 : 1;
            const translateX = isCenter
              ? 0
              : sign * (responsiveCardWidth * 0.42 + absOffset * responsiveSpacing);
            const translateZ = isCenter ? 40 : -config.depthOffset - (absOffset - 1) * 48;
            const rotateY = isCenter ? 0 : -sign * config.sideTiltDeg;
            const scale = isCenter ? 1.06 : Math.max(0.68, 0.88 - (absOffset - 1) * 0.08);
            const opacity =
              absOffset > config.visibleSideCount ? 0 : isCenter ? 1 : Math.max(0.35, 0.88 - absOffset * 0.14);

            return (
              <div
                key={img.id}
                onClick={() => {
                  if (isCenter) onOpenFullscreen(img);
                  else onActiveIndexChange(idx);
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    if (isCenter) onOpenFullscreen(img);
                    else onActiveIndexChange(idx);
                  }
                }}
                className={`group absolute cursor-pointer overflow-hidden bg-zinc-950/90 ${borderShadowClass}`}
                style={{
                  width: responsiveCardWidth,
                  height: cardHeight,
                  borderRadius: config.cardRadius,
                  transform: `translate3d(${translateX}px, 0px, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity,
                  zIndex: 100 - absOffset,
                  transition: `transform ${config.animationSpeedMs}ms cubic-bezier(0.22, 1, 0.36, 1), opacity ${config.animationSpeedMs}ms ease`,
                  willChange: "transform, opacity",
                }}
              >
                {config.showTitles && config.titlePosition === "top" && (
                  <div className="absolute inset-x-0 top-0 z-20 bg-gradient-to-b from-black/85 to-transparent px-3 py-2 text-center text-xs text-white">
                    <div className={`truncate ${titleFontClass}`}>{img.originalName}</div>
                  </div>
                )}

                <img
                  src={img.thumbnailUrl || img.secureRef}
                  alt={img.aiSubject || img.originalName}
                  loading={isCenter || absOffset <= 1 ? "eager" : "lazy"}
                  decoding="async"
                  fetchPriority={isCenter ? "high" : "low"}
                  draggable={false}
                  className="h-full w-full transition-transform duration-300 group-hover:scale-[1.02]"
                  style={{ objectFit: config.objectFit }}
                />

                {isCenter && (
                  <div className="absolute right-2.5 top-2.5 z-20 flex items-center gap-1.5 opacity-95 transition-opacity">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(img);
                      }}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-white backdrop-blur hover:bg-[#ea011a]"
                      title="Favoritar"
                    >
                      <Heart className={`h-4 w-4 ${img.isFavorite ? "fill-[#ea011a] text-[#ea011a]" : ""}`} />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenFullscreen(img);
                      }}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-white backdrop-blur hover:bg-[#ea011a]"
                      title="Tela cheia"
                    >
                      <Maximize2 className="h-4 w-4" />
                    </button>
                  </div>
                )}

                {config.showTitles && config.titlePosition === "overlay" && (
                  <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/90 via-black/60 to-transparent px-3 py-2.5 text-white">
                    <div className={`truncate text-sm ${titleFontClass}`}>{img.originalName}</div>
                    <div className="mt-0.5 flex items-center justify-between text-[11px] text-zinc-300">
                      <span>{img.aiCategory || "Sem categoria"}</span>
                      <span>{img.source === "google_drive" ? "Google Drive" : "Telegram"}</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Botões laterais */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Imagem anterior"
          className="absolute left-3 top-1/2 z-[120] flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/70 text-white backdrop-blur hover:border-[#ea011a] hover:bg-[#ea011a]"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Próxima imagem"
          className="absolute right-3 top-1/2 z-[120] flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/70 text-white backdrop-blur hover:border-[#ea011a] hover:bg-[#ea011a]"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Barra inferior com categoria e controle de Autoplay */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-black/65 px-4 py-2.5 text-xs text-zinc-300 backdrop-blur">
        <div className="min-w-0 flex-1">
          {images[safeIndex] ? (
            <div className="flex items-center gap-2">
              <span className="rounded bg-[#ea011a]/20 px-2.5 py-0.5 text-xs font-semibold text-[#ff6b7a]">
                {images[safeIndex].aiCategory || "Sem categoria"}
              </span>
              {images[safeIndex].aiSubject && (
                <span className={`truncate text-xs text-zinc-300 ${titleFontClass}`}>
                  {images[safeIndex].aiSubject}
                </span>
              )}
            </div>
          ) : (
            <span>
              {safeIndex + 1} / {images.length} imagens
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[11px] text-zinc-400">
            {safeIndex + 1} de {images.length}
          </span>
          <button
            type="button"
            onClick={() => onUpdateConfig({ autoplay: !config.autoplay })}
            className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-white hover:border-[#ea011a]"
          >
            {config.autoplay ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {config.autoplay ? "Pausar" : "Autoplay"}
          </button>
          {images[safeIndex] && (
            <a
              href={`${images[safeIndex].secureRef}&download=1`}
              onClick={() => onTrackDownload?.(images[safeIndex])}
              className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-white hover:border-emerald-400 hover:bg-emerald-500/20"
              title="Baixar estampa"
            >
              <Download className="h-3.5 w-3.5" />
              Baixar
            </a>
          )}
          {onUseInHalftone && images[safeIndex] && (
            <button
              type="button"
              onClick={() => onUseInHalftone(images[safeIndex])}
              className="rounded-md bg-[#ea011a] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#c80016]"
            >
              Usar no Halftone
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
