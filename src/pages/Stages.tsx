import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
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

        {/* --- DYNAMIC CINEMATIC HERO --- */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          <motion.div
            initial={{ scale: 1.3, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 2.5, ease: [0.19, 1, 0.22, 1] }}
            className="absolute inset-0 z-0"
          >
            <img
              src={heroImage}
              alt="Mirasco Stage Hero"
              className="w-full h-full object-cover grayscale-[0.2]"
            />
          </motion.div>
          
          {/* RICH GRADIENTS OVERLAY */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/20 to-[#050505] z-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60 z-10" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)] z-10" />

          <div className="relative z-20 text-center px-6 max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
              className="space-y-8"
            >
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.5, delay: 0.8 }}
                className="flex items-center justify-center gap-4 mb-4 overflow-hidden mx-auto max-w-[200px]"
              >
                <div className="h-px w-full bg-primary/50" />
              </motion.div>
              
              <h1 className="font-display text-7xl md:text-[10rem] font-light italic leading-[0.85] tracking-tighter mix-blend-difference">
                {headline.split(' ').map((word, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1 + i * 0.2 }}
                    className={i === 1 ? "text-primary font-bold not-italic" : ""}
                  >
                    {word}{' '}
                  </motion.span>
                ))}
              </h1>
              
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.8 }}
                className="font-body text-white/60 text-sm md:text-lg max-w-xl mx-auto uppercase tracking-[0.5em] leading-relaxed font-bold italic"
              >
                {description}
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.2 }}
                className="pt-16"
              >
                <div className="w-px h-24 bg-gradient-to-b from-primary to-transparent mx-auto opacity-30" />
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* --- STAGE WORKS GALLERY --- */}
        <section className="py-32 md:py-56 bg-[#050505] relative">
          <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-black to-transparent" />
          
          <div className="mx-auto max-w-[1600px] px-6 relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-32 gap-12">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-4"
              >
                <span className="font-body text-[10px] uppercase tracking-[0.6em] text-primary font-black block italic">Portfolio</span>
                <h2 className="font-display text-5xl md:text-8xl font-light italic tracking-tighter">Client <span className="font-bold not-italic">Works.</span></h2>
              </motion.div>
              <p className="font-body text-white/30 text-[10px] max-w-[200px] leading-relaxed font-black uppercase tracking-[0.3em]">
                Authentic structural designs from our most prestigious celebrations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-4">
              {gallery.length > 0 ? (
                gallery.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, delay: (i % 3) * 0.2 }}
                    className="group relative aspect-[4/5] overflow-hidden"
                  >
                    <img 
                      src={item.url} 
                      alt={item.title} 
                      className="w-full h-full object-cover transition-all duration-1000 scale-[1.01] group-hover:scale-110 group-hover:rotate-1" 
                    />
                    
                    {/* RICH HOVER GRADIENTS */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-700" />
                    <div className="absolute inset-0 border border-white/5 group-hover:border-primary/20 transition-all duration-700 m-4" />
                    
                    <div className="absolute bottom-0 left-0 p-12 w-full translate-y-4 group-hover:translate-y-0 transition-all duration-700">
                      <p className="font-body text-[10px] text-primary mb-2 uppercase tracking-[0.4em] font-black opacity-0 group-hover:opacity-100 transition-all delay-100">Featured Work</p>
                      <h3 className="font-display text-3xl font-bold italic tracking-tight text-white">{item.title}</h3>
                    </div>

                    <div className="absolute top-10 right-10 w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all scale-75 group-hover:scale-100 duration-500 border border-white/10">
                      <ArrowUpRight size={20} />
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="col-span-full py-40 text-center border border-white/5 rounded-3xl bg-white/5">
                  <p className="font-body text-[10px] uppercase tracking-widest text-white/20">Please upload your works from the Admin Panel</p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* --- FINAL CALL --- */}
        <section className="py-40 md:py-64 text-center relative overflow-hidden">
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
