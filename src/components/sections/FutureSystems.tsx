import { Globe, Smartphone, Mic } from "lucide-react";

const FUTURE_SYSTEMS = [
  {
    title: "AI Smart Website",
    icon: Globe,
    desc: "Your website that:",
    bullets: [
      "responds to visitors instantly",
      "captures and qualifies leads",
      "books appointments automatically",
    ],
    outcome: "Not a website — a lead machine",
  },
  {
    title: "AI Social Media Manager",
    icon: Smartphone,
    desc: "Automatically:",
    bullets: [
      "creates content",
      "responds to messages",
      "nurtures leads",
    ],
    outcome: "Not posting — consistent growth engine",
  },
  {
    title: "AI Voice Assistant",
    icon: Mic,
    desc: "Handles:",
    bullets: [
      "inbound calls",
      "FAQs",
      "appointment booking",
    ],
    outcome: "Replaces front desk work",
  },
];

export function FutureSystems() {
  return (
    <section className="py-24 bg-slate-50 relative border-t border-slate-200">
      <div className="container px-4 md:px-8 max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-4" style={{ fontFamily: "'Montserrat', sans-serif", letterSpacing: "2px" }}>
            Expansion Systems
          </span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-5 text-slate-900" style={{ fontFamily: "'Montserrat', sans-serif" }}>
            Scale further with AI
          </h2>
          <p className="text-lg text-slate-600 font-medium">
            Unlock additional AI systems as your agency grows.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FUTURE_SYSTEMS.map((sys, i) => {
            const Icon = sys.icon;
            return (
              <div key={i} className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                  <Icon size={28} strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-extrabold text-slate-900 mb-2" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                  {sys.title}
                </h3>
                <p className="text-sm text-slate-600 font-medium mb-4">{sys.desc}</p>
                <ul className="space-y-3 mb-8 flex-1">
                  {sys.bullets.map((b, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm text-slate-600">
                      <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-[8px] flex-shrink-0 mt-0.5">✓</span>
                      {b}
                    </li>
                  ))}
                </ul>
                <div className="pt-5 border-t border-slate-100 mt-auto">
                  <div className="text-sm font-bold text-primary flex items-center gap-2">
                    <span>👉</span> {sys.outcome}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
