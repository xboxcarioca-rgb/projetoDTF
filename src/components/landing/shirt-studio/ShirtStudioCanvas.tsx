import { useCallback, useEffect, useRef, useState } from "react";
import * as fabric from "fabric";
import { Download, Image as ImageIcon, Minus, Plus, Smartphone, Trash2, Upload } from "lucide-react";
import { deliverFile, downloadBlob, isTouchDevice } from "@/lib/deliver-file";
import { Button } from "@/components/ui/button";
import { ShirtMockup, getShirtSrc, type ShirtModel, type ShirtSide } from "./ShirtMockup";
import { cn } from "@/lib/utils";
import { getMockupModel, MOCKUP_MODELS } from "./mockup-catalog";
import { MockupImage } from "./MockupImage";

// A3 proportion (297 x 420mm)
const STAGE_W = 500;
const STAGE_H = 707;

type FrameFormat = "a3" | "retrato";
const FRAMES: Record<FrameFormat, { label: string; ratio: number; w: number; h: number }> = {
  a3: { label: "A3", ratio: 297 / 420, w: STAGE_W * 4, h: STAGE_H * 4 },
  retrato: { label: "Retrato 9:16", ratio: 9 / 16, w: 2160, h: 3840 },
};
const ZOOM_MIN = 0.5;
const ZOOM_MAX = 2;

function dataUrlToBlob(dataUrl: string) {
  const [head, body] = dataUrl.split(",");
  const type = /data:([^;]+)/.exec(head)?.[1] ?? "image/png";
  const bytes = Uint8Array.from(atob(body), (c) => c.charCodeAt(0));
  return new Blob([bytes], { type });
}

const MODELS = MOCKUP_MODELS;

const SIDES: { id: ShirtSide; label: string }[] = [
  { id: "frente", label: "Frente" },
  { id: "costas", label: "Costas" },
  { id: "lado-esq", label: "Lado Esq." },
  { id: "lado-dir", label: "Lado Dir." },
];

const SHIRT_COLORS = [
  "#ffffff",
  "#111111",
  "#6b7280",
  "#1e3a8a",
  "#b91c1c",
  "#15803d",
  "#f59e0b",
  "#7c3aed",
  "#ec4899",
  "#0f766e",
];

export default function ShirtStudioCanvas({ watermark = true }: { watermark?: boolean }) {
  const canvasElRef = useRef<HTMLCanvasElement | null>(null);
  const fabricRef = useRef<fabric.Canvas | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);
  const bgFileRef = useRef<HTMLInputElement | null>(null);
  const statesRef = useRef<Record<string, string>>({});

  const [model, setModel] = useState<ShirtModel>("homem-costas");
  const [modelSearch, setModelSearch] = useState("");
  const selectedModel = getMockupModel(model);
  const chooseModel = (id: string) => {
    setReady(null);
    setModel(id);
    const next = getMockupModel(id);
    if (!next.sides.includes(side)) setSide(next.sides[0]);
    const canvas = fabricRef.current;
    if (canvas) {
      canvas.getObjects().forEach((object) => {
        object.set({ left: STAGE_W * (next.artCenter?.[0] ?? 0.5), top: STAGE_H * (next.artCenter?.[1] ?? 0.5) });
        object.scaleToWidth(STAGE_W * (next.artWidth ?? 0.5));
        object.setCoords();
      });
      canvas.requestRenderAll();
    }
  };
  const [side, setSide] = useState<ShirtSide>("frente");
  const [shirtColor, setShirtColor] = useState("#111111");
  const [studioBg, setStudioBg] = useState("#0e1116");
  const [studioBgImage, setStudioBgImage] = useState<string | null>(null);
  const [bgOpacity, setBgOpacity] = useState(100);
  const [hasArt, setHasArt] = useState(false);
  const [frame, setFrame] = useState<FrameFormat>("a3");
  const [zoom, setZoom] = useState(1);
  const [ready, setReady] = useState<{ blob: Blob; filename: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const deliver = (blob: Blob, filename: string) => {
    // On phones the file is prepared first; a second tap opens the save/share sheet.
    if (isTouchDevice()) setReady({ blob, filename });
    else downloadBlob(blob, filename);
  };
  useEffect(() => {
    requestAnimationFrame(() => {
      try { fabricRef.current?.calcOffset(); } catch { /* disposed */ }
    });
  }, [frame, zoom]);
  const sideRef = useRef<ShirtSide>(side);

  // init fabric
  useEffect(() => {
    if (!canvasElRef.current) return;
    const canvas = new fabric.Canvas(canvasElRef.current, {
      width: STAGE_W,
      height: STAGE_H,
      backgroundColor: "transparent",
      preserveObjectStacking: true,
      selection: false,
    });
    // O wrapper .canvas-container criado pelo fabric precisa ocupar exatamente
    // a mesma caixa do mockup, senão o clique/arraste fica deslocado da arte.
    canvas.setDimensions({ width: "100%", height: "100%" }, { cssOnly: true });
    const recalc = () => {
      if (!canvas.lowerCanvasEl) return;
      try {
        canvas.calcOffset();
      } catch {
        /* canvas já descartado */
      }
    };

    window.addEventListener("resize", recalc);
    window.addEventListener("scroll", recalc, true);
    requestAnimationFrame(recalc);
    fabricRef.current = canvas;
    const sync = () => setHasArt(canvas.getObjects().length > 0);
    canvas.on("object:added", sync);
    canvas.on("object:removed", sync);
    return () => {
      window.removeEventListener("resize", recalc);
      window.removeEventListener("scroll", recalc, true);
      void canvas.dispose();
      fabricRef.current = null;
    };
  }, []);

  // persist / restore art per side
  useEffect(() => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    const prev = sideRef.current;
    if (prev !== side) {
      statesRef.current[prev] = JSON.stringify(canvas.toJSON());
      sideRef.current = side;
      canvas.clear();
      canvas.backgroundColor = "transparent";
      const saved = statesRef.current[side];
      if (saved) {
        void canvas.loadFromJSON(saved).then((c) => {
          c.getObjects().forEach((o) => styleHandles(o));
          c.requestRenderAll();
          setHasArt(c.getObjects().length > 0);
        });
      } else {
        canvas.requestRenderAll();
        setHasArt(false);
      }
    }
  }, [side]);

  const styleHandles = (obj: fabric.FabricObject) => {
    obj.set({
      cornerColor: "#3b82f6",
      cornerStyle: "circle",
      transparentCorners: false,
      borderColor: "#3b82f6",
      cornerSize: 10,
    });
  };

  const handleFile = useCallback(async (file: File) => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    const url = URL.createObjectURL(file);
    try {
      const img = await fabric.FabricImage.fromURL(url, { crossOrigin: "anonymous" });
      // free placement: no clip, just fit comfortably inside the stage
      const scale = Math.min(
        (STAGE_W * (getMockupModel(model).artWidth ?? 0.5)) / (img.width || 1),
        (STAGE_H * 0.5) / (img.height || 1),
      );
      img.set({
        originX: "center",
        originY: "center",
        left: STAGE_W * (getMockupModel(model).artCenter?.[0] ?? 0.5),
        top: STAGE_H * (getMockupModel(model).artCenter?.[1] ?? 0.5),
        scaleX: scale,
        scaleY: scale,
      });
      styleHandles(img);
      canvas.add(img);
      canvas.setActiveObject(img);
      canvas.requestRenderAll();
    } finally {
      URL.revokeObjectURL(url);
    }
  }, [model]);

  const removeActive = () => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    const active = canvas.getActiveObjects();
    if (active.length) active.forEach((o) => canvas.remove(o));
    else canvas.getObjects().forEach((o) => canvas.remove(o));
    canvas.discardActiveObject();
    canvas.requestRenderAll();
  };

  const loadImg = (src: string) =>
    new Promise<HTMLImageElement>((resolve, reject) => {
      const i = new Image();
      i.crossOrigin = "anonymous";
      i.onload = () => resolve(i);
      i.onerror = reject;
      i.src = src;
    });

  // Exports the full mockup: studio background + colored shirt + artwork
  const exportMockup = async () => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    canvas.discardActiveObject();
    canvas.requestRenderAll();

    const scale = 4;
    const W = STAGE_W * scale;
    const H = STAGE_H * scale;

    const out = document.createElement("canvas");
    out.width = W;
    out.height = H;
    const ctx = out.getContext("2d");
    if (!ctx) return;


    const shirt = await loadImg(getShirtSrc(model, sideRef.current));
    const tint = await loadImg(selectedModel.tintSrc);
    // contain fit
    const r = Math.min(W / shirt.width, H / shirt.height);
    const sw = shirt.width * r;
    const sh = shirt.height * r;
    const sx = (W - sw) / 2;
    const sy = (H - sh) / 2;

    const layer = document.createElement("canvas");
    layer.width = W;
    layer.height = H;
    const lctx = layer.getContext("2d");
    if (!lctx) return;
    if (sideRef.current === "lado-dir") {
      lctx.translate(W, 0);
      lctx.scale(-1, 1);
    }
    lctx.drawImage(shirt, sx, sy, sw, sh);
    ctx.drawImage(layer, 0, 0);

    // shirt tint: color fill clipped to the shirt shape, folds multiplied on top
    const tintLayer = document.createElement("canvas");
    tintLayer.width = W;
    tintLayer.height = H;
    const tctx = tintLayer.getContext("2d");
    if (!tctx) return;
    tctx.drawImage(tint, sx, sy, sw, sh);
    tctx.globalCompositeOperation = "source-in";
    tctx.fillStyle = shirtColor;
    tctx.fillRect(0, 0, W, H);
    tctx.globalCompositeOperation = "multiply";
    tctx.drawImage(tint, sx, sy, sw, sh);
    // restore shirt alpha (multiply can bleed outside)
    tctx.globalCompositeOperation = "destination-in";
    tctx.drawImage(tint, sx, sy, sw, sh);
    ctx.drawImage(tintLayer, 0, 0);

    // artwork on top
    const artUrl = canvas.toDataURL({
      format: "png",
      multiplier: scale,
      left: 0,
      top: 0,
      width: STAGE_W,
      height: STAGE_H,
      enableRetinaScaling: false,
    });
    const art = await loadImg(artUrl);
    ctx.drawImage(art, 0, 0, W, H);

    // watermark
    if (watermark) {
      ctx.save();
      ctx.translate(W / 2, H / 2);
      ctx.rotate((-30 * Math.PI) / 180);
      ctx.font = `700 ${Math.round(W / 7)}px Inter, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "rgba(255,255,255,0.28)";
      ctx.fillText("DTFLEXPRO", 0, 0);
      ctx.restore();
    }

    // Final frame (A3 or portrait 9:16) with studio background and zoomed stage.
    const f = FRAMES[frame];
    const final = document.createElement("canvas");
    final.width = f.w;
    final.height = f.h;
    const fctx = final.getContext("2d");
    if (!fctx) return;
    fctx.save();
    fctx.globalAlpha = bgOpacity / 100;
    fctx.fillStyle = studioBg;
    fctx.fillRect(0, 0, f.w, f.h);
    if (studioBgImage) {
      const bg = await loadImg(studioBgImage);
      const br = Math.max(f.w / bg.width, f.h / bg.height);
      fctx.drawImage(bg, (f.w - bg.width * br) / 2, (f.h - bg.height * br) / 2, bg.width * br, bg.height * br);
    }
    fctx.restore();
    const dw = f.w * zoom;
    const dh = dw * (H / W);
    fctx.imageSmoothingQuality = "high";
    fctx.drawImage(out, (f.w - dw) / 2, (f.h - dh) / 2, dw, dh);
    deliver(dataUrlToBlob(final.toDataURL("image/png")), `dtflexpro-mockup-${model}-${sideRef.current}-${frame}.png`);
  };

  return (
    <div className="grid min-w-0 gap-4 sm:gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
      {/* Preview — A3 */}
      <div
        className="relative flex min-w-0 flex-col items-center justify-center gap-3 overflow-hidden rounded-lg border border-border bg-card/40 p-2 shadow-[var(--shadow-panel)] sm:p-6"
      >
        <div
          className="relative flex w-full items-center justify-center overflow-hidden rounded-md transition-colors"
          style={{
            maxWidth: frame === "retrato" ? 340 : 420,
            aspectRatio: String(FRAMES[frame].ratio),
          }}
        >
          <div
            className="absolute inset-0 transition-opacity"
            style={{
              backgroundColor: studioBg,
              backgroundImage: studioBgImage ? `url(${studioBgImage})` : undefined,
              backgroundSize: "cover",
              backgroundPosition: "center",
              opacity: bgOpacity / 100,
            }}
          />
        <div
          className="relative shrink-0 [&_.canvas-container]:!absolute [&_.canvas-container]:!inset-0 [&_.canvas-container]:!h-full [&_.canvas-container]:!w-full [&_canvas]:!h-full [&_canvas]:!w-full"
          style={{ aspectRatio: "297 / 420", width: `${zoom * 100}%` }}
        >
          <div className="pointer-events-none absolute inset-0">
            <ShirtMockup model={model} side={side} color={shirtColor} />
          </div>
          <div className="absolute inset-0">
            <canvas ref={canvasElRef} width={STAGE_W} height={STAGE_H} className="absolute inset-0" />
          </div>
        </div>
        </div>
        <div className="flex w-full max-w-[420px] flex-wrap items-center justify-center gap-2">
          {(Object.keys(FRAMES) as FrameFormat[]).map((id) => (
            <Button key={id} size="sm" variant={frame === id ? "default" : "outline"} className="h-11 sm:h-9" onClick={() => setFrame(id)}>
              {id === "retrato" && <Smartphone className="h-4 w-4" />}
              {FRAMES[id].label}
            </Button>
          ))}
          <div className="flex items-center gap-1">
            <Button size="icon" variant="outline" className="h-11 w-11 sm:h-9 sm:w-9" aria-label="Diminuir zoom" onClick={() => setZoom((z) => Math.max(ZOOM_MIN, +(z - 0.1).toFixed(2)))}>
              <Minus className="h-4 w-4" />
            </Button>
            <input type="range" aria-label="Zoom" min={ZOOM_MIN} max={ZOOM_MAX} step={0.05} value={zoom} onChange={(e) => setZoom(Number(e.target.value))} className="w-24 accent-primary" />
            <Button size="icon" variant="outline" className="h-11 w-11 sm:h-9 sm:w-9" aria-label="Aumentar zoom" onClick={() => setZoom((z) => Math.min(ZOOM_MAX, +(z + 0.1).toFixed(2)))}>
              <Plus className="h-4 w-4" />
            </Button>
            <span className="w-12 text-center text-xs text-muted-foreground">{Math.round(zoom * 100)}%</span>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="min-w-0 space-y-5 rounded-lg border border-border bg-card/70 p-3 backdrop-blur sm:space-y-6 sm:p-6">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Modelo · 4 opções</p>
          <input aria-label="Pesquisar modelo" placeholder="Pesquisar modelo…" value={modelSearch} onChange={(e) => setModelSearch(e.target.value)} className="mb-3 h-11 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground" />
          <div className="grid max-h-96 grid-cols-2 gap-2 overflow-y-auto pr-1">
            {MODELS.filter(m => m.label.toLocaleLowerCase().includes(modelSearch.toLocaleLowerCase())).map((m) => (
              <Button
                key={m.id}
                type="button"
                variant="outline"
                onClick={() => chooseModel(m.id)}
                aria-pressed={model === m.id}
                className={cn(
                  "h-auto min-h-11 flex-col gap-1 whitespace-normal rounded-md border px-2 py-2 text-sm font-medium transition-all hover:border-primary hover:bg-primary/10 sm:px-3",
                  model === m.id ? "border-primary bg-primary/15 text-foreground" : "border-border text-muted-foreground",
                )}
              >
                <MockupImage src={m.src} alt="" loading="lazy" width={72} height={80} className="h-20 w-full object-contain" />
                {m.label}
              </Button>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Lado da peça</p>
          <div className="grid grid-cols-2 gap-2">
            {SIDES.filter(s => selectedModel.sides.includes(s.id)).map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSide(s.id)}
                className={cn(
                  "min-h-11 rounded-md border px-2 py-2 text-sm font-medium transition-all hover:border-accent hover:bg-accent/10 sm:px-3",
                  side === s.id ? "border-accent bg-accent/15 text-foreground" : "border-border text-muted-foreground",
                )}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Cor da camisa</p>
          <div className="flex flex-wrap gap-2">
            {SHIRT_COLORS.map((c) => (
              <button
                key={c}
                type="button"
                aria-label={`Cor ${c}`}
                onClick={() => setShirtColor(c)}
                className={cn(
                   "h-11 w-11 rounded-full border-2 transition-transform hover:scale-110 sm:h-9 sm:w-9",
                  shirtColor === c ? "border-primary ring-2 ring-primary/40" : "border-border",
                )}
                style={{ backgroundColor: c }}
              />
            ))}
            <label className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-2 border-border">
              <input
                type="color"
                value={shirtColor}
                onChange={(e) => setShirtColor(e.target.value)}
                className="h-6 w-6 cursor-pointer border-0 bg-transparent p-0"
              />
            </label>
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Fundo do estúdio</p>
          <div className="flex items-center gap-3">
            <input
              type="color"
              value={studioBg}
              onChange={(e) => setStudioBg(e.target.value)}
              className="h-9 w-14 cursor-pointer rounded-md border border-border bg-transparent p-1"
            />
            <div className="flex gap-2">
              {["#0e1116", "#f1f5f9", "#1f2937", "#e2e8f0"].map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-label={`Fundo ${c}`}
                  onClick={() => setStudioBg(c)}
                  className="h-8 w-8 rounded-md border border-border transition-transform hover:scale-110"
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>
          <input
            ref={bgFileRef}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) {
                const reader = new FileReader();
                reader.onload = () => setStudioBgImage(String(reader.result));
                reader.readAsDataURL(f);
              }
              e.target.value = "";
            }}
          />
          <div className="mt-3 flex gap-2">
            <Button variant="secondary" size="sm" className="flex-1" onClick={() => bgFileRef.current?.click()}>
              <Upload className="h-4 w-4" />
              Enviar imagem de fundo
            </Button>
            {studioBgImage && (
              <Button variant="outline" size="sm" onClick={() => setStudioBgImage(null)}>
                <Trash2 className="h-4 w-4" />
              </Button>
            )}
          </div>
          <div className="mt-3 flex items-center gap-2">
            <label htmlFor="bg-opacity" className="shrink-0 text-xs text-muted-foreground">Opacidade</label>
            <input
              id="bg-opacity"
              type="range"
              min={0}
              max={100}
              step={5}
              value={bgOpacity}
              onChange={(e) => setBgOpacity(Number(e.target.value))}
              className="min-w-0 flex-1 accent-primary"
              aria-label="Opacidade do fundo"
            />
            <span className="w-10 shrink-0 text-right text-xs text-muted-foreground">{bgOpacity}%</span>
          </div>
        </div>

        <div className="space-y-2">
          <input
            ref={fileRef}
            type="file"
            accept="image/png,image/jpeg"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void handleFile(f);
              e.target.value = "";
            }}
          />
          <Button className="w-full" onClick={() => fileRef.current?.click()}>
            <Upload className="h-4 w-4" />
            Enviar arte (PNG/JPG)
          </Button>
          <Button variant="secondary" className="w-full" onClick={removeActive} disabled={!hasArt}>
            <Trash2 className="h-4 w-4" />
            Remover arte selecionada
          </Button>
          <Button variant="default" className="w-full" disabled={busy} onClick={() => { setBusy(true); void exportMockup().finally(() => setBusy(false)); }}>
            <Download className="h-4 w-4" />
            {busy ? "Preparando..." : `Salvar mockup com camisa (${FRAMES[frame].label})`}
          </Button>
          {ready && (
            <Button
              className="w-full bg-success text-success-foreground hover:bg-success/90"
              onClick={() => { void deliverFile(ready.blob, ready.filename); setReady(null); }}
            >
              <Download className="h-4 w-4" />
              Baixar no celular
            </Button>
          )}
          <p className="flex items-start gap-2 text-xs text-muted-foreground">
            <ImageIcon className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            Posicione a arte livremente em qualquer ponto da camisa. Exportação em PNG transparente no formato A3 com
            escala 4x e marca d'água DTFLEXPRO.
          </p>
        </div>
      </div>
    </div>
  );
}
