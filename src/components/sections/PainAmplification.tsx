import { AlertCircle, Clock, Users, TrendingDown } from "lucide-react";

const PAINS = [
  {
    icon: <Clock className="h-6 w-6" />,
    title: "You're constantly interrupted",
    desc: "Putting out fires instead of growing the business.",
  },
  {
    icon: <Users className="h-6 w-6" />,
    title: "Caregivers miss updates",
    desc: "Manual communication leads to confusion and no-shows.",
  },
  {
    icon: <AlertCircle className="h-6 w-6" />,
    title: "Clients get frustrated",
    desc: "Slow response times and disorganized scheduling.",
  },
  {
    icon: <TrendingDown className="h-6 w-6" />,
    title: "You can't scale without hiring",
    desc: "More clients means more expensive admin staff.",
  },
];

export function PainAmplification() {
  return (
    <section className="py-24 bg-white relative border-y border-slate-100">
      <div className="container px-4 md:px-8 max-w-5xl mx-auto text-center">
        <div className="inline-block mb-6 px-4 py-1.5 rounded-full bg-red-50 border border-red-100 text-red-600 text-xs font-bold tracking-widest uppercase">
          The Problem
        </div>
        
        <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tight text-slate-900" style={{ fontFamily: "'Montserrat', sans-serif" }}>
          Right now, your agency depends on <span className="text-red-600">YOU</span> for everything.
        </h2>
        
        <p className="text-xl md:text-2xl text-slate-600 font-medium mb-16 max-w-2xl mx-auto">
          Every call. Every message. Every schedule. Every problem.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 text-left">
          {PAINS.map((pain, i) => (
            <div key={i} className="p-8 rounded-2xl bg-slate-50 border border-slate-100 flex gap-5 items-start hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-red-100 text-red-600 flex items-center justify-center flex-shrink-0">
                {pain.icon}
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-2" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                  {pain.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {pain.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
