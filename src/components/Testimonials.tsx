import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { useState, useEffect } from "react";
import api from "../lib/api";

const defaultTestimonials = [
  {
    quote: "Mirasco didn't just plan our wedding; they choreographed a masterpiece. Every detail, from the grand stage to the intimate lighting, was a reflection of our vision but elevated to a level of luxury we hadn't even imagined.",
    author: "Aditya & Sneha",
    role: "Luxury Wedding Clients"
  },
  {
    quote: "Working with Mirasco for our annual corporate gala was a revelation. Their professionalism and ability to manage 1000+ VIP guests with zero friction is why they are the undisputed leaders in premium events.",
    author: "Rajesh Menon",
    role: "CEO, TechVision Corp"
  },
  {
    quote: "The catering was a masterclass in culinary excellence. Our guests are still talking about the presentation and the flavors. Truly international standards in the heart of Kerala.",
    author: "Zarah Khan",
    role: "Premium Birthday Host"
  }
];

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState(defaultTestimonials);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const response = await api.get('/testimonials');
        if (response.data && response.data.length > 0) {
          setTestimonials(response.data);
        }
      } catch (error) {
        console.error("Failed to load testimonials:", error);
      }
    };
    fetchTestimonials();
  }, []);
  return (
    <section className="relative bg-background py-24 md:py-48 overflow-hidden border-t border-primary/5">
      <div className="absolute inset-0 bg-radial-gold opacity-5" />
      
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-20 text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-body text-xs uppercase tracking-[0.5em] text-primary mb-6"
          >
            Client Voices
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="font-display text-4xl md:text-8xl italic leading-tight text-foreground"
          >
            Stories of <span className="font-bold not-italic">Excellence.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 0.8 }}
              viewport={{ once: true }}
              className="glass-panel relative p-10 md:p-14 rounded-[2.5rem] border border-primary/10 shadow-2xl bg-black/20 flex flex-col justify-between group"
            >
              <Quote className="absolute top-10 right-10 text-primary/10 group-hover:text-primary/20 transition-colors" size={80} strokeWidth={1} />
              
              <div className="relative z-10">
                <p className="font-body text-xl text-muted-foreground leading-relaxed mb-12 italic opacity-80 group-hover:opacity-100 transition-opacity">
                  "{t.quote}"
                </p>
              </div>

              <div className="flex flex-col gap-1">
                <p className="font-display text-2xl font-bold text-foreground">{t.author}</p>
                <p className="font-body text-[10px] uppercase tracking-widest text-primary font-bold">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
