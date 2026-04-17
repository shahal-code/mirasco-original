import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { X, Loader2 } from "lucide-react";
import api from "@/lib/api";

// Fallback dummy images for demo
import eventWedding from "@/assets/event-wedding.jpg";
import eventCorporate from "@/assets/event-corporate.jpg";
import eventBirthday from "@/assets/event-birthday.jpg";
import eventConcert from "@/assets/event-concert.jpg";
import eventGala from "@/assets/event-gala.jpg";

const dynamicFallbackWorks = [
  { src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop", title: "Royal Stage Architecture", desc: "A massive multi-tiered stage for a royal wedding, featuring P2.5 LED integration and custom gold-leaf accents.", category: "Stages" },
  { src: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?q=80&w=2070&auto=format&fit=crop", title: "Sonic Clarity Arena", desc: "Concert-grade audio setup for 5000+ guests using premium JBL line arrays and digital Dante networking.", category: "Sound" },
  { src: "https://images.unsplash.com/photo-1514525253344-99a42999aa2e?q=80&w=2070&auto=format&fit=crop", title: "Luminescent Gala", desc: "Archi-lighting and intelligent SFX production for an elite corporate summit, featuring real-time visual synchronicity.", category: "Lights" },
  { src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop", title: "Precision Rigging", desc: "High-complexity lighting rig and laser architecture for a stadium-level event.", category: "Production" },
  { src: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=2070&auto=format&fit=crop", title: "Acoustic Excellence", desc: "Surgical frequency management and RF distribution for a high-profile institutional convocation.", category: "Sound" },
];

const WorksShowcase = () => {
  const [selected, setSelected] = useState<number | null>(null);
  const [works, setWorks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDynamicEvents = async () => {
      try {
        const response = await api.get('/events');
        if (response.data && response.data.length > 0) {
          // Map and filter backend event schema into UI props format
          const mappedWorks = response.data
            .filter((ev: any) => !ev.displaySection || ev.displaySection === 'portfolio')
            .map((ev: any) => {
              const mediaItem = ev.media && ev.media.length > 0 ? ev.media[0] : null;
              return {
                src: mediaItem?.url,
                title: ev.title,
                desc: ev.description,
                category: ev.category || 'Event',
                isVideo: mediaItem?.resource_type === 'video'
              };
            })
            .filter((work: any) => work.src);

          setWorks(mappedWorks.length > 0 ? mappedWorks : dynamicFallbackWorks);
        } else {
          setWorks(dynamicFallbackWorks); // Use fallback if DB is completely empty
        }
      } catch (error) {
        console.error("Failed to load events:", error);
        setWorks(dynamicFallbackWorks);
      } finally {
        setLoading(false);
      }
    };
    fetchDynamicEvents();
  }, []);

  return (
    <section className="relative overflow-hidden py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-6 text-center font-body text-xs uppercase tracking-[0.5em] text-primary"
        >
          Portfolio
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-gradient-gold mb-16 text-center font-display text-5xl font-bold md:text-7xl"
        >
          Production Portfolio
        </motion.h2>

        {/* Staggered masonry-like layout */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {loading ? (
            <div className="col-span-full py-12 flex justify-center">
              <Loader2 className="animate-spin text-primary w-12 h-12" />
            </div>
          ) : (
            works.map((work, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                viewport={{ once: true }}
                layoutId={`work-${i}`}
                onClick={() => setSelected(i)}
                className={`group relative cursor-pointer overflow-hidden rounded-xl border-gold-subtle ${i === 0 ? "md:col-span-2 md:row-span-2" : ""
                  } ${i === 0 ? "h-[400px] md:h-[500px]" : "h-[300px]"}`}
              >
                {work.isVideo || (work.src && (work.src.includes('.mp4') || work.src.includes('.mov'))) ? (
                  <video
                    src={work.src}
                    autoPlay
                    muted
                    loop
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                ) : (
                  <img
                    src={work.src}
                    alt={work.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-80" />
                <div className="absolute bottom-0 left-0 right-0 translate-y-4 p-6 transition-transform duration-500 group-hover:translate-y-0">
                  <p className="text-xs uppercase tracking-[0.3em] text-primary">{work.category}</p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-foreground">{work.title}</h3>
                  <p className="mt-2 font-body text-sm text-muted-foreground opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    Click to explore →
                  </p>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>

      {/* Fullscreen Modal */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 p-6"
            onClick={() => setSelected(null)}
          >
            <motion.div
              layoutId={`work-${selected}`}
              className="glass-panel relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute right-4 top-4 z-10 rounded-full bg-background/50 p-2 text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <X size={20} />
              </button>

              {works[selected].isVideo || (works[selected].src && (works[selected].src.includes('.mp4') || works[selected].src.includes('.mov'))) ? (
                <video
                  src={works[selected].src}
                  controls
                  autoPlay
                  className="h-64 w-full object-cover md:h-96"
                />
              ) : (
                <img
                  src={works[selected].src}
                  alt={works[selected].title}
                  className="h-64 w-full object-cover md:h-96"
                />
              )}

              <div className="p-8">
                <p className="mb-2 text-xs uppercase tracking-[0.3em] text-primary">{works[selected].category}</p>
                <h3 className="mb-4 font-display text-3xl font-bold text-foreground">{works[selected].title}</h3>
                <p className="font-body text-lg leading-relaxed text-muted-foreground">{works[selected].desc}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default WorksShowcase;
