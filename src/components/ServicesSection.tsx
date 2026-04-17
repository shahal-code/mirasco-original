import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";
import api from "../lib/api";

const defaultServices = [
  {
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop",
    title: "Cinematic Stages",
    desc: "Bespoke stage architecture designed to transform your vows into a cinematic masterpiece. From grand royale to minimalist chic.",
    tag: "Architecture"
  },
  {
    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?q=80&w=2070&auto=format&fit=crop",
    title: "Acoustic Excellence",
    desc: "Precision audio engineering using concert-grade line arrays and digital soundscapes for crystal-clear fidelity.",
    tag: "Sound"
  },
  {
    image: "https://images.unsplash.com/photo-1514525253344-99a42999aa2e?q=80&w=2070&auto=format&fit=crop",
    title: "Luminescent Artistry",
    desc: "Multi-layered lighting production and cinematic SFX that paint your celebration with emotional depth.",
    tag: "Illumination"
  }
];

const ServicesSection = () => {
  const [services, setServices] = useState<any[]>(defaultServices);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await api.get('/services');
        if (response.data && response.data.length > 0) {
          const mappedServices = response.data.map((s: any) => ({
            image: s.image.url,
            title: s.title,
            desc: s.description,
            tag: s.tag
          }));
          setServices(mappedServices);
        }
      } catch (error) {
        console.error("Failed to load services:", error);
      }
    };
    fetchServices();
  }, []);
  return (
    <section className="relative overflow-hidden bg-background py-24 md:py-40 will-change-transform">
      <div className="absolute inset-0 bg-radial-gold opacity-5" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="mb-20 flex flex-col items-center text-center md:mb-32">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 60 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="mb-8 h-px bg-primary"
          />
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-4 font-body text-xs uppercase tracking-[0.6em] text-primary"
          >
            The Portfolio
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            viewport={{ once: true }}
            className="font-display text-5xl font-light italic leading-tight text-foreground md:text-8xl"
          >
            Elegance <span className="text-gradient-gold block font-bold not-italic font-display md:inline">Defined.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:gap-24">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: i % 2 * 0.2 }}
              viewport={{ once: true, margin: "-50px" }}
              className={`group relative flex flex-col will-change-transform ${i % 2 !== 0 ? "md:mt-32" : ""}`}
            >
              <div className="relative mb-8 aspect-[4/5] w-full overflow-hidden rounded-3xl border border-primary/10 shadow-2xl transition-transform duration-700 group-hover:border-primary/30">
                <motion.img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-[2s] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-40" />

                <div className="absolute left-6 top-6 overflow-hidden md:left-8 md:top-8">
                  <motion.span
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="glass-panel block rounded-full px-4 py-2 font-body text-[10px] uppercase tracking-widest text-primary border-primary/20"
                  >
                    {service.tag}
                  </motion.span>
                </div>
              </div>

              <div className="flex flex-col gap-4 px-2">
                <h3 className="font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                  {service.title}
                </h3>
                <p className="max-w-md font-body text-base leading-relaxed text-muted-foreground md:text-lg">
                  {service.desc}
                </p>
                <motion.button
                  whileHover={{ x: 10 }}
                  className="mt-4 flex items-center gap-3 font-body text-xs uppercase tracking-[0.3em] text-primary transition-colors hover:text-white"
                >
                  Discover the Experience
                  <ArrowRight size={16} />
                </motion.button>
              </div>

              {/* Decorative line */}
              <div className="mt-12 h-px w-full bg-gradient-to-r from-primary/20 via-primary/5 to-transparent md:mt-20" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Background Decorative Circles */}
      <div className="absolute -left-64 top-1/4 h-[500px] w-[500px] rounded-full bg-primary/5 blur-[120px]" />
      <div className="absolute -right-64 bottom-1/4 h-[500px] w-[500px] rounded-full bg-primary/5 blur-[120px]" />
    </section>
  );
};

export default ServicesSection;
