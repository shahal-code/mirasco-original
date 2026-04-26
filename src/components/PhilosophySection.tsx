import { motion } from "framer-motion";
import { Star, Target, Sparkles, Award, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useContent } from "../hooks/useContent";

const PhilosophySection = () => {
  const { getContentValue } = useContent();

  const headline = getContentValue('about_headline', 'Directing the Extraordinary.');
  const description = getContentValue('about_description', 'In the world of Mirasco, every event is a narrative waiting to be told. We view hospitality as an art form and stage design as architecture.');
  const image = getContentValue('about_image', '');
  const sinceYear = getContentValue('about_since_year', '2014');
  const sinceText = getContentValue('about_since_text', 'KERALA\'S PREMIER CINEMATIC EVENT PRODUCTION HOUSE.');

  return (
    <section className="relative bg-[#0D0D0D] py-24 md:py-40 overflow-hidden text-[#F8F8F8] border-t border-white/5">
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
              className="font-display text-5xl md:text-8xl leading-[0.9] mb-12 text-white font-light italic tracking-tighter"
            >
              {headline}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="font-body text-xl text-white/40 leading-relaxed mb-16 max-w-lg italic"
            >
              "{description}"
            </motion.p>

            <div className="flex items-center gap-10">
              <Link to="/contact" className="px-10 py-5 bg-[#E8D5B5] text-black font-body text-[10px] uppercase tracking-[0.4em] font-black hover:bg-white transition-all">
                Commission Us
              </Link>
              <div className="flex flex-col">
                <span className="font-display text-4xl font-bold text-white italic leading-none">{sinceYear}</span>
                <span className="font-body text-[8px] uppercase tracking-widest text-[#E8D5B5] mt-1">{sinceText}</span>
              </div>
            </div>
          </div>

          {/* Right: Media Section */}
          <div className="relative group">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="aspect-[4/5] overflow-hidden rounded-2xl border border-white/5 relative bg-[#111]"
            >
              {image ? (
                <img
                  src={image}
                  alt="Mirasco Heritage"
                  className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-1000"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-12 text-center space-y-6 bg-white/5">
                  <div className="w-20 h-20 rounded-full border border-[#E8D5B5]/20 flex items-center justify-center">
                    <Target className="text-[#E8D5B5]/40" size={32} strokeWidth={1} />
                  </div>
                  <div>
                    <p className="font-body text-[10px] uppercase tracking-[0.5em] text-[#E8D5B5] font-black italic mb-2">Heritage Image Pending</p>
                    <p className="font-body text-xs text-white/20 leading-relaxed max-w-xs mx-auto">Please upload a hallmark brand image from the Admin Panel.</p>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PhilosophySection;
