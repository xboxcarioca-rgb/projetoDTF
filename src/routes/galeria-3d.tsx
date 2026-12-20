import { createFileRoute, redirect, ClientOnly } from "@tanstack/react-router";
import { SmartGalleryStudio } from "@/components/coverflow/SmartGalleryStudio";
import { getAccessSession } from "@/lib/access.functions";

export const Route = createFileRoute("/galeria-3d")({
  beforeLoad: async () => {
    const session = await getAccessSession();
    if (!session.authenticated) {
      throw redirect({ to: "/login", search: { code: "", email: "", expired: "", next: "/galeria-3d" } });
    }
  },
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { title: "DTFLEXPRO | DTFlexDrive" },
      {
        name: "description",
        content: "DTFlexDrive — Galeria de estampas organizadas por categoria.",
      },
    ],
  }),
  component: Galeria3dPage,
});

function Galeria3dPage() {
  return (
    <ClientOnly fallback={<div className="min-h-screen bg-[#060608]" />}>
      <SmartGalleryStudio />
    </ClientOnly>
  );
}
