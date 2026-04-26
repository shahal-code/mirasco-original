import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { X } from "lucide-react";
import api from "@/lib/api";

// Reliable Unsplash Fallbacks
const dynamicFallbackWorks = [
  { src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069", title: "Royal Stage Architecture", desc: "A massive multi-tiered stage for a royal wedding, featuring custom gold-leaf accents.", category: "Stages" },
  { src: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=2070", title: "Sonic Arena", desc: "Concert-grade audio setup for 5000+ guests using premium JBL line arrays.", category: "Sound" },
  { src: "https://images.unsplash.com/photo-1514525253344-99a42999aa2e?q=80&w=2070", title: "Luminescent Gala", desc: "Archi-lighting and intelligent SFX production for an elite corporate summit.", category: "Lights" },
  { src: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2070", title: "Minimalist Noir", desc: "Sleek lines and dramatic intelligent lighting for modern celebrations.", category: "Production" }
];

const optimizeCloudinaryUrl = (url: string) => {
  if (!url || !url.includes('cloudinary.com')) return url;
  return url.replace('/upload/', '/upload/f_auto,q_auto,w_800/');
};

const WorksShowcase = () => {
  const [selected, setSelected] = useState<number | null>(null);
  const [works, setWorks] = useState<any[]>(dynamicFallbackWorks);

  useEffect(() => {
    const fetchDynamicEvents = async () => {
      try {
        const response = await api.get('/events');
        if (response.data && response.data.length > 0) {
          const mappedWorks = response.data
            .filter((ev: any) => !ev.displaySection || ev.displaySection === 'portfolio')
            .map((ev: any) => {
              const mediaItem = ev.media && ev.media.length > 0 ? ev.media[0] : null;
              return {
                src: mediaItem?.url ? optimizeCloudinaryUrl(mediaItem.url) : null,
                title: ev.title,
                desc: ev.description,
                category: ev.category || 'Event',
                isVideo: mediaItem?.resource_type === 'video'
              };
            })
            .filter((work: any) => work.src);

          if (mappedWorks.length > 0) setWorks(mappedWorks);
        }
      } catch (error) {
        console.error("Failed to load events:", error);
      }
    };
    fetchDynamicEvents();
  }, []);

  return (
    <section className="relative overflow-hidden py-32 bg-black">
      <div className="mx-auto max-w-7xl px-6">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mb-6 text-center font-body text-[10px] uppercase tracking-[0.8em] text-primary font-black italic"
        >
          Portfolio
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mb-20 text-center font-display text-5xl font-bold md:text-8xl italic tracking-tighter"
        >
          Production <span className="text-white/20">Mastery.</span>
        </motion.h2>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {works.map((work, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              onClick={() => setSelected(i)}
              className="group relative cursor-pointer overflow-hidden rounded-2xl border border-white/5 aspect-[4/5]"
            >
                {work.isVideo ? (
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
                    className="h-full w-full object-cover transition-all duration-1000 grayscale-[0.5] group-hover:grayscale-0 group-hover:scale-110"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />
                <div className="absolute bottom-0 left-0 right-0 p-10 translate-y-4 transition-transform duration-500 group-hover:translate-y-0">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-primary font-black mb-2">{work.category}</p>
                  <h3 className="font-display text-2xl font-bold text-white italic">{work.title}</h3>
                </div>
              </motion.div>
            ))}
        </div>
      </div>

      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-6 backdrop-blur-xl"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-3xl bg-[#111] border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute right-8 top-8 z-10 rounded-full bg-black/50 p-4 text-white hover:bg-primary hover:text-black transition-all"
              >
                <X size={24} />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="h-96 md:h-full">
                  {works[selected].isVideo ? (
                    <video src={works[selected].src} controls autoPlay className="h-full w-full object-cover" />
                  ) : (
                    <img src={works[selected].src} alt={works[selected].title} className="h-full w-full object-cover" />
                  )}
                </div>
                <div className="p-12 flex flex-col justify-center space-y-6">
                  <p className="text-xs uppercase tracking-[0.5em] text-primary font-black italic">{works[selected].category}</p>
                  <h3 className="font-display text-5xl font-bold text-white italic tracking-tighter leading-none">{works[selected].title}</h3>
                  <p className="font-body text-lg leading-relaxed text-white/40 italic">{works[selected].desc}</p>
                  <div className="pt-8">
                    <button onClick={() => setSelected(null)} className="px-10 py-4 bg-white/5 border border-white/10 rounded-full text-[10px] uppercase tracking-widest font-black hover:bg-primary hover:text-black transition-all">Close Project</button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default WorksShowcase;
