import { CheckCircle2, MessageSquare, CalendarClock, ArrowRight, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CaregiverPreview() {
  return (
    <section className="py-24 relative z-10 overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container px-4 md:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Copy */}
          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-6" style={{ fontFamily: "'Montserrat', sans-serif" }}>
              <UserPlus size={14} />
              Caregiver Recruitment
            </span>
            
            <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-6" style={{ fontFamily: "'Montserrat', sans-serif", color: "hsl(var(--dark-slate))", letterSpacing: "-1.5px" }}>
              Hire reliable caregivers <br />
              <span className="text-primary">on autopilot.</span>
            </h2>
            
            <p className="text-lg font-light leading-relaxed mb-8" style={{ color: "hsl(var(--text-mid))" }}>
              Stop manually reviewing resumes and chasing applicants. Our automated pipeline screens candidates, collects compliance documents, and schedules interviews for you.
            </p>

            <ul className="space-y-4 mb-10">
              {[
                "Automated screening forms sent instantly via SMS",
                "Self-serve interview scheduling for qualified candidates",
                "Automated reminders for Live Scan & TB tests",
                "Visual drag-and-drop hiring pipeline",
                "Store all the caregiver and client paperwork"
              ].map((feature, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                  <span className="text-sm md:text-base font-medium leading-relaxed" style={{ color: "hsl(var(--text-mid))" }}>{feature}</span>
                </li>
              ))}
            </ul>

            <Button size="lg" className="rounded-full h-14 px-8 font-bold shadow-[0_8px_32px_rgba(30,91,168,0.35)] hover:-translate-y-1 transition-all group">
              See How It Works <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>

          {/* Right: Interactive Mockup */}
          <div className="relative z-10 lg:ml-8 mt-8 lg:mt-0">
            <div className="glass-card p-5 md:p-7 rounded-3xl border border-white/60 shadow-2xl relative" style={{ background: "rgba(255,255,255,0.5)", backdropFilter: "blur(32px)" }}>
              
              {/* Mockup Header */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-primary/10">
                <div>
                  <h4 className="font-bold text-foreground text-lg" style={{ fontFamily: "'Montserrat', sans-serif", color: "hsl(var(--dark-slate))" }}>Hiring Pipeline</h4>
                  <p className="text-xs text-muted-foreground mt-0.5">Active Caregiver Applicants</p>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 bg-white/60 rounded-full border border-primary/5 shadow-sm">
                  <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Live Sync</span>
                </div>
              </div>

              {/* Kanban Columns */}
              <div className="grid grid-cols-2 gap-4 md:gap-5">
                {/* Column 1 */}
                <div className="bg-white/40 rounded-2xl p-3 md:p-4 border border-primary/5 shadow-inner">
                  <div className="flex items-center justify-between mb-4 px-1">
                    <span className="text-xs font-bold text-foreground uppercase tracking-wide">New</span>
                    <span className="bg-primary/10 text-primary text-[10px] font-bold px-2 py-0.5 rounded-full">12</span>
                  </div>
                  
                  {/* Card 1 */}
                  <div className="bg-white rounded-xl p-3.5 shadow-sm border border-primary/5 mb-3 transition-transform hover:-translate-y-0.5 cursor-default">
                    <div className="font-bold text-sm mb-1 text-slate-800">Sarah Jenkins</div>
                    <div className="text-[10px] text-muted-foreground mb-3">Applied 2 hours ago</div>
                    <div className="flex flex-wrap gap-1.5">
                      <span className="bg-blue-50 text-blue-600 text-[9px] px-2 py-0.5 rounded-md font-bold uppercase tracking-wide">CNA</span>
                      <span className="bg-amber-50 text-amber-600 text-[9px] px-2 py-0.5 rounded-md font-bold uppercase tracking-wide">Screening Sent</span>
                    </div>
                  </div>
                  
                  {/* Card 2 */}
                  <div className="bg-white/80 rounded-xl p-3.5 shadow-sm border border-primary/5 opacity-70">
                    <div className="font-bold text-sm mb-1 text-slate-800">Michael Chen</div>
                    <div className="text-[10px] text-muted-foreground mb-3">Applied 5 hours ago</div>
                    <div className="flex flex-wrap gap-1.5">
                      <span className="bg-blue-50 text-blue-600 text-[9px] px-2 py-0.5 rounded-md font-bold uppercase tracking-wide">HHA</span>
                    </div>
                  </div>
                </div>

                {/* Column 2 */}
                <div className="bg-white/40 rounded-2xl p-3 md:p-4 border border-primary/5 shadow-inner">
                  <div className="flex items-center justify-between mb-4 px-1">
                    <span className="text-xs font-bold text-foreground uppercase tracking-wide">Interview</span>
                    <span className="bg-primary/10 text-primary text-[10px] font-bold px-2 py-0.5 rounded-full">3</span>
                  </div>
                  
                  {/* Card 3 */}
                  <div className="bg-white rounded-xl p-3.5 shadow-md border border-primary/20 ring-1 ring-primary/10 relative overflow-hidden transition-transform hover:-translate-y-0.5 cursor-default">
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary"></div>
                    <div className="font-bold text-sm mb-1 text-slate-800">Jessica Alba</div>
                    <div className="flex items-center gap-1.5 text-[10px] text-primary font-bold mb-3 bg-primary/5 py-1 px-2 rounded-md w-fit">
                      <CalendarClock size={12} />
                      Tomorrow, 10:00 AM
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <span className="bg-green-50 text-green-600 text-[9px] px-2 py-0.5 rounded-md font-bold uppercase tracking-wide">Screening Passed</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating SMS Notification */}
              <div className="absolute -right-4 md:-right-12 bottom-12 bg-white rounded-2xl p-4 shadow-2xl border border-primary/10 w-64 md:w-72 z-20 animate-in slide-in-from-right-8 fade-in duration-700">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <MessageSquare size={16} />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-800">Automated SMS</div>
                    <div className="text-[10px] text-muted-foreground">Just now • To: Sarah J.</div>
                  </div>
                </div>
                <div className="bg-slate-50 rounded-xl rounded-tl-none p-3.5 text-xs text-slate-600 leading-relaxed border border-slate-100 shadow-inner">
                  Hi Sarah! Thanks for applying to Lixen Care. Please complete this quick 2-min screening form to move forward: <span className="text-primary font-medium underline cursor-pointer">lixen.ai/apply/sarah</span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
