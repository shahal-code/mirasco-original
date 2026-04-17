import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import api from "../lib/api";

const defaultStats = [
  { label: "Years of Excellence", value: "12+" },
  { label: "Events Managed", value: "850+" },
  { label: "Luxury Venues", value: "45" },
  { label: "Happy Clients", value: "1.2k" },
];

const StatsSection = () => {
  const [stats, setStats] = useState(defaultStats);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get('/content/stats');
        const statsItem = response.data.find((item: any) => item.key === 'home_stats');
        if (statsItem && statsItem.value && statsItem.value.length > 0) {
          setStats(statsItem.value);
        }
      } catch (error) {
        console.error("Failed to load stats:", error);
      }
    };
    fetchStats();
  }, []);
  return (
    <section className="relative bg-background py-24 md:py-32 overflow-hidden border-y border-primary/5">
      <div className="absolute inset-0 bg-radial-gold opacity-5" />
      
      <div className="mx-auto max-w-7xl px-6 relative z-10">
        <div className="glass-panel border-primary/10 rounded-[3rem] p-12 md:p-24 flex flex-wrap justify-between gap-16 md:gap-24 text-center md:text-left bg-black/20 group hover:border-primary/20 transition-all duration-700">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className="flex flex-col gap-4 flex-grow sm:flex-grow-0 relative"
            >
              <div className="absolute -top-4 -left-4 w-8 h-8 border-l border-t border-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              <h3 className="text-gradient-gold font-display text-5xl md:text-8xl font-black tracking-tighter">
                {stat.value}
              </h3>
              
              <div className="h-px w-8 bg-primary/20 mb-2" />
              
              <p className="font-body text-[10px] md:text-xs uppercase tracking-[0.4em] text-muted-foreground font-bold opacity-60">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
