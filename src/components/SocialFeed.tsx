import { motion } from "framer-motion";
import { Instagram, ArrowRight, ChevronLeft, ChevronRight, PlayCircle } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import api from "../lib/api";

interface ReelData {
  _id: string;
  title: string;
  videoUrl: string;
  thumbnail?: string;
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

  useEffect(() => {
    if (reels.length > 0) {
      const existingScript = document.getElementById('instagram-embed-script');
      if (existingScript) existingScript.remove();
      const script = document.createElement('script');
      script.id = 'instagram-embed-script';
      script.src = "https://www.instagram.com/embed.js";
      script.async = true;
      document.body.appendChild(script);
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
    <section id="social" className="relative bg-[#0D0D0D] py-24 md:py-40 overflow-hidden border-t border-white/5">

      {/* Narrative Watermark */}
      <div className="absolute top-1/2 left-0 w-full opacity-[0.02] pointer-events-none select-none z-0">
        <p className="font-display text-[25vw] font-black text-center uppercase tracking-tighter">Cinema</p>
      </div>

      <div className="mx-auto max-w-7xl px-6 relative z-10">
        <div className="mb-24 flex flex-col md:flex-row items-end justify-between gap-8">
          <div className="max-w-2xl">
            <motion.div className="flex items-center gap-4 mb-6">
              <PlayCircle className="text-[#E8D5B5]" size={16} />
              <p className="font-body text-[10px] uppercase tracking-[0.5em] text-[#E8D5B5] font-bold">Behind the Lens</p>
            </motion.div>

            <motion.h2 className="font-display text-5xl md:text-8xl leading-[0.9] text-white font-light italic">
              CINEMATIC <br />
              <span className="text-[#E8D5B5] not-italic font-bold tracking-tighter uppercase">Highlights</span>
            </motion.h2>
          </div>

          {/* Scroll Controls */}
          <div className="flex gap-4">
            <button
              onClick={() => scroll('left')}
              className="p-4 rounded-full border border-white/10 hover:border-[#E8D5B5] text-white transition-all bg-white/5 backdrop-blur-xl"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-4 rounded-full border border-white/10 hover:border-[#E8D5B5] text-white transition-all bg-white/5 backdrop-blur-xl"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        {/* Reels Horizontal Scroll */}
        <div
          ref={scrollContainerRef}
          className="flex gap-8 md:gap-16 overflow-x-auto pb-12 snap-x snap-mandatory no-scrollbar scroll-smooth"
        >
          {loading ? (
            [1, 2, 3].map(i => (
              <div key={i} className="flex-none w-[320px] h-[550px] bg-white/5 animate-pulse rounded-sm" />
            ))
          ) : reels.map((reel) => (
            <motion.div
              key={reel._id}
              className="flex-none w-[300px] md:w-[380px] flex flex-col items-center snap-center"
            >
              <div className="w-full bg-[#1A1A1A] rounded-sm shadow-2xl overflow-hidden min-h-[500px] border border-white/5 relative group">
                {reel.thumbnail ? (
                  <img
                    src={reel.thumbnail}
                    alt={reel.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                ) : (
                  <blockquote
                    className="instagram-media"
                    data-instgrm-permalink={reel.videoUrl}
                    data-instgrm-version="14"
                    style={{ background: 'transparent', border: '0', margin: '0', padding: '0', width: '100%' }}
                  >
                  </blockquote>
                )}
              </div>

              <div className="mt-10 text-center space-y-4">
                <h3 className="text-white font-display text-xl uppercase tracking-widest font-bold italic">
                  {reel.title || "The Masterpiece"}
                </h3>
                <a
                  href={reel.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-[#E8D5B5] font-body text-[10px] uppercase tracking-[0.4em] font-black group transition-all"
                >
                  View Scene <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-32 text-center">
          <motion.a
            href="https://www.instagram.com/mirasco_events"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            className="inline-flex items-center gap-6 bg-[#E8D5B5] text-[#0D0D0D] px-12 py-6 rounded-sm font-body text-[10px] uppercase tracking-[0.4em] font-black shadow-[0_20px_50px_rgba(0,0,0,0.4)]"
          >
            <Instagram size={24} />
            Mirasco Studio
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default SocialFeed;
