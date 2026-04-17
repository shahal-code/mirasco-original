import { motion } from "framer-motion";
import { ShieldCheck, Leaf, Users } from "lucide-react";

const qualities = [
  { 
    icon: ShieldCheck, 
    title: "International Standards of Hygiene", 
    desc: "Rigorous sanitation protocols at every step."
  },
  { 
    icon: Leaf, 
    title: "Premium Quality Ingredients", 
    desc: "Sourced with passion for the ultimate culinary journey."
  },
  { 
    icon: Users, 
    title: "Expert Professional Staff", 
    desc: "Highly trained team dedicated to elite hospitality."
  },
];

const TrustCore = () => {
  return (
    <section className="relative bg-background py-24 md:py-40 overflow-hidden border-y border-primary/5">
      <div className="absolute inset-0 bg-radial-gold opacity-10" />
      
      <div className="mx-auto max-w-7xl px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-24 items-start">
          {qualities.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center group"
            >
              <div className="mb-10 relative">
                <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="relative inline-flex rounded-full border border-primary/20 p-6 text-primary group-hover:border-primary group-hover:bg-primary group-hover:text-black transition-all duration-700">
                  <item.icon size={36} strokeWidth={1} />
                </div>
              </div>
              
              <h3 className="font-display text-2xl font-bold text-foreground mb-4 tracking-tight">
                {item.title}
              </h3>
              
              <div className="h-px w-8 bg-primary/30 mb-6 group-hover:w-16 transition-all duration-700" />
              
              <p className="font-body text-sm text-muted-foreground leading-relaxed max-w-[280px]">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustCore;
