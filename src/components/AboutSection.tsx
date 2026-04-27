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
      title: "STAGES",
      description: "Architectural grandeur that frames your story.",
      icon: <Layers size={24} />,
      color: "text-primary",
      link: "/stages"
    },
    {
      title: "SOUND",
      description: "Immersive acoustics that resonate with emotion.",
      icon: <Music size={24} />,
      color: "text-white/60",
      link: "/sound"
    },
    {
      title: "LIGHTS",
      description: "Atmospheric illumination that directs the mood.",
      icon: <Zap size={24} />,
      color: "text-primary",
      link: "/lights"
    },
    {
      title: "FX",
      description: "Special effects that bring the magic to life.",
      icon: <Wind size={24} />,
      color: "text-white/60",
      link: "/contact"
    }
  ];

  return (
    <section id="about" className="relative bg-[#0D0D0D] overflow-hidden">
      
      {/* ── HERO IMAGE TOP ───────────────────────── */}
      <div className="relative w-full px-6 pt-6 md:px-0 md:pt-0">
        <div className="relative w-full h-[60vh] md:h-[80vh] overflow-hidden rounded-3xl md:rounded-none border border-white/5 md:border-none shadow-[0_0_50px_rgba(0,0,0,0.5)]">
          {/* Modern Mobile Border Overlay */}
          <div className="absolute inset-0 z-10 pointer-events-none rounded-3xl md:rounded-none border-t border-l border-white/10" />
          
          <motion.div
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 2 }}
            className="absolute inset-0"
          >
            {image ? (
              <img src={image} alt="Mirasco Narrative" className="w-full h-full object-cover" />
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
              className="space-y-4"
            >
              <span className="font-body text-[10px] uppercase tracking-[0.8em] text-primary font-bold">The Mirasco Narrative</span>
              <h2 className="font-display text-4xl md:text-7xl font-light italic leading-tight text-white tracking-tighter">
                {headline}
              </h2>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-24 md:py-40 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 md:gap-24 items-start">
          
          {/* Narrative Content */}
          <div className="lg:col-span-7 space-y-12">
            <motion.p
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="font-body text-xl md:text-3xl text-white/80 leading-relaxed italic border-l-2 border-primary/30 pl-8 md:pl-12"
            >
              "{description}"
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="font-body text-base md:text-lg text-white/40 leading-relaxed font-light max-w-2xl"
            >
              {paragraph}
            </motion.p>

            <Link to="/contact" className="inline-flex items-center gap-4 text-primary font-body text-[10px] uppercase tracking-[0.4em] font-black group pt-4">
              THE HERITAGE <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>

          {/* Services Checklist / Grid */}
          <div className="lg:col-span-5">
            <div className="flex flex-col gap-2 mb-12">
              <h3 className="font-display text-2xl font-bold text-white italic uppercase tracking-tighter">WHAT WE DO</h3>
              <div className="w-12 h-px bg-primary/30" />
            </div>

            <div className="grid grid-cols-1 gap-6">
              {services.map((service, i) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => navigate(service.link)}
                  className="group relative bg-white/[0.02] border border-white/5 p-6 rounded-2xl hover:bg-white/[0.05] hover:border-primary/20 transition-all duration-500 cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-6">
                      <div className={`${service.color} opacity-40 group-hover:opacity-100 transition-opacity duration-500`}>
                        {service.icon}
                      </div>
                      <div className="flex flex-col">
                        <h4 className="font-display text-lg font-bold text-white tracking-widest">{service.title}</h4>
                        <p className="font-body text-[10px] text-white/30 uppercase tracking-widest font-light">{service.description}</p>
                      </div>
                    </div>
                    <ChevronRight size={16} className="text-white/20 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Decorative vertical lines */}
      <div className="absolute left-[10%] top-0 w-px h-full bg-white/[0.02] pointer-events-none" />
      <div className="absolute right-[10%] top-0 w-px h-full bg-white/[0.02] pointer-events-none" />
    </section>
  );
};

export default AboutSection;
