import { useEffect, useState } from "react";

const libraryArts = Object.entries(
  import.meta.glob<string>("/src/assets/library-showcase/library-*.jpg", {
    eager: true,
    import: "default",
    query: "?url",
  }),
)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src]) => src);

const fallbackPrints = Object.entries(
  import.meta.glob<string>("/src/assets/catalog/print-*.jpg", {
    eager: true,
    import: "default",
    query: "?url",
  }),
)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src]) => src);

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
  "Hip-hop",
];

const SHOWCASE_ITEMS = (libraryArts.length >= 20 ? libraryArts : [...libraryArts, ...fallbackPrints])
  .slice(0, 20)
  .map((src, i) => ({
    id: `showcase-${i + 1}`,
    src,
    category: LABELS[i] ?? "Estampa DTF",
    code: `#${String(i + 1).padStart(3, "0")}`,
  }));

/**
 * Vitrine 3D em loop contínuo na Landing Page (apenas demonstração visual).
 * Sem botões de download, sem link direto e com proteção contra clique direito/arrasto.
 */
export function LandingShowcaseGallery() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (SHOWCASE_ITEMS.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SHOWCASE_ITEMS.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, []);

  if (SHOWCASE_ITEMS.length === 0) return null;

  const total = SHOWCASE_ITEMS.length;

  return (
    <section
      id="vitrine-3d"
      className="relative overflow-hidden border-b border-border/60 bg-[#060608] py-14 select-none"
      onContextMenu={(e) => e.preventDefault()}
    >
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ea011a]/40 bg-[#ea011a]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#ff707e]">
          DTFlexDrive · Preview Exclusivo
        </span>
        <h2 className="mt-3 text-2xl font-extrabold uppercase tracking-tight text-white sm:text-3xl">
          +20 Estampas Prontas <span className="text-[#ea011a]">em Destaque</span>
        </h2>
        <p className="mx-auto mt-1.5 max-w-xl text-xs text-zinc-400 sm:text-sm">
          Visualização protegida das estampas organizadas por categoria dentro da plataforma.
        </p>
      </div>

      {/* Palco 3D em loop contínuo */}
      <div
        className="relative mx-auto mt-8 flex h-[340px] w-full max-w-6xl items-center justify-center overflow-hidden sm:h-[420px]"
        style={{ perspective: "1200px", perspectiveOrigin: "50% 50%" }}
        onContextMenu={(e) => e.preventDefault()}
      >
        <div
          className="relative flex h-full w-full items-center justify-center"
          style={{ transformStyle: "preserve-3d" }}
        >
          {SHOWCASE_ITEMS.map((item, idx) => {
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

            return (
              <div
                key={item.id}
                className="pointer-events-none absolute overflow-hidden rounded-2xl border border-[#ea011a]/45 bg-zinc-950 shadow-[0_24px_55px_rgba(234,1,26,0.22)]"
                style={{
                  width: 240,
                  height: 300,
                  transform: `translate3d(${translateX}px, 0px, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity,
                  zIndex: 50 - absOffset,
                  transition: "transform 650ms cubic-bezier(0.22, 1, 0.36, 1), opacity 650ms ease",
                  willChange: "transform, opacity",
                }}
                onContextMenu={(e) => e.preventDefault()}
                onDragStart={(e) => e.preventDefault()}
              >
                <img
                  src={item.src}
                  alt={`${item.code} - ${item.category}`}
                  loading={absOffset <= 1 ? "eager" : "lazy"}
                  decoding="async"
                  draggable={false}
                  className="pointer-events-none h-full w-full select-none object-cover"
                  style={{ WebkitUserDrag: "none" } as React.CSSProperties}
                />
                {/* Escudo transparente que impede clique direito, salvar imagem e arrasto */}
                <div
                  className="pointer-events-auto absolute inset-0 z-20"
                  onContextMenu={(e) => e.preventDefault()}
                  onDragStart={(e) => e.preventDefault()}
                />
                <div className="absolute inset-x-0 bottom-0 z-30 flex items-center justify-between bg-gradient-to-t from-black/90 via-black/55 to-transparent px-3 py-2 text-[11px] font-semibold text-white">
                  <span>{item.code}</span>
                  <span className="rounded bg-[#ea011a]/80 px-1.5 py-0.5 text-[10px]">
                    {item.category}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Indicador discreto de loop */}
      <div className="mt-2 flex items-center justify-center gap-1.5">
        {SHOWCASE_ITEMS.map((item, idx) => (
          <span
            key={item.id}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              idx === activeIndex ? "w-5 bg-[#ea011a]" : "w-1.5 bg-white/20"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
