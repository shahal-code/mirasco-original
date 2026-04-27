import { motion } from "framer-motion";
import { Star, Target, Sparkles, Award, ArrowRight, Music, Zap, Layers, Wind, ChevronRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useContent } from "../hooks/useContent";

const AboutSection = () => {
  const { getContentValue } = useContent();
  const navigate = useNavigate();

  const headline = getContentValue('about_headline', 'Directing the Soul of Kerala\'s Events');
  const description = getContentValue('about_description', 'We don\'t just serve food; we choreograph a performance of heritage and modern luxury. From our base in Kozichena, Malappuram, to the grandest stages of the world, we redefine the cinematic event.');
  const paragraph = getContentValue('about_paragraph', 'For over a decade, Mirasco has been the silent architect behind the region\'s most prestigious gatherings. Rooted in the rich cultural heart of Malappuram, we bridge the gap between Kozichena\'s traditional hospitality and world-class cinematic production.');
  const image = getContentValue('about_image', '');

  const services = [
    {
      title: "WE DECORATE STAGES",
      id: "PRODUCTION",
      description: "Architectural grandeur that frames your story with high-end stage design and decor.",
      icon: <Layers size={24} />,
      link: "/stages",
    },
    {
      title: "WE DESIGN LIGHTS",
      id: "ATMOSPHERE",
      description: "Atmospheric illumination that directs the mood and narrative through light.",
      icon: <Zap size={24} />,
      link: "/lights",
    },
    {
      title: "WE ORCHESTRATE SOUND",
      id: "ACOUSTICS",
      description: "Immersive acoustics that resonate with deep emotion and sonic precision.",
      icon: <Music size={24} />,
      link: "/sound",
    },
    {
      title: "WE ENGINEER FX",
      id: "MOMENTS",
      description: "Special effects and technical magic that bring the magic to life in unforgettable moments.",
      icon: <Wind size={24} />,
      link: "/contact",
    }
  ];

  return (
    <section id="about" className="relative bg-[#0D0D0D] overflow-hidden">
      {/* Corner Accents with Gradients */}
      <div className="corner-accent top-10 left-10 opacity-40" />
      <div className="corner-accent corner-accent-tr top-10 right-10 opacity-40" />

      {/* ── HERO SECTION (STRUCTURE FROM REFERENCE, CONTENT RESTORED) ───────────────────────── */}
      <div className="mx-auto max-w-7xl px-6 pt-16 md:pt-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          
          {/* Left: Cinematic Image with Floating Tag (Displays First) */}
          <div className="lg:col-span-5 order-1">
            <div className="relative group">
              <div className="relative w-full h-[55vh] md:h-[65vh] overflow-hidden rounded-[2.5rem] bg-neutral-900 shadow-2xl">
                <motion.div
                  initial={{ scale: 1.1, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 2 }}
                  className="absolute inset-0"
                >
                  {image ? (
                    <img src={image} alt="Mirasco Narrative" className="w-full h-full object-cover grayscale-[10%] group-hover:grayscale-0 transition-all duration-1000" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-neutral-800">
                      <Sparkles className="text-white/10" size={60} strokeWidth={0.5} />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                </motion.div>

                {/* Floating Tag Card */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[85%]">
                  <div className="bg-[#D9C8B5] p-5 md:p-6 rounded-2xl shadow-2xl text-center">
                    <h4 className="font-display text-lg md:text-xl font-bold text-black tracking-tight leading-none uppercase italic">The Mirasco Narrative</h4>
                    <p className="font-body text-[8px] md:text-[10px] text-black/60 uppercase tracking-[0.3em] mt-2 font-black">Legacy of Excellence</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Headline & Narrative (Displays Second) */}
          <div className="lg:col-span-7 order-2 space-y-10 md:space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-6 md:space-y-8"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-px bg-primary/40" />
                <span className="font-body text-[10px] uppercase tracking-[0.6em] text-white/60 font-bold leading-none">The Narrative</span>
              </div>
              
              <h2 className="font-display text-5xl md:text-8xl font-light italic leading-[0.9] text-white tracking-tighter">
                {headline}
              </h2>

              <p className="font-display text-xl md:text-2xl text-white/80 leading-relaxed italic max-w-2xl border-l-2 border-primary/20 pl-6 py-2">
                "{description}"
              </p>
              
              <p className="font-body text-sm md:text-base text-white/40 leading-relaxed font-light max-w-xl">
                {paragraph}
              </p>

              <div className="pt-4">
                <Link 
                  to="/contact" 
                  className="inline-flex items-center px-10 py-4 bg-[#D9C8B5] text-black rounded-full font-body text-[10px] uppercase tracking-[0.4em] font-black group hover:scale-105 transition-all duration-300 shadow-xl shadow-[#D9C8B5]/10"
                >
                  EXPERIENCE THE SPECTACLE
                </Link>
              </div>
            </motion.div>

            {/* Services Grid (Restored Content) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-12 border-t border-white/5">
              {services.map((service, i) => (
                <div 
                  key={service.title} 
                  onClick={() => navigate(service.link)}
                  className="space-y-4 p-6 rounded-3xl bg-white/[0.02] border-gradient group hover:bg-white/[0.04] cursor-pointer transition-all duration-500"
                >
                  <div className="flex justify-between items-start">
                    <div className="text-primary group-hover:scale-110 transition-transform">
                      {service.icon}
                    </div>
                    <ChevronRight size={14} className="text-white/10 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-display text-lg font-bold text-white tracking-tight uppercase italic">{service.title}</h4>
                    <p className="font-body text-[11px] text-white/30 leading-relaxed font-light uppercase tracking-wide">
                      {service.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── FOOTER LEGACY ───────────────────────── */}
      <div className="mx-auto max-w-7xl px-6 py-32 md:py-48 border-t border-white/5 mt-20">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="text-center"
        >
          <div className="w-20 h-px bg-primary/20 mx-auto mb-8" />
          <h3 className="font-display text-3xl md:text-6xl font-light italic text-white tracking-tighter">
            Legacy of <span className="text-primary font-bold not-italic">Excellence.</span>
          </h3>
        </motion.div>
      </div>

    </section>
  );
};

export default AboutSection;
