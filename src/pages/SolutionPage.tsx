import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Features } from "@/components/sections/Features";
import { CaregiverPreview } from "@/components/sections/CaregiverPreview";
import { FutureSystems } from "@/components/sections/FutureSystems";
import { CTA } from "@/components/sections/CTA";

const SolutionPage = () => {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--gradient-bg)" }}>
      <div className="bg-mesh" />
      <div className="bg-mesh-mid" />

      <Header />
      <main className="flex-1 pt-24">
        <div className="container px-4 md:px-8 max-w-4xl mx-auto text-center mt-12 mb-8 relative z-10">
          <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-6" style={{ fontFamily: "'Montserrat', sans-serif", color: "hsl(var(--dark-slate))" }}>
            The Complete AI Operations System
          </h1>
          <p className="text-lg md:text-xl font-light leading-relaxed" style={{ color: "hsl(var(--text-mid))" }}>
            Everything you need to automate client acquisition, caregiver recruitment, and daily agency administration in one unified platform.
          </p>
        </div>
        
        <Features />
        <CaregiverPreview />
        <FutureSystems />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default SolutionPage;
