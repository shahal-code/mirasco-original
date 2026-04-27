import { motion } from "framer-motion";
import { ShieldCheck, Leaf, Users } from "lucide-react";

const qualities = [
  {
    icon: ShieldCheck,
    title: "Global Hygiene",
    desc: "Rigorous international sanitation protocols for a safe, elite experience."
  },
  {
    icon: Leaf,
    title: "Artisan Quality",
    desc: "Sourced with cinematic passion for the ultimate culinary journey."
  },
  {
    icon: Users,
    title: "Master Cast",
    desc: "Highly trained professionals dedicated to the art of hospitality."
  },
];

const TrustCore = () => {
  return (
    <section className="relative bg-background py-32 md:py-48 overflow-hidden border-b border-border transition-colors duration-500">
      
      {/* ── BRAND WATERMARK ────────────────────────────── */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl px-6 pointer-events-none select-none z-0 overflow-hidden">
        <div className="flex flex-col items-center justify-center opacity-[0.03] pt-12">
          <h2 className="font-display text-[15vw] font-black leading-none tracking-tighter text-foreground uppercase" style={{ WebkitTextStroke: '1px hsl(var(--foreground))', color: 'transparent' }}>
            MIRASCO
          </h2>
          <div className="flex items-center gap-4 -mt-[2vw]">
            <div className="h-px w-20 bg-foreground" />
            <span className="font-body text-[1.5vw] uppercase tracking-[1em] font-black text-foreground">Event Planners</span>
            <div className="h-px w-20 bg-foreground" />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-32 items-start">
          {qualities.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="mb-10 relative">
                {/* Gradient Border Circle */}
                <div className="relative inline-flex items-center justify-center rounded-full p-10 text-primary group-hover:text-background transition-all duration-700">
                   {/* Gradient Border Background */}
                   <div className="absolute inset-0 rounded-full p-[1px] bg-gradient-to-tr from-primary/40 via-primary/10 to-transparent group-hover:from-primary group-hover:via-primary group-hover:to-primary transition-all duration-700">
                      <div className="w-full h-full rounded-full bg-background group-hover:bg-primary transition-all duration-700" />
                   </div>
                   
                   <div className="relative z-10">
                    <item.icon size={36} strokeWidth={1} />
                   </div>
                </div>

                {/* Corner Accent for Icon */}
                <div className="absolute -top-2 -left-2 w-6 h-6 z-0">
                  <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-primary/30 to-transparent" />
                  <div className="absolute top-0 left-0 h-full w-px bg-gradient-to-b from-primary/30 to-transparent" />
                </div>
              </div>

              <h3 className="font-display text-2xl font-bold text-foreground mb-4 italic uppercase tracking-tighter">
                {item.title}
              </h3>

              <div className="h-px w-8 bg-primary/20 mb-6 group-hover:w-16 transition-all duration-700" />

              <p className="font-body text-xs text-foreground/40 leading-relaxed max-w-[280px] uppercase tracking-widest font-light">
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
