import { Button } from "@/components/ui/button";
import { ArrowRight, PlayCircle } from "lucide-react";

export function DemoSection() {
  return (
    <section className="py-24 bg-white relative border-y border-slate-100">
      <div className="container px-4 md:px-8 max-w-5xl mx-auto text-center">
        <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-4" style={{ fontFamily: "'Montserrat', sans-serif", letterSpacing: "2px" }}>
          Interactive Demo
        </span>
        
        <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tight text-slate-900" style={{ fontFamily: "'Montserrat', sans-serif" }}>
          See how your agency runs on <span className="text-primary">autopilot</span> (2 min)
        </h2>
        
        <p className="text-lg md:text-xl text-slate-600 font-medium mb-12 max-w-2xl mx-auto">
          Explore the exact system that answers leads, manages onboarding, and triggers automations 24/7.
        </p>

        <div className="relative rounded-3xl overflow-hidden border border-slate-200 shadow-xl bg-slate-50 aspect-video flex items-center justify-center group cursor-pointer" style={{ background: "linear-gradient(135deg,rgba(30,91,168,0.05),rgba(255,255,255,1))" }}>
          {/* Mockup background */}
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px]"></div>
          
          {/* Play Button Overlay */}
          <a href="/demo" className="relative z-10 flex flex-col items-center gap-4 transition-transform group-hover:scale-105">
            <div className="w-20 h-20 rounded-full bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/30">
              <PlayCircle className="w-10 h-10 ml-1" />
            </div>
            <span className="font-bold text-slate-900 bg-white px-4 py-2 rounded-full shadow-sm border border-slate-100">Launch Interactive Demo</span>
          </a>
        </div>
      </div>
    </section>
  );
}
