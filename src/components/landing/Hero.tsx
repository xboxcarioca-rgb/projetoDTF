import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, Play } from "lucide-react";
import { Link } from "@tanstack/react-router";
import heroImage from "@/assets/collection-covers.jpg";
import { Button } from "@/components/ui/button";

const banners = Object.entries(import.meta.glob<string>("/src/assets/hero-banners/banner-*.jpg", { eager: true, import: "default", query: "?url" })).sort(([a], [b]) => a.localeCompare(b)).map(([, src]) => src);
const slides = [heroImage, ...banners];

export function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setActive((i) => (i + 1) % slides.length), 5000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="relative isolate overflow-hidden bg-background">
      {slides.map((src, i) => (
        <img key={src} src={src} alt={i === 0 ? "Coleções de estampas gaming, música, esportes e streetwear" : "Artes da biblioteca DTFLEXPRO"} width={1536} height={i === 0 ? 1024 : 640} fetchPriority={i === 0 ? "high" : undefined} loading={i === 0 ? undefined : "lazy"} aria-hidden={i !== active} className={`absolute inset-0 -z-20 h-full w-full object-cover transition-opacity duration-1000 ${i === active ? "opacity-100" : "opacity-0"}`} />
      ))}
      <div className="catalog-hero-shade absolute inset-0 -z-10" />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:py-20">
        <div className="max-w-xl">
          <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase"><span className="text-2xl text-primary">D</span> Artes. Estampas. Possibilidades.</p>
          <h1 className="text-5xl leading-tight sm:text-7xl">DTFLEXPRO</h1>
          <p className="mt-3 text-xl font-bold sm:text-2xl">Da sua ideia à próxima grande estampa.</p>
          <p className="mt-5 max-w-md text-base leading-7 text-foreground/80">Halftone profissional, coleções de artes e mockups para dar vida à sua produção. Tudo em um só lugar.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild size="lg"><a href="#precos"><Play className="size-4 fill-current" /> Escolher meu plano <ArrowDown className="size-4" /></a></Button>
            <Button asChild size="lg" variant="secondary"><Link to="/app">Acessar plataforma <ArrowUpRight className="size-4" /></Link></Button>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground"><span>Halftone profissional</span><span className="text-accent">300 DPI</span><span>Mockups & biblioteca</span></div>
        </div>
      </div>
      <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {slides.map((_, i) => (
          <button key={i} type="button" aria-label={`Ver imagem ${i + 1}`} onClick={() => setActive(i)} className={`h-1.5 rounded-full transition-all duration-500 ${i === active ? "w-6 bg-primary" : "w-1.5 bg-foreground/40 hover:bg-foreground/70"}`} />
        ))}
      </div>
    </section>
  );
}
