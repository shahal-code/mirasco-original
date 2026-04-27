import { motion, AnimatePresence } from "framer-motion";
import { Star, Target, Sparkles, Award, ArrowRight, Music, Zap, Layers, Wind, ChevronRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useContent } from "../hooks/useContent";

const AboutSection = () => {
  const { getContentValue } = useContent();
  const navigate = useNavigate();
  const [hoveredIndex, setHoveredIndex] = useState(0);

  const headline = getContentValue('about_headline', 'Directing the Soul of Kerala\'s Events');
  const description = getContentValue('about_description', 'We don\'t just serve food; we choreograph a performance of heritage and modern luxury. From our base in Kozichena, Malappuram, to the grandest stages of the world, we redefine the cinematic event.');
  const paragraph = getContentValue('about_paragraph', 'For over a decade, Mirasco has been the silent architect behind the region\'s most prestigious gatherings. Rooted in the rich cultural heart of Malappuram, we bridge the gap between Kozichena\'s traditional hospitality and world-class cinematic production.');
  const image = getContentValue('about_image', '');

  const services = [
    {
      title: "WE DECORATE STAGES",
      description: "Architectural grandeur that frames your story.",
      icon: <Layers size={24} />,
      link: "/stages",
      image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80"
    },
    {
      title: "WE DESIGN LIGHTS",
      description: "Atmospheric illumination that directs the mood.",
      icon: <Zap size={24} />,
      link: "/lights",
      image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80"
    },
    {
      title: "WE ORCHESTRATE SOUND",
      description: "Immersive acoustics that resonate with emotion.",
      icon: <Music size={24} />,
      link: "/sound",
      image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80"
    },
    {
      title: "WE ENGINEER FX",
      description: "Special effects that bring the magic to life.",
      icon: <Wind size={24} />,
      link: "/contact",
      image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80"
    }
  ];

  return (
    <section id="about" className="relative bg-[#0D0D0D] overflow-hidden">
      
      {/* ── HERO IMAGE TOP ───────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 pt-4 md:px-6 md:pt-10">
        <div className="relative w-full h-[50vh] md:h-[70vh] overflow-hidden rounded-[2rem] md:rounded-[3rem] group">
          {/* Advanced Gradient Border */}
          <div className="absolute inset-0 z-10 pointer-events-none rounded-[2rem] md:rounded-[3rem] border-[1.5px] border-white/5" />
          <div className="absolute -inset-[2px] z-0 pointer-events-none rounded-[2rem] md:rounded-[3rem] opacity-50 bg-gradient-to-br from-primary/30 via-transparent to-primary/10" />
          
          <motion.div
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 2 }}
            className="absolute inset-0"
          >
            {image ? (
              <img src={image} alt="Mirasco Narrative" className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-1000" />
            ) : (
              <div className="w-full h-full bg-neutral-900 flex items-center justify-center">
                <Sparkles className="text-white/10" size={80} strokeWidth={0.5} />
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-[#0D0D0D]" />
          </motion.div>

          <div className="absolute inset-0 flex flex-col items-center justify-end pb-12 md:pb-20 px-6 text-center z-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="space-y-4 md:space-y-6"
            >
              <div className="flex items-center justify-center gap-4">
                <div className="w-8 h-px bg-primary/40" />
                <span className="font-body text-[10px] uppercase tracking-[1em] text-primary font-bold leading-none">The Narrative</span>
                <div className="w-8 h-px bg-primary/40" />
              </div>
              <h2 className="font-display text-4xl md:text-7xl font-light italic leading-tight text-white tracking-tighter max-w-4xl">
                {headline}
              </h2>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-24 md:py-48 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 md:gap-32 items-start">
          
          {/* Narrative Content */}
          <div className="lg:col-span-5 space-y-16">
            <div className="space-y-8">
              <motion.p
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="font-display text-2xl md:text-4xl text-white/90 leading-tight italic"
              >
                "{description}"
              </motion.p>
              
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="font-body text-base md:text-lg text-white/40 leading-relaxed font-light"
              >
                {paragraph}
              </motion.p>
            </div>

            <Link to="/contact" className="inline-flex items-center gap-6 text-primary font-body text-[11px] uppercase tracking-[0.5em] font-black group">
              THE HERITAGE <ArrowRight size={14} className="group-hover:translate-x-3 transition-transform" />
            </Link>
          </div>

          {/* ── OPTION 1: CINEMATIC SLATE ───────────────────────── */}
          <div className="lg:col-span-7 flex flex-col gap-12">
            <div className="flex flex-col gap-3">
              <p className="font-body text-[10px] uppercase tracking-[0.6em] text-primary/60 font-bold">Production Suite</p>
              <h3 className="font-display text-3xl md:text-5xl font-bold text-white italic tracking-tighter uppercase">What we do.</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
              {/* Left Column: Dynamic Hallmarks Image */}
              <div className="md:col-span-6 hidden md:block relative aspect-[3/4] overflow-hidden rounded-[2rem] border border-white/5 shadow-2xl">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={hoveredIndex}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    src={services[hoveredIndex].image}
                    alt={services[hoveredIndex].title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>

              {/* Right Column: Interaction List */}
              <div className="md:col-span-6 flex flex-col">
                {services.map((service, i) => (
                  <motion.div
                    key={service.title}
                    onMouseEnter={() => setHoveredIndex(i)}
                    onClick={() => navigate(service.link)}
                    className="group py-6 md:py-8 border-b border-white/5 last:border-none cursor-pointer"
                  >
                    <div className="flex items-start gap-4">
                      <span className={`font-display text-xs transition-colors duration-500 ${hoveredIndex === i ? 'text-primary' : 'text-white/20'}`}>
                        0{i + 1}
                      </span>
                      <div className="flex flex-col gap-2">
                        <h4 className={`font-display text-xl md:text-2xl font-light italic transition-all duration-500 tracking-tighter ${hoveredIndex === i ? 'text-primary' : 'text-white/60 group-hover:text-white'}`}>
                          {service.title}
                        </h4>
                        <div className={`overflow-hidden transition-all duration-500 ${hoveredIndex === i ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'}`}>
                          <p className="font-body text-[10px] text-white/40 uppercase tracking-[0.2em] leading-relaxed pt-2">
                            {service.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── BIG LEGACY TITLE ───────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          className="mt-40 md:mt-64 text-center border-t border-white/5 pt-32"
        >
          <p className="font-body text-[10px] uppercase tracking-[1em] text-primary/40 mb-8 font-bold">The Final Word</p>
          <h2 className="font-display text-[15vw] font-black text-white/5 uppercase tracking-tighter leading-none select-none">
            THE MIRASCO LEGACY
          </h2>
          <div className="-translate-y-12 md:-translate-y-20">
            <h3 className="font-display text-4xl md:text-7xl font-light italic text-white tracking-tighter">
              Legacy of <span className="text-primary font-bold not-italic">Excellence.</span>
            </h3>
          </div>
        </motion.div>
      </div>

      {/* Decorative vertical lines */}
      <div className="absolute left-[10%] top-0 w-px h-full bg-white/[0.01] pointer-events-none" />
      <div className="absolute right-[10%] top-0 w-px h-full bg-white/[0.01] pointer-events-none" />
    </section>
  );
};

export default AboutSection;
