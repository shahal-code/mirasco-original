import { motion, AnimatePresence } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";

interface HeroSectionProps {
  onEnter: () => void;
  visible: boolean;
}

const HeroSection = ({ onEnter, visible }: HeroSectionProps) => {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-40 flex items-center justify-center"
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {/* Background */}
          <div className="absolute inset-0">
            <img
              src={heroBg}
              alt="Luxury event venue"
              className="h-full w-full object-cover"
              width={1920}
              height={1080}
            />
            <div className="absolute inset-0 bg-background/70" />
            <div className="absolute inset-0 bg-radial-gold" />
          </div>

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center gap-8 px-4 text-center">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 80 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="line-gold"
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="font-body text-sm uppercase tracking-[0.4em] text-primary"
            >
              Mirasco Events
            </motion.p>

            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: 100 }}
                animate={{ y: 0 }}
                transition={{ delay: 1.2, duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="font-display text-4xl font-light italic leading-tight text-foreground sm:text-5xl md:text-7xl lg:text-8xl"
              >
                This is not an event.
              </motion.h1>
            </div>

            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: 100 }}
                animate={{ y: 0 }}
                transition={{ delay: 1.5, duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="text-gradient-gold font-display text-4xl font-bold leading-tight sm:text-5xl md:text-7xl lg:text-8xl"
              >
                This is an experience.
              </motion.h1>
            </div>

            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 80 }}
              transition={{ delay: 2, duration: 1 }}
              className="line-gold"
            />

            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.5, duration: 0.8 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              onClick={onEnter}
              className="glass-panel glow-gold mt-4 rounded-full px-10 py-4 font-body text-sm uppercase tracking-[0.3em] text-primary transition-all hover:glow-gold-strong"
            >
              Enter the Experience
            </motion.button>
          </div>

          {/* Floating particles */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute h-1 w-1 rounded-full bg-primary/30"
              style={{
                left: `${15 + i * 15}%`,
                top: `${20 + (i % 3) * 25}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.2, 0.6, 0.2],
              }}
              transition={{
                duration: 4 + i,
                repeat: Infinity,
                delay: i * 0.5,
              }}
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default HeroSection;
