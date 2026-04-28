import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Pricing } from "@/components/sections/Pricing";
import { ROICalculator } from "@/components/sections/ROICalculator";
import { FAQ } from "@/components/sections/FAQ";
import { PricingHero } from "@/components/sections/PricingHero";

export default function PricingPage() {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--gradient-bg)" }}>
      <div className="bg-mesh" />
      <div className="bg-mesh-mid" />
      <Header />
      <main className="flex-1 pt-24">
        <PricingHero />
        <ROICalculator />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
