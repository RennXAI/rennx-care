import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CTA } from "@/components/sections/CTA";
import { HowItWorksTimeline } from "@/components/sections/HowItWorksTimeline";

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--gradient-bg)" }}>
      <div className="bg-mesh" />
      <div className="bg-mesh-mid" />
      <Header />
      <main className="flex-1 pt-24">
        <HowItWorksTimeline />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
