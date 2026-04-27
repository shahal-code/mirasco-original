import { motion, useScroll, useTransform } from "framer-motion";
import { Star, Target, Sparkles, Award, ArrowRight, Music, Zap, Layers, Wind, ChevronRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useRef } from "react";
import { useContent } from "../hooks/useContent";

const ParallaxStrip = ({ service, index, navigate }: any) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  return (
    <div 
      ref={ref}
      onClick={() => navigate(service.link)}
      className="relative w-full h-[40vh] md:h-[60vh] overflow-hidden cursor-pointer group border-b border-white/5 last:border-none"
    >
      {/* Background Image with Parallax */}
      <motion.div style={{ y }} className="absolute inset-0 w-full h-[140%] -top-[20%]">
        <img 
          src={service.image} 
          alt={service.title} 
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
        />
        <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-colors duration-700" />
      </motion.div>

      {/* Content Overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-4"
        >
          <span className="font-body text-[10px] md:text-xs uppercase tracking-[0.8em] text-primary/80 font-black">
            0{index + 1} // {service.id}
          </span>
          <h3 className="font-display text-4xl md:text-8xl font-black italic text-white tracking-tighter uppercase leading-none group-hover:scale-105 transition-transform duration-700">
            {service.title}
          </h3>
          <p className="font-body text-[10px] md:text-xs text-white/40 uppercase tracking-[0.4em] font-medium max-w-md mx-auto opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
            {service.description}
          </p>
        </motion.div>
      </div>

      {/* Bottom Corner Reveal */}
      <div className="absolute bottom-10 right-10 z-20 hidden md:flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0">
        <span className="font-body text-[9px] uppercase tracking-[0.4em] text-primary font-black italic">View Production</span>
        <div className="w-12 h-px bg-primary" />
      </div>
    </div>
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
      id: "PRODUCTION",
      title: "WE DECORATE STAGES",
      description: "Architectural grandeur that frames your story.",
      link: "/stages",
      image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80"
    },
    {
      id: "ATMOSPHERE",
      title: "WE DESIGN LIGHTS",
      description: "Atmospheric illumination that directs the mood.",
      link: "/lights",
      image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80"
    },
    {
      id: "ACOUSTICS",
      title: "WE ORCHESTRATE SOUND",
      description: "Immersive acoustics that resonate with emotion.",
      link: "/sound",
      image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80"
    },
    {
      id: "MOMENTS",
      title: "WE ENGINEER FX",
      description: "Special effects that bring the magic to life.",
      link: "/contact",
      image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80"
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

      {/* ── OPTION 2: PARALLAX IMAGE STRIPS ───────────────────────── */}
      <div className="relative w-full flex flex-col">
        {services.map((service, i) => (
          <ParallaxStrip 
            key={service.title} 
            service={service} 
            index={i} 
            navigate={navigate} 
          />
        ))}
      </div>

      {/* ── BIG LEGACY TITLE ───────────────────────── */}
      <div className="mx-auto max-w-7xl px-6 py-40 md:py-64">
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          className="text-center border-t border-white/5 pt-32"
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

export default AboutSection;
