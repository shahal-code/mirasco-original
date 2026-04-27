import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import api from "../lib/api";

const defaultStats = [
  { label: "Directorial Legacy", value: "12+" },
  { label: "Scenes Produced", value: "850+" },
  { label: "Elite Locations", value: "45" },
  { label: "Client Ovations", value: "1.2k" },
];

const fixedLabels = [
  "Directorial Legacy",
  "Scenes Produced",
  "Elite Locations",
  "Client Ovations"
];

const StatsSection = () => {
  const [stats, setStats] = useState(defaultStats);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get('/content/stats');
        const statsItem = response.data.find((item: any) => item.key === 'home_stats');
        if (statsItem && statsItem.value && statsItem.value.length > 0) {
          const updatedStats = fixedLabels.map((label, i) => ({
            label: label,
            value: statsItem.value?.[i]?.value || defaultStats[i].value
          }));
          setStats(updatedStats);
        }
      } catch (error) {
        console.error("Failed to load stats:", error);
      }
    };
    fetchStats();
  }, []);

  return (
    <section className="relative bg-[#0D0D0D] py-24 md:py-32 overflow-hidden border-b border-white/5">
      
      <div className="mx-auto max-w-7xl px-6 relative z-10">
        <div className="p-12 lg:p-24 bg-[#1A1A1A] border border-white/5 group hover:border-[#E8D5B5]/30 transition-all duration-700 shadow-2xl rounded-sm">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-24">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.8 }}
                className="flex flex-col items-center lg:items-start gap-4 relative"
              >
                <motion.h3 
                  whileHover={{ scale: 1.05 }}
                  className="text-[#E8D5B5] font-display text-5xl lg:text-7xl font-bold italic tracking-tighter"
                >
                  {stat.value}
                </motion.h3>

                <div className="h-px w-12 bg-[#E8D5B5]/20 mb-2" />

                <p className="font-body text-[10px] uppercase tracking-[0.4em] text-white/40 font-bold leading-tight">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── ELEGANT PORTFOLIO TITLE ───────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mt-32 text-center"
        >
          <p className="font-body text-[10px] uppercase tracking-[0.6em] text-primary mb-6 font-black">THE PORTFOLIO</p>
          <h2 className="font-display text-5xl md:text-8xl font-light italic text-white tracking-tighter">
            Elegance <span className="text-primary font-bold not-italic">Defined.</span>
          </h2>
        </motion.div>
      </div>
    </section>
  );
};

export default StatsSection;
