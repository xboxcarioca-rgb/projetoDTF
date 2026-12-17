import { Link } from "@tanstack/react-router";
import { ChevronRight, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";

const covers = Object.entries(import.meta.glob<string>("/src/assets/catalog/cover-*.jpg", { eager: true, import: "default", query: "?url" })).sort(([a], [b]) => a.localeCompare(b)).map(([, src]) => src);
const prints = Object.entries(import.meta.glob<string>("/src/assets/catalog/print-*.jpg", { eager: true, import: "default", query: "?url" })).sort(([a], [b]) => a.localeCompare(b)).map(([, src]) => src);
const libraryArts = Object.entries(import.meta.glob<string>("/src/assets/library-showcase/library-*.jpg", { eager: true, import: "default", query: "?url" })).sort(([a], [b]) => a.localeCompare(b)).map(([, src]) => src);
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
  "Hip-hop",
];

type Art = { src: string; title: string; label: string; library: boolean };

// Alterna 1 arte da biblioteca a cada 2 estampas demonstrativas.
function mix(): Art[] {
  const lib: Art[] = libraryArts.map((src, i) => ({ src, title: libraryFolders[i] ?? "Biblioteca", label: "Biblioteca DTFLEXPRO", library: true }));
  const demo: Art[] = prints.map((src, i) => ({ src, title: `Estampa ${String(i + 1).padStart(2, "0")}`, label: "Demonstração · DTF", library: false }));
  const out: Art[] = [];
  let l = 0;
  let d = 0;
  while (l < lib.length || d < demo.length) {
    if (l < lib.length) out.push(lib[l++]!);
    for (let k = 0; k < 2 && d < demo.length; k++) out.push(demo[d++]!);
  }
  return out;
}
const mixed = mix();
const half = Math.ceil(mixed.length / 2);
const rowA = mixed.slice(0, half);
const rowB = mixed.slice(half);

function CarouselRow({ items, reverse = false }: { items: Art[]; reverse?: boolean }) {
  return (
    <div className="art-carousel relative overflow-hidden">
      <div className={`art-carousel-track flex w-max gap-3 sm:gap-4 ${reverse ? "art-carousel-reverse" : ""}`}>
        {[...items, ...items].map((art, i) => (
          <Link key={i} to="/app" aria-hidden={i >= items.length} tabIndex={i >= items.length ? -1 : undefined} className="group w-32 shrink-0 sm:w-40 lg:w-44">
            <div className="gta-folder relative aspect-[4/5] overflow-hidden rounded-sm border border-border bg-background">
              <img src={art.src} alt={art.library ? `Arte da biblioteca: ${art.title}` : art.title} width={320} height={400} loading="lazy" className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110" />
              {art.library && <span className="absolute left-2 top-2 rounded-sm bg-primary px-1.5 py-0.5 text-[10px] font-bold uppercase text-primary-foreground">Biblioteca</span>}
            </div>
            <p className="mt-2 truncate text-sm font-semibold">{art.title}</p>
            <p className="truncate text-xs text-muted-foreground">{art.label}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

const categories = ["Jogos", "Artistas", "Esportes", "Anime", "Streetwear", "Automotivo"];

export function PrintCatalog() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14" aria-label="Coleções de estampas">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div><p className="mb-2 text-xs font-bold uppercase text-primary">Universo DTFLEXPRO</p><h2 className="text-2xl sm:text-3xl">Sua próxima coleção começa aqui.</h2></div>
        <Button asChild variant="ghost" className="hidden sm:inline-flex"><Link to="/login" search={{ code: "", email: "", expired: "" }}>Explorar biblioteca <ChevronRight className="size-4" /></Link></Button>
      </div>
      <div className="art-carousel art-carousel-slow relative overflow-hidden pb-5">
        <div className="art-carousel-track flex w-max gap-3 sm:gap-4">
          {[...covers, ...covers].map((src, i) => {
            const dup = i >= covers.length;
            const idx = i % covers.length;
            return (
              <Link key={i} to="/login" search={{ code: "", email: "", expired: "" }} aria-hidden={dup} tabIndex={dup ? -1 : undefined} className="gta-folder group relative aspect-[2/3] w-36 shrink-0 overflow-hidden rounded-sm bg-card sm:w-44 lg:w-52">
                <img src={src} alt={dup ? "" : `Coleção ${categories[idx]}`} width={512} height={512} loading="lazy" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                <span className="absolute left-3 top-3 text-xl font-bold text-primary">D</span>
                <div className="absolute inset-x-3 bottom-4"><p className="mb-1 text-[10px] font-semibold uppercase text-muted-foreground">Coleção exclusiva</p><h3 className="text-xl uppercase sm:text-2xl">{categories[idx]}</h3></div>
              </Link>
            );
          })}
        </div>
      </div>
      <div className="mb-4 mt-8 flex items-center justify-between gap-3">
        <div><h2 className="flex items-center gap-2 text-xl sm:text-2xl"><Flame className="size-5 text-primary" /> Em destaque</h2><p className="mt-1 text-sm text-muted-foreground">Artes da biblioteca misturadas com estampas demonstrativas · sem ranking real de downloads</p></div>
      </div>
      <div className="space-y-4" aria-label="Carrossel de artes">
        <CarouselRow items={rowA} />
        <CarouselRow items={rowB} reverse />
      </div>
    </section>
  );
}