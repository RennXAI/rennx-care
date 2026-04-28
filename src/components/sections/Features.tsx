import { Database, Users, UserPlus, FileCheck, CalendarClock, Workflow } from "lucide-react";

const systems = [
  {
    num: "01",
    name: "AI Lead Handling",
    hook: "Never miss a new client inquiry again.",
    features: [
      "Answers inbound calls 24/7",
      "Responds instantly to web and text inquiries",
      "Qualifies leads based on your criteria",
      "Books appointments directly on your calendar",
    ],
    outcome: "Answers calls, responds instantly, qualifies leads, books appointments.",
    icon: Users,
    dark: false,
  },
  {
    num: "02",
    name: "AI Onboarding System",
    hook: "Zero manual data entry.",
    features: [
      "Auto-sends intake forms and service agreements",
      "Collects caregiver applications and resumes",
      "Tracks compliance (Live Scan, TB tests, CPR)",
      "Sends automated reminders for missing documents",
    ],
    outcome: "Automatically handles intake forms, documents, and setup.",
    icon: FileCheck,
    dark: false,
  },
  {
    num: "03",
    name: "Smart Scheduling",
    hook: "Effortless shift management.",
    features: [
      "Assign caregivers to clients with one click",
      "Manage shifts without endless back-and-forth",
      "Automated notifications to caregivers and clients",
      "Real-time coverage tracking",
    ],
    outcome: "Assign caregivers and manage shifts without back-and-forth.",
    icon: CalendarClock,
    dark: false,
  },
  {
    num: "04",
    name: "AI Admin System",
    hook: "Your 24/7 operations manager.",
    isHot: true,
    features: [
      "Handles follow-ups and review requests",
      "Sends automated reminders and updates",
      "Manages internal alerts and notifications",
      "Keeps your entire pipeline organized",
    ],
    outcome: "Handles follow-ups, reminders, updates, and internal notifications.",
    icon: Workflow,
    dark: true,
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 md:py-36 relative" style={{ zIndex: 1 }}>
      <div className="container px-4 md:px-8 max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-4" style={{ fontFamily: "'Montserrat', sans-serif", letterSpacing: "2px" }}>
            The Complete System
          </span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-5"
            style={{ fontFamily: "'Montserrat', sans-serif", color: "hsl(var(--dark-slate))", letterSpacing: "-1.5px" }}>
            This isn't a CRM. It's your AI operations system.
          </h2>
          <p className="text-lg font-light leading-relaxed" style={{ color: "hsl(var(--text-mid))" }}>
            RennXCare replaces the repetitive, manual work that slows your agency down.
          </p>
          <div className="mt-6 mx-auto p-5 rounded-2xl text-sm leading-relaxed"
            style={{ background: "rgba(30,91,168,0.06)", border: "1px solid rgba(30,91,168,0.14)", color: "hsl(var(--text-mid))", maxWidth: 600 }}>
            <strong className="text-primary">RennX Care is not:</strong> a generic CRM, a marketing agency, or an EHR system.
            It is a <strong className="text-primary">done-for-you agency operating system</strong> — installed, automated, and running for you.
          </div>
        </div>

        {/* Systems Stack */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {systems.map((sys, i) => {
            const Icon = sys.icon;
            return (
              <div key={i} className="rounded-3xl overflow-hidden transition-all duration-300 hover:-translate-y-2 flex flex-col relative group"
                style={{
                  background: sys.dark ? "linear-gradient(160deg,#0a1628 0%,#0d2040 100%)" : "rgba(255,255,255,0.65)",
                  backdropFilter: "blur(24px)",
                  boxShadow: sys.isHot
                    ? "0 12px 48px rgba(30,91,168,0.18)"
                    : "0 8px 32px rgba(30,91,168,0.08)",
                  border: sys.isHot ? "1px solid rgba(30,91,168,0.4)" : "1px solid rgba(255,255,255,0.8)",
                }}>
                
                <div className="p-8 flex flex-col h-full">
                  {sys.isHot && (
                    <div className="absolute top-0 right-0 bg-primary text-white text-[9px] font-black uppercase tracking-widest px-4 py-1.5 rounded-bl-xl z-10"
                      style={{ letterSpacing: "1px" }}>
                      🔥 Core Differentiator
                    </div>
                  )}
                  
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110"
                      style={{ 
                        background: sys.dark ? "rgba(255,255,255,0.1)" : "rgba(30,91,168,0.08)",
                        color: sys.dark ? "white" : "hsl(var(--primary))"
                      }}>
                      <Icon size={28} strokeWidth={1.5} />
                    </div>
                    <div className="text-5xl font-black leading-none" 
                      style={{ 
                        fontFamily: "'Montserrat', sans-serif", 
                        color: sys.dark ? "rgba(255,255,255,0.05)" : "rgba(30,91,168,0.05)", 
                        letterSpacing: "-3px" 
                      }}>
                      {sys.num}
                    </div>
                  </div>

                  <h3 className="text-xl font-extrabold leading-tight mb-2" 
                    style={{ 
                      fontFamily: "'Montserrat', sans-serif",
                      color: sys.dark ? "white" : "hsl(var(--dark-slate))"
                    }}>
                    {sys.name}
                  </h3>
                  
                  <p className="text-sm mb-6" style={{ color: sys.dark ? "rgba(255,255,255,0.7)" : "hsl(var(--text-light))" }}>
                    {sys.hook}
                  </p>

                  <ul className="flex flex-col gap-3 mb-8 flex-1">
                    {sys.features.map((f, j) => (
                      <li key={j} className="flex items-start gap-3 text-sm leading-relaxed" 
                        style={{ color: sys.dark ? "rgba(255,255,255,0.85)" : "hsl(var(--text-mid))" }}>
                        <span className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] flex-shrink-0 mt-0.5"
                          style={{ 
                            background: sys.dark ? "rgba(255,255,255,0.1)" : "rgba(30,91,168,0.1)", 
                            border: sys.dark ? "1px solid rgba(255,255,255,0.2)" : "1px solid rgba(30,91,168,0.25)",
                            color: sys.dark ? "white" : "hsl(var(--primary))"
                          }}>✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-5 border-t" 
                    style={{ borderColor: sys.dark ? "rgba(255,255,255,0.1)" : "rgba(30,91,168,0.1)" }}>
                    <div className="text-xs font-bold flex items-center gap-2"
                      style={{ color: sys.dark ? "white" : "hsl(var(--primary))" }}>
                      <span>👉</span> {sys.outcome}
                    </div>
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
