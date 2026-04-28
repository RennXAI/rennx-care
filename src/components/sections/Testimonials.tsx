import { Star } from "lucide-react";

const testimonials = [
  {
    quote: "Since implementing RennX Care, we've completely eliminated our manual intake process. It's like having two full-time admins working 24/7.",
    author: "Sarah Jenkins",
    role: "Owner, Elite Home Care",
    rating: 5,
  },
  {
    quote: "The missed call text-back feature alone paid for the system in the first week. We finally stopped losing leads to competitors.",
    author: "Mark Davis",
    role: "Operations Director, Golden Years Agency",
    rating: 5,
  },
  {
    quote: "Our caregiver recruitment pipeline used to be a mess of emails and spreadsheets. Now it's fully automated and we hire twice as fast.",
    author: "Emily Chen",
    role: "Founder, Compassionate Care Network",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="relative z-10 py-24 px-6 md:px-12 max-w-[1300px] mx-auto">
      <div className="text-center max-w-[700px] mx-auto mb-16 reveal visible">
        <span className="inline-block font-['Montserrat'] text-[10px] font-bold tracking-[2px] uppercase text-primary mb-4">
          Agency Success Stories
        </span>
        <h2 className="font-['Montserrat'] text-[32px] md:text-[46px] font-black tracking-tight leading-[1.1] text-[hsl(var(--dark-slate))] mb-6">
          Loved by Home Care Owners
        </h2>
        <p className="text-[17px] text-[hsl(var(--text-mid))] leading-relaxed font-light">
          See how agencies are scaling faster and reducing admin chaos with the RennX Care system.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((testimonial, idx) => (
          <div 
            key={idx} 
            className="glass-card p-8 flex flex-col justify-between reveal visible"
            style={{ transitionDelay: `${idx * 100}ms` }}
          >
            <div>
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-[15px] text-[hsl(var(--text-mid))] leading-relaxed italic mb-8">
                "{testimonial.quote}"
              </p>
            </div>
            <div>
              <div className="font-['Montserrat'] font-bold text-[14px] text-[hsl(var(--dark-slate))]">
                {testimonial.author}
              </div>
              <div className="text-[12px] text-[hsl(var(--text-light))] mt-1">
                {testimonial.role}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
