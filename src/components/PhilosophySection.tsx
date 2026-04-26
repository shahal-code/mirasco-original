import { motion } from "framer-motion";
import { Star, Target, Sparkles, Award, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import clientLogo from "../assets/mirasco-logo-transparent.png";
import { useContent } from "../hooks/useContent";

const PhilosophySection = () => {
  const { getContentValue } = useContent();

  const headline = getContentValue('about_headline', 'Directing the Extraordinary.');
  const description = getContentValue('about_description', 'In the world of Mirasco, every event is a narrative waiting to be told. We view hospitality as an art form and stage design as architecture.');
  const paragraph = getContentValue('about_paragraph', 'For over a decade, we have been the silent architects behind the region\'s most prestigious gatherings. Our journey is defined by a relentless pursuit of cinematic perfection.');
  const image = getContentValue('about_image', 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=2074');
  const sinceYear = getContentValue('about_since_year', '2014');
  const sinceText = getContentValue('about_since_text', 'KERALA\'S PREMIER CINEMATIC EVENT PRODUCTION HOUSE.');
  const features = getContentValue('about_features', [
    { title: 'DIRECTORIAL VISION', description: 'We treat every event like a cinematic production, focusing on lighting, sound, and narrative flow.', icon: 'vision' },
    { title: 'ARTISAN HOSPITALITY', description: 'Our catering is a performance of flavors, rooted in Kerala\'s heritage and elevated for the modern palate.', icon: 'hospitality' },
    { title: 'ELITE PRODUCTION', description: 'From architectural stage design to immersive sound systems, we build the worlds where memories happen.', icon: 'production' }
  ]);

  const getIcon = (type: string) => {
    switch(type) {
      case 'vision': return <Target size={18} />;
      case 'hospitality': return <Sparkles size={18} />;
      case 'production': return <Award size={18} />;
      default: return <Star size={18} />;
    }
  };

  return (
    <section className="relative bg-[#0D0D0D] py-24 md:py-40 overflow-hidden text-[#F8F8F8]">
      {/* Cinematic watermarks */}
      <div className="absolute top-20 right-0 w-1/2 h-full opacity-[0.02] pointer-events-none select-none">
        <p className="font-display text-[20vw] font-black leading-none uppercase">Legend</p>
      </div>
      
      <div className="mx-auto max-w-7xl px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Left: Content */}
          <div className="flex flex-col">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 mb-8"
            >
              <Star className="text-[#E8D5B5]" size={14} />
              <p className="font-body text-[10px] uppercase tracking-[0.5em] text-[#E8D5B5] font-bold">
                The Mirasco Ethos
              </p>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="font-display text-5xl md:text-8xl leading-[0.9] mb-12 text-white font-light italic"
            >
              {headline}
            </motion.h2>
            
            <div className="space-y-8 mb-16 max-w-xl">
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="font-body text-base md:text-lg leading-relaxed text-white/60 italic"
              >
                "{description}"
              </motion.p>
              
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="font-body text-sm text-white/40 leading-relaxed"
              >
                {paragraph}
              </motion.p>
            </div>
            
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 group cursor-pointer"
            >
               <span className="font-body text-[10px] uppercase tracking-[0.4em] text-white/60 group-hover:text-[#E8D5B5] transition-colors">The Heritage</span>
               <ArrowRight size={14} className="text-[#E8D5B5] transition-transform group-hover:translate-x-2" />
            </motion.div>
          </div>
          
          {/* Right: The "Director's Frame" */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="relative z-10 p-2 bg-[#1A1A1A] border border-white/5 shadow-2xl rounded-sm">
              <div className="relative aspect-[4/5] overflow-hidden">
                <img 
                  src={image} 
                  alt="Mirasco Heritage" 
                  className="w-full h-full object-cover opacity-80 hover:scale-105 transition-transform duration-[2s]"
                />
                
                {/* Overlay simulating a camera viewfinder */}
                <div className="absolute inset-0 border-[20px] border-[#0D0D0D] pointer-events-none" />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-12">
                    {/* Floating year box */}
                    <div className="absolute bottom-10 left-10 text-left p-6 border border-[#E8D5B5]/20 backdrop-blur-md bg-[#0D0D0D]/60 max-w-[200px]">
                        <h3 className="font-display text-4xl font-bold text-[#E8D5B5] mb-2">Since {sinceYear}</h3>
                        <p className="font-body text-[8px] uppercase tracking-widest text-white/60 leading-relaxed">{sinceText}</p>
                    </div>

                    <div className="mb-8 p-6 border border-[#E8D5B5]/20 backdrop-blur-md bg-[#0D0D0D]/40">
                      <img src={clientLogo} alt="Mirasco" className="h-10 w-auto object-contain mb-4" />
                      <span className="text-[10px] uppercase tracking-[0.5em] text-[#E8D5B5] font-bold">Catering & Production</span>
                    </div>
                    
                    <motion.div whileHover={{ scale: 1.05 }} className="mt-4">
                      <Link to="/book" className="bg-[#E8D5B5] text-[#0D0D0D] px-10 py-4 rounded-sm font-body text-[10px] uppercase tracking-[0.2em] font-black shadow-2xl">
                        Inquire Now
                      </Link>
                    </motion.div>
                </div>
              </div>
            </div>
            
            {/* Artistic accents */}
            <div className="absolute -top-10 -left-10 w-40 h-40 border-t border-l border-[#E8D5B5]/20 -z-10" />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 border-b border-r border-[#E8D5B5]/20 -z-10" />
          </motion.div>
        </div>

        {/* Feature Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-32 pt-24 border-t border-white/5">
          {features.map((feature: any, i: number) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="space-y-6 group"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white/5 rounded-sm text-[#E8D5B5] transition-colors group-hover:bg-[#E8D5B5] group-hover:text-black">
                  {getIcon(feature.icon)}
                </div>
                <div className="h-px flex-1 bg-white/5" />
              </div>
              <h4 className="font-display text-2xl font-bold italic text-white group-hover:text-[#E8D5B5] transition-colors">
                {feature.title}
              </h4>
              <p className="font-body text-sm text-white/40 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
  );
};

export default PhilosophySection;
