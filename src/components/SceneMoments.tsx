import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import api from "@/lib/api";

import eventWedding from "@/assets/event-wedding.jpg";
import eventCorporate from "@/assets/event-corporate.jpg";
import eventBirthday from "@/assets/event-birthday.jpg";
import eventConcert from "@/assets/event-concert.jpg";
import eventGala from "@/assets/event-gala.jpg";

const dynamicFallbackMoments = [
  { src: eventGala, title: "Royal Gala Night", category: "Gala" },
  { src: eventWedding, title: "Enchanted Wedding", category: "Wedding" },
  { src: eventConcert, title: "Electric Nights", category: "Concert" },
  { src: eventCorporate, title: "Corporate Summit", category: "Corporate" },
  { src: eventBirthday, title: "Golden Celebration", category: "Birthday" },
];

const SceneMoments = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [moments, setMoments] = useState<any[]>([]);
  const [isMobile, setIsMobile] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const fetchDynamicMoments = async () => {
      try {
        const response = await api.get('/events');
        if (response.data && response.data.length > 0) {
          const mapped = response.data
            .filter((ev: any) => ev.displaySection === 'moments')
            .map((ev: any) => {
              const mediaItem = ev.media && ev.media.length > 0 ? ev.media[0] : null;
              return {
                src: mediaItem?.url,
                title: ev.title,
                category: ev.category || 'Moment',
                isVideo: mediaItem?.resource_type === 'video'
              };
            })
            .filter((m: any) => m.src);

          setMoments(mapped.length > 0 ? mapped : dynamicFallbackMoments);
        } else {
          setMoments(dynamicFallbackMoments);
        }
      } catch (error) {
        console.error("Failed to load moments:", error);
        setMoments(dynamicFallbackMoments);
      } finally {
        setLoading(false);
      }
    };
    fetchDynamicMoments();
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-70%"]);

  // Mobile View: Simple horizontal scroll area
  if (isMobile) {
    return (
      <section className="relative w-full bg-background py-20 px-4 overflow-hidden">
        <div className="mx-auto max-w-7xl mb-10">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-4 text-center font-body text-xs uppercase tracking-[0.5em] text-primary"
          >
            Scene 03
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gradient-gold text-center font-display text-4xl font-bold"
          >
            The Moments
          </motion.h2>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide no-scrollbar">
          {moments.map((item, i) => (
            <motion.div
              key={i}
              className="group relative h-[450px] w-[85vw] flex-shrink-0 snap-center overflow-hidden rounded-xl border-gold-subtle"
            >
              {item.isVideo ? (
                <video
                  src={item.src}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="h-full w-full object-cover"
                />
              ) : (
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="mb-2 font-body text-[10px] uppercase tracking-[0.3em] text-primary">
                  {item.category}
                </p>
                <h3 className="font-display text-xl font-semibold text-foreground">
                  {item.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    );
  }

  // Desktop View: Sticky horizontal scroll
  return (
    <section ref={containerRef} className="relative h-[300vh] w-full bg-background">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="w-full">
            <div className="mx-auto max-w-7xl px-6 mb-12">
                <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
                className="mb-4 text-center font-body text-xs uppercase tracking-[0.5em] text-primary"
                >
                Scene 03
                </motion.p>
                <motion.h2
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
                viewport={{ once: true }}
                className="text-gradient-gold text-center font-display text-5xl font-bold md:text-7xl"
                >
                The Moments
                </motion.h2>
            </div>

            <motion.div style={{ x }} className="flex gap-4 px-10 md:gap-8 md:px-20">
                {moments.map((item, i) => (
                <motion.div
                    key={i}
                    viewport={{ once: true }}
                    className="group relative h-[380px] w-[280px] flex-shrink-0 cursor-pointer overflow-hidden rounded-xl border-gold-subtle sm:h-[480px] sm:w-[350px] md:h-[550px] md:w-[420px]"
                >
                    {item.isVideo ? (
                        <video
                            src={item.src}
                            autoPlay
                            muted
                            loop
                            playsInline
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                    ) : (
                        <img
                            src={item.src}
                            alt={item.title}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-70 transition-opacity group-hover:opacity-90" />
                    <div className="absolute bottom-0 left-0 right-0 p-8">
                    <p className="mb-2 font-body text-xs uppercase tracking-[0.3em] text-primary">
                        {item.category}
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-foreground md:text-3xl">
                        {item.title}
                    </h3>
                    <motion.div
                        className="mt-4 line-gold"
                        initial={{ width: 0 }}
                        whileInView={{ width: 60 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        viewport={{ once: true }}
                    />
                    </div>
                </motion.div>
                ))}
            </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SceneMoments;
