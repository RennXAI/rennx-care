import { CheckCircle2 } from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Discovery & Blueprint",
    description: "We map out your agency's current workflows, bottlenecks, and goals to create a customized AI implementation plan.",
    icon: "🔍"
  },
  {
    step: "02",
    title: "System Setup & Integration",
    description: "We build your CRM, set up your lead capture funnels, configure the AI booking bot, and integrate your existing tools.",
    icon: "⚙️"
  },
  {
    step: "03",
    title: "Automated Workflows Activation",
    description: "We turn on the automated missed-call text-back, caregiver recruitment pipelines, and review request sequences.",
    icon: "⚡"
  },
  {
    step: "04",
    title: "Team Training & Handoff",
    description: "We provide personalized training for you and your team so you know exactly how to manage the system and monitor results.",
    icon: "🤝"
  },
  {
    step: "05",
    title: "Ongoing Support & Optimization",
    description: "Our team continuously monitors your system, provides priority support, and optimizes your AI workflows for maximum efficiency.",
    icon: "📈"
  }
];

export function HowItWorksTimeline() {
  return (
    <section className="py-24 relative z-10">
      <div className="container px-4 md:px-8 max-w-5xl mx-auto">
        <div className="text-center mb-20">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-4 px-4 py-2 rounded-full bg-primary/10" style={{ fontFamily: "'Montserrat', sans-serif", letterSpacing: "2px" }}>
            The Process
          </span>
          <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-6" style={{ fontFamily: "'Montserrat', sans-serif", color: "hsl(var(--dark-slate))", letterSpacing: "-1.5px" }}>
            How We Install Your System
          </h2>
          <p className="text-lg md:text-xl font-light" style={{ color: "hsl(var(--text-mid))", maxWidth: "600px", margin: "0 auto" }}>
            A seamless 14-day process to transform your agency's operations from manual chaos to automated efficiency.
          </p>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-1 bg-primary/10 transform md:-translate-x-1/2 rounded-full" />

          <div className="flex flex-col gap-12 md:gap-24">
            {steps.map((step, index) => (
              <div key={index} className={`relative flex flex-col md:flex-row items-start ${index % 2 === 0 ? 'md:flex-row-reverse' : ''} gap-8 md:gap-16`}>
                
                {/* Center Node */}
                <div className="absolute left-[12px] md:left-1/2 transform md:-translate-x-1/2 w-9 h-9 rounded-full bg-white border-4 border-primary flex items-center justify-center z-10 shadow-[0_0_20px_rgba(30,91,168,0.2)] mt-6 md:mt-0 md:top-1/2 md:-translate-y-1/2">
                  <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                </div>

                {/* Content */}
                <div className="ml-16 md:ml-0 md:w-1/2 flex flex-col justify-center relative">
                  <div className={`glass-card p-8 md:p-10 rounded-3xl relative ${index % 2 === 0 ? 'md:mr-12' : 'md:ml-12'}`} style={{ border: "1px solid rgba(30,91,168,0.15)", background: "rgba(255,255,255,0.7)" }}>
                    <div className="text-5xl mb-6">{step.icon}</div>
                    <div className="text-primary font-black text-lg mb-2 tracking-widest uppercase" style={{ fontFamily: "'Montserrat', sans-serif" }}>Step {step.step}</div>
                    <h3 className="text-2xl md:text-3xl font-black mb-4 tracking-tight" style={{ color: "hsl(var(--dark-slate))", fontFamily: "'Montserrat', sans-serif" }}>{step.title}</h3>
                    <p className="text-base leading-relaxed font-medium" style={{ color: "hsl(var(--text-mid))" }}>{step.description}</p>
                  </div>
                </div>
                
                {/* Empty space for alternating layout */}
                <div className="hidden md:block md:w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
