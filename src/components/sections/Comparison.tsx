import { Button } from "@/components/ui/button";
import { Check, X } from "lucide-react";

const rows = [
  { area: "Admin & Operations", without: "Admin Staff", withoutCost: "$2,500 – $4,000/mo", with: "Automated Form Collection" },
  { area: "Client Acquisition", without: "Missed Leads", withoutCost: "Lost Revenue", with: "Lead → Client Conversion System" },
  { area: "Caregiver Recruiting", without: "Slow Manual Hiring", withoutCost: "Empty Shifts & Chaos", with: "Caregiver Recruitment Funnel" },
  { area: "Software Stack", without: "Disconnected Tools", withoutCost: "$400–$700+/mo", with: "All-in-One CRM Platform" },
  { area: "Follow-ups & Reminders", without: "Manually Done (or forgotten)", withoutCost: "Lost clients", with: "Automation Engine 24/7" },
];

export function Comparison() {
  return (
    <section className="py-24 md:py-32 relative" style={{ zIndex: 1 }}>
      <div className="container px-4 md:px-8 max-w-5xl mx-auto">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-4" style={{ fontFamily: "'Montserrat', sans-serif", letterSpacing: "2px" }}>
            Value Framing
          </span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4"
            style={{ fontFamily: "'Montserrat', sans-serif", color: "hsl(var(--dark-slate))", letterSpacing: "-1.5px" }}>
            The True Cost of <br />Running Without a System
          </h2>
          <p className="text-lg font-light leading-relaxed" style={{ color: "hsl(var(--text-mid))" }}>
            Every month without RennX Care costs your agency thousands in wasted admin, missed leads, and slow hiring.
          </p>
        </div>

        {/* Comparison table */}
        <div className="rounded-2xl overflow-hidden glass-card">
          {/* Column headers */}
          <div className="grid grid-cols-3 px-6 py-5 border-b"
            style={{ background: "rgba(30,91,168,0.04)", borderColor: "rgba(30,91,168,0.12)" }}>
            <div className="text-sm font-bold" style={{ fontFamily: "'Montserrat', sans-serif", color: "hsl(var(--dark-slate))" }}>Business Area</div>
            <div className="text-sm font-bold text-center" style={{ fontFamily: "'Montserrat', sans-serif", color: "hsl(var(--text-light))" }}>Without System</div>
            <div className="text-sm font-bold text-center text-primary" style={{ fontFamily: "'Montserrat', sans-serif" }}>With RennX Care</div>
          </div>

          <div className="divide-y" style={{ borderColor: "rgba(30,91,168,0.08)" }}>
            {rows.map((row, i) => (
              <div key={i} className="grid grid-cols-3 px-6 py-5 items-center transition-colors hover:bg-primary/5">
                <div className="text-sm font-semibold" style={{ color: "hsl(var(--dark-slate))" }}>{row.area}</div>
                <div className="text-center flex flex-col items-center gap-1">
                  <span className="text-xs font-semibold" style={{ color: "#dc2626" }}>{row.without}</span>
                  <span className="text-xs" style={{ color: "hsl(var(--text-light))" }}>{row.withoutCost}</span>
                </div>
                <div className="text-center flex flex-col items-center gap-2">
                  <span className="text-xs font-semibold text-primary">{row.with}</span>
                  <span className="w-5 h-5 rounded-full flex items-center justify-center text-xs"
                    style={{ background: "rgba(212,175,55,0.12)", border: "1px solid rgba(212,175,55,0.3)" }}>
                    <Check className="h-3 w-3" style={{ color: "hsl(var(--accent))" }} />
                  </span>
                </div>
              </div>
            ))}

            {/* Bottom summary */}
            <div className="grid grid-cols-3 px-6 py-6 items-center"
              style={{ background: "rgba(30,91,168,0.04)" }}>
              <div className="text-base font-black" style={{ fontFamily: "'Montserrat', sans-serif", color: "hsl(var(--dark-slate))" }}>Monthly Total</div>
              <div className="text-center">
                <span className="text-2xl font-black" style={{ fontFamily: "'Montserrat', sans-serif", color: "#dc2626" }}>$4,000–$6,000</span>
                <p className="text-xs mt-1" style={{ color: "hsl(var(--text-light))" }}>Cost + Chaos + Lost Revenue</p>
              </div>
              <div className="text-center">
                <span className="text-2xl font-black text-primary" style={{ fontFamily: "'Montserrat', sans-serif" }}>$499–$1,199</span>
                <p className="text-xs mt-1" style={{ color: "hsl(var(--text-light))" }}>All-in. Automated. Growing.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Value compare highlight */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-center px-6 py-10 rounded-2xl glass-card"
          style={{ background: "linear-gradient(135deg,rgba(30,91,168,0.07),rgba(255,255,255,0.7))" }}>
          <div className="text-center">
            <div className="text-xs uppercase tracking-widest font-bold mb-3" style={{ color: "hsl(var(--text-light))", letterSpacing: "2px" }}>Without RennX Care</div>
            <div className="text-5xl font-black tracking-tight" style={{ fontFamily: "'Montserrat', sans-serif", color: "#dc2626", letterSpacing: "-2px" }}>$3,500+</div>
            <div className="text-xs mt-2" style={{ color: "hsl(var(--text-light))" }}>Admin staff + missed leads + slow hiring</div>
          </div>
          <div className="flex justify-center">
            <span className="w-14 h-14 rounded-full flex items-center justify-center text-sm font-black text-primary"
              style={{ border: "2px solid rgba(30,91,168,0.3)", fontFamily: "'Montserrat', sans-serif" }}>VS</span>
          </div>
          <div className="text-center">
            <div className="text-xs uppercase tracking-widest font-bold mb-3" style={{ color: "hsl(var(--text-light))", letterSpacing: "2px" }}>With RennX Care</div>
            <div className="text-5xl font-black tracking-tight text-primary" style={{ fontFamily: "'Montserrat', sans-serif", letterSpacing: "-2px" }}>$499–$1,199</div>
            <div className="text-xs mt-2" style={{ color: "hsl(var(--text-light))" }}>Cost reduction + growth + automation</div>
          </div>
          <div className="md:col-span-3 pt-5 border-t text-center text-sm font-light leading-relaxed" style={{ borderColor: "rgba(30,91,168,0.12)", color: "hsl(var(--text-mid))" }}>
            RennX Care positions as a <strong className="text-primary">cost reduction + growth system</strong> — not just software. You get higher ROI, organized operations, and stronger retention.
          </div>
        </div>

        <div className="mt-10 text-center">
          <Button size="lg" className="rounded-full px-10 font-bold" style={{ boxShadow: "0 8px 28px rgba(30,91,168,0.35)" }}>
            Start Saving Today
          </Button>
        </div>
      </div>
    </section>
  );
}
