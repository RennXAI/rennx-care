import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { PainAmplification } from "@/components/sections/PainAmplification";
import { Features } from "@/components/sections/Features";
import { CaregiverPreview } from "@/components/sections/CaregiverPreview";
import { Comparison } from "@/components/sections/Comparison";
import { CTA } from "@/components/sections/CTA";
import { FutureSystems } from "@/components/sections/FutureSystems";
import { DemoSection } from "@/components/sections/DemoSection";
import Testimonials from "@/components/sections/Testimonials";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--gradient-bg)" }}>
      {/* Animated mesh background */}
      <div className="bg-mesh" />
      <div className="bg-mesh-mid" />

      <Header />
      <main className="flex-1">
        <Hero />
        <PainAmplification />
        <Features />
        <CaregiverPreview />
        <DemoSection />
        <Testimonials />
        <Comparison />
        <FutureSystems />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
