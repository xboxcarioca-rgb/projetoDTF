import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, Film, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ShirtScene, type PrintSettings } from "./ShirtScene";
import { ShirtControls } from "./ShirtControls";
import { canRenderMp4, renderMp4, saveVideo } from "./video";
import { deliverFile, downloadBlob, isTouchDevice } from "@/lib/deliver-file";
import { stepZoom, videoDuration, ZOOM_MAX, ZOOM_MIN, type ShirtEffect } from "./shirt-data";

function tokenHex(name: string) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  const context = canvas.getContext("2d");
  if (!context) return "";
  context.fillStyle = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  context.fillRect(0, 0, 1, 1);
  return `#${Array.from(context.getImageData(0, 0, 1, 1).data).slice(0, 3).map(n => n.toString(16).padStart(2, "0")).join("")}`;
}

async function readImage(file: File) {
  const url = URL.createObjectURL(file);
  const image = new Image();
  image.src = url;
  try { await image.decode(); return url; } catch { URL.revokeObjectURL(url); return null; }
}

export default function AnimatedShirtStudio({ onClose }: { onClose: () => void }) {
  const [shirtColor, setShirtColor] = useState(() => tokenHex("--shirt-default"));
  const [backgroundColor, setBackgroundColor] = useState(() => tokenHex("--shirt-stage"));
  const [backgroundMode, setBackgroundMode] = useState<"solid" | "image">("solid");
  const [backgroundImage, setBackgroundImage] = useState<string | null>(null);
  const [backgroundName, setBackgroundName] = useState("");
  const [bgFit, setBgFit] = useState({ zoom: 1, x: 0, y: 0 });
  const [print, setPrint] = useState<PrintSettings>({ image: null, size: 1, offsetY: 0, placement: "front", garment: "tshirt" });
  const [printName, setPrintName] = useState("");
  const [effect, setEffect] = useState<ShirtEffect>("walk");
  const [zoom, setZoom] = useState(1);
  const [angle, setAngle] = useState(0);
  const [hd, setHd] = useState(false);
  const [format, setFormat] = useState<"free" | "vertical">("free");
  const drag = useRef<{ x: number; a: number } | null>(null);
  const [playing, setPlaying] = useState(true);
  const [loop, setLoop] = useState(0);
  const [recording, setRecording] = useState(false);
  const [progress, setProgress] = useState(0);
  const [video, setVideo] = useState<Blob | null>(null);
  const [error, setError] = useState("");
  const [resetKey] = useState(0);
  const canvas = useRef<HTMLCanvasElement | null>(null);
  const exportRef = useRef<{ renderAt: (seconds: number) => void } | null>(null);
  const alive = useRef(true);
  const ready = loop > 0;
  const onReady = useCallback((seconds: number) => setLoop(seconds), []);
  const onLoadError = useCallback(() => setError("Não foi possível carregar a camisa. Verifique a internet e abra a ferramenta novamente."), []);
  const onCanvas = useCallback((element: HTMLCanvasElement) => { canvas.current = element; }, []);
  const [mime, setMime] = useState(false);
  useEffect(() => { setMime(canRenderMp4()); }, []);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);
  useEffect(() => () => { if (backgroundImage) URL.revokeObjectURL(backgroundImage); }, [backgroundImage]);
  useEffect(() => () => { if (print.image) URL.revokeObjectURL(print.image); }, [print.image]);
  useEffect(() => { setVideo(null); }, [shirtColor, backgroundColor, backgroundImage, backgroundMode, bgFit, print, effect, zoom, angle, format]);

  async function uploadBackground(file: File) {
    const url = await readImage(file);
    if (!url) { setError("Não foi possível abrir essa imagem. Envie PNG, JPG ou WebP."); return; }
    setBackgroundImage(url); setBackgroundName(file.name); setBackgroundMode("image"); setError("");
  }
  async function uploadPrint(file: File) {
    const url = await readImage(file);
    if (!url) { setError("Não foi possível abrir essa estampa. Envie PNG, JPG ou WebP."); return; }
    setPrint(current => ({ ...current, image: url })); setPrintName(file.name); setError("");
  }

  function savePhoto() {
    const source = canvas.current;
    if (!source) return;
    const filename = `camisa-3d-${Math.round(angle)}graus.png`;
    if (isTouchDevice()) {
      // Synchronous capture keeps the tap's activation so the phone's share/save sheet opens.
      const dataUrl = source.toDataURL("image/png");
      const bytes = Uint8Array.from(atob(dataUrl.split(",")[1]), c => c.charCodeAt(0));
      void deliverFile(new Blob([bytes], { type: "image/png" }), filename);
      return;
    }
    source.toBlob(blob => { if (blob) downloadBlob(blob, filename); }, "image/png");
  }

  function record() {
    const source = canvas.current;
    if (!source || !mime || !ready) return;
    const duration = videoDuration(effect, loop) * 1000;
    setError("");
    setVideo(null);
    setHd(true);
    setPlaying(false);
    setProgress(0);
    setRecording(true);
    // Wait for the canvas to switch to Full HD before capturing.
    setTimeout(() => startCapture(source, duration), 400);
  }

  async function startCapture(source: HTMLCanvasElement, duration: number) {
    const scene = exportRef.current;
    if (!scene) { finishRender(); setError("A camisa ainda está carregando. Tente novamente em alguns segundos."); return; }
    try {
      const mp4 = await renderMp4({
        source,
        duration: duration / 1000,
        renderAt: scene.renderAt,
        isCancelled: () => !alive.current,
        onProgress: f => { if (alive.current) setProgress(Math.min(99, Math.floor(f * 99))); },
      });
      if (alive.current) { setVideo(mp4); setProgress(100); }
    } catch {
      if (alive.current) setError("Este aparelho não conseguiu gerar o MP4. Atualize o Chrome (Android) ou o Safari (iPhone) e tente de novo.");
    } finally {
      finishRender();
    }
  }

  function finishRender() {
    setHd(false);
    setPlaying(true);
    if (alive.current) setRecording(false);
  }

  return (
    <div className="fixed inset-0 z-[130] flex min-w-0 flex-col bg-background" role="dialog" aria-modal="true" aria-label="Camisa 3D animada">
      <header className="flex shrink-0 items-center justify-between gap-3 border-b px-3 py-3 sm:px-5">
        <Button variant="outline" onClick={onClose}><ArrowLeft />Voltar</Button>
        <h1 className="flex min-w-0 items-center gap-2 text-sm font-semibold sm:text-base"><Film className="size-4 shrink-0 text-primary" /><span className="truncate">Camisa 3D animada</span></h1>
      </header>
      <div className="grid min-h-0 flex-1 grid-rows-[minmax(240px,1fr)_minmax(0,45%)] lg:grid-cols-[minmax(0,1fr)_320px] lg:grid-rows-1">
        <div className="relative flex min-h-0 min-w-0 items-center justify-center bg-muted" aria-label="Prévia 3D da camisa">
          <div className={format === "vertical" ? "relative aspect-[9/16] h-full max-w-full touch-none" : "relative h-full w-full touch-none"}
            onPointerDown={e => { drag.current = { x: e.clientX, a: angle }; e.currentTarget.setPointerCapture(e.pointerId); }}
            onPointerMove={e => { if (drag.current) setAngle(((drag.current.a + (e.clientX - drag.current.x) * 0.6) % 360 + 360) % 360); }}
            onPointerUp={() => { drag.current = null; }}>
          <ShirtScene key={format} hd={hd} angle={angle} color={shirtColor} background={backgroundColor} image={backgroundMode === "image" ? backgroundImage : null} bgFit={bgFit} print={print} effect={effect} zoom={zoom} playing={playing} resetKey={resetKey} exportRef={exportRef} onCanvas={onCanvas} onReady={onReady} onError={onLoadError} />
          </div>
          <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center gap-2 rounded-md bg-background/90 p-2 shadow-md">
            <div className="flex gap-1" role="group" aria-label="Formato">
              <Button size="sm" variant={format === "free" ? "default" : "outline"} onClick={() => setFormat("free")}>Livre</Button>
              <Button size="sm" variant={format === "vertical" ? "default" : "outline"} onClick={() => setFormat("vertical")}>TikTok / Reels 9:16</Button>
            </div>
            <label className="flex min-w-[160px] flex-1 items-center gap-2 text-xs">Giro 360°
              <input type="range" min={0} max={359} value={Math.round(angle)} onChange={e => setAngle(Number(e.target.value))} className="flex-1 accent-primary" aria-label="Ângulo da camisa" />
              <span className="w-9 text-right tabular-nums">{Math.round(angle)}°</span>
            </label>
            <Button size="sm" variant="secondary" disabled={!ready} onClick={savePhoto}>Salvar foto neste ângulo</Button>
          </div>
          {!ready && !error && <div className="pointer-events-none absolute inset-0 grid place-items-center"><span className="rounded-md bg-background px-4 py-2 text-sm">Carregando camisa…</span></div>}
          <div className="absolute right-3 top-3 flex flex-col gap-2">
            <Button size="icon" variant="secondary" className="size-11 shadow-md" aria-label="Aumentar zoom" title="Aumentar zoom" disabled={zoom >= ZOOM_MAX} onClick={() => setZoom(z => stepZoom(z, 1))}><Plus /></Button>
            <Button size="icon" variant="secondary" className="size-11 shadow-md" aria-label="Diminuir zoom" title="Diminuir zoom" disabled={zoom <= ZOOM_MIN} onClick={() => setZoom(z => stepZoom(z, -1))}><Minus /></Button>
          </div>
        </div>
        <ShirtControls shirtColor={shirtColor} backgroundColor={backgroundColor} backgroundName={backgroundName} backgroundMode={backgroundMode} printName={printName} print={print} effect={effect} playing={playing} ready={ready} recording={recording} progress={progress} video={video} error={error} supported={Boolean(mime)} setShirtColor={setShirtColor} setBackgroundColor={setBackgroundColor} setBackgroundMode={setBackgroundMode} setPrint={patch => setPrint(current => ({ ...current, ...patch }))} setEffect={setEffect} setPlaying={setPlaying} onUploadBackground={uploadBackground} onRemoveBackground={() => { setBackgroundImage(null); setBackgroundName(""); setBgFit({ zoom: 1, x: 0, y: 0 }); }} bgFit={bgFit} setBgFit={patch => setBgFit(c => ({ ...c, ...patch }))} onUploadPrint={uploadPrint} onRemovePrint={() => { setPrint(current => ({ ...current, image: null })); setPrintName(""); }} onRecord={record} onDownload={() => { if (video) void saveVideo(video); }} />
      </div>
    </div>
  );
}
