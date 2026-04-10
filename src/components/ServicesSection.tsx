import { motion } from "framer-motion";
import { Sparkles, Music, Camera, Utensils, Palette, Crown } from "lucide-react";

const services = [
  { icon: Crown, title: "Luxury Weddings", desc: "Fairytale ceremonies designed with opulence" },
  { icon: Sparkles, title: "Corporate Events", desc: "Conferences, launches & galas that inspire" },
  { icon: Music, title: "Concert Production", desc: "Stage design, sound & visual spectacles" },
  { icon: Camera, title: "Photography & Film", desc: "Cinematic memories captured in 4K" },
  { icon: Utensils, title: "Bespoke Catering", desc: "Michelin-level cuisine for every palate" },
  { icon: Palette, title: "Creative Design", desc: "Thematic décor & immersive environments" },
];

const ServicesSection = () => {
  return (
    <section className="relative overflow-hidden py-32">
      <div className="absolute inset-0 bg-radial-gold opacity-20" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-6 text-center font-body text-xs uppercase tracking-[0.5em] text-primary"
        >
          What We Do
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-gradient-gold mb-16 text-center font-display text-5xl font-bold md:text-7xl"
        >
          Our Services
        </motion.h2>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="glass-panel group relative cursor-pointer rounded-2xl p-8 transition-all hover:glow-gold"
            >
              <div className="mb-6 inline-flex rounded-xl bg-primary/10 p-4 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <service.icon size={28} />
              </div>
              <h3 className="mb-3 font-display text-xl font-semibold text-foreground">{service.title}</h3>
              <p className="font-body text-sm leading-relaxed text-muted-foreground">{service.desc}</p>
              <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
