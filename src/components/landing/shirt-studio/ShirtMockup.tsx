import { getMockupModel, getShirtSrc, type ShirtModel, type ShirtSide } from "./mockup-catalog";
import { MockupImage } from "./MockupImage";
export { getShirtSrc, type ShirtModel, type ShirtSide } from "./mockup-catalog";

interface Props {
  model: ShirtModel;
  side: ShirtSide;
  color: string;
}

/**
 * Realistic photo mockup: a solid color layer masked by the shirt silhouette
 * (tintSrc), with the shirt's folds/shadows multiplied on top so the tint
 * stays realistic. The person/mannequin photo (src) is the base.
 */
export function ShirtMockup({ model, side, color }: Props) {
  const src = getShirtSrc(model, side);
  const tintSrc = getMockupModel(model).tintSrc;
  const flipped = side === "lado-dir";

  const maskStyle: React.CSSProperties = {
    WebkitMaskImage: `url(${tintSrc})`,
    maskImage: `url(${tintSrc})`,
    WebkitMaskSize: "contain",
    maskSize: "contain",
    WebkitMaskRepeat: "no-repeat",
    maskRepeat: "no-repeat",
    WebkitMaskPosition: "center",
    maskPosition: "center",
    backgroundColor: color,
  };

  return (
    <div
      className="relative h-full w-full select-none [isolation:isolate]"
      style={{ transform: flipped ? "scaleX(-1)" : undefined }}
    >
      <MockupImage
        src={src}
        alt={`Mockup camisa ${model} ${side}`}
        loading="lazy"
        width={1072}
        height={1920}
        draggable={false}
        className="absolute inset-0 h-full w-full object-contain"
      />
      <div className="absolute inset-0" style={maskStyle} />
      <MockupImage
        src={tintSrc}
        alt=""
        loading="lazy"
        width={1072}
        height={1920}
        draggable={false}
        className="absolute inset-0 h-full w-full object-contain"
        style={{ mixBlendMode: "multiply" }}
      />
    </div>
  );
}
