import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const STATS = [
  { num: "70–80%", label: "Admin Work Eliminated" },
  { num: "$3,500+", label: "Saved vs. Admin Staff/mo" },
  { num: "3×", label: "Faster Caregiver Hiring" },
];

const ACTIVITIES = [
  { icon: "📞", text: "Missed call text-back → Maria G.", time: "Just now", color: "#2b7fd4" },
  { icon: "📝", text: "Caregiver application received", time: "1m ago", color: "#10b981" },
  { icon: "✅", text: "Intake form auto-sent → Johnson family", time: "3m ago", color: "#10b981" },
  { icon: "📅", text: "Interview scheduled — Sarah J. 10AM", time: "5m ago", color: "#f59e0b" },
  { icon: "🔔", text: "Live Scan reminder → new caregiver", time: "7m ago", color: "#f59e0b" },
  { icon: "📋", text: "Service agreement sent for signature", time: "10m ago", color: "#2b7fd4" },
  { icon: "⭐", text: "Review request sent — Maria T.", time: "12m ago", color: "#d4af37" },
  { icon: "🏃", text: "Follow-up #3 auto-sent to new lead", time: "15m ago", color: "#2b7fd4" },
];

// Duplicate for seamless infinite scroll
const FEED_ITEMS = [...ACTIVITIES, ...ACTIVITIES];

function LiveFeed() {
  return (
    <div style={{ height: "100%", overflow: "hidden", position: "relative" }}>
      <div style={{ animation: "liveFeedScroll 16s linear infinite" }}>
        {FEED_ITEMS.map((act, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "6px",
              borderRadius: "5px",
              padding: "5px 6px",
              marginBottom: "4px",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.07)",
            }}
          >
            <span style={{ fontSize: "9px", marginTop: "1px", flexShrink: 0 }}>{act.icon}</span>
            <div style={{ minWidth: 0, flex: 1 }}>
              <div style={{ fontSize: "6px", fontWeight: 600, lineHeight: 1.3, color: "rgba(255,255,255,0.85)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {act.text}
              </div>
              <div style={{ fontSize: "5px", marginTop: "2px", color: "rgba(255,255,255,0.35)" }}>{act.time}</div>
            </div>
            <span style={{ width: 6, height: 6, borderRadius: "50%", flexShrink: 0, marginTop: 3, background: act.color, boxShadow: `0 0 5px ${act.color}99` }} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 md:pt-28 md:pb-20" style={{ zIndex: 1 }}>
      <style>{`
        @keyframes liveFeedScroll {
          0%   { transform: translateY(0); }
          100% { transform: translateY(-50%); }
        }
        @keyframes barGrowAnim {
          from { transform: scaleY(0); }
          to   { transform: scaleY(1); }
        }
        @keyframes pulseDotAnim {
          0%,100% { box-shadow: 0 0 0 0 rgba(30,91,168,0.6); }
          50%     { box-shadow: 0 0 0 4px rgba(30,91,168,0); }
        }
        @keyframes floatLaptop {
          0%,100% { transform: translateY(0); }
          50%     { transform: translateY(-14px); }
        }
      `}</style>

      <div className="container px-4 md:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 items-center">

          {/* LEFT */}
          <div className="flex-1 min-w-0">
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-8"
              style={{ background: "rgba(30,91,168,0.08)", border: "1px solid rgba(30,91,168,0.2)" }}>
              <span className="w-2 h-2 rounded-full bg-primary" style={{ animation: "pulseDotAnim 2s infinite" }} />
              <span className="text-xs font-bold uppercase tracking-widest text-primary" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                CRM + Automation + Admin Replacement
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-[1.04] tracking-tight mb-6"
              style={{ fontFamily: "'Montserrat', sans-serif", color: "hsl(var(--dark-slate))", letterSpacing: "-2px" }}>
              Run Your Home Care Agency Without Doing{" "}
              <em className="not-italic" style={{ color: "hsl(var(--primary))" }}>
                Everything Yourself.
              </em>
            </h1>

            <p className="text-lg md:text-xl leading-relaxed mb-8 font-light max-w-xl" style={{ color: "hsl(var(--text-mid))" }}>
              AI handles your leads, onboarding, communication, and admin — so you stop chasing everything manually.
            </p>

            <ul className="flex flex-col gap-3 mb-8">
              {[
                "No more manual work onboarding clients and caregivers",
                "No more missed leads — AI answers calls, qualifies, and books appointments",
                "No more stress handling client messages and complaints — handled automatically",
                "No more drowning in admin work — AI does it for you",
                "No more chaos — everything runs in one system"
              ].map((b, i) => (
                <li key={i} className="flex items-start gap-3 text-sm font-medium leading-relaxed" style={{ color: "hsl(var(--text-mid))" }}>
                  <span className="w-5 h-5 mt-0.5 rounded-full flex items-center justify-center text-xs text-primary flex-shrink-0"
                    style={{ background: "rgba(30,91,168,0.1)", border: "1px solid rgba(30,91,168,0.25)" }}>✓</span>
                  {b}
                </li>
              ))}
            </ul>

            <div className="p-4 rounded-xl mb-10 bg-primary/5 border border-primary/10">
              <p className="text-sm font-medium text-slate-700">
                <strong className="text-primary">Think of it like having an AI-powered operations manager</strong> running your agency 24/7 — without burnout, mistakes, or drama.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap gap-4 mb-4">
              <Button asChild size="lg" className="rounded-full h-13 px-8 text-base font-bold group"
                style={{ boxShadow: "0 8px 32px rgba(30,91,168,0.35)" }}>
                <a href="/apply">
                  Join Waitlist + Get 14-Day Free Trial
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
            </div>
            <p className="text-xs font-medium text-slate-500 mb-12">
              Limited early access — only onboarding a few agencies
            </p>
          </div>

          {/* RIGHT — Laptop Mockup */}
          <div className="flex-1 flex justify-center items-center w-full lg:max-w-[560px]"
            style={{ animation: "floatLaptop 6s ease-in-out infinite" }}>
            <div className="w-full" style={{ maxWidth: 560 }}>
              {/* Laptop shell */}
              <div className="rounded-2xl overflow-hidden" style={{
                background: "linear-gradient(145deg,#d0dff0,#b8cce4)",
                padding: "14px 14px 0",
                boxShadow: "0 40px 80px rgba(30,91,168,0.22), 0 80px 120px rgba(30,91,168,0.10), inset 0 1px 0 rgba(255,255,255,0.8)"
              }}>
                <div className="w-2 h-2 rounded-full mx-auto mb-2" style={{ background: "rgba(30,91,168,0.3)" }} />

                {/* Screen */}
                <div className="rounded-xl overflow-hidden" style={{ background: "#0a1628", aspectRatio: "16/10" }}>
                  {/* Browser bar */}
                  <div className="flex items-center gap-2 px-3 py-2" style={{ background: "rgba(255,255,255,0.04)", borderBottom: "1px solid rgba(30,91,168,0.2)" }}>
                    <div className="flex gap-1">
                      {[1,2,3].map(n => <span key={n} className="inline-block w-1.5 h-1.5 rounded-full" style={{ background: "rgba(30,91,168,0.4)" }} />)}
                    </div>
                    <div className="flex-1 rounded px-2 py-0.5 text-[8px]" style={{ background: "rgba(255,255,255,0.05)", color: "rgba(30,91,168,0.8)", fontFamily: "monospace" }}>
                      app.rennxcare.com/dashboard
                    </div>
                  </div>

                  {/* Dashboard body */}
                  <div style={{ padding: "10px 12px", display: "flex", flexDirection: "column", gap: "8px", height: "calc(100% - 32px)" }}>
                    <div>
                      <div style={{ fontSize: "10px", fontWeight: 700, color: "rgba(255,255,255,0.9)", fontFamily: "'Montserrat', sans-serif" }}>Agency Dashboard</div>
                      <div style={{ fontSize: "6px", marginTop: "2px", color: "rgba(30,91,168,0.7)" }}>LixenCRM System — Live View</div>
                    </div>

                    {/* KPI Cards */}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "6px" }}>
                      {[["24", "New Leads"], ["8", "Active Clients"], ["5", "Open Shifts"]].map(([n, l], i) => (
                        <div key={i} style={{ borderRadius: "5px", padding: "7px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(30,91,168,0.2)" }}>
                          <span style={{ display: "block", fontSize: "14px", fontWeight: 800, fontFamily: "'Montserrat', sans-serif", color: "#2b7fd4" }}>{n}</span>
                          <span style={{ fontSize: "6px", color: "rgba(255,255,255,0.4)" }}>{l}</span>
                        </div>
                      ))}
                    </div>

                    {/* Chart + Live Feed */}
                    <div style={{ display: "grid", gridTemplateColumns: "3fr 2fr", gap: "6px", flex: 1, minHeight: 0 }}>
                      {/* Bar chart */}
                      <div style={{ borderRadius: "5px", padding: "7px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(30,91,168,0.15)", display: "flex", flexDirection: "column" }}>
                        <div style={{ fontSize: "6px", textTransform: "uppercase", letterSpacing: "0.5px", color: "rgba(255,255,255,0.4)", marginBottom: "6px", fontWeight: 600 }}>Lead Pipeline</div>
                        <div style={{ display: "flex", alignItems: "flex-end", gap: "3px", flex: 1 }}>
                          {[0.4,0.65,0.5,0.8,0.6,0.9,0.75].map((h, i) => (
                            <div key={i} style={{
                              flex: 1,
                              height: `${h * 100}%`,
                              background: "linear-gradient(180deg,#2b7fd4,rgba(30,91,168,0.4))",
                              borderRadius: "2px 2px 0 0",
                              transformOrigin: "bottom",
                              animation: `barGrowAnim 1.5s ease-out ${i * 0.12}s both`,
                            }} />
                          ))}
                        </div>
                      </div>

                      {/* Live Activity Feed */}
                      <div style={{ borderRadius: "5px", padding: "7px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(30,91,168,0.15)", display: "flex", flexDirection: "column", overflow: "hidden" }}>
                        <div style={{ fontSize: "6px", textTransform: "uppercase", letterSpacing: "0.5px", color: "rgba(255,255,255,0.4)", marginBottom: "6px", fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
                          <span>Live Activity</span>
                          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#10b981", animation: "pulseDotAnim 1.5s infinite" }} />
                        </div>
                        <div style={{ flex: 1, overflow: "hidden", minHeight: 0 }}>
                          <LiveFeed />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Laptop base */}
              <div style={{ height: "12px", borderRadius: "0 0 4px 4px", background: "linear-gradient(180deg,#c8daf0,#b0c5e0)" }} />
              <div style={{ height: "8px", margin: "0 -28px", borderRadius: "0 0 8px 8px", background: "linear-gradient(180deg,#a0b8d8,#8aa8cc)", boxShadow: "0 8px 32px rgba(30,91,168,0.2)" }} />
              <div style={{ height: "20px", marginTop: "12px", background: "radial-gradient(ellipse,rgba(30,91,168,0.18) 0%,transparent 70%)" }} />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
