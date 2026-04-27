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
    <section className="relative bg-[#0D0D0D] py-24 md:py-40 overflow-hidden border-b border-white/5">
      
      {/* Branding Watermark (Top Left) */}
      <div className="absolute top-12 left-12 z-0 pointer-events-none select-none">
        <div className="relative">
          {/* Corner Bracket */}
          <div className="corner-accent opacity-40" />
          
          <div className="space-y-0 pl-1">
            <h2 className="font-display text-4xl md:text-6xl font-black uppercase tracking-tighter text-white/5 leading-none">
              MIRASCO
            </h2>
            <p className="font-body text-[8px] md:text-[10px] uppercase tracking-[0.5em] text-[#E8D5B5]/20 font-black pl-1">
              EVENT PLANNERS
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-24 items-start">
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
                {/* Corner Accent for Icon */}
                <div className="corner-accent top-[-8px] left-[-8px] scale-75 opacity-40" />

                <div className="relative inline-flex rounded-full border border-white/10 p-8 text-[#E8D5B5] group-hover:bg-[#E8D5B5] group-hover:text-[#0D0D0D] transition-all duration-700">
                  <item.icon size={32} strokeWidth={1} />
                </div>
              </div>

              <h3 className="font-display text-2xl font-bold text-white mb-4 italic uppercase tracking-tighter">
                {item.title}
              </h3>

              <div className="h-px w-8 bg-[#E8D5B5]/20 mb-6 group-hover:w-16 transition-all duration-700" />

              <p className="font-body text-xs text-white/40 leading-relaxed max-w-[280px] uppercase tracking-widest font-light">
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
