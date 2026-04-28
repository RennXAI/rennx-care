import { Check, Shield, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const tiers = [
  {
    emoji: "🌱",
    label: "FOUNDATION",
    tagline: '"Get Organized & Stop Losing Leads"',
    audience: "For small agencies overwhelmed with manual work",
    setup: "$1,299",
    monthly: "$99",
    featured: false,
    accentColor: "#10b981",
    features: [
      "CRM + client pipeline",
      "Lead capture funnel",
      "Booking system",
      "Review automation",
      "Email follow-ups",
    ],
    bonuses: [
      { name: "Intake form system", value: "$297 value" },
      { name: "Review request templates", value: "$197 value" },
      { name: "Booking automation setup", value: "$297 value" },
    ],
    bonusTotal: "$791",
    outcome: "You stop losing leads and get fully organized",
    cta: "Join Waitlist",
  },
  {
    emoji: "🚀",
    label: "GROWTH ENGINE",
    tagline: '"Get Clients Consistently Without Chasing"',
    audience: "For agencies serious about growth",
    setup: "$1,999",
    monthly: "$199",
    featured: true,
    badge: "MOST POPULAR",
    hotline: "🔥 Most agencies choose this because it gets results fast.",
    accentColor: "hsl(var(--primary))",
    features: [
      "Everything in Foundation",
      "SMS automation system",
      "AI conversation bot 🤖",
      "Social media planner",
      "Payments & invoicing",
    ],
    bonuses: [
      { name: "7-Day Follow-Up System", value: "$497 value" },
      { name: "Missed Call Text-Back", value: "$297 value" },
      { name: "Google Review Growth Engine", value: "$497 value" },
      { name: '"First Client in 7 Days" Playbook', value: "$297 value" },
    ],
    bonusTotal: "$1,588",
    outcome: "More clients, faster follow-up, consistent pipeline",
    cta: "Join Waitlist",
  },
  {
    emoji: "⭐",
    label: "SCALE SYSTEM",
    tagline: '"Replace Admin & Scale Without Hiring Staff"',
    audience: "For agencies scaling or managing multiple clients",
    setup: "$2,999",
    monthly: "$499",
    featured: false,
    accentColor: "#d4af37",
    features: [
      "Everything in Growth",
      "Voice AI receptionist",
      "White-label mobile app",
      "Unlimited accounts (multi-location)",
      "Priority onboarding & support",
    ],
    bonuses: [
      { name: "AI Voice setup", value: "$997 value" },
      { name: "White-label branding", value: "$497 value" },
      { name: "Priority launch support", value: "$497 value" },
    ],
    bonusTotal: "$1,991",
    outcome: "Run your agency without admin bottlenecks",
    cta: "Join Waitlist",
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-36 relative" style={{ zIndex: 1 }}>
      <div className="container px-4 md:px-8 max-w-5xl mx-auto">

        {/* Header removed as it's now handled by PricingHero */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-5 px-4 py-2 rounded-full bg-primary/10"
            style={{ fontFamily: "'Montserrat', sans-serif", letterSpacing: "2px" }}>
            💎 Pricing (Agency)
          </span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-5 leading-tight"
            style={{ fontFamily: "'Montserrat', sans-serif", color: "hsl(var(--dark-slate))", letterSpacing: "-1.5px" }}>
            Simple Pricing.<br />
            <span style={{ color: "hsl(var(--primary))" }}>One Client Covers Everything.</span>
          </h2>
        </div>

        {/* Tier Cards */}
        <div className="flex flex-col gap-8 mb-16">
          {tiers.map((tier, i) => (
            <div key={i} className="relative rounded-3xl overflow-hidden"
              style={tier.featured ? {
                border: "2px solid hsl(var(--primary))",
                boxShadow: "0 24px 80px rgba(30,91,168,0.22), 0 8px 32px rgba(30,91,168,0.12)",
                background: "rgba(255,255,255,0.75)",
                backdropFilter: "blur(24px)",
              } : {
                border: "1px solid rgba(255,255,255,0.85)",
                boxShadow: "0 8px 32px rgba(30,91,168,0.08)",
                background: "rgba(255,255,255,0.60)",
                backdropFilter: "blur(20px)",
              }}>

              {/* Featured glow bar */}
              {tier.featured && (
                <div className="h-1 w-full" style={{ background: "linear-gradient(90deg, hsl(var(--primary)), hsl(var(--primary-variant)))" }} />
              )}
              {!tier.featured && tier.emoji === "⭐" && (
                <div className="h-1 w-full" style={{ background: "linear-gradient(90deg, #d4af37, #f0c93a)" }} />
              )}

              {/* Badge */}
              {tier.badge && (
                <div className="absolute top-5 right-6 bg-primary text-primary-foreground px-4 py-1.5 rounded-full text-xs font-black tracking-widest shadow-lg uppercase"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}>
                  ★ {tier.badge}
                </div>
              )}

              <div className="p-8 md:p-10">
                {/* Top: Plan header */}
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-8">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-3xl">{tier.emoji}</span>
                      <h3 className="text-2xl font-black uppercase tracking-widest"
                        style={{ fontFamily: "'Montserrat', sans-serif", color: tier.accentColor }}>
                        {tier.label}
                      </h3>
                    </div>
                    <p className="text-base font-medium italic mb-2" style={{ color: "hsl(var(--dark-slate))" }}>
                      {tier.tagline}
                    </p>
                    <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "hsl(var(--text-light))" }}>
                      👉 {tier.audience}
                    </p>
                  </div>

                  {/* Price */}
                  <div className="text-left md:text-right flex-shrink-0">
                    <div className="text-5xl md:text-6xl font-black tracking-tight"
                      style={{ fontFamily: "'Montserrat', sans-serif", color: "hsl(var(--dark-slate))", letterSpacing: "-2px" }}>
                      {tier.setup}
                    </div>
                    <div className="text-base font-semibold mt-1" style={{ color: "hsl(var(--text-light))" }}>
                      setup + <span style={{ color: tier.accentColor }}>{tier.monthly}/mo</span>
                    </div>
                  </div>
                </div>

                <div className="h-px w-full mb-8" style={{ background: "rgba(30,91,168,0.08)" }} />

                {/* Two column: Features + Bonuses */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  {/* Features */}
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest mb-4"
                      style={{ fontFamily: "'Montserrat', sans-serif", color: "hsl(var(--text-light))", letterSpacing: "1.5px" }}>
                      ✅ Includes
                    </div>
                    <ul className="flex flex-col gap-3">
                      {tier.features.map((f, j) => (
                        <li key={j} className="flex items-start gap-3 text-sm font-medium" style={{ color: "hsl(var(--text-mid))" }}>
                          <span className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                            style={{ background: `${tier.accentColor}18`, border: `1px solid ${tier.accentColor}40` }}>
                            <Check className="h-3 w-3" style={{ color: tier.accentColor }} />
                          </span>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Bonuses */}
                  <div className="rounded-2xl p-5"
                    style={{ background: `${tier.accentColor}08`, border: `1px solid ${tier.accentColor}22` }}>
                    <div className="text-xs font-bold uppercase tracking-widest mb-4 flex items-center justify-between"
                      style={{ fontFamily: "'Montserrat', sans-serif", color: tier.accentColor, letterSpacing: "1.5px" }}>
                      <span>🎁 Bonus Stack</span>
                      <span className="text-xs font-black" style={{ color: tier.accentColor }}>
                        {tier.bonusTotal} value
                      </span>
                    </div>
                    <ul className="flex flex-col gap-3">
                      {tier.bonuses.map((b, j) => (
                        <li key={j} className="flex items-center justify-between gap-2">
                          <span className="text-sm font-medium flex items-center gap-2" style={{ color: "hsl(var(--text-mid))" }}>
                            <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: tier.accentColor }} />
                            {b.name}
                          </span>
                          <span className="text-xs font-bold flex-shrink-0 line-through"
                            style={{ color: "hsl(var(--text-light))" }}>
                            {b.value}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 pt-4 text-xs font-medium" style={{ borderTop: `1px solid ${tier.accentColor}20`, color: "hsl(var(--text-light))" }}>
                      Included free with your plan
                    </div>
                  </div>
                </div>

                {/* Outcome + CTA */}
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
                  <div className="flex items-start gap-3 rounded-xl px-5 py-3 flex-1"
                    style={{ background: `${tier.accentColor}0d`, border: `1px solid ${tier.accentColor}25` }}>
                    <span className="text-base">👉</span>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-widest mb-0.5" style={{ color: tier.accentColor, letterSpacing: "1px" }}>Outcome</div>
                      <div className="text-sm font-semibold" style={{ color: "hsl(var(--dark-slate))" }}>{tier.outcome}</div>
                    </div>
                  </div>
                  <Button
                    asChild
                    size="lg"
                    className="rounded-full px-8 font-bold whitespace-nowrap flex-shrink-0"
                    style={tier.featured ? {
                      background: "hsl(var(--primary))",
                      color: "white",
                      boxShadow: "0 8px 28px rgba(30,91,168,0.38)",
                    } : tier.emoji === "⭐" ? {
                      background: "#d4af37",
                      color: "white",
                      boxShadow: "0 8px 24px rgba(212,175,55,0.35)",
                    } : {
                      background: "#10b981",
                      color: "white",
                      boxShadow: "0 8px 24px rgba(16,185,129,0.3)",
                    }}>
                    <a href="/apply">
                      {tier.cta}
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </a>
                  </Button>
                </div>

                {/* Hotline for Growth */}
                {tier.hotline && (
                  <div className="mt-5 text-center text-sm font-bold rounded-xl py-3"
                    style={{ background: "rgba(30,91,168,0.07)", color: "hsl(var(--primary))", border: "1px solid rgba(30,91,168,0.15)" }}>
                    {tier.hotline}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* 14-Day Guarantee */}
        <div className="rounded-3xl p-8 md:p-10 mb-8 glass-card flex flex-col md:flex-row items-center gap-8"
          style={{ border: "1px solid rgba(30,91,168,0.2)", background: "linear-gradient(135deg,rgba(30,91,168,0.06),rgba(255,255,255,0.7))" }}>
          <div className="flex-shrink-0 w-20 h-20 rounded-2xl flex items-center justify-center text-4xl shadow-lg"
            style={{ background: "linear-gradient(135deg,hsl(var(--primary)),hsl(var(--primary-variant)))", boxShadow: "0 8px 24px rgba(30,91,168,0.3)" }}>
            🛡️
          </div>
          <div className="flex-1 text-center md:text-left">
            <div className="text-xs font-bold uppercase tracking-widest mb-2 text-primary" style={{ letterSpacing: "2px" }}>
              Our Guarantee
            </div>
            <h3 className="text-2xl font-black mb-2" style={{ fontFamily: "'Montserrat', sans-serif", color: "hsl(var(--dark-slate))" }}>
              14-Day First Win Guarantee
            </h3>
            <p className="text-sm font-light leading-relaxed" style={{ color: "hsl(var(--text-mid))" }}>
              If you don't capture a lead or get a review within 14 days — we work with you until you do. Zero risk. We're invested in your results.
            </p>
          </div>
          <div className="flex-shrink-0">
            <Shield className="h-12 w-12" style={{ color: "hsl(var(--primary))", opacity: 0.2 }} />
          </div>
        </div>

        {/* Value Comparison */}
        <div className="rounded-3xl p-8 md:p-10 mb-8 glass-card"
          style={{ background: "linear-gradient(135deg,rgba(30,91,168,0.05),rgba(255,255,255,0.65))" }}>
          <div className="text-center mb-8">
            <div className="text-xs font-bold uppercase tracking-widest mb-2 text-primary" style={{ letterSpacing: "2px" }}>
              💸 Why This Makes Sense
            </div>
            <h3 className="text-2xl font-black" style={{ fontFamily: "'Montserrat', sans-serif", color: "hsl(var(--dark-slate))" }}>
              Automates most of the work for a fraction of the cost
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div className="text-center rounded-2xl p-6" style={{ background: "rgba(220,38,38,0.05)", border: "1px solid rgba(220,38,38,0.15)" }}>
              <div className="text-xs uppercase tracking-widest font-bold mb-3" style={{ color: "rgba(220,38,38,0.7)", letterSpacing: "1.5px" }}>Hiring Admin Staff</div>
              <div className="text-5xl font-black tracking-tight" style={{ fontFamily: "'Montserrat', sans-serif", color: "#dc2626", letterSpacing: "-2px" }}>$3,500</div>
              <div className="text-sm mt-2 font-medium" style={{ color: "rgba(220,38,38,0.6)" }}>– $4,000 / month</div>
              <div className="text-xs mt-3" style={{ color: "hsl(var(--text-light))" }}>Salary + benefits + management overhead</div>
            </div>

            <div className="flex flex-col items-center gap-3">
              <div className="w-14 h-14 rounded-full flex items-center justify-center font-black text-primary"
                style={{ border: "2px solid rgba(30,91,168,0.3)", fontFamily: "'Montserrat', sans-serif", fontSize: "14px" }}>VS</div>
              <div className="text-xs text-center font-medium" style={{ color: "hsl(var(--text-light))" }}>
                RennX Care automates most admin work
              </div>
            </div>

            <div className="text-center rounded-2xl p-6" style={{ background: "rgba(30,91,168,0.06)", border: "1px solid rgba(30,91,168,0.2)" }}>
              <div className="text-xs uppercase tracking-widest font-bold mb-3" style={{ color: "hsl(var(--primary))", letterSpacing: "1.5px" }}>RennX Care System</div>
              <div className="text-5xl font-black tracking-tight text-primary" style={{ fontFamily: "'Montserrat', sans-serif", letterSpacing: "-2px" }}>$99</div>
              <div className="text-sm mt-2 font-semibold text-primary">– $499 / month</div>
              <div className="text-xs mt-3" style={{ color: "hsl(var(--text-light))" }}>Full automation + CRM + growth system</div>
            </div>
          </div>
        </div>

        {/* Urgency */}
        <div className="rounded-2xl px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-5"
          style={{ background: "rgba(30,91,168,0.06)", border: "1px dashed rgba(30,91,168,0.3)" }}>
          <div className="flex items-center gap-4">
            <Clock className="h-8 w-8 text-primary flex-shrink-0" />
            <div>
              <div className="font-black text-base mb-1" style={{ fontFamily: "'Montserrat', sans-serif", color: "hsl(var(--dark-slate))" }}>
                ⏳ Limited Monthly Spots
              </div>
              <div className="text-sm font-light" style={{ color: "hsl(var(--text-mid))" }}>
                We only onboard a limited number of agencies per month to ensure quality setup and results.
              </div>
            </div>
          </div>
          <Button asChild size="lg" className="rounded-full px-8 font-bold whitespace-nowrap" style={{ boxShadow: "0 8px 28px rgba(30,91,168,0.35)" }}>
            <a href="/apply">
              Join Waitlist Now
              <ArrowRight className="ml-1 h-4 w-4" />
            </a>
          </Button>
        </div>

        {/* Bottom nudge */}
        <div className="mt-10 text-center">
          <p className="text-base font-semibold italic" style={{ color: "hsl(var(--primary))" }}>
            💡 If this brings just 1 new client — it pays for itself.
          </p>
        </div>

      </div>
    </section>
  );
}
