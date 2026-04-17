import { motion } from "framer-motion";
import { Instagram, Play } from "lucide-react";

const reels = [
  { id: 1, image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop" },
  { id: 2, image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2070&auto=format&fit=crop" },
  { id: 3, image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=2070&auto=format&fit=crop" },
];

const SocialFeed = () => {
  return (
    <section className="relative bg-background py-24 md:py-48 overflow-hidden will-change-transform">
      <div className="mx-auto max-w-7xl px-6 relative z-10">
        <div className="mb-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-4 mb-4"
          >
            <div className="h-[1px] w-12 bg-primary/30" />
            <p className="font-body text-[10px] uppercase tracking-[0.4em] text-muted-foreground">Social Stories</p>
            <div className="h-[1px] w-12 bg-primary/30" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 1 }}
            viewport={{ once: true }}
            className="font-display text-4xl md:text-8xl leading-none mb-8"
          >
            <span className="italic text-primary">REELS</span> <span className="font-light italic">&</span> <span className="font-bold text-foreground">HIGHLIGHTS</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            viewport={{ once: true }}
            className="font-body text-muted-foreground text-sm md:text-base max-w-2xl mx-auto leading-relaxed italic opacity-70"
          >
            Step inside the world of Mirasco through our latest cinematic highlights on Instagram.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reels.map((reel, i) => (
            <motion.div
              key={reel.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              viewport={{ once: true }}
              className="group relative aspect-[9/16] bg-black/40 rounded-3xl overflow-hidden shadow-2xl border border-primary/10 will-change-transform"
            >
              <img
                src={reel.image}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                alt="Instagram reel"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/60 transition-colors" />

              {/* Fake Instagram Header */}
              <div className="absolute top-0 left-0 right-0 p-6 flex items-center justify-between bg-gradient-to-b from-black/80 to-transparent">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full border border-primary/30 bg-primary/20 flex items-center justify-center overflow-hidden">
                    <span className="text-xs text-white font-bold tracking-tighter">MES</span>
                  </div>
                  <div>
                    <p className="text-white text-xs font-bold font-display tracking-tight">mirasco_events</p>
                    <p className="text-white/60 text-[8px] uppercase tracking-widest font-body">Original Audio</p>
                  </div>
                </div>
                <a
                  href="https://www.instagram.com/mirasco_events"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-primary text-black text-[10px] uppercase font-bold px-4 py-1.5 rounded-lg shadow-lg hover:bg-white transition-colors"
                >
                  View profile
                </a>
              </div>

              {/* Center Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="h-20 w-20 rounded-full bg-primary/20 backdrop-blur-xl flex items-center justify-center border border-primary/40">
                  <Play className="text-primary fill-primary ml-1" size={32} />
                </div>
              </div>

              {/* Bottom Decoration */}
              <div className="absolute bottom-6 left-6 flex items-center gap-3 text-white/50">
                <Instagram size={18} strokeWidth={1} />
                <span className="text-[10px] font-body tracking-[0.2em] uppercase font-bold">mirasco_events</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <motion.a
            href="https://www.instagram.com/mirasco_events"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            className="inline-flex items-center gap-4 bg-primary text-black px-10 py-5 rounded-full font-body text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-white transition-all shadow-2xl"
          >
            <Instagram size={20} />
            Follow on Instagram
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default SocialFeed;
