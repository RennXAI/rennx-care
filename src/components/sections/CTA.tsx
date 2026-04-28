import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const TRUST = [
  { num: "70–80%", label: "Admin eliminated" },
  { num: "$3,500+", label: "Saved per month" },
  { num: "3×", label: "Faster hiring" },
];

export function CTA() {
  return (
    <section className="pb-24 md:pb-36 px-4 relative" style={{ zIndex: 1 }}>
      <div className="max-w-4xl mx-auto">

        {/* Urgency strip */}
        <div className="rounded-2xl px-8 py-7 mb-8 flex flex-col md:flex-row items-center justify-between gap-6 glass-card"
          style={{ background: "linear-gradient(135deg,rgba(30,91,168,0.07),rgba(255,255,255,0.5))", border: "1px solid rgba(30,91,168,0.14)" }}>
          <div>
            <h4 className="text-xl font-black mb-2" style={{ fontFamily: "'Montserrat', sans-serif", color: "hsl(var(--dark-slate))", letterSpacing: "-0.5px" }}>
              Currently accepting California agencies only
            </h4>
            <p className="text-sm font-light leading-relaxed" style={{ color: "hsl(var(--text-mid))", maxWidth: 480 }}>
              We work with a limited number of agencies to ensure quality installation and results. Spots are limited — secure yours before we expand nationally.
            </p>
          </div>
          <a href="/apply" className="flex items-center gap-3 rounded-full px-6 py-4 flex-shrink-0 font-bold text-sm text-white hover:opacity-90 transition-opacity"
            style={{ background: "hsl(var(--primary))", boxShadow: "0 8px 28px rgba(30,91,168,0.35)", fontFamily: "'Montserrat', sans-serif" }}>
            <span>📍</span>
            <span>California Agencies — Apply Now</span>
          </a>
        </div>

        {/* Main CTA card */}
        <div className="rounded-3xl px-10 py-16 text-center relative overflow-hidden glass-card"
          style={{
            background: "linear-gradient(135deg,rgba(30,91,168,0.10) 0%,rgba(255,255,255,0.80) 50%,rgba(30,91,168,0.07) 100%)",
            border: "1px solid rgba(30,91,168,0.25)",
            boxShadow: "0 32px 80px rgba(30,91,168,0.14)",
          }}>

          {/* Decorative radial */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 pointer-events-none"
            style={{ background: "radial-gradient(ellipse,rgba(30,91,168,0.09) 0%,transparent 70%)" }} />

          <div className="relative">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-4" style={{ fontFamily: "'Montserrat', sans-serif", letterSpacing: "2px" }}>
              Early Access — Founders Offer
            </span>

            <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-8"
              style={{ fontFamily: "'Montserrat', sans-serif", color: "hsl(var(--dark-slate))", letterSpacing: "-1.5px" }}>
              Run your agency<br />
              <em className="not-italic text-primary">without chaos.</em>
            </h2>

            <ul className="flex flex-col items-center gap-3 mb-10 text-sm font-medium" style={{ color: "hsl(var(--text-mid))" }}>
              {[
                "14-Day Free Trial",
                "Full AI system access",
                "Personalized setup support",
                "Locked-in early pricing",
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-full flex items-center justify-center text-xs text-primary bg-primary/10 border border-primary/20">✓</span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="rounded-full h-14 px-10 text-base font-bold group"
                style={{ boxShadow: "0 8px 32px rgba(30,91,168,0.35)" }}>
                <a href="/apply">
                  Join Waitlist Now
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
            </div>

            <p className="text-xs mt-6" style={{ color: "hsl(var(--text-light))" }}>
              Limited early access · Only onboarding a few agencies
            </p>

            {/* Trust stats */}
            <div className="flex flex-wrap justify-center gap-12 mt-12 pt-10 border-t"
              style={{ borderColor: "rgba(30,91,168,0.1)" }}>
              {TRUST.map((t, i) => (
                <div key={i} className="text-center">
                  <span className="block text-2xl font-black text-primary" style={{ fontFamily: "'Montserrat', sans-serif" }}>{t.num}</span>
                  <span className="text-xs" style={{ color: "hsl(var(--text-light))" }}>{t.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
