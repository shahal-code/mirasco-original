import { motion } from "framer-motion";
import { Star, Target, Sparkles, Award, ArrowRight, Music, Zap, Layers, Wind, ChevronRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useContent } from "../hooks/useContent";

const EditorialCard = ({ service, index, navigate }: any) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.8 }}
      onClick={() => navigate(service.link)}
      className={`relative group cursor-pointer overflow-hidden rounded-3xl md:rounded-[2.5rem] border border-white/5 ${service.className}`}
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src={service.image} 
          alt={service.title} 
          className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent group-hover:from-black/90 transition-all duration-700" />
      </div>

      {/* Elegant Tag (Top Left) */}
      <div className="absolute top-6 left-6 z-20">
        <div className="px-4 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center gap-3">
          <span className="font-display text-[10px] text-primary font-bold">0{index + 1}</span>
          <div className="w-px h-3 bg-white/20" />
          <span className="font-body text-[9px] uppercase tracking-[0.3em] text-white/60 font-black">{service.id}</span>
        </div>
      </div>

      {/* Content Overlay (Bottom) */}
      <div className="absolute inset-x-0 bottom-0 p-8 md:p-10 z-20">
        <div className="space-y-4">
          <h3 className="font-display text-2xl md:text-4xl font-light italic text-white tracking-tighter leading-tight">
            {service.title}
          </h3>
          
          <div className="overflow-hidden transition-all duration-700 max-h-0 group-hover:max-h-20 opacity-0 group-hover:opacity-100">
            <p className="font-body text-[10px] md:text-xs text-white/50 uppercase tracking-[0.2em] leading-relaxed max-w-xs">
              {service.description}
            </p>
            <div className="mt-6 flex items-center gap-3 text-primary group/link">
              <span className="font-body text-[9px] uppercase tracking-[0.4em] font-black">Explore Production</span>
              <ArrowRight size={12} className="group-hover/link:translate-x-2 transition-transform" />
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Corner Glow */}
      <div className="absolute -right-20 -bottom-20 w-60 h-60 bg-primary/10 blur-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
    </motion.div>
  );
};

const AboutSection = () => {
  const { getContentValue } = useContent();
  const navigate = useNavigate();

  const headline = getContentValue('about_headline', 'Directing the Soul of Kerala\'s Events');
  const description = getContentValue('about_description', 'We don\'t just serve food; we choreograph a performance of heritage and modern luxury. From our base in Kozichena, Malappuram, to the grandest stages of the world, we redefine the cinematic event.');
  const paragraph = getContentValue('about_paragraph', 'For over a decade, Mirasco has been the silent architect behind the region\'s most prestigious gatherings. Rooted in the rich cultural heart of Malappuram, we bridge the gap between Kozichena\'s traditional hospitality and world-class cinematic production.');
  const image = getContentValue('about_image', '');

  const services = [
    {
      id: "ARCHITECTURE",
      title: "WE DECORATE STAGES",
      description: "Creating architectural masterpieces that define the event space.",
      link: "/stages",
      image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80",
      className: "md:col-span-2 md:row-span-2 aspect-square md:aspect-auto"
    },
    {
      id: "ATMOSPHERE",
      title: "WE DESIGN LIGHTS",
      description: "Directing the visual narrative through light.",
      link: "/lights",
      image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80",
      className: "md:col-span-1 md:row-span-1 aspect-square md:aspect-auto md:-mt-12"
    },
    {
      id: "ACOUSTICS",
      title: "WE ORCHESTRATE SOUND",
      description: "Sonic precision that moves the audience.",
      link: "/sound",
      image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80",
      className: "md:col-span-1 md:row-span-1 aspect-square md:aspect-auto md:mt-4"
    },
    {
      id: "ENGINEERING",
      title: "WE ENGINEER FX",
      description: "Technical magic that creates unforgettable moments.",
      link: "/contact",
      image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80",
      className: "md:col-span-3 md:row-span-1 aspect-[21/9] md:aspect-auto md:-mt-8"
    }
  ];

  return (
    <section id="about" className="relative bg-[#0D0D0D] overflow-hidden">
      
      {/* ── HERO IMAGE TOP ───────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 pt-4 md:px-6 md:pt-10">
        <div className="relative w-full h-[50vh] md:h-[70vh] overflow-hidden rounded-[2rem] md:rounded-[3rem] group">
          <div className="absolute inset-0 z-10 pointer-events-none rounded-[2rem] md:rounded-[3rem] border-[1.5px] border-white/5" />
          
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
          <div className="lg:col-span-12 space-y-16">
            <div className="max-w-4xl space-y-8">
              <motion.p
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="font-display text-2xl md:text-5xl text-white/90 leading-tight italic"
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
          </div>
        </div>
      </div>

      {/* ── OPTION 3: EDITORIAL ASYMMETRIC GRID ───────────────────────── */}
      <div className="mx-auto max-w-7xl px-6 pb-48">
        <div className="flex flex-col gap-3 mb-16 md:mb-24 text-center">
          <p className="font-body text-[10px] uppercase tracking-[0.6em] text-primary/60 font-bold">Production Suite</p>
          <h3 className="font-display text-4xl md:text-6xl font-bold text-white italic tracking-tighter uppercase">What we do.</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 md:auto-rows-[300px]">
          {services.map((service, i) => (
            <EditorialCard 
              key={service.title} 
              service={service} 
              index={i} 
              navigate={navigate} 
            />
          ))}
        </div>
      </div>

      {/* ── LEGACY TITLE ───────────────────────── */}
      <div className="mx-auto max-w-7xl px-6 py-40 md:py-64">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="text-center border-t border-white/5 pt-32"
        >
          <p className="font-body text-[10px] uppercase tracking-[1em] text-primary/40 mb-8 font-bold">The Final Word</p>
          <h3 className="font-display text-4xl md:text-8xl font-light italic text-white tracking-tighter">
            Legacy of <span className="text-primary font-bold not-italic">Excellence.</span>
          </h3>
        </motion.div>
      </div>

      {/* Decorative vertical lines */}
      <div className="absolute left-[10%] top-0 w-px h-full bg-white/[0.01] pointer-events-none" />
      <div className="absolute right-[10%] top-0 w-px h-full bg-white/[0.01] pointer-events-none" />
    </section>
  );
};

export default AboutSection;
