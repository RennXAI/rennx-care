const LOGO = "https://assets.cdn.filesafe.space/C7e7ReTQ4FXMZp9TjxzU/media/69eb1728717d5dd4e18c53ab.png";

const cols = [
  {
    title: "Product",
    links: [
      { name: "Solution", path: "/solution" },
      { name: "Pricing & Plan", path: "/pricing-and-plan" },
      { name: "How it Works", path: "/how-it-work" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "About Us", path: "/about" },
      { name: "Contact", path: "/contact" },
      { name: "Affiliate", path: "/affiliate" },
      { name: "Apply", path: "/apply" },
    ],
  },
  {
    title: "Resources",
    links: [
      { name: "Booking", path: "/booking" },
      { name: "Help Center", path: "#" },
      { name: "Community", path: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative" style={{ zIndex: 1, background: "rgba(255,255,255,0.55)", backdropFilter: "blur(16px)", borderTop: "1px solid rgba(30,91,168,0.1)" }}>
      <div className="container py-14 grid grid-cols-2 md:grid-cols-4 gap-10">

        {/* Brand col */}
        <div className="col-span-2 md:col-span-1 flex flex-col gap-4">
          <img src={LOGO} alt="RennX Care Logo" className="h-10 w-auto object-contain self-start" />
          <p className="text-sm leading-relaxed max-w-xs font-light" style={{ color: "hsl(var(--text-mid))" }}>
            All-in-one CRM, Automation, and Admin Replacement System for Home Care Agencies.
          </p>
        </div>

        {cols.map((col, i) => (
          <div key={i}>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-5"
              style={{ fontFamily: "'Montserrat', sans-serif", color: "hsl(var(--dark-slate))", letterSpacing: "1.5px" }}>
              {col.title}
            </h4>
            <ul className="flex flex-col gap-3">
              {col.links.map((link) => (
                <li key={link.name}>
                  <a href={link.path} className="text-sm font-light transition-colors"
                    style={{ color: "hsl(var(--text-light))" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "hsl(var(--primary))")}
                    onMouseLeave={e => (e.currentTarget.style.color = "hsl(var(--text-light))")}>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="container py-6 border-t flex flex-col md:flex-row items-center justify-between gap-4 text-xs"
        style={{ borderColor: "rgba(30,91,168,0.1)", color: "hsl(var(--text-light))" }}>
        <p>© {new Date().getFullYear()} RennX Care. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</a>
          <a href="/term-of-service" className="hover:text-primary transition-colors">Terms of Service</a>
          <a href="/thankyou" className="hover:text-primary transition-colors">Thank You</a>
        </div>
      </div>
    </footer>
  );
}
