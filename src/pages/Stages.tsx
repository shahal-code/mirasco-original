import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import MainLayout from "@/layouts/MainLayout";
import { ArrowUpRight, Loader2 } from "lucide-react";
import api from "@/lib/api";

const Stages = () => {
  const [loading, setLoading] = useState(true);
  const [headline, setHeadline] = useState('Stage Architecture');
  const [description, setDescription] = useState('Directing the space between fantasy and reality.');
  const [heroImage, setHeroImage] = useState('https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069');
  const [gallery, setGallery] = useState<{ url: string; title: string }[]>([]);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const { data } = await api.get('/content');
        data.forEach((item: any) => {
          if (item.key === 'stages_headline') setHeadline(item.value);
          if (item.key === 'stages_description') setDescription(item.value);
          if (item.key === 'stages_hero_image') setHeroImage(item.value);
          if (item.key === 'stages_gallery') {
            try {
              setGallery(JSON.parse(item.value));
            } catch {
              setGallery([]);
            }
          }
        });
      } catch (err) {
        console.error('Failed to load stages content');
      } finally {
        setLoading(false);
      }
    };
    fetchContent();
  }, []);

  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-black">
        <Loader2 className="animate-spin text-primary" size={40} />
      </div>
    );
  }

  return (
    <MainLayout>
      <div className="bg-[#050505] text-white min-h-screen overflow-hidden selection:bg-primary/20 selection:text-primary">

        {/* --- ARTISTIC COMPACT HERO --- */}
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden border-b border-white/5 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.05)_0%,transparent_70%)]">
          <div className="mx-auto max-w-7xl px-6 relative z-20">
            <div className="flex flex-col items-center text-center">
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="space-y-6 mb-16"
              >
                <div className="flex items-center justify-center gap-3">
                  <div className="h-px w-6 bg-primary/40" />
                  <p className="font-body text-[10px] uppercase tracking-[0.6em] text-primary font-black">Architecture</p>
                  <div className="h-px w-6 bg-primary/40" />
                </div>
                <h1 className="font-display text-6xl md:text-8xl font-light italic leading-none tracking-tighter">
                  {headline.split(' ').map((word, i) => (
                    <span key={i} className={i === 1 ? "text-primary font-bold not-italic block md:inline" : ""}>
                      {word}{' '}
                    </span>
                  ))}
                </h1>
                <p className="font-body text-white/40 text-[10px] md:text-xs max-w-lg mx-auto uppercase tracking-[0.4em] leading-relaxed font-bold italic">
                  {description}
                </p>
              </motion.div>

              {/* COMPACT FLOATING MEDIA FRAME */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 1.5, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-full max-w-4xl aspect-video md:aspect-[21/9] rounded-2xl overflow-hidden shadow-[0_30px_100px_rgba(0,0,0,0.8)] border border-white/10 group"
              >
                <img
                  src={heroImage}
                  alt="Mirasco Stage Hero"
                  className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100"
                />
                {/* IN-FRAME GRADIENTS */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/20" />
                
                {/* ANIMATED DECOR */}
                <div className="absolute top-8 right-8 w-12 h-12 border-t border-r border-primary/40" />
                <div className="absolute bottom-8 left-8 w-12 h-12 border-b border-l border-primary/40" />
              </motion.div>

            </div>
          </div>
          
          {/* BACKGROUND AMBIANCE */}
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
            <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/5 blur-[120px] rounded-full" />
            <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-primary/5 blur-[100px] rounded-full" />
          </div>
        </section>

        {/* --- STAGE WORKS GALLERY --- */}
        <section className="py-32 md:py-56 relative">
          <div className="mx-auto max-w-[1600px] px-6 relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-32 gap-12">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-4"
              >
                <span className="font-body text-[10px] uppercase tracking-[0.6em] text-primary font-black block italic font-bold">Portfolio</span>
                <h2 className="font-display text-5xl md:text-8xl font-light italic tracking-tighter">Client <span className="font-bold not-italic">Works.</span></h2>
              </motion.div>
              <p className="font-body text-white/30 text-[10px] max-w-[200px] leading-relaxed font-black uppercase tracking-[0.3em]">
                Authentic structural designs from our most prestigious celebrations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {gallery.length > 0 ? (
                gallery.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: (i % 3) * 0.2 }}
                    className="group relative aspect-[4/5] overflow-hidden rounded-xl border border-white/5 bg-white/5"
                  >
                    <img 
                      src={item.url} 
                      alt={item.title} 
                      className="w-full h-full object-cover transition-all duration-1000 scale-[1.01] group-hover:scale-110" 
                    />
                    
                    {/* RICH HOVER GRADIENTS */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-700" />
                    
                    <div className="absolute bottom-0 left-0 p-10 w-full translate-y-4 group-hover:translate-y-0 transition-all duration-700">
                      <p className="font-body text-[10px] text-primary mb-2 uppercase tracking-[0.4em] font-black opacity-0 group-hover:opacity-100 transition-all delay-100 italic">Featured Architecture</p>
                      <h3 className="font-display text-3xl font-bold italic tracking-tight text-white">{item.title}</h3>
                    </div>

                    <div className="absolute top-10 right-10 w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all scale-75 group-hover:scale-100 duration-500 border border-white/10">
                      <ArrowUpRight size={20} />
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="col-span-full py-40 text-center border border-white/5 rounded-3xl bg-white/5">
                  <p className="font-body text-[10px] uppercase tracking-widest text-white/20">Upload your work gallery in the admin panel</p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* --- FINAL CALL --- */}
        <section className="py-40 md:py-64 text-center relative overflow-hidden bg-white/5 border-t border-white/5">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.05)_0%,transparent_70%)] pointer-events-none" />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative z-10 space-y-16 px-6"
          >
            <h2 className="font-display text-5xl md:text-[8rem] font-light italic leading-none tracking-tighter">
              Start Your <br />
              <span className="text-primary font-bold not-italic">Legacy.</span>
            </h2>
            <a
              href="/contact"
              className="inline-flex items-center gap-8 bg-primary text-black hover:bg-white transition-all px-20 py-8 rounded-full font-body text-[10px] uppercase tracking-[0.5em] font-black shadow-4xl active:scale-95 group"
            >
              Consult with Architects 
              <ArrowUpRight size={20} className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
            </a>
          </motion.div>
        </section>

      </div>
    </MainLayout>
  );
};

export default Stages;
