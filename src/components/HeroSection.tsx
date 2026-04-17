import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { Link } from "react-router-dom";
import api from "../lib/api";
import weddingImg from "@/assets/services/wedding.png";
import corporateImg from "@/assets/services/corporate.png";
import cateringImg from "@/assets/services/catering.png";
import designImg from "@/assets/services/design.png";
import privateImg from "@/assets/services/private.png";

const slides = [
  weddingImg,
  corporateImg,
  cateringImg,
  designImg,
  privateImg
];

const HeroSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [headline, setHeadline] = useState("The Art of Cinematic Event Production.");
  const [subheadline, setSubheadline] = useState("Elite Stages, Sound & Lights in Kozichena");

  useEffect(() => {
    const fetchHero = async () => {
      try {
        const response = await api.get('/content/hero');
        const headlineItem = response.data.find((item: any) => item.key === 'hero_headline');
        const subheadlineItem = response.data.find((item: any) => item.key === 'hero_subheadline');
        if (headlineItem) setHeadline(headlineItem.value);
        if (subheadlineItem) setSubheadline(subheadlineItem.value);
      } catch (error) {
        console.error("Failed to load hero content:", error);
      }
    };
    fetchHero();

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 4000); // 4 seconds for a more professional pace
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-black">
      {/* Cinematic Image Slideshow */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence initial={false}>
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2.5, ease: [0.4, 0, 0.2, 1] }}
            className="absolute inset-0"
          >
            <img
              src={slides[currentIndex]}
              alt="Mirasco Luxury Events"
              className="h-full w-full object-cover"
            />
          </motion.div>
        </AnimatePresence>
        
        {/* Consistent Overlays for Readability */}
        <div className="absolute inset-0 bg-black/60 z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-background z-10" />
      </div>

      {/* Content */}
      <div className="relative z-20 mx-auto max-w-7xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="flex flex-col items-center gap-6"
        >
          <motion.p
            initial={{ opacity: 0, tracking: "0.1em" }}
            animate={{ opacity: 1, tracking: "0.4em" }}
            transition={{ delay: 0.5, duration: 1 }}
            className="font-body text-xs md:text-sm uppercase text-primary font-bold"
          >
            {subheadline}
          </motion.p>
          
          <div className="overflow-hidden">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-4xl md:text-8xl font-black text-white uppercase tracking-tighter leading-tight"
            >
              {headline}
            </motion.h1>
          </div>

          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: "120px" }}
            transition={{ delay: 2, duration: 1 }}
            className="h-px bg-gradient-to-r from-transparent via-primary to-transparent my-4"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.2, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center gap-6 mt-6"
          >
            <Link to="/stages" className="bg-primary text-white hover:bg-white hover:text-primary transition-all duration-500 px-10 py-4 rounded-full font-body text-xs uppercase tracking-widest font-bold shadow-2xl flex items-center gap-2 group">
              Explore Stages
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/sound" className="glass-panel border-white/30 text-white hover:border-primary hover:text-primary transition-all duration-500 px-10 py-4 rounded-full font-body text-xs uppercase tracking-widest font-bold flex items-center gap-2">
              <Play size={14} className="fill-current" />
              Sonic Excellence
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Side Decorative elements mirroring the reference site */}
      <div className="absolute left-10 bottom-10 hidden md:block z-20">
        <div className="flex flex-col gap-4">
          <div className="h-20 w-px bg-gradient-to-b from-primary/50 to-transparent" />
          <p className="font-body text-[8px] uppercase tracking-[0.5em] text-white/40 vertical-text origin-left -rotate-90">Kozichena Legacy</p>
        </div>
      </div>
      
      <div className="absolute right-10 bottom-10 hidden md:block z-20">
        <p className="font-body text-[8px] uppercase tracking-[0.5em] text-white/40 vertical-text origin-right rotate-90">Premium Hospitality</p>
        <div className="h-20 w-px bg-gradient-to-t from-primary/50 to-transparent mt-4" />
      </div>

      {/* Scroll indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40 z-20"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
