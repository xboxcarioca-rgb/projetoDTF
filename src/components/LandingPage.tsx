import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { PrintCatalog } from "@/components/landing/PrintCatalog";
import { Hero } from "@/components/landing/Hero";
import { VideoDemo } from "@/components/landing/VideoDemo";
import { LandingShowcaseGallery } from "@/components/landing/LandingShowcaseGallery";
import { AmigosParceiros } from "@/components/AmigosParceiros";
import { FAQ } from "@/components/landing/FAQ";
import { Features } from "@/components/landing/Features";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { MarketingPitch } from "@/components/landing/MarketingPitch";
import { Pricing } from "@/components/landing/Pricing";
import { PlatformSuite } from "@/components/landing/PlatformSuite";
import { ShirtStudio } from "@/components/landing/ShirtStudio";
import { SocialProof } from "@/components/landing/SocialProof";
import { WhatsAppFloat } from "@/components/landing/WhatsAppFloat";

export function LandingPage({
  affiliateMode = false,
  affiliateWhatsapp = null,
}: {
  affiliateMode?: boolean;
  affiliateWhatsapp?: string | null;
} = {}) {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <div className="relative z-10">
        <Header affiliateMode={affiliateMode} />
        <Hero />
        <VideoDemo />
        <LandingShowcaseGallery />
        <AmigosParceiros />
        <PrintCatalog />
        <MarketingPitch />
        <PlatformSuite />
        <Features />
        <SocialProof />
        <ShirtStudio />
        <HowItWorks />
        <Pricing affiliateMode={affiliateMode} />
        <FAQ />
        <Footer />
        <WhatsAppFloat phone={affiliateMode ? affiliateWhatsapp : null} />
      </div>
    </main>
  );
}
