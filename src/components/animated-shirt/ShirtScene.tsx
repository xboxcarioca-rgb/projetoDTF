import { useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { BufferAttribute, BufferGeometry, Color, DoubleSide, Group, MeshStandardMaterial, SRGBColorSpace, Texture, TextureLoader, Vector4 } from "three";
import shirtAsset from "@/assets/animated-shirt-walk.bin.asset.json";
import { effectDuration, loopDuration, parseShirtData, samplePose, zoomAmount, type ShirtData, type ShirtEffect } from "./shirt-data";
import { EXPORT_LONG_SIDE } from "./video";

export type PrintPlacement = "front" | "back" | "sleeveLeft" | "sleeveRight" | "pocket";
export type BackgroundFit = { zoom: number; x: number; y: number };
export type Garment = "tshirt" | "tank";
export type PrintSettings = { image: string | null; size: number; offsetY: number; placement: PrintPlacement; garment: Garment };
const PLACEMENT_MODE: Record<PrintPlacement, number> = { front: 0, back: 1, sleeveLeft: 2, sleeveRight: 3, pocket: 4 };
type SceneProps = {
  color: string;
  background: string;
  image: string | null;
  bgFit?: BackgroundFit;
  print: PrintSettings;
  effect: ShirtEffect;
  zoom: number;
  angle: number;
  playing: boolean;
  resetKey: number;
  /** Filled by the scene: draws one exact frame at the given animation time (for video export). */
  exportRef?: MutableRefObject<{ renderAt: (seconds: number) => void } | null>;
  onCanvas: (canvas: HTMLCanvasElement) => void;
  onReady: (loopSeconds: number) => void;
  onError: () => void;
  hd?: boolean;
};

let shirtRequest: Promise<ShirtData> | null = null;
function loadShirt() {
  shirtRequest ??= fetch(shirtAsset.url).then(r => { if (!r.ok) throw new Error(String(r.status)); return r.arrayBuffer(); }).then(parseShirtData);
  shirtRequest.catch(() => { shirtRequest = null; });
  return shirtRequest;
}

const HEIGHT = 2.8;

function Shirt({ data, p, time }: { data: ShirtData; p: SceneProps; time: { current: number } }) {
  const group = useRef<Group>(null);
  const [printTexture, setPrintTexture] = useState<Texture | null>(null);
  const { geometry, material, uniforms, rest } = useMemo(() => {
    const geometry = new BufferGeometry();
    const position = samplePose(data, 0, new Float32Array(data.vertexCount * 3));
    geometry.setAttribute("position", new BufferAttribute(position, 3));
    geometry.setIndex(new BufferAttribute(data.index, 1));
    geometry.computeVertexNormals();
    let minX = Infinity, minY = Infinity, minZ = Infinity, maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
    for (let i = 0; i < position.length; i += 3) {
      minX = Math.min(minX, position[i]); maxX = Math.max(maxX, position[i]);
      minY = Math.min(minY, position[i + 1]); maxY = Math.max(maxY, position[i + 1]);
      minZ = Math.min(minZ, position[i + 2]); maxZ = Math.max(maxZ, position[i + 2]);
    }
    const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2, cz = (minZ + maxZ) / 2;
    // The baked rest pose separates cleanly: the front panel sits in front of
    // the depth midpoint (+Z), the back panel behind it.
    geometry.setAttribute("restPos", new BufferAttribute(position.slice(), 3));
    const uniforms = { printMap: { value: null as Texture | null }, printRect: { value: new Vector4(0, 0, 1, 1) }, printOn: { value: 0 }, printFrontZ: { value: cz }, printMode: { value: 0 }, tankOn: { value: 0 }, bodyCenter: { value: cx }, bodyHalf: { value: (maxX - minX) * 0.29 }, tankTopY: { value: maxY }, tankH: { value: maxY - minY } };
    const material = new MeshStandardMaterial({ roughness: 0.92, metalness: 0, side: DoubleSide });
    material.onBeforeCompile = shader => {
      Object.assign(shader.uniforms, uniforms);
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", "#include <common>\nattribute vec3 restPos;\nvarying vec3 vRest;")
        .replace("#include <begin_vertex>", "#include <begin_vertex>\nvRest = restPos;");
      shader.fragmentShader = shader.fragmentShader
        .replace("#include <common>", "#include <common>\nuniform sampler2D printMap;\nuniform vec4 printRect;\nuniform float printOn;\nuniform float printFrontZ;\nuniform float printMode;\nuniform float tankOn;\nuniform float bodyCenter;\nuniform float bodyHalf;\nuniform float tankTopY;\nuniform float tankH;\nvarying vec3 vRest;")
        .replace("#include <clipping_planes_fragment>", `#include <clipping_planes_fragment>
if (tankOn > 0.5) {
  // Regata modelo americano: alças estreitas no ombro, cava ampla, decote redondo profundo.
  float relY = clamp((vRest.y - (tankTopY - tankH)) / tankH, 0.0, 1.0);
  float halfW = mix(bodyHalf, bodyHalf * 0.52, smoothstep(0.5, 0.92, relY));
  if (abs(vRest.x - bodyCenter) > halfW) discard;
  if (vRest.z > printFrontZ) {
    float dx = (vRest.x - bodyCenter) / (bodyHalf * 0.8);
    float scoopY = tankTopY - tankH * (0.1 + 0.16 * (1.0 - dx * dx));
    if (abs(dx) < 1.0 && vRest.y > scoopY) discard;
  }
}`)
        .replace("#include <map_fragment>", `#include <map_fragment>
// Tecido canelado: listras verticais sutis na regata.
if (tankOn > 0.5) diffuseColor.rgb *= 0.93 + 0.07 * smoothstep(-0.4, 0.4, sin((vRest.x - bodyCenter) / bodyHalf * 220.0));
bool isBack = printMode > 0.5 && printMode < 1.5;
bool onSide = isBack ? vRest.z < printFrontZ : vRest.z > printFrontZ;
if (printOn > 0.5 && onSide) {
  vec2 puv = (vRest.xy - printRect.xy) / printRect.zw;
  if (isBack) puv.x = 1.0 - puv.x;
  if (puv.x >= 0.0 && puv.x <= 1.0 && puv.y >= 0.0 && puv.y <= 1.0) {
    vec4 pc = texture2D(printMap, puv);
    diffuseColor.rgb = mix(diffuseColor.rgb, pc.rgb, pc.a);
  }
}`);
    };
    return { geometry, material, uniforms, rest: { cx, cy, cz, minX, maxX, minY, maxY, scale: HEIGHT / (maxY - minY) } };
  }, [data]);

  useEffect(() => () => { geometry.dispose(); material.dispose(); }, [geometry, material]);
  useEffect(() => { material.color.set(p.color); }, [p.color, material]);

  useEffect(() => {
    if (!p.print.image) { setPrintTexture(null); return; }
    let active = true;
    new TextureLoader().load(p.print.image, texture => {
      if (!active) { texture.dispose(); return; }
      texture.colorSpace = SRGBColorSpace;
      texture.anisotropy = 4;
      setPrintTexture(texture);
    });
    return () => { active = false; };
  }, [p.print.image]);
  useEffect(() => () => { printTexture?.dispose(); }, [printTexture]);

  useEffect(() => {
    const placement = p.print.placement;
    const sleeveX = p.print.garment === "tank" ? 0.2 : 0.38;
    uniforms.printMap.value = printTexture;
    uniforms.printOn.value = printTexture ? 1 : 0;
    uniforms.printMode.value = PLACEMENT_MODE[placement];
    uniforms.tankOn.value = p.print.garment === "tank" ? 1 : 0;
    if (printTexture) {
      const img = printTexture.image as { width: number; height: number };
      const ratio = img.height / Math.max(1, img.width);
      const shirtW = rest.maxX - rest.minX, shirtH = rest.maxY - rest.minY;
      const small = placement === "pocket" || placement === "sleeveLeft" || placement === "sleeveRight";
      let w = shirtW * (small ? 0.11 : 0.36) * p.print.size;
      let h = w * ratio;
      const maxH = shirtH * (small ? 0.13 : 0.42) * p.print.size;
      if (h > maxH) { h = maxH; w = h / ratio; }
      // Wearer's left is the viewer's right (+X) when the shirt faces the camera.
      const centerX = placement === "pocket" ? rest.cx + shirtW * 0.13
        : placement === "sleeveLeft" ? rest.cx + shirtW * sleeveX
        : placement === "sleeveRight" ? rest.cx - shirtW * sleeveX
        : rest.cx;
      const baseTop = placement === "pocket" ? 0.22 : small ? 0.14 : 0.2;
      const top = rest.maxY - shirtH * (baseTop - p.print.offsetY);
      uniforms.printRect.value.set(centerX - w / 2, top - h, w, h);
    }
  }, [printTexture, p.print.size, p.print.offsetY, p.print.placement, p.print.garment, uniforms, rest]);

  const camera = useThree(s => s.camera);
  const size = useThree(s => s.size);
  const zoomNow = useRef(p.zoom);
  const loop = loopDuration(data);
  const cycle = effectDuration(p.effect, loop);

  useFrame((_, delta) => {
    if (p.playing) time.current += delta;
    const t = time.current;
    samplePose(data, t, geometry.getAttribute("position").array as Float32Array);
    geometry.getAttribute("position").needsUpdate = true;
    geometry.computeVertexNormals();
    const k = p.effect === "zoom" ? zoomAmount(t, cycle) : 0;
    if (group.current) group.current.rotation.y = (p.angle * Math.PI) / 180 + (p.effect === "walk" ? Math.sin((2 * Math.PI * t) / loop) * 0.3 : Math.sin((2 * Math.PI * t) / cycle) * 0.08);
    zoomNow.current += (p.zoom - zoomNow.current) * (1 - Math.exp(-8 * Math.min(delta, 0.1)));
    const aspect = size.width / Math.max(1, size.height);
    const base = Math.max(5.4, 1.7 / (Math.tan((19 * Math.PI) / 180) * aspect));
    const chestY = HEIGHT * 0.18;
    const distance = (base / zoomNow.current) * (1 - 0.55 * k);
    const lookY = chestY * k;
    camera.position.set(0, 0.1 + lookY, distance);
    camera.lookAt(0, lookY, 0);
  });

  return (
    <group ref={group}>
      <group scale={rest.scale}>
        <mesh geometry={geometry} material={material} position={[-rest.cx, -rest.cy, -rest.cz]} frustumCulled={false} />
      </group>
    </group>
  );
}

function Background({ color, image, fit }: { color: string; image: string | null; fit?: BackgroundFit }) {
  const scene = useThree(s => s.scene);
  const size = useThree(s => s.size);
  const [tex, setTex] = useState<Texture | null>(null);
  useEffect(() => {
    let active = true;
    setTex(null);
    scene.background = new Color(color);
    let texture: Texture | undefined;
    if (image) texture = new TextureLoader().load(image, loaded => { if (active) { loaded.colorSpace = SRGBColorSpace; scene.background = loaded; setTex(loaded); } });
    return () => { active = false; scene.background = null; texture?.dispose(); };
  }, [color, image, scene]);
  useEffect(() => {
    if (!tex) return;
    const img = tex.image as { width: number; height: number };
    const imgAspect = img.width / Math.max(1, img.height), viewAspect = size.width / Math.max(1, size.height);
    // "Cover" fit, then zoom in and pan within the leftover area.
    const z = Math.max(1, fit?.zoom ?? 1);
    let rx = 1, ry = 1;
    if (imgAspect > viewAspect) rx = viewAspect / imgAspect; else ry = imgAspect / viewAspect;
    rx /= z; ry /= z;
    tex.repeat.set(rx, ry);
    tex.offset.set((1 - rx) * (0.5 + (fit?.x ?? 0) / 2), (1 - ry) * (0.5 + (fit?.y ?? 0) / 2));
    tex.needsUpdate = true;
  }, [tex, fit?.zoom, fit?.x, fit?.y, size.width, size.height]);
  return null;
}

/** While recording, render the canvas so its long side is Full HD (1920 px). */
export const HD_LONG_SIDE = EXPORT_LONG_SIDE;
function HighResolution({ on }: { on: boolean }) {
  const size = useThree(s => s.size);
  const setDpr = useThree(s => s.setDpr);
  useEffect(() => {
    setDpr(on ? HD_LONG_SIDE / Math.max(1, size.width, size.height) : Math.min(window.devicePixelRatio || 1, 1.25));
  }, [on, size.width, size.height, setDpr]);
  return null;
}

function Stage(p: SceneProps) {
  const [data, setData] = useState<ShirtData | null>(null);
  const time = useRef(0);
  const { onReady, onError } = p;
  useEffect(() => {
    let active = true;
    loadShirt().then(d => { if (active) { setData(d); onReady(loopDuration(d)); } }).catch(() => { if (active) onError(); });
    return () => { active = false; };
  }, [onReady, onError]);
  useEffect(() => { time.current = 0; }, [p.resetKey, p.effect]);
  const advance = useThree(s => s.advance);
  const { exportRef } = p;
  useEffect(() => {
    if (!exportRef) return;
    exportRef.current = { renderAt: seconds => { time.current = seconds; advance(performance.now()); } };
    return () => { exportRef.current = null; };
  }, [exportRef, advance]);
  return data ? <Shirt data={data} p={p} time={time} /> : null;
}

export function ShirtScene(p: SceneProps) {
  const box = useRef<HTMLDivElement>(null);
  const [hdDpr, setHdDpr] = useState(1.25);
  useEffect(() => {
    if (!p.hd || !box.current) return;
    const r = box.current.getBoundingClientRect();
    setHdDpr(HD_LONG_SIDE / Math.max(1, r.width, r.height));
  }, [p.hd]);
  return (
    <div ref={box} style={{ width: "100%", height: "100%" }}>
    <Canvas dpr={p.hd ? hdDpr : [1, 1.25]} camera={{ position: [0, 0.1, 5.6], fov: 38 }} gl={{ antialias: true, preserveDrawingBuffer: true }} onCreated={({ gl }) => p.onCanvas(gl.domElement)}>
      <Background color={p.background} image={p.image} fit={p.bgFit} />
      <hemisphereLight args={["#ffffff", "#8a8a8a", 1.4]} />
      <directionalLight position={[3, 5, 5]} intensity={2.2} />
      <directionalLight position={[-4, 2, 3]} intensity={0.9} />
      <directionalLight position={[0, 3, -5]} intensity={1.2} />
      <HighResolution on={Boolean(p.hd)} />
      <Stage {...p} />
    </Canvas>
    </div>
  );
}
