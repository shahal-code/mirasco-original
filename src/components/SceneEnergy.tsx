import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useState, useEffect } from "react";
import api from "@/lib/api";
import eventWedding from "@/assets/event-wedding.jpg";
import eventCorporate from "@/assets/event-corporate.jpg";
import eventBirthday from "@/assets/event-birthday.jpg";
import eventConcert from "@/assets/event-concert.jpg";

const dynamicFallbackImages = [
  { src: eventWedding, alt: "Wedding event" },
  { src: eventCorporate, alt: "Corporate event" },
  { src: eventBirthday, alt: "Birthday celebration" },
  { src: eventConcert, alt: "Concert production" },
];

const SceneEnergy = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [images, setImages] = useState<any[]>(dynamicFallbackImages);
  
  useEffect(() => {
    const fetchDynamicEvents = async () => {
      try {
        const response = await api.get('/events');
        if (response.data && response.data.length > 0) {
          let mapped = response.data
            .filter((ev: any) => ev.displaySection === 'energy')
            .map((ev: any) => {
              const mediaItem = ev.media && ev.media.length > 0 ? ev.media[0] : null;
              return {
                src: mediaItem?.url,
                alt: ev.title,
                isVideo: mediaItem?.resource_type === 'video'
              };
            })
            .filter((img: any) => img.src);

          if (mapped.length > 0) {
            // Expand to 4 items if there are fewer by duplicating them
            while (mapped.length < 4 && mapped.length > 0) {
                mapped = [...mapped, ...mapped];
            }
            setImages(mapped.slice(0, 4));
          } else {
            setImages(dynamicFallbackImages);
          }
        } else {
            setImages(dynamicFallbackImages);
        }
      } catch (error) {
        console.error("Failed to load events for Energy Scene:", error);
      }
    };
    fetchDynamicEvents();
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <section ref={ref} className="relative min-h-screen overflow-hidden py-24 md:py-32">
      <motion.div style={{ y }} className="relative z-10 mx-auto max-w-7xl px-4 md:px-6">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="mb-6 text-center font-body text-xs uppercase tracking-[0.5em] text-primary"
        >
          Scene 02
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-gradient-gold mb-16 text-center font-display text-5xl font-bold md:text-7xl"
        >
          The Energy
        </motion.h2>

        {/* Mobile: stacked 2-column grid. Desktop: floating collage */}
        <div className="grid grid-cols-2 gap-5 md:hidden px-2">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="overflow-hidden rounded-lg border-gold-subtle"
            >
              {img.isVideo ? (
                <video
                  src={img.src}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="aspect-[3/4] h-full w-full object-cover"
                />
              ) : (
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="aspect-[3/4] h-full w-full object-cover"
                />
              )}
            </motion.div>
          ))}
        </div>

        {/* Desktop collage */}
        <div className="relative mx-auto hidden h-[80vh] max-h-[800px] md:block">
          {[
            { rotate: -6, x: "-5%", y: "10%", w: "45%", z: 1 },
            { rotate: 4, x: "50%", y: "5%", w: "40%", z: 2 },
            { rotate: -3, x: "10%", y: "50%", w: "35%", z: 3 },
            { rotate: 5, x: "55%", y: "45%", w: "38%", z: 4 },
          ].map((pos, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: i * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, zIndex: 10, rotate: 0 }}
              className="absolute overflow-hidden rounded-lg border-gold-subtle shadow-2xl transition-shadow duration-500 hover:glow-gold"
              style={{
                left: pos.x,
                top: pos.y,
                width: pos.w,
                zIndex: pos.z,
                rotate: `${pos.rotate}deg`,
              }}
            >
              {images[i]?.isVideo ? (
                <video
                  src={images[i].src}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="h-full w-full object-cover"
                />
              ) : (
                <img
                  src={images[i]?.src}
                  alt={images[i]?.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default SceneEnergy;
