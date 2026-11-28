import { AboutSection } from "@/components/sections/AboutSection";
import { AssistanceSection } from "@/components/sections/AssistanceSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { MarqueeSection } from "@/components/sections/MarqueeSection";
import { OfferSection } from "@/components/sections/OfferSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { VisionSection } from "@/components/sections/VisionSection";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";

export function Home() {
  return (
    <main className="grain">
      <Header />
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <ServicesSection />
      <VisionSection />
      <AssistanceSection />
      <TestimonialsSection />
      <OfferSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
