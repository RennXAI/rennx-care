import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CTA } from "@/components/sections/CTA";
import { Users, ShieldCheck, Zap, Heart } from "lucide-react";

const values = [
  {
    icon: <Zap className="w-6 h-6 text-primary" />,
    title: "Radical Efficiency",
    description: "We believe software should do the heavy lifting, so you can focus on care, not paperwork."
  },
  {
    icon: <Heart className="w-6 h-6 text-primary" />,
    title: "Care-First Philosophy",
    description: "By automating operations, we give agencies the time back to focus on what matters most: their clients."
  },
  {
    icon: <Users className="w-6 h-6 text-primary" />,
    title: "Agency Empowerment",
    description: "We don't just sell software. We install systems that help agency owners scale without burnout."
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-primary" />,
    title: "Reliability at Scale",
    description: "Your operations run 24/7. So do our systems. We build robust, reliable AI that never sleeps."
  }
];

const AboutPage = () => {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--gradient-bg)" }}>
      <div className="bg-mesh" />
      <div className="bg-mesh-mid" />

      <Header />
      
      <main className="flex-1 pt-32 pb-16 px-6 md:px-12 max-w-[1300px] mx-auto w-full relative z-10">
        {/* Hero Section */}
        <div className="text-center max-w-[800px] mx-auto mb-24 reveal visible">
          <span className="inline-block font-['Montserrat'] text-[10px] font-bold tracking-[2px] uppercase text-primary mb-4">
            Our Mission
          </span>
          <h1 className="font-['Montserrat'] text-[40px] md:text-[60px] font-black tracking-tight leading-[1.1] text-[hsl(var(--dark-slate))] mb-6">
            Ending Admin Burnout in Home Care.
          </h1>
          <p className="text-[18px] text-[hsl(var(--text-mid))] leading-relaxed font-light">
            We saw agency owners working 80-hour weeks, drowning in intake forms, chasing caregivers, and missing out on private pay leads. We decided it was time for a change.
          </p>
        </div>

        {/* The Story */}
        <div className="glass-card p-8 md:p-16 mb-24 reveal visible">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-['Montserrat'] text-[32px] font-bold text-[hsl(var(--dark-slate))] mb-6">
                The Problem We're Solving
              </h2>
              <div className="space-y-4 text-[15px] text-[hsl(var(--text-mid))] leading-relaxed">
                <p>
                  Home care is one of the fastest-growing industries, yet most agencies are running on outdated software, spreadsheets, and sticky notes.
                </p>
                <p>
                  When an agency owner is the one answering every call, manually sending every intake form, and texting 50 caregivers to fill a single shift, growth becomes impossible. It leads to burnout, mistakes, and lost revenue.
                </p>
                <p className="font-semibold text-[hsl(var(--dark-slate))]">
                  RennX Care was built to be the AI operations manager that works 24/7—handling the chaos so you can focus on care.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl relative">
                <img 
                  src="https://vibe.filesafe.space/1776710648865252342/assets/e2248e54-4449-4cea-b3f6-ac3b0d4455ef.jpg" 
                  alt="Dedicated home care professional" 
                  className="object-cover w-full h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--dark-slate))/0.9] via-[hsl(var(--dark-slate))/0.4] to-transparent flex items-end p-8">
                  <div className="text-white">
                    <div className="font-['Montserrat'] font-bold text-xl mb-2">Built for Owners</div>
                    <div className="text-sm opacity-90">Designed specifically for the unique challenges of private duty home care.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="mb-24">
          <div className="text-center mb-16 reveal visible">
            <h2 className="font-['Montserrat'] text-[32px] font-bold text-[hsl(var(--dark-slate))] mb-4">
              Our Core Values
            </h2>
            <p className="text-[16px] text-[hsl(var(--text-mid))] max-w-[600px] mx-auto">
              The principles that guide how we build our product and support our agencies.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, idx) => (
              <div key={idx} className="glass-card p-8 reveal visible" style={{ transitionDelay: `${idx * 100}ms` }}>
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                  {value.icon}
                </div>
                <h3 className="font-['Montserrat'] text-[20px] font-bold text-[hsl(var(--dark-slate))] mb-3">
                  {value.title}
                </h3>
                <p className="text-[15px] text-[hsl(var(--text-mid))] leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </main>
      
      <div className="relative z-10">
        <CTA />
      </div>
      <Footer />
    </div>
  );
};

export default AboutPage;
