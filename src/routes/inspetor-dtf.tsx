import { createFileRoute } from "@tanstack/react-router";
import { DtfArtInspector } from "@/components/DtfArtInspector";

export const Route = createFileRoute("/inspetor-dtf")({
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { title: "DTFLEXPRO | Inspetor de Arte DTF" },
      {
        name: "description",
        content:
          "Visualizador e Inspetor de Arte DTF com zoom 25%–1000%, semitransparências, áreas finas e fundos de tecido.",
      },
    ],
  }),
  component: InspetorDtfPage,
});

function InspetorDtfPage() {
  return (
    <div className="h-screen w-screen overflow-hidden bg-zinc-950">
      <DtfArtInspector allowUpload />
    </div>
  );
}
