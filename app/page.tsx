import { AboutSection } from "@/components/sections/AboutSection";
import { Footer } from "@/components/sections/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProductsSection } from "@/components/sections/ProductsSection";
import { QRCodeSection } from "@/components/sections/QRCodeSection";
import { TransformationsSection } from "@/components/sections/TransformationsSection";
import { ZoomSessionsSection } from "@/components/sections/ZoomSessionsSection";

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <HeroSection />
      <AboutSection />
      <ZoomSessionsSection />
      <TransformationsSection />
      <ProductsSection />
      <QRCodeSection />
      <Footer />
    </main>
  );
}
