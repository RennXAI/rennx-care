import { useState, useMemo } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Slider } from "@/components/ui/slider";
import {
  DollarSign,
  Users,
  TrendingUp,
  CheckCircle,
  Star,
  Zap,
  Shield,
  ArrowRight,
  ChevronDown,
  Gift,
  BarChart3,
  Headphones,
} from "lucide-react";

const tiers = [
  {
    icon: <Star className="w-5 h-5" />,
    name: "Starter Partner",
    requirement: "1–4 referrals/month",
    commission: "15%",
    recurring: "10%",
    color: "border-border",
    highlight: false,
    perks: [
      "Affiliate dashboard access",
      "Marketing kit & swipe copy",
      "Email support",
      "Monthly payouts",
    ],
  },
  {
    icon: <Zap className="w-5 h-5" />,
    name: "Growth Partner",
    requirement: "5–14 referrals/month",
    commission: "20%",
    recurring: "15%",
    color: "border-primary/50",
    highlight: true,
    badge: "Most Popular",
    perks: [
      "Everything in Starter",
      "Priority partner support",
      "Co-branded landing page",
      "Bi-weekly payouts",
      "Exclusive webinar access",
    ],
  },
  {
    icon: <TrendingUp className="w-5 h-5" />,
    name: "Elite Partner",
    requirement: "15+ referrals/month",
    commission: "25%",
    recurring: "20%",
    color: "border-accent/50",
    highlight: false,
    perks: [
      "Everything in Growth",
      "Dedicated account manager",
      "Custom commission deals",
      "Weekly payouts",
      "White-label options",
      "Revenue share on expansions",
    ],
  },
];

const howItWorks = [
  {
    step: "01",
    title: "Apply & Get Approved",
    desc: "Fill out the form below. We review every application and approve within 48 hours.",
    icon: <CheckCircle className="w-6 h-6" />,
  },
  {
    step: "02",
    title: "Get Your Unique Link",
    desc: "Receive your personal tracking link, marketing materials, and partner dashboard access.",
    icon: <Gift className="w-6 h-6" />,
  },
  {
    step: "03",
    title: "Refer Home Care Agencies",
    desc: "Share with home care agency owners in your network. We provide all the tools and copy.",
    icon: <Users className="w-6 h-6" />,
  },
  {
    step: "04",
    title: "Earn Recurring Commissions",
    desc: "Get paid on every setup fee and earn a recurring monthly commission for each active client.",
    icon: <DollarSign className="w-6 h-6" />,
  },
];

const earningsExamples = [
  { referrals: 2, plan: "Foundation ($1,299 setup + $99/mo)", setup: "$389.70", monthly: "$29.70", annual: "$746" },
  { referrals: 5, plan: "Growth Engine ($1,999 setup + $199/mo)", setup: "$1,999.00", monthly: "$149.25", annual: "$3,790" },
  { referrals: 10, plan: "Scale System ($2,999 setup + $499/mo)", setup: "$7,497.50", monthly: "$997.50", annual: "$19,467" },
];

const agencySizes = ["1–10 clients", "11–25 clients", "26–50 clients", "51–100 clients", "100+ clients"];
const audienceTypes = [
  "Home care consultant / coach",
  "Healthcare staffing professional",
  "Social media / content creator",
  "Business consultant",
  "Former agency owner",
  "Other",
];

type PlanKey = "foundation" | "growth" | "scale";

const planConfig: Record<PlanKey, { label: string; setup: number; monthly: number; emoji: string; color: string; highlight: boolean }> = {
  foundation: { label: "Foundation",    setup: 1299, monthly: 99,  emoji: "🌱", color: "border-border",        highlight: false },
  growth:     { label: "Growth Engine", setup: 1999, monthly: 199, emoji: "🚀", color: "border-primary/40",    highlight: true  },
  scale:      { label: "Scale System",  setup: 2999, monthly: 499, emoji: "⭐", color: "border-accent/40",     highlight: false },
};

const AffiliatePage = () => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    companyName: "",
    website: "",
    agencySize: "",
    audienceType: "",
    socialProfile: "",
    referralSource: "",
    motivation: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sizeOpen, setSizeOpen] = useState(false);
  const [audienceOpen, setAudienceOpen] = useState(false);
  const [referralCount, setReferralCount] = useState([5]);
  const [selectedPlan, setSelectedPlan] = useState<PlanKey>("growth");

  const projectedEarnings = useMemo(() => {
    const count = referralCount[0];
    const plan = planConfig[selectedPlan];

    let setupComm = 0.15;
    let monthlyComm = 0.1;
    let tierName = "Starter";

    if (count >= 15) {
      setupComm = 0.25;
      monthlyComm = 0.2;
      tierName = "Elite";
    } else if (count >= 5) {
      setupComm = 0.2;
      monthlyComm = 0.15;
      tierName = "Growth";
    }

    const totalSetup = count * plan.setup * setupComm;
    const totalMonthly = count * plan.monthly * monthlyComm;
    const annualTotal = totalSetup + totalMonthly * 12;

    // All 3 plans side-by-side for comparison
    const allPlans = (Object.keys(planConfig) as PlanKey[]).map((key) => {
      const p = planConfig[key];
      const s = count * p.setup * setupComm;
      const m = count * p.monthly * monthlyComm;
      const a = s + m * 12;
      return {
        key,
        label: p.label,
        emoji: p.emoji,
        setup: s.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }),
        monthly: m.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }),
        annual: a.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }),
        annualRaw: a,
      };
    });

    return {
      count,
      tierName,
      setup: totalSetup.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }),
      monthly: totalMonthly.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }),
      annual: annualTotal.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }),
      allPlans,
    };
  }, [referralCount, selectedPlan]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1400));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--gradient-bg)" }}>
      <div className="bg-mesh" />
      <div className="bg-mesh-mid" />
      <Header />

      <main className="flex-1 relative z-10">

        {/* ── HERO ── */}
        <section className="pt-36 pb-20 px-6 text-center max-w-[900px] mx-auto">
          <div className="inline-flex items-center gap-2 bg-primary/8 border border-primary/20 rounded-full px-4 py-1.5 mb-6">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="font-['Montserrat'] text-[10px] font-bold tracking-[2px] uppercase text-primary">
              Partner Program
            </span>
          </div>
          <h1 className="font-['Montserrat'] text-[42px] md:text-[60px] font-black tracking-tight leading-[1.05] text-foreground mb-6">
            Earn <span className="text-primary">Up to 25%</span> Commission<br className="hidden md:block" /> Referring Home Care Agencies
          </h1>
          <p className="text-[17px] text-[hsl(var(--text-mid))] leading-relaxed font-light max-w-[620px] mx-auto mb-10">
            Join the RennX Care Partner Program. Refer agency owners to our AI operations system and earn recurring monthly commissions — for the lifetime of each client.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="#apply"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-['Montserrat'] font-bold text-[14px] px-8 py-4 rounded-full shadow-lg hover:opacity-90 transition-all hover:-translate-y-0.5"
            >
              Apply Now <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#commission"
              className="inline-flex items-center gap-2 border border-primary/30 text-primary font-['Montserrat'] font-semibold text-[14px] px-8 py-4 rounded-full hover:bg-primary/5 transition-all"
            >
              View Commission Structure
            </a>
          </div>

          {/* Hero Stats */}
          <div className="flex flex-wrap justify-center gap-10 mt-16 pt-10 border-t border-border">
            {[
              { num: "Up to 25%", label: "Setup Commission" },
              { num: "Up to 20%", label: "Recurring Monthly" },
              { num: "Lifetime", label: "Client Tracking" },
              { num: "48hr", label: "Approval Time" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <span className="font-['Montserrat'] text-[28px] font-black text-primary block leading-none mb-1">
                  {stat.num}
                </span>
                <span className="text-[11px] text-[hsl(var(--text-light))] uppercase tracking-[0.5px]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ── HOW IT WORKS ── */}
        <section className="py-20 px-6 max-w-[1200px] mx-auto">
          <div className="text-center mb-14">
            <span className="font-['Montserrat'] text-[10px] font-bold tracking-[2px] uppercase text-primary mb-3 block">
              Simple Process
            </span>
            <h2 className="font-['Montserrat'] text-[36px] font-black tracking-tight text-foreground">
              How the Partner Program Works
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {howItWorks.map((step, i) => (
              <div key={i} className="glass-card p-8 relative">
                <div className="font-['Montserrat'] text-[52px] font-black text-primary/8 leading-none absolute top-4 right-6 select-none">
                  {step.step}
                </div>
                <div className="w-11 h-11 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-5">
                  {step.icon}
                </div>
                <h3 className="font-['Montserrat'] text-[15px] font-bold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-[13px] text-[hsl(var(--text-mid))] leading-relaxed">
                  {step.desc}
                </p>
                {i < howItWorks.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-primary/20 z-10" />
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ── COMMISSION TIERS ── */}
        <section id="commission" className="py-20 px-6 max-w-[1200px] mx-auto">
          <div className="text-center mb-14">
            <span className="font-['Montserrat'] text-[10px] font-bold tracking-[2px] uppercase text-primary mb-3 block">
              Commission Structure
            </span>
            <h2 className="font-['Montserrat'] text-[36px] font-black tracking-tight text-foreground mb-4">
              The More You Refer, The More You Earn
            </h2>
            <p className="text-[15px] text-[hsl(var(--text-mid))] max-w-[520px] mx-auto">
              Tiered commissions that scale with your results. Earn on both the setup fee and the monthly recurring subscription.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {tiers.map((tier, i) => (
              <div
                key={i}
                className={`glass-card p-8 relative border-2 ${tier.color} ${
                  tier.highlight ? "shadow-[0_16px_60px_rgba(30,91,168,0.18)]" : ""
                }`}
              >
                {tier.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground font-['Montserrat'] text-[9px] font-bold tracking-[1.5px] uppercase px-4 py-1.5 rounded-full shadow-md whitespace-nowrap">
                    {tier.badge}
                  </div>
                )}
                <div className="w-11 h-11 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-4">
                  {tier.icon}
                </div>
                <div className="font-['Montserrat'] text-[11px] font-bold uppercase tracking-[1.5px] text-[hsl(var(--text-light))] mb-1">
                  {tier.requirement}
                </div>
                <h3 className="font-['Montserrat'] text-[20px] font-black text-foreground mb-5">
                  {tier.name}
                </h3>

                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="bg-primary/6 rounded-xl p-3 text-center">
                    <div className="font-['Montserrat'] text-[26px] font-black text-primary leading-none">
                      {tier.commission}
                    </div>
                    <div className="text-[10px] text-[hsl(var(--text-light))] mt-1 uppercase tracking-[0.5px]">
                      Setup Fee
                    </div>
                  </div>
                  <div className="bg-accent/10 rounded-xl p-3 text-center">
                    <div className="font-['Montserrat'] text-[26px] font-black text-accent leading-none">
                      {tier.recurring}
                    </div>
                    <div className="text-[10px] text-[hsl(var(--text-light))] mt-1 uppercase tracking-[0.5px]">
                      Monthly
                    </div>
                  </div>
                </div>

                <div className="h-px bg-border mb-5" />
                <ul className="space-y-2.5">
                  {tier.perks.map((perk, j) => (
                    <li key={j} className="flex items-center gap-2.5 text-[13px] text-[hsl(var(--text-mid))]">
                      <div className="w-4 h-4 rounded-full bg-primary/10 border border-primary/25 flex items-center justify-center flex-shrink-0">
                        <CheckCircle className="w-2.5 h-2.5 text-primary" />
                      </div>
                      {perk}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* ── EARNINGS SIMULATOR ── */}
          <div className="glass-card p-8 mb-12">
            {/* Header row */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                  <BarChart3 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-['Montserrat'] text-[18px] font-bold text-foreground">
                    Live Earnings Simulator
                  </h3>
                  <p className="text-[12px] text-[hsl(var(--text-light))]">
                    Drag the slider and switch plans to see your projected income
                  </p>
                </div>
              </div>
              <div className="bg-primary/5 border border-primary/10 rounded-2xl px-6 py-3 text-center">
                <span className="text-[10px] text-primary uppercase font-bold tracking-wider block mb-1">Current Tier</span>
                <span className="font-['Montserrat'] text-[18px] font-black text-primary">{projectedEarnings.tierName} Partner</span>
              </div>
            </div>

            {/* Plan Toggle */}
            <div className="mb-8">
              <p className="font-['Montserrat'] text-[11px] font-bold uppercase tracking-[1.5px] text-[hsl(var(--text-mid))] mb-3">
                Compare Plans
              </p>
              <div className="grid grid-cols-3 gap-3">
                {(Object.keys(planConfig) as PlanKey[]).map((key) => {
                  const p = planConfig[key];
                  const isActive = selectedPlan === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSelectedPlan(key)}
                      className={`relative rounded-2xl border-2 p-4 text-left transition-all duration-200 ${
                        isActive
                          ? key === "scale"
                            ? "border-accent bg-accent/8 shadow-[0_4px_20px_hsl(var(--accent)/0.15)]"
                            : "border-primary bg-primary/8 shadow-[0_4px_20px_hsl(var(--primary)/0.15)]"
                          : "border-border bg-background/40 hover:border-primary/30 hover:bg-primary/4"
                      }`}
                    >
                      {isActive && (
                        <div className={`absolute -top-2.5 left-1/2 -translate-x-1/2 text-primary-foreground font-['Montserrat'] text-[8px] font-bold tracking-[1px] uppercase px-2.5 py-0.5 rounded-full whitespace-nowrap ${key === "scale" ? "bg-accent" : "bg-primary"}`}>
                          Selected
                        </div>
                      )}
                      <div className="text-[18px] mb-1">{p.emoji}</div>
                      <div className={`font-['Montserrat'] text-[13px] font-black leading-tight mb-1 ${isActive ? (key === "scale" ? "text-accent" : "text-primary") : "text-foreground"}`}>
                        {p.label}
                      </div>
                      <div className="text-[10px] text-[hsl(var(--text-light))] leading-tight">
                        ${p.setup.toLocaleString()} setup
                      </div>
                      <div className="text-[10px] text-[hsl(var(--text-light))]">
                        ${p.monthly}/mo
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Slider */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <label className="font-['Montserrat'] text-[12px] font-bold uppercase tracking-wider text-[hsl(var(--text-mid))]">
                      Referrals Per Month
                    </label>
                    <span className="font-['Montserrat'] text-[36px] font-black text-primary leading-none">
                      {projectedEarnings.count}
                    </span>
                  </div>
                  <Slider
                    value={referralCount}
                    onValueChange={setReferralCount}
                    max={50}
                    min={1}
                    step={1}
                    className="py-4"
                  />
                  <div className="flex justify-between text-[10px] text-[hsl(var(--text-light))] font-bold uppercase">
                    <span>1 Referral</span>
                    <span>50 Referrals</span>
                  </div>
                </div>

                {/* Tier thresholds */}
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { name: "Starter", range: "1–4", setup: "15%", rec: "10%", active: projectedEarnings.tierName === "Starter" },
                    { name: "Growth",  range: "5–14", setup: "20%", rec: "15%", active: projectedEarnings.tierName === "Growth"  },
                    { name: "Elite",   range: "15+",  setup: "25%", rec: "20%", active: projectedEarnings.tierName === "Elite"   },
                  ].map((t) => (
                    <div key={t.name} className={`rounded-xl p-3 border transition-all ${t.active ? "bg-primary/8 border-primary/30" : "bg-secondary/30 border-border/50"}`}>
                      <div className={`font-['Montserrat'] text-[11px] font-black uppercase tracking-wider mb-0.5 ${t.active ? "text-primary" : "text-[hsl(var(--text-light))]"}`}>
                        {t.name}
                      </div>
                      <div className="text-[10px] text-[hsl(var(--text-light))]">{t.range} refs</div>
                      <div className={`text-[10px] font-bold mt-1 ${t.active ? "text-primary" : "text-[hsl(var(--text-light))]"}`}>
                        {t.setup} setup · {t.rec} MRR
                      </div>
                    </div>
                  ))}
                </div>

                {/* All-plan comparison table */}
                <div className="rounded-2xl border border-border overflow-hidden">
                  <div className="bg-secondary/40 px-4 py-2.5 border-b border-border">
                    <span className="font-['Montserrat'] text-[10px] font-bold uppercase tracking-[1.5px] text-[hsl(var(--text-light))]">
                      Side-by-Side Plan Comparison ({projectedEarnings.count} referrals/mo)
                    </span>
                  </div>
                  <div className="divide-y divide-border/50">
                    {projectedEarnings.allPlans.map((p) => {
                      const isSelected = p.key === selectedPlan;
                      return (
                        <button
                          key={p.key}
                          type="button"
                          onClick={() => setSelectedPlan(p.key as PlanKey)}
                          className={`w-full grid grid-cols-4 gap-3 px-4 py-3 text-left transition-colors ${isSelected ? "bg-primary/6" : "hover:bg-secondary/30"}`}
                        >
                          <div className="col-span-1">
                            <span className="text-[13px] mr-1">{p.emoji}</span>
                            <span className={`font-['Montserrat'] text-[11px] font-bold ${isSelected ? "text-primary" : "text-foreground"}`}>
                              {p.label}
                            </span>
                          </div>
                          <div className="text-center">
                            <div className="text-[10px] text-[hsl(var(--text-light))] uppercase mb-0.5">Setup</div>
                            <div className={`font-['Montserrat'] text-[12px] font-bold ${isSelected ? "text-primary" : "text-foreground"}`}>{p.setup}</div>
                          </div>
                          <div className="text-center">
                            <div className="text-[10px] text-[hsl(var(--text-light))] uppercase mb-0.5">Monthly</div>
                            <div className={`font-['Montserrat'] text-[12px] font-bold ${isSelected ? "text-primary" : "text-foreground"}`}>{p.monthly}</div>
                          </div>
                          <div className="text-center">
                            <div className="text-[10px] text-[hsl(var(--text-light))] uppercase mb-0.5">Year 1</div>
                            <div className={`font-['Montserrat'] text-[13px] font-black ${isSelected ? "text-primary" : "text-foreground"}`}>{p.annual}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Results cards */}
              <div className="lg:col-span-5 grid grid-cols-1 gap-4">
                <div className="text-center px-2 py-2">
                  <span className="font-['Montserrat'] text-[11px] font-bold uppercase tracking-wider text-[hsl(var(--text-light))]">
                    Showing results for: <span className="text-primary">{planConfig[selectedPlan].emoji} {planConfig[selectedPlan].label}</span>
                  </span>
                </div>
                <div className="bg-primary/5 border border-primary/10 rounded-2xl p-6 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -mr-12 -mt-12" />
                  <span className="text-[11px] text-[hsl(var(--text-light))] uppercase font-bold tracking-wider block mb-1">Immediate Setup Income</span>
                  <div className="font-['Montserrat'] text-[32px] font-black text-primary">{projectedEarnings.setup}</div>
                  <div className="text-[11px] text-[hsl(var(--text-light))] mt-1">One-time when client signs up</div>
                </div>

                <div className="bg-accent/5 border border-accent/10 rounded-2xl p-6 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-full -mr-12 -mt-12" />
                  <span className="text-[11px] text-[hsl(var(--text-light))] uppercase font-bold tracking-wider block mb-1">Monthly Recurring</span>
                  <div className="font-['Montserrat'] text-[32px] font-black text-accent">{projectedEarnings.monthly}</div>
                  <div className="text-[11px] text-[hsl(var(--text-light))] mt-1">Every month, per active client</div>
                </div>

                <div className="bg-primary text-primary-foreground rounded-2xl p-6 shadow-xl shadow-primary/20 relative overflow-hidden">
                  <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mb-16" />
                  <span className="text-[11px] opacity-70 uppercase font-bold tracking-wider block mb-1">Projected Year 1 Total</span>
                  <div className="font-['Montserrat'] text-[40px] font-black leading-none">{projectedEarnings.annual}</div>
                  <div className="text-[11px] opacity-60 mt-2">Setup income + 12 months recurring</div>
                </div>
              </div>
            </div>
          </div>

          {/* ── STATS TABLE ── */}
          <div className="glass-card p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-['Montserrat'] text-[16px] font-bold text-foreground">
                  Static Earnings Comparison
                </h3>
                <p className="text-[12px] text-[hsl(var(--text-light))]">
                  Quick look at different volume milestones
                </p>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-border">
                    {["Referrals", "Plan", "Setup Earned", "Monthly Recurring", "Year 1 Total"].map((h, i) => (
                      <th key={i} className="pb-3 font-['Montserrat'] text-[10px] font-bold uppercase tracking-[1px] text-[hsl(var(--text-light))] pr-4">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {earningsExamples.map((row, i) => (
                    <tr key={i} className="border-b border-border/50 last:border-0">
                      <td className="py-4 font-['Montserrat'] text-[20px] font-black text-primary pr-4">
                        {row.referrals}
                      </td>
                      <td className="py-4 text-[12px] text-[hsl(var(--text-mid))] pr-4 max-w-[200px]">
                        {row.plan}
                      </td>
                      <td className="py-4 font-['Montserrat'] font-bold text-[14px] text-foreground pr-4">
                        {row.setup}
                      </td>
                      <td className="py-4 font-['Montserrat'] font-bold text-[14px] text-foreground pr-4">
                        {row.monthly}
                      </td>
                      <td className="py-4 font-['Montserrat'] font-black text-[16px] text-primary">
                        {row.annual}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ── PARTNER BENEFITS STRIP ── */}
        <section className="py-16 px-6 max-w-[1200px] mx-auto">
          <div className="glass-card p-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Shield className="w-6 h-6" />,
                title: "Lifetime Client Tracking",
                desc: "Every client you refer is permanently attributed to you. You earn recurring commissions for as long as they stay active.",
              },
              {
                icon: <Gift className="w-6 h-6" />,
                title: "Marketing Kit Provided",
                desc: "We give you email swipe copy, social media templates, and a co-branded landing page — so you don't have to start from scratch.",
              },
              {
                icon: <Headphones className="w-6 h-6" />,
                title: "Dedicated Partner Support",
                desc: "Growth and Elite partners get a dedicated account manager and priority support for all questions and co-selling opportunities.",
              },
            ].map((benefit, i) => (
              <div key={i} className="flex flex-col gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                  {benefit.icon}
                </div>
                <h3 className="font-['Montserrat'] text-[15px] font-bold text-foreground">
                  {benefit.title}
                </h3>
                <p className="text-[13px] text-[hsl(var(--text-mid))] leading-relaxed">
                  {benefit.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── SIGN-UP FORM ── */}
        <section id="apply" className="py-20 px-6 max-w-[820px] mx-auto">
          <div className="text-center mb-12">
            <span className="font-['Montserrat'] text-[10px] font-bold tracking-[2px] uppercase text-primary mb-3 block">
              Apply Now
            </span>
            <h2 className="font-['Montserrat'] text-[36px] font-black tracking-tight text-foreground mb-4">
              Join the Partner Program
            </h2>
            <p className="text-[15px] text-[hsl(var(--text-mid))]">
              Applications are reviewed within 48 hours. We onboard partners who can genuinely connect us with home care agency owners.
            </p>
          </div>

          <div className="glass-card p-8 md:p-10">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 border-2 border-primary/30 flex items-center justify-center mb-6">
                  <CheckCircle className="w-8 h-8 text-primary" />
                </div>
                <h2 className="font-['Montserrat'] text-[26px] font-black text-foreground mb-3">
                  Application Submitted!
                </h2>
                <p className="text-[15px] text-[hsl(var(--text-mid))] max-w-[400px] leading-relaxed">
                  Thanks for applying. We'll review your application and reach out within 48 hours with your partner dashboard access.
                </p>
                <div className="mt-8 flex flex-wrap gap-3 justify-center">
                  <span className="font-['Montserrat'] text-[12px] font-semibold text-[hsl(var(--text-light))] bg-secondary px-4 py-2 rounded-full">
                    Check your email for confirmation
                  </span>
                </div>
              </div>
            ) : (
              <>
                <div className="mb-8">
                  <h3 className="font-['Montserrat'] text-[20px] font-bold text-foreground mb-1">
                    Partner Application
                  </h3>
                  <p className="text-[13px] text-[hsl(var(--text-light))]">
                    All fields marked <span className="text-primary">*</span> are required.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Name */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { label: "First Name", name: "firstName", placeholder: "John", required: true, type: "text" },
                      { label: "Last Name", name: "lastName", placeholder: "Smith", required: true, type: "text" },
                    ].map((field) => (
                      <div key={field.name}>
                        <label className="block font-['Montserrat'] text-[11px] font-bold uppercase tracking-[1px] text-[hsl(var(--text-mid))] mb-1.5">
                          {field.label} {field.required && <span className="text-primary">*</span>}
                        </label>
                        <input
                          type={field.type}
                          name={field.name}
                          required={field.required}
                          value={form[field.name as keyof typeof form]}
                          onChange={handleChange}
                          placeholder={field.placeholder}
                          className="w-full px-4 py-3 rounded-xl border border-border bg-background/60 text-foreground text-[14px] placeholder:text-[hsl(var(--text-light))] focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/60 transition-all"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Email & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { label: "Email", name: "email", placeholder: "john@example.com", required: true, type: "email" },
                      { label: "Phone", name: "phone", placeholder: "+1 (555) 000-0000", required: false, type: "tel" },
                    ].map((field) => (
                      <div key={field.name}>
                        <label className="block font-['Montserrat'] text-[11px] font-bold uppercase tracking-[1px] text-[hsl(var(--text-mid))] mb-1.5">
                          {field.label} {field.required && <span className="text-primary">*</span>}
                        </label>
                        <input
                          type={field.type}
                          name={field.name}
                          required={field.required}
                          value={form[field.name as keyof typeof form]}
                          onChange={handleChange}
                          placeholder={field.placeholder}
                          className="w-full px-4 py-3 rounded-xl border border-border bg-background/60 text-foreground text-[14px] placeholder:text-[hsl(var(--text-light))] focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/60 transition-all"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Company & Website */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { label: "Company / Business Name", name: "companyName", placeholder: "Your Company", required: false, type: "text" },
                      { label: "Website", name: "website", placeholder: "https://yoursite.com", required: false, type: "url" },
                    ].map((field) => (
                      <div key={field.name}>
                        <label className="block font-['Montserrat'] text-[11px] font-bold uppercase tracking-[1px] text-[hsl(var(--text-mid))] mb-1.5">
                          {field.label}
                        </label>
                        <input
                          type={field.type}
                          name={field.name}
                          value={form[field.name as keyof typeof form]}
                          onChange={handleChange}
                          placeholder={field.placeholder}
                          className="w-full px-4 py-3 rounded-xl border border-border bg-background/60 text-foreground text-[14px] placeholder:text-[hsl(var(--text-light))] focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/60 transition-all"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Audience Type Dropdown */}
                  <div>
                    <label className="block font-['Montserrat'] text-[11px] font-bold uppercase tracking-[1px] text-[hsl(var(--text-mid))] mb-1.5">
                      How do you plan to refer clients? <span className="text-primary">*</span>
                    </label>
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => { setAudienceOpen(!audienceOpen); setSizeOpen(false); }}
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background/60 text-[14px] text-left flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/60 transition-all"
                      >
                        <span className={form.audienceType ? "text-foreground" : "text-[hsl(var(--text-light))]"}>
                          {form.audienceType || "Select your referral method"}
                        </span>
                        <ChevronDown className={`w-4 h-4 text-[hsl(var(--text-light))] transition-transform ${audienceOpen ? "rotate-180" : ""}`} />
                      </button>
                      {audienceOpen && (
                        <div className="absolute top-full left-0 right-0 mt-1 glass-card rounded-xl border border-border z-50 overflow-hidden shadow-xl">
                          {audienceTypes.map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => { setForm({ ...form, audienceType: opt }); setAudienceOpen(false); }}
                              className="w-full px-4 py-3 text-left text-[13px] text-[hsl(var(--text-mid))] hover:bg-primary/5 hover:text-primary transition-colors border-b border-border/50 last:border-0"
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Audience Size Dropdown */}
                  <div>
                    <label className="block font-['Montserrat'] text-[11px] font-bold uppercase tracking-[1px] text-[hsl(var(--text-mid))] mb-1.5">
                      Estimated Monthly Reach / Audience Size
                    </label>
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => { setSizeOpen(!sizeOpen); setAudienceOpen(false); }}
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background/60 text-[14px] text-left flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/60 transition-all"
                      >
                        <span className={form.agencySize ? "text-foreground" : "text-[hsl(var(--text-light))]"}>
                          {form.agencySize || "Select estimated reach"}
                        </span>
                        <ChevronDown className={`w-4 h-4 text-[hsl(var(--text-light))] transition-transform ${sizeOpen ? "rotate-180" : ""}`} />
                      </button>
                      {sizeOpen && (
                        <div className="absolute top-full left-0 right-0 mt-1 glass-card rounded-xl border border-border z-50 overflow-hidden shadow-xl">
                          {agencySizes.map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => { setForm({ ...form, agencySize: opt }); setSizeOpen(false); }}
                              className="w-full px-4 py-3 text-left text-[13px] text-[hsl(var(--text-mid))] hover:bg-primary/5 hover:text-primary transition-colors border-b border-border/50 last:border-0"
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Social Profile */}
                  <div>
                    <label className="block font-['Montserrat'] text-[11px] font-bold uppercase tracking-[1px] text-[hsl(var(--text-mid))] mb-1.5">
                      LinkedIn / Social Media Profile URL
                    </label>
                    <input
                      type="url"
                      name="socialProfile"
                      value={form.socialProfile}
                      onChange={handleChange}
                      placeholder="https://linkedin.com/in/yourprofile"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background/60 text-foreground text-[14px] placeholder:text-[hsl(var(--text-light))] focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/60 transition-all"
                    />
                  </div>

                  {/* How did you hear */}
                  <div>
                    <label className="block font-['Montserrat'] text-[11px] font-bold uppercase tracking-[1px] text-[hsl(var(--text-mid))] mb-1.5">
                      How did you hear about RennX Care?
                    </label>
                    <input
                      type="text"
                      name="referralSource"
                      value={form.referralSource}
                      onChange={handleChange}
                      placeholder="Social media, referral, search engine..."
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background/60 text-foreground text-[14px] placeholder:text-[hsl(var(--text-light))] focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/60 transition-all"
                    />
                  </div>

                  {/* Motivation */}
                  <div>
                    <label className="block font-['Montserrat'] text-[11px] font-bold uppercase tracking-[1px] text-[hsl(var(--text-mid))] mb-1.5">
                      Why do you want to be a RennX Care partner? <span className="text-primary">*</span>
                    </label>
                    <textarea
                      name="motivation"
                      required
                      value={form.motivation}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Tell us about your network and why you're a good fit..."
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background/60 text-foreground text-[14px] placeholder:text-[hsl(var(--text-light))] focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/60 transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading || !form.firstName || !form.lastName || !form.email || !form.audienceType || !form.motivation}
                    className="w-full bg-primary text-primary-foreground font-['Montserrat'] font-bold text-[14px] py-4 rounded-full shadow-lg hover:opacity-90 transition-all hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-primary-foreground/40 border-t-primary-foreground rounded-full animate-spin" />
                        Submitting Application…
                      </>
                    ) : (
                      <>
                        Submit Partner Application <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <p className="text-center text-[11px] text-[hsl(var(--text-light))]">
                    By applying, you agree to our{" "}
                    <a href="/term-of-service" className="text-primary hover:underline">Terms of Service</a>{" "}
                    and{" "}
                    <a href="/privacy-policy" className="text-primary hover:underline">Privacy Policy</a>.
                  </p>
                </form>
              </>
            )}
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
};

export default AffiliatePage;
