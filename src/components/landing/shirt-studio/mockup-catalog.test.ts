import { describe, expect, it } from "vitest";
import { getMockupModel, getShirtSrc, MOCKUP_MODELS } from "./mockup-catalog";

describe("mockup catalog", () => {
  it("provides exactly the 4 uploaded photo models", () => {
    expect(MOCKUP_MODELS).toHaveLength(4);
    expect(new Set(MOCKUP_MODELS.map(m => m.id)).size).toBe(4);
    expect(new Set(MOCKUP_MODELS.map(m => m.src)).size).toBe(4);
  });
  it("every model has a tint layer so the shirt color can change", () => {
    for (const m of MOCKUP_MODELS) {
      expect(m.tintSrc).toBeTruthy();
      expect(m.tintSrc).not.toBe(m.src);
    }
  });
  it("preserves the available views of each photo", () => {
    expect(getMockupModel("homem-costas").sides).toEqual(["costas"]);
    expect(getShirtSrc("mulher-frente", "frente")).toBe(getMockupModel("mulher-frente").src);
  });
});
