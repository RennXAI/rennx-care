import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    category: "Compliance & Privacy",
    icon: "🔒",
    questions: [
      {
        q: "Is RennX Care HIPAA compliant?",
        a: "RennX Care is a CRM, automation, and admin replacement system — not a medical records or clinical documentation platform. Home care agency contacts, intake forms, and communication logs fall under general business data, not Protected Health Information (PHI) as defined by HIPAA. That said, we take data security seriously: all data is encrypted in transit and at rest, access is role-based, and we do not share client data with third parties. If your agency handles clinical nursing documentation or skilled care records, you should continue using a dedicated EHR for those specific records. For the 95% of your daily operations — lead tracking, caregiver recruitment, intake forms, scheduling coordination, and follow-ups — RennX Care is the system.",
      },
      {
        q: "Where is my agency's data stored? Is it secure?",
        a: "All your agency data is stored on enterprise-grade cloud infrastructure with 99.9% uptime, full encryption (AES-256 at rest, TLS in transit), and automated daily backups. You own your data — we never sell it, share it, or use it for any purpose beyond operating your system. Access controls ensure only authorized team members can view sensitive records.",
      },
    ],
  },
  {
    category: "vs. Scheduling Software",
    icon: "📅",
    questions: [
      {
        q: "How does RennX Care compare to dedicated scheduling software like WellSky or ClearCare?",
        a: "Great question — and an important one to be clear about. RennX Care is not a replacement for full scheduling platforms like WellSky or ClearCare. Those tools are built specifically for shift management, EVV (Electronic Visit Verification), and billing compliance. RennX Care is everything that comes before and around those tools: attracting new clients, capturing leads, converting inquiries to signed agreements, recruiting and onboarding caregivers faster, and automating admin so your team isn't buried in manual work. Think of it this way: WellSky runs your shifts. RennX Care runs your business. Many agencies use both — RennX Care fills the gap that scheduling software was never designed to solve.",
      },
      {
        q: "We already have a scheduling platform. Do we have to replace it?",
        a: "No — and we don't recommend it. RennX Care works alongside your existing scheduling software. If you're already on WellSky, Alayacare, or another platform, RennX Care handles everything upstream (lead generation, intake, caregiver recruitment, document collection, client onboarding) and can notify your team when a new client or caregiver is ready to be entered into your scheduling system. We integrate via workflow automations and notifications so the handoff is seamless.",
      },
    ],
  },
  {
    category: "Setup & Onboarding",
    icon: "🚀",
    questions: [
      {
        q: "How long does setup take? We can't afford weeks of downtime.",
        a: "Most agencies are fully live within 7–14 business days. Here's how that breaks down: Days 1–3 we complete your strategy intake and map your existing workflows. Days 4–7 we build your pipelines, automations, and forms. Days 8–10 we conduct a live walkthrough and team training. Days 11–14 we run a parallel test phase and fine-tune everything before going fully live. You don't lose any existing systems during this period — we build in parallel, so your current operations continue uninterrupted. Our goal is zero downtime and a smooth transition.",
      },
      {
        q: "Do I need to be tech-savvy to use it?",
        a: "Not at all. RennX Care is built for busy agency owners — not tech teams. The interface is clean and intuitive, and everything is pre-configured for your agency's workflows during setup. We also provide live onboarding training for you and your staff, a video library you can reference anytime, and ongoing support from our team. Most owners are running their dashboard independently within the first week. If something breaks or you have questions, we're one message away.",
      },
      {
        q: "What happens if we need changes after setup?",
        a: "Your monthly retainer includes ongoing support, workflow adjustments, and system updates. As your agency grows — new staff, new service areas, new compliance requirements — we update your system with you. You're not locked into a static setup. We also proactively review your automations quarterly to make sure they're still aligned with how your business operates. This is why agencies stay with us long-term: we function more like a systems partner than a software vendor.",
      },
    ],
  },
  {
    category: "Pricing & ROI",
    icon: "💰",
    questions: [
      {
        q: "Is $499–$1,199/month expensive for a small agency?",
        a: "Compare it to the alternative. A part-time admin at minimum wage in California costs $2,500–$3,500/month — and that's before benefits, payroll taxes, and the hours you spend managing them. RennX Care replaces the most repetitive 70–80% of that admin work at a fraction of the cost, while running 24/7 without sick days or turnover. Add in the revenue from even one additional private pay client per month (typically $3,000–$6,000/month depending on hours), and RennX Care pays for itself immediately. The setup fee is a one-time investment in infrastructure that works for your agency every single day.",
      },
      {
        q: "Is there a contract or can I cancel anytime?",
        a: "We offer month-to-month agreements after your initial 3-month commitment period. The 3-month minimum exists because it takes time to see the full impact of the system — automations compound, pipelines fill, and hiring improves. Agencies that cancel before 90 days simply haven't seen what the system can do yet. After 3 months, you're free to continue or cancel with 30 days notice. No hidden fees, no lock-in beyond that.",
      },
    ],
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="glass-card rounded-xl overflow-hidden cursor-pointer"
      style={{
        border: open ? "1px solid rgba(30,91,168,0.3)" : "1px solid rgba(255,255,255,0.85)",
        background: open
          ? "linear-gradient(135deg,rgba(30,91,168,0.06),rgba(255,255,255,0.7))"
          : "rgba(255,255,255,0.65)",
      }}
      onClick={() => setOpen(!open)}
    >
      <div className="flex items-start justify-between gap-4 p-6">
        <h4
          className="text-base font-bold leading-snug flex-1"
          style={{ fontFamily: "'Montserrat', sans-serif", color: "hsl(var(--dark-slate))" }}
        >
          {q}
        </h4>
        <div
          className="flex-shrink-0 mt-0.5 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300"
          style={{
            background: open ? "hsl(var(--primary))" : "rgba(30,91,168,0.1)",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
          }}
        >
          <ChevronDown
            className="w-4 h-4"
            style={{ color: open ? "white" : "hsl(var(--primary))" }}
          />
        </div>
      </div>

      <div
        className="overflow-hidden transition-all duration-400 ease-in-out"
        style={{
          maxHeight: open ? "600px" : "0px",
          opacity: open ? 1 : 0,
          transition: "max-height 0.4s ease, opacity 0.3s ease",
        }}
      >
        <div
          className="px-6 pb-6 text-sm leading-relaxed font-light"
          style={{ color: "hsl(var(--text-mid))", borderTop: "1px solid rgba(30,91,168,0.08)" }}
        >
          <p className="pt-4">{a}</p>
        </div>
      </div>
    </div>
  );
}

export function FAQ() {
  return (
    <section className="relative py-24 md:py-32 px-4" style={{ zIndex: 1 }}>
      <div className="max-w-4xl mx-auto">

        {/* Section header */}
        <div className="text-center mb-16">
          <span
            className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-4"
            style={{ fontFamily: "'Montserrat', sans-serif", letterSpacing: "2px" }}
          >
            Common Questions
          </span>
          <h2
            className="text-4xl md:text-5xl font-black tracking-tight mb-5"
            style={{ fontFamily: "'Montserrat', sans-serif", color: "hsl(var(--dark-slate))", letterSpacing: "-1.5px" }}
          >
            Real answers to real<br />
            <em className="not-italic text-primary">agency objections.</em>
          </h2>
          <p
            className="text-lg font-light leading-relaxed max-w-2xl mx-auto"
            style={{ color: "hsl(var(--text-mid))" }}
          >
            We've talked to hundreds of home care agency owners. Here's what they asked before they got started.
          </p>
        </div>

        {/* FAQ groups */}
        <div className="flex flex-col gap-12">
          {FAQS.map((group, gi) => (
            <div key={gi}>
              {/* Group label */}
              <div className="flex items-center gap-3 mb-5">
                <span className="text-2xl">{group.icon}</span>
                <span
                  className="text-xs font-bold uppercase tracking-widest"
                  style={{ fontFamily: "'Montserrat', sans-serif", color: "hsl(var(--primary))", letterSpacing: "2px" }}
                >
                  {group.category}
                </span>
                <div className="flex-1 h-px" style={{ background: "rgba(30,91,168,0.12)" }} />
              </div>

              {/* Questions */}
              <div className="flex flex-col gap-3">
                {group.questions.map((faq, qi) => (
                  <FAQItem key={qi} q={faq.q} a={faq.a} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom nudge */}
        <div
          className="mt-14 text-center rounded-2xl px-8 py-8 glass-card"
          style={{
            background: "linear-gradient(135deg,rgba(30,91,168,0.07),rgba(255,255,255,0.6))",
            border: "1px solid rgba(30,91,168,0.15)",
          }}
        >
          <p
            className="text-base font-semibold mb-2"
            style={{ fontFamily: "'Montserrat', sans-serif", color: "hsl(var(--dark-slate))" }}
          >
            Still have a question?
          </p>
          <p className="text-sm font-light mb-5" style={{ color: "hsl(var(--text-mid))" }}>
            Book a free 30-minute demo and we'll answer everything specific to your agency's situation.
          </p>
          <a
            href="#"
            className="inline-flex items-center gap-2 rounded-full px-8 py-3 text-sm font-bold text-primary-foreground transition-all hover:-translate-y-0.5"
            style={{
              background: "hsl(var(--primary))",
              boxShadow: "0 8px 24px rgba(30,91,168,0.3)",
              fontFamily: "'Montserrat', sans-serif",
            }}
          >
            Book a Free Demo
          </a>
        </div>
      </div>
    </section>
  );
}
