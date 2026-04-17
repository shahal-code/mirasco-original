import { motion } from "framer-motion";
import { Instagram, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import api from "../lib/api";

interface ReelData {
  _id: string;
  title: string;
  videoUrl: string;
}

const SocialFeed = () => {
  const [reels, setReels] = useState<ReelData[]>([]);
  const [loading, setLoading] = useState(true);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchReels = async () => {
      try {
        const response = await api.get('/reels');
        setReels(response.data);
      } catch (error) {
        console.error("Failed to load reels:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchReels();
  }, []);

  // Instagram Embed Script Management
  useEffect(() => {
    if (reels.length > 0) {
      // Remove any existing script to ensure a fresh reload
      const existingScript = document.getElementById('instagram-embed-script');
      if (existingScript) existingScript.remove();

      const script = document.createElement('script');
      script.id = 'instagram-embed-script';
      script.src = "https://www.instagram.com/embed.js";
      script.async = true;
      document.body.appendChild(script);

      // Trigger re-process if the script is already loaded
      if ((window as any).instgrm) {
        (window as any).instgrm.Embeds.process();
      }
    }
  }, [reels]);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const { scrollLeft, clientWidth } = scrollContainerRef.current;
      const scrollAmount = clientWidth * 0.8;
      const scrollTo = direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount;
      scrollContainerRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section id="social" className="relative bg-[#FAFAFA] py-24 md:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 relative z-10">
        <div className="mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-4 mb-4"
          >
            <div className="h-[1px] w-12 bg-[#800020]/30" />
            <p className="font-body text-[10px] uppercase tracking-[0.4em] text-[#800020]">Social Stories</p>
            <div className="h-[1px] w-12 bg-[#800020]/30" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 1 }}
            viewport={{ once: true }}
            className="font-display text-4xl md:text-7xl leading-none mb-8 text-[#5C4033]"
          >
            <span className="italic font-light">REELS</span> <span className="font-light italic">&</span> <span className="font-bold text-[#D4AF37]">HIGHLIGHTS</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            viewport={{ once: true }}
            className="font-body text-[#5C4033]/70 text-sm md:text-base max-w-2xl mx-auto leading-relaxed italic"
          >
            Step inside the world of Mirasco through our latest cinematic highlights on Instagram.
          </motion.p>
        </div>

        {/* Scroll Controls */}
        <div className="flex justify-end gap-4 mb-8">
          <button 
            onClick={() => scroll('left')}
            className="p-3 rounded-full border border-[#D4AF37]/20 hover:border-[#D4AF37] text-[#D4AF37] transition-all bg-white/50 backdrop-blur-md"
          >
            <ChevronLeft size={24} />
          </button>
          <button 
            onClick={() => scroll('right')}
            className="p-3 rounded-full border border-[#D4AF37]/20 hover:border-[#D4AF37] text-[#D4AF37] transition-all bg-white/50 backdrop-blur-md"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Reels Horizontal Scroll (Fiesta Style) */}
        <div 
          ref={scrollContainerRef}
          className="flex gap-8 md:gap-12 overflow-x-auto pb-12 snap-x snap-mandatory no-scrollbar scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {loading ? (
             [1,2,3,4].map(i => (
              <div key={i} className="flex-none w-[320px] h-[550px] bg-gray-100 animate-pulse rounded-lg" />
             ))
          ) : reels.map((reel, index) => (
            <motion.div
              key={reel._id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              viewport={{ once: true }}
              className="flex-none w-[300px] md:w-[350px] flex flex-col items-center snap-center"
            >
              <div className="w-full bg-white rounded-lg shadow-sm overflow-hidden min-h-[500px]">
                <blockquote 
                  className="instagram-media" 
                  data-instgrm-permalink={reel.videoUrl} 
                  data-instgrm-version="14"
                  style={{ background:'#FFF', border:'0', margin: '0', padding:'0', width:'100%'}}
                >
                </blockquote>
              </div>

              <div className="mt-8 text-center space-y-3">
                <h3 className="text-[#5C4033] font-display text-lg uppercase tracking-widest font-bold">
                  {reel.title || "Cinematic Magic"}
                </h3>
                <a 
                  href={reel.videoUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#D4AF37] font-body text-[10px] uppercase tracking-[0.3em] font-bold hover:text-[#B8860B] transition-colors group"
                >
                  Watch on Instagram <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 text-center">
          <motion.a
            href="https://www.instagram.com/mirasco_events"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            className="inline-flex items-center gap-4 bg-[#D4AF37] text-white px-10 py-5 rounded-full font-body text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-[#B8860B] transition-all shadow-xl"
          >
            <Instagram size={20} />
            Follow on Instagram
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default SocialFeed;
