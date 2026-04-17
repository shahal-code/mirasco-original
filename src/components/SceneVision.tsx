import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import waiterImg from "@/assets/waiter.png";

const SceneVision = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section ref={ref} className="relative min-h-screen overflow-hidden py-32">
      <div className="absolute inset-0 bg-radial-gold opacity-30" />

      <motion.div style={{ y, opacity }} className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="mb-6 font-body text-xs uppercase tracking-[0.5em] text-primary"
        >
          Scene 01
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-gradient-gold mb-8 font-display text-5xl font-bold md:text-7xl"
        >
          The Vision
        </motion.h2>

        <div className="mx-auto mb-12 line-gold w-20" />

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="font-body text-lg leading-relaxed text-muted-foreground md:text-xl"
        >
          We don't just plan events — we architect unforgettable moments.
          Every detail is a brushstroke on a canvas of emotion, every second
          is choreographed to leave an indelible mark on the soul.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-6 font-display text-2xl italic text-foreground/80"
        >
          "Where imagination meets precision."
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 flex flex-col items-center gap-8 md:gap-12"
        >
          {/* Image optimized for mobile portrait */}
          <div className="relative w-full overflow-hidden rounded-2xl border border-primary/20 shadow-[0_0_40px_rgba(212,175,55,0.1)] md:max-w-md">
            <img 
              src={waiterImg} 
              alt="Gourmet luxury catering" 
              className="w-full h-[50vh] object-cover md:h-auto"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
            <div className="absolute bottom-6 left-0 w-full text-center px-4">
              <p className="font-body text-sm uppercase tracking-widest text-primary mb-2">Exquisite Service</p>
              <h3 className="font-display text-3xl font-bold text-white mb-0">Impeccable Taste</h3>
            </div>
          </div>
          
          {/* Text writing space */}
          <div className="w-full relative z-20 glass-panel border border-primary/20 rounded-xl p-6 md:p-8 md:max-w-md">
            <h4 className="text-gradient-gold font-body text-sm uppercase tracking-[0.2em] mb-4 text-left">Your Vision</h4>
            <textarea 
              rows={4}
              placeholder="Describe your perfect experience to us..."
              className="w-full resize-none border border-primary/30 bg-background/50 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none p-4 rounded-lg font-body text-base transition-colors"
            ></textarea>
            <button className="w-full mt-4 bg-primary text-primary-foreground font-body uppercase tracking-[0.2em] text-xs py-4 rounded-lg hover:bg-primary/90 transition-colors font-semibold">
              Save Notes
            </button>
          </div>
        </motion.div>
      </motion.div>

      {/* Decorative floating elements */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="absolute -right-20 top-1/4 h-60 w-60 rounded-full border border-primary/10"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
        className="absolute -left-32 bottom-1/4 h-80 w-80 rounded-full border border-primary/5"
      />
    </section>
  );
};

export default SceneVision;
