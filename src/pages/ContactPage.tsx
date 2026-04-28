import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Mail, Phone, MapPin, Clock, CheckCircle, Send, ChevronDown } from "lucide-react";

const agencySizes = [
  "1–10 clients",
  "11–25 clients",
  "26–50 clients",
  "51–100 clients",
  "100+ clients",
];

const contactInfo = [
  {
    icon: <Mail className="w-5 h-5" />,
    label: "Email Us",
    value: "hello@rennxcare.com",
    sub: "We reply within 24 hours",
  },
  {
    icon: <Phone className="w-5 h-5" />,
    label: "Call Us",
    value: "+1 (800) 000-0000",
    sub: "Mon–Fri, 9am–6pm PST",
  },
  {
    icon: <MapPin className="w-5 h-5" />,
    label: "Headquarters",
    value: "California, USA",
    sub: "Serving agencies nationwide",
  },
  {
    icon: <Clock className="w-5 h-5" />,
    label: "Response Time",
    value: "Within 24 hours",
    sub: "Usually much faster",
  },
];

const ContactPage = () => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    companyName: "",
    agencySize: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sizeOpen, setSizeOpen] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate submission delay
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--gradient-bg)" }}>
      <div className="bg-mesh" />
      <div className="bg-mesh-mid" />
      <Header />

      <main className="flex-1 relative z-10">
        {/* Hero */}
        <section className="pt-36 pb-16 px-6 text-center max-w-[900px] mx-auto">
          <span className="inline-block font-['Montserrat'] text-[10px] font-bold tracking-[2px] uppercase text-primary mb-4">
            Get In Touch
          </span>
          <h1 className="font-['Montserrat'] text-[40px] md:text-[56px] font-black tracking-tight leading-[1.1] text-foreground mb-5">
            Let's Build Your Agency's{" "}
            <span className="text-primary">AI Operations System</span>
          </h1>
          <p className="text-[17px] text-[hsl(var(--text-mid))] leading-relaxed font-light max-w-[600px] mx-auto">
            Have questions about how RennX Care can transform your agency? Our team is ready to walk you through everything — no pressure, no sales script.
          </p>
        </section>

        {/* Main Content */}
        <section className="pb-24 px-6 max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">

            {/* Left: Contact Info */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              {/* Info Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
                {contactInfo.map((item, i) => (
                  <div key={i} className="glass-card p-6 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary flex-shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <div className="font-['Montserrat'] text-[11px] font-700 uppercase tracking-[1px] text-[hsl(var(--text-light))] mb-0.5">
                        {item.label}
                      </div>
                      <div className="font-['Montserrat'] font-semibold text-[14px] text-foreground">
                        {item.value}
                      </div>
                      <div className="text-[12px] text-[hsl(var(--text-light))] mt-0.5">
                        {item.sub}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* What to Expect */}
              <div className="glass-card p-7">
                <h3 className="font-['Montserrat'] text-[15px] font-bold text-foreground mb-4">
                  What happens after you submit?
                </h3>
                <ul className="space-y-3">
                  {[
                    "We review your agency's current setup",
                    "You get a reply within 24 hours",
                    "We schedule a free 20-min strategy call",
                    "You leave with a clear action plan",
                  ].map((step, i) => (
                    <li key={i} className="flex items-start gap-3 text-[13px] text-[hsl(var(--text-mid))]">
                      <div className="w-5 h-5 rounded-full bg-primary/10 border border-primary/25 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="font-['Montserrat'] text-[9px] font-bold text-primary">{i + 1}</span>
                      </div>
                      {step}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right: Form */}
            <div className="lg:col-span-3">
              <div className="glass-card p-8 md:p-10">
                {submitted ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="w-16 h-16 rounded-full bg-primary/10 border-2 border-primary/30 flex items-center justify-center mb-6">
                      <CheckCircle className="w-8 h-8 text-primary" />
                    </div>
                    <h2 className="font-['Montserrat'] text-[26px] font-black text-foreground mb-3">
                      Message Received!
                    </h2>
                    <p className="text-[15px] text-[hsl(var(--text-mid))] max-w-[380px] leading-relaxed">
                      Thanks for reaching out. Our team will review your message and get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => { setSubmitted(false); setForm({ firstName: "", lastName: "", email: "", phone: "", companyName: "", agencySize: "", message: "" }); }}
                      className="mt-8 font-['Montserrat'] text-[13px] font-semibold text-primary border border-primary/30 px-6 py-3 rounded-full hover:bg-primary/5 transition-all"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="mb-8">
                      <h2 className="font-['Montserrat'] text-[24px] font-black text-foreground mb-2">
                        Send Us a Message
                      </h2>
                      <p className="text-[14px] text-[hsl(var(--text-light))]">
                        Fill out the form and a specialist will reach out shortly.
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                      {/* Name Row */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block font-['Montserrat'] text-[11px] font-700 uppercase tracking-[1px] text-[hsl(var(--text-mid))] mb-1.5">
                            First Name <span className="text-primary">*</span>
                          </label>
                          <input
                            type="text"
                            name="firstName"
                            required
                            value={form.firstName}
                            onChange={handleChange}
                            placeholder="John"
                            className="w-full px-4 py-3 rounded-xl border border-border bg-background/60 text-foreground text-[14px] placeholder:text-[hsl(var(--text-light))] focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/60 transition-all"
                          />
                        </div>
                        <div>
                          <label className="block font-['Montserrat'] text-[11px] font-700 uppercase tracking-[1px] text-[hsl(var(--text-mid))] mb-1.5">
                            Last Name <span className="text-primary">*</span>
                          </label>
                          <input
                            type="text"
                            name="lastName"
                            required
                            value={form.lastName}
                            onChange={handleChange}
                            placeholder="Smith"
                            className="w-full px-4 py-3 rounded-xl border border-border bg-background/60 text-foreground text-[14px] placeholder:text-[hsl(var(--text-light))] focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/60 transition-all"
                          />
                        </div>
                      </div>

                      {/* Email & Phone */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block font-['Montserrat'] text-[11px] font-700 uppercase tracking-[1px] text-[hsl(var(--text-mid))] mb-1.5">
                            Email <span className="text-primary">*</span>
                          </label>
                          <input
                            type="email"
                            name="email"
                            required
                            value={form.email}
                            onChange={handleChange}
                            placeholder="john@agency.com"
                            className="w-full px-4 py-3 rounded-xl border border-border bg-background/60 text-foreground text-[14px] placeholder:text-[hsl(var(--text-light))] focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/60 transition-all"
                          />
                        </div>
                        <div>
                          <label className="block font-['Montserrat'] text-[11px] font-700 uppercase tracking-[1px] text-[hsl(var(--text-mid))] mb-1.5">
                            Phone
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            value={form.phone}
                            onChange={handleChange}
                            placeholder="+1 (555) 000-0000"
                            className="w-full px-4 py-3 rounded-xl border border-border bg-background/60 text-foreground text-[14px] placeholder:text-[hsl(var(--text-light))] focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/60 transition-all"
                          />
                        </div>
                      </div>

                      {/* Agency Name */}
                      <div>
                        <label className="block font-['Montserrat'] text-[11px] font-700 uppercase tracking-[1px] text-[hsl(var(--text-mid))] mb-1.5">
                          Agency Name <span className="text-primary">*</span>
                        </label>
                        <input
                          type="text"
                          name="companyName"
                          required
                          value={form.companyName}
                          onChange={handleChange}
                          placeholder="Sunrise Home Care"
                          className="w-full px-4 py-3 rounded-xl border border-border bg-background/60 text-foreground text-[14px] placeholder:text-[hsl(var(--text-light))] focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/60 transition-all"
                        />
                      </div>

                      {/* Agency Size Custom Dropdown */}
                      <div>
                        <label className="block font-['Montserrat'] text-[11px] font-700 uppercase tracking-[1px] text-[hsl(var(--text-mid))] mb-1.5">
                          Agency Size
                        </label>
                        <div className="relative" data-custom-field="4sA82bZ8AccnpMHD9eiD">
                          <button
                            type="button"
                            onClick={() => setSizeOpen(!sizeOpen)}
                            className="w-full px-4 py-3 rounded-xl border border-border bg-background/60 text-[14px] text-left flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/60 transition-all"
                          >
                            <span className={form.agencySize ? "text-foreground" : "text-[hsl(var(--text-light))]"}>
                              {form.agencySize || "Select number of clients"}
                            </span>
                            <ChevronDown className={`w-4 h-4 text-[hsl(var(--text-light))] transition-transform ${sizeOpen ? "rotate-180" : ""}`} />
                          </button>
                          {sizeOpen && (
                            <div className="absolute top-full left-0 right-0 mt-1 glass-card z-50 overflow-hidden py-1 rounded-xl">
                              {agencySizes.map((size) => (
                                <button
                                  key={size}
                                  type="button"
                                  onClick={() => { setForm({ ...form, agencySize: size }); setSizeOpen(false); }}
                                  className="w-full text-left px-4 py-2.5 text-[13px] text-[hsl(var(--text-mid))] hover:bg-primary/8 hover:text-primary transition-colors font-['Montserrat'] font-medium"
                                >
                                  {size}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Message */}
                      <div>
                        <label className="block font-['Montserrat'] text-[11px] font-700 uppercase tracking-[1px] text-[hsl(var(--text-mid))] mb-1.5">
                          Message <span className="text-primary">*</span>
                        </label>
                        <textarea
                          name="message"
                          required
                          value={form.message}
                          onChange={handleChange}
                          rows={4}
                          placeholder="Tell us about your agency and what challenges you're facing..."
                          className="w-full px-4 py-3 rounded-xl border border-border bg-background/60 text-foreground text-[14px] placeholder:text-[hsl(var(--text-light))] focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/60 transition-all resize-none"
                        />
                      </div>

                      {/* Submit */}
                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full flex items-center justify-center gap-3 bg-primary text-primary-foreground font-['Montserrat'] font-700 text-[14px] tracking-[0.3px] py-4 rounded-full shadow-[0_8px_32px_rgba(30,91,168,0.35)] hover:bg-[hsl(var(--blue-neon))] hover:-translate-y-[2px] hover:shadow-[0_16px_48px_rgba(30,91,168,0.45)] transition-all disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
                      >
                        {loading ? (
                          <>
                            <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                            </svg>
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            Send Message
                          </>
                        )}
                      </button>

                      <p className="text-[11px] text-[hsl(var(--text-light))] text-center">
                        By submitting, you agree to our{" "}
                        <a href="/privacy-policy" className="text-primary hover:underline">Privacy Policy</a>.
                        No spam, ever.
                      </p>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ContactPage;
