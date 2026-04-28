import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const LOGO = "https://assets.cdn.filesafe.space/C7e7ReTQ4FXMZp9TjxzU/media/69eb1728717d5dd4e18c53ab.png";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b"
      style={{
        background: "rgba(255,255,255,0.72)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderColor: "rgba(30,91,168,0.12)",
        boxShadow: "0 4px 24px rgba(30,91,168,0.07)",
      }}
    >
      <div className="container flex h-20 items-center justify-between">
        <a href="/" className="flex items-center">
          <img src={LOGO} alt="RennX Care Logo" className="h-16 md:h-20 w-auto object-contain" />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {[
            { name: "Solution", path: "/solution" },
            { name: "Pricing & Plan", path: "/pricing-and-plan" },
            { name: "How it Works", path: "/how-it-work" },
            { name: "About", path: "/about" },
          ].map((item) => (
            <a
              key={item.name}
              href={item.path}
              className="text-xs font-semibold uppercase tracking-widest transition-colors"
              style={{ fontFamily: "'Montserrat', sans-serif", color: "hsl(var(--text-mid))", letterSpacing: "0.5px" }}
              onMouseEnter={e => (e.currentTarget.style.color = "hsl(var(--primary))")}
              onMouseLeave={e => (e.currentTarget.style.color = "hsl(var(--text-mid))")}
            >
              {item.name}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Button variant="ghost" className="text-sm font-semibold text-foreground hover:text-primary hover:bg-primary/5">
            Log in
          </Button>
          <Button asChild className="rounded-full px-6 text-sm font-bold shadow-lg" style={{ boxShadow: "0 4px 16px rgba(30,91,168,0.3)" }}>
            <a href="/apply">Join Waitlist</a>
          </Button>
        </div>

        <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t" style={{ background: "rgba(255,255,255,0.95)" }}>
          <nav className="flex flex-col p-6 gap-5">
            {[
              { name: "Solution", path: "/solution" },
              { name: "Pricing & Plan", path: "/pricing-and-plan" },
              { name: "How it Works", path: "/how-it-work" },
              { name: "About", path: "/about" },
            ].map((item) => (
              <a key={item.name} href={item.path} className="text-sm font-semibold uppercase tracking-widest text-foreground" onClick={() => setOpen(false)}>
                {item.name}
              </a>
            ))}
            <div className="flex flex-col gap-3 pt-4 border-t">
              <Button variant="outline" className="w-full rounded-full">Log in</Button>
              <Button asChild className="w-full rounded-full">
                <a href="/apply">Join Waitlist</a>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
