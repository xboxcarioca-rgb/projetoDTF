import homemCostas from "@/assets/mockup-homem-costas-cutout.png";
import homemCostasShirt from "@/assets/mockup-homem-costas-shirt.png";
import mulherFrente from "@/assets/mockup-mulher-frente-cutout.png";
import mulherFrenteShirt from "@/assets/mockup-mulher-frente-shirt.png";
import manequimPrata from "@/assets/mockup-manequim-prata-cutout.png";
import manequimPrataShirt from "@/assets/mockup-manequim-prata-shirt.png";
import manequimOuro from "@/assets/mockup-manequim-ouro-cutout.png";
import manequimOuroShirt from "@/assets/mockup-manequim-ouro-shirt.png";

export type ShirtSide = "frente" | "costas" | "lado-esq" | "lado-dir";
export interface MockupModel {
  id: string; label: string; src: string; back?: string; lateral?: string;
  /** Grayscale shirt-only layer (alpha = shirt shape, RGB = folds/shadows) used to tint the photo. */
  tintSrc: string;
  sides: ShirtSide[];
  artCenter?: [number, number]; artWidth?: number;
}
export const MOCKUP_MODELS: MockupModel[] = [
  { id: "homem-costas", label: "Homem · Costas", src: homemCostas, tintSrc: homemCostasShirt, sides: ["costas"], artCenter: [0.5, 0.4], artWidth: 0.38 },
  { id: "mulher-frente", label: "Mulher · Frente", src: mulherFrente, tintSrc: mulherFrenteShirt, sides: ["frente"], artCenter: [0.5, 0.3], artWidth: 0.22 },
  { id: "manequim-prata", label: "Manequim Prata", src: manequimPrata, tintSrc: manequimPrataShirt, sides: ["frente"], artCenter: [0.5, 0.3], artWidth: 0.22 },
  { id: "manequim-ouro", label: "Manequim Dourado", src: manequimOuro, tintSrc: manequimOuroShirt, sides: ["frente"], artCenter: [0.5, 0.3], artWidth: 0.22 },
];
export type ShirtModel = string;
export function getMockupModel(id: ShirtModel): MockupModel {
  return MOCKUP_MODELS.find(m => m.id === id) ?? MOCKUP_MODELS[0];
}
export function getShirtSrc(model: ShirtModel, side: ShirtSide) {
  const m = getMockupModel(model);
  if ((side === "lado-esq" || side === "lado-dir") && m.lateral) return m.lateral;
  return side === "costas" ? m.back ?? m.src : m.src;
}
