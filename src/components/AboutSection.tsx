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
      description: "Architectural grandeur that frames your story.",
      icon: <Layers size={28} />,
      color: "from-primary/40 to-primary",
      link: "/stages",
      className: "md:col-span-2 md:row-span-2"
    },
    {
      title: "WE DESIGN LIGHTS",
      description: "Atmospheric illumination that directs the mood.",
      icon: <Zap size={24} />,
      color: "from-primary/20 to-primary/60",
      link: "/lights",
      className: "md:col-span-1 md:row-span-1"
    },
    {
      title: "WE ORCHESTRATE SOUND",
      description: "Immersive acoustics that resonate with emotion.",
      icon: <Music size={24} />,
      color: "from-white/5 to-white/20",
      link: "/sound",
      className: "md:col-span-1 md:row-span-1"
    },
    {
      title: "WE ENGINEER FX",
      description: "Special effects that bring the magic to life.",
      icon: <Wind size={24} />,
      color: "from-primary/10 to-primary/30",
      link: "/contact",
      className: "md:col-span-2 md:row-span-1"
    }
  ];

  return (
    <section id="about" className="relative bg-[#0D0D0D] overflow-hidden">
      
      {/* ── HERO SECTION (SIDE-BY-SIDE ON DESKTOP) ───────────────────────── */}
      <div className="mx-auto max-w-7xl px-6 pt-10 md:pt-24 lg:pt-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-20 items-center">
          
          {/* Left: Cinematic Image with Premium Border */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="relative group">
              {/* Premium Border Design */}
              <div className="absolute -inset-1 bg-gradient-to-br from-primary/40 via-transparent to-primary/20 rounded-[2.5rem] md:rounded-[4rem] blur-sm opacity-50 group-hover:opacity-100 transition-opacity duration-1000" />
              <div className="absolute inset-0 z-20 pointer-events-none rounded-[2rem] md:rounded-[3.5rem] border border-primary/20" />
              
              <div className="relative w-full h-[50vh] md:h-[70vh] lg:h-[85vh] overflow-hidden rounded-[2rem] md:rounded-[3.5rem] bg-neutral-900 shadow-2xl">
                <motion.div
                  initial={{ scale: 1.1, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 2 }}
                  className="absolute inset-0"
                >
                  {image ? (
                    <img src={image} alt="Mirasco Narrative" className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-1000" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Sparkles className="text-white/10" size={80} strokeWidth={0.5} />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                </motion.div>
              </div>
            </div>
          </div>

          {/* Right: Narrative & Headline */}
          <div className="lg:col-span-5 order-1 lg:order-2 space-y-12 md:space-y-16">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="space-y-6 md:space-y-8"
            >
              <div className="flex items-center gap-4">
                <div className="w-8 h-px bg-primary/40" />
                <span className="font-body text-[10px] uppercase tracking-[1em] text-primary font-bold leading-none">The Narrative</span>
              </div>
              
              <h2 className="font-display text-4xl md:text-7xl lg:text-8xl font-light italic leading-none text-white tracking-tighter">
                {headline}
              </h2>

              <p className="font-display text-xl md:text-3xl text-white/90 leading-tight italic max-w-xl">
                "{description}"
              </p>
              
              <p className="font-body text-base md:text-lg text-white/40 leading-relaxed font-light max-w-xl">
                {paragraph}
              </p>

              <div className="pt-4">
                <Link to="/contact" className="inline-flex items-center gap-6 text-primary font-body text-[11px] uppercase tracking-[0.5em] font-black group">
                  EXPLORE HERITAGE <ArrowRight size={14} className="group-hover:translate-x-3 transition-transform" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-24 md:py-48 relative z-10">
        <div className="space-y-12 md:space-y-24">
          
          {/* Production Suite Section */}
          <div className="space-y-12">
            <div className="flex flex-col gap-3">
              <p className="font-body text-[10px] uppercase tracking-[0.6em] text-primary/60 font-bold">Production Suite</p>
              <h3 className="font-display text-3xl md:text-5xl font-bold text-white italic tracking-tighter uppercase">What we do.</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 md:auto-rows-[200px]">
              {services.map((service, i) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.8 }}
                  onClick={() => navigate(service.link)}
                  className={`group relative overflow-hidden rounded-3xl p-8 flex flex-col justify-between cursor-pointer border border-white/5 hover:border-primary/30 transition-all duration-700 bg-gradient-to-br ${service.className} ${i % 2 === 0 ? 'bg-white/[0.03]' : 'bg-white/[0.01]'}`}
                >
                  {/* Subtle Background Glow */}
                  <div className={`absolute -right-20 -top-20 w-40 h-40 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 blur-[80px] transition-opacity duration-1000`} />
                  
                  <div className="relative z-10 flex justify-between items-start">
                    <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/5 text-primary group-hover:scale-110 transition-transform duration-700">
                      {service.icon}
                    </div>
                    <ChevronRight size={20} className="text-white/10 group-hover:text-primary group-hover:translate-x-2 transition-all duration-500" />
                  </div>

                  <div className="relative z-10 space-y-2">
                    <h4 className="font-display text-xl md:text-2xl font-bold text-white tracking-tighter leading-none">{service.title}</h4>
                    <p className="font-body text-[10px] text-white/40 uppercase tracking-[0.2em] font-medium leading-relaxed max-w-[200px]">
                      {service.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* ── LEGACY TITLE ───────────────────────── */}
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
      </div>

      {/* Decorative vertical lines */}
      <div className="absolute left-[10%] top-0 w-px h-full bg-white/[0.01] pointer-events-none" />
      <div className="absolute right-[10%] top-0 w-px h-full bg-white/[0.01] pointer-events-none" />
    </section>
  );
};

export default AboutSection;
