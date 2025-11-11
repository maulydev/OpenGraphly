import { HeroSection } from "@/components/hero-section";
import { InfoSection } from "@/components/info-section";
import { FAQSection } from "@/components/faq-section";
import { CTABanner } from "@/components/cta-banner";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <InfoSection />
      <FAQSection />
      <CTABanner />
    </div>
  );
}
