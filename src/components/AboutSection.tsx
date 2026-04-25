import { motion } from "framer-motion";
import { Film, Trophy, Sparkles, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const AboutSection = () => {
  const features = [
    {
      icon: <Film className="w-6 h-6" />,
      title: "Directorial Vision",
      desc: "We treat every event like a cinematic production, focusing on lighting, sound, and narrative flow."
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "Artisan Hospitality",
      desc: "Our catering is a performance of flavors, rooted in Kerala's heritage and elevated for the modern palate."
    },
    {
      icon: <Trophy className="w-6 h-6" />,
      title: "Elite Production",
      desc: "From architectural stage design to immersive sound systems, we build the worlds where memories happen."
    }
  ];

  return (
    <section id="about" className="relative bg-[#0D0D0D] py-24 md:py-40 overflow-hidden border-t border-white/5">
      
      <div className="mx-auto max-w-7xl px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start mb-32">
          
          {/* Content Left */}
          <div className="flex flex-col pt-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="font-body text-[10px] uppercase tracking-[0.6em] text-[#E8D5B5] mb-8 block font-black">The Mirasco Narrative</span>
              <h2 className="font-display text-5xl md:text-8xl font-light italic leading-[0.95] text-white mb-12 tracking-tighter">
                Directing the <br /> 
                <span className="text-[#E8D5B5] not-italic font-bold">Extraordinary.</span>
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="font-body text-xl md:text-2xl text-white/60 leading-relaxed italic mb-16 border-l border-[#E8D5B5]/30 pl-8"
            >
              "Born from a vision to elevate events into masterpieces, Mirasco is where cinematic design meets elite hospitality."
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="space-y-8"
            >
              <p className="font-body text-base md:text-lg text-white/40 max-w-xl leading-relaxed font-light">
                For over a decade, we have been the silent architects behind the region's most prestigious gatherings. Our journey is defined by a relentless pursuit of cinematic perfection.
              </p>
              
              <Link to="/contact" className="inline-flex items-center gap-4 text-[#E8D5B5] font-body text-[10px] uppercase tracking-[0.4em] font-black group pt-4">
                The Heritage <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
              </Link>
            </motion.div>
          </div>

          {/* Cinematic Gallery Right */}
          <div className="relative">
             <motion.div
               initial={{ opacity: 0, scale: 1.1 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ duration: 2 }}
               className="relative aspect-[4/5] overflow-hidden rounded-sm grayscale-[0.5] hover:grayscale-0 transition-all duration-1000"
             >
                <img 
                  src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2070" 
                  alt="Mirasco Production" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-transparent opacity-60" />
             </motion.div>
             
             {/* Floating Info Card */}
             <motion.div
               initial={{ opacity: 0, x: 50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 1 }}
               className="absolute -bottom-10 -left-10 bg-[#1A1A1A] p-8 border border-white/5 shadow-2xl max-w-[280px]"
             >
                <p className="font-display text-4xl font-bold text-[#E8D5B5] mb-2">Since 2014</p>
                <p className="font-body text-[10px] uppercase tracking-[0.3em] text-white/40 font-bold leading-tight">
                  Kerala's premier cinematic event production house.
                </p>
             </motion.div>
          </div>
        </div>

        {/* Cinematic Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-40">
           {features.map((item, i) => (
             <motion.div
               key={i}
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.2 }}
               className="group p-8 border-l border-white/5 hover:border-[#E8D5B5]/30 transition-all"
             >
                <div className="text-[#E8D5B5] mb-8 opacity-40 group-hover:opacity-100 transition-opacity">
                  {item.icon}
                </div>
                <h3 className="font-display text-2xl font-bold text-white mb-4 italic uppercase tracking-tighter">
                  {item.title}
                </h3>
                <p className="font-body text-sm text-white/40 leading-relaxed font-light">
                  {item.desc}
                </p>
             </motion.div>
           ))}
        </div>
      </div>

      {/* Decorative vertical lines */}
      <div className="absolute left-[10%] top-0 w-px h-full bg-white/[0.03] pointer-events-none" />
      <div className="absolute left-[20%] top-0 w-px h-full bg-white/[0.03] pointer-events-none" />
    </section>
  );
};

export default AboutSection;
