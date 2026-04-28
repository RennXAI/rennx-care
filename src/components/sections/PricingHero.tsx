import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PricingHero() {
  return (
    <section className="relative pt-20 pb-16 md:pt-32 md:pb-24 overflow-hidden z-10">
      <div className="container px-4 md:px-8 max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-bold text-xs uppercase tracking-widest mb-8" style={{ fontFamily: "'Montserrat', sans-serif" }}>
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          Transparent Pricing
        </div>
        
        <h1 className="text-3xl md:text-4xl lg:text-[42px] font-black tracking-tight mb-8 leading-[1.2]" style={{ fontFamily: "'Montserrat', sans-serif", color: "hsl(var(--dark-slate))" }}>
          You don't need more staff.{" "}
          <span className="text-transparent bg-clip-text" style={{ backgroundImage: "var(--gradient-primary)" }}>
            You need a system that works like staff.
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl font-light mb-10 max-w-3xl mx-auto leading-relaxed" style={{ color: "hsl(var(--text-mid))" }}>
          Replace $3,500+/mo in admin costs and multiple software subscriptions with one unified AI operations platform.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
          <Button asChild size="lg" className="rounded-full px-8 h-14 text-base font-bold w-full sm:w-auto" style={{ boxShadow: "0 8px 28px rgba(30,91,168,0.35)" }}>
            <a href="#pricing" className="flex items-center">
              View Pricing Plans
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
          <Button asChild variant="outline" size="lg" className="rounded-full px-8 h-14 text-base font-bold w-full sm:w-auto bg-white/50 backdrop-blur-sm border-primary/20 text-primary hover:bg-primary/5">
            <a href="#roi-calculator" className="flex items-center">
              Calculate Your ROI
            </a>
          </Button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm font-medium" style={{ color: "hsl(var(--text-mid))" }}>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-primary" />
            <span>14-Day Guarantee</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-primary" />
            <span>No Hidden Fees</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-primary" />
            <span>Cancel Anytime</span>
          </div>
        </div>
      </div>
    </section>
  );
}
