import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Play, Volume2, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useSettings } from "../hooks/useSettings";
import { useContent } from "../hooks/useContent";
import mirascoLogo from "../assets/mirasco-logo-transparent.png";

const FALLBACK_VIDEO = "https://assets.mixkit.co/videos/preview/mixkit-grand-ballroom-with-chandeliers-and-tables-42790-large.mp4";

// A tiny pure-black 1×1 pixel data URI used as the video poster.
// This ensures there is zero flash of white/unstyled content before the video loads.
const BLACK_POSTER = "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";

interface HeroSectionProps {
  onVideoReady?: () => void;
}

const HeroSection = ({ onVideoReady }: HeroSectionProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const { settings } = useSettings();
  const { getContentValue } = useContent();
  const videoSrc = settings?.heroVideoUrl || FALLBACK_VIDEO;
  const videoRotation = settings?.heroVideoRotation ?? 0;

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  // Get dynamic content from admin
  const headline = getContentValue('hero_headline', 'Cinematic Experiences.');
  const subheadline = getContentValue('hero_subheadline', "We don't just manage premium catering and events; we direct masterpieces of hospitality and bespoke design.");

  return (
    <section className="relative w-full overflow-hidden bg-[#0D0D0D] flex items-center justify-center" style={{ height: '100dvh' }}>

      {/* Mobile-only logo — top left, scrolls away with the hero */}
      <Link to="/" className="absolute top-5 left-5 z-40 md:hidden">
        <img
          src={mirascoLogo}
          alt="Mirasco"
          className="h-16 w-auto object-contain drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]"
        />
      </Link>

      {/* Cinemascopic Letterbox Reveal — Desktop (shrinks to 8%) */}
      <div className="absolute inset-0 z-50 pointer-events-none hidden md:block">
        <motion.div
          initial={{ height: "50%" }}
          animate={{ height: isLoaded ? "8%" : "50%" }}
          transition={{ duration: 2, ease: [0.76, 0, 0.24, 1], delay: 0.5 }}
          className="absolute top-0 left-0 w-full bg-[#0D0D0D]"
        />
        <motion.div
          initial={{ height: "50%" }}
          animate={{ height: isLoaded ? "8%" : "50%" }}
          transition={{ duration: 2, ease: [0.76, 0, 0.24, 1], delay: 0.5 }}
          className="absolute bottom-0 left-0 w-full bg-[#0D0D0D]"
        />
      </div>

      {/* Cinemascopic Letterbox Reveal — Mobile (shrinks to 0% to save space) */}
      <div className="absolute inset-0 z-50 pointer-events-none block md:hidden">
        <motion.div
          initial={{ height: "50%" }}
          animate={{ height: isLoaded ? "0%" : "50%" }}
          transition={{ duration: 2, ease: [0.76, 0, 0.24, 1], delay: 0.5 }}
          className="absolute top-0 left-0 w-full bg-[#0D0D0D]"
        />
        <motion.div
          initial={{ height: "50%" }}
          animate={{ height: isLoaded ? "0%" : "50%" }}
          transition={{ duration: 2, ease: [0.76, 0, 0.24, 1], delay: 0.5 }}
          className="absolute bottom-0 left-0 w-full bg-[#0D0D0D]"
        />
      </div>

      {/* Full-Screen Edge-to-Edge Video */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <video
          key={videoSrc + videoRotation}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={BLACK_POSTER}
          onCanPlay={onVideoReady}
          className="absolute inset-0 w-full h-full object-cover opacity-80"
          style={{
            objectFit: 'cover',
            transform: `rotate(${videoRotation}deg)`,
            ...(videoRotation === 90 || videoRotation === 270
              ? { width: '100vh', height: '100vw', top: '50%', left: '50%', translate: '-50% -50%', position: 'absolute' }
              : {})
          }}
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      </div>

      {/* Central Floating Branding */}
      <div className="relative z-20 container mx-auto px-6">
        <div className="flex flex-col items-center text-center">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, delay: 1.5 }}
            className="space-y-8"
          >
            <div className="flex items-center justify-center gap-4 mb-2">
              <div className="h-px w-12 bg-[#E8D5B5]/30" />
              <span className="font-body text-[10px] uppercase tracking-[0.6em] text-[#E8D5B5] font-bold">Mirasco Presents</span>
              <div className="h-px w-12 bg-[#E8D5B5]/30" />
            </div>

            <h1 className="font-display text-5xl md:text-8xl font-light italic leading-none text-white tracking-tighter max-w-4xl">
              {headline}
            </h1>

            <p className="font-body text-sm md:text-xl text-white/60 max-w-2xl mx-auto leading-relaxed font-light italic">
              {subheadline}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 pt-8">
              <Link
                to="/book"
                className="group relative flex items-center gap-4 text-[#E8D5B5] font-body text-xs uppercase tracking-[0.4em] font-black"
              >
                Reserve Your Event
                <div className="w-12 h-px bg-[#E8D5B5] transition-all group-hover:w-20" />
              </Link>

              <Link to="/stages" className="flex items-center gap-3 text-white/40 hover:text-white transition-colors">
                <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center">
                  <ArrowUpRight size={14} />
                </div>
                <span className="font-body text-[10px] uppercase tracking-widest font-bold">View Our Work</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Side Narrative Watermarks */}
      <div className="absolute left-10 top-1/2 -translate-y-1/2 hidden lg:block z-30">
        <p className="font-display text-[12vh] font-black text-white/[0.03] vertical-text origin-left -rotate-90 select-none">LEGACY</p>
      </div>
      <div className="absolute right-10 top-1/2 -translate-y-1/2 hidden lg:block z-30">
        <p className="font-display text-[12vh] font-black text-white/[0.03] vertical-text origin-right rotate-90 select-none">CRAFT</p>
      </div>

      {/* Floating Status Bar */}
      <div className="absolute bottom-12 left-12 z-30 hidden md:flex items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
          <span className="font-body text-[8px] uppercase tracking-widest text-white/40">Directing Live Events</span>
        </div>
      </div>

      {/* Corner Accents with Gradients */}
      <div className="corner-accent top-10 left-10 opacity-60" />
      <div className="corner-accent corner-accent-tr top-10 right-10 opacity-60" />
      <div className="corner-accent corner-accent-bl bottom-10 left-10 opacity-60" />
      <div className="corner-accent corner-accent-br bottom-10 right-10 opacity-60" />

      {/* Bottom gradient fade into next section */}
      <div
        className="absolute bottom-0 left-0 w-full z-30 pointer-events-none"
        style={{
          height: '260px',
          background: 'linear-gradient(to bottom, transparent 0%, rgba(13,13,13,0.4) 30%, rgba(13,13,13,0.85) 65%, #0D0D0D 100%)',
        }}
      />
    </section>
  );
};

export default HeroSection;
