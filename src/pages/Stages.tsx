import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import MainLayout from "@/layouts/MainLayout";
import { ArrowUpRight, Loader2, ChevronDown } from "lucide-react";
import { useContent } from "@/hooks/useContent";
import { stageMaterials } from "@/data/stageMaterials";

const Stages = () => {
  const { content, loading, getContentValue } = useContent();

  const headline = getContentValue('stages_headline', 'Cinematic Stages');
  const description = getContentValue('stages_description', 'Architectural Grandeur');
  const heroImage = getContentValue('stages_hero_image', '');

  const materialsHeadline = getContentValue('stages_materials_headline', 'The Fabric of Grandeur.');
  const materialsSubheadline = getContentValue('stages_materials_subheadline', 'Material Excellence');
  const materialsDescription = getContentValue('stages_materials_description', 'We believe that the soul of a stage lies in its texture. Our curated collection of premium fabrics is sourced globally to ensure every drape reflects the cinematic vision of your event.');
  const materialsMainImage = getContentValue('stages_materials_main_image', '');

  // Parse gallery
  const galleryItem = content.find(i => i.key === 'stages_gallery');
  let gallery: { url: string; title: string }[] = [];
  if (galleryItem) {
    try {
      gallery = typeof galleryItem.value === 'string'
        ? JSON.parse(galleryItem.value)
        : galleryItem.value;
    } catch { gallery = []; }
  }

  // Parse materials
  const materialsItem = content.find(i => i.key === 'stages_materials');
  let displayMaterials = stageMaterials;
  if (materialsItem) {
    try {
      displayMaterials = typeof materialsItem.value === 'string'
        ? JSON.parse(materialsItem.value)
        : materialsItem.value;
    } catch { displayMaterials = stageMaterials; }
  }

  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-black">
        <Loader2 className="animate-spin text-primary" size={40} />
      </div>
    );
  }

  return (
    <MainLayout>
      <div className="bg-black text-white min-h-screen overflow-hidden selection:bg-primary/20 selection:text-primary">

        {/* ── HERO: Fullscreen Editorial ───────────────────── */}
        <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
          {/* Background Image with Parallax-ish feel */}
          <motion.div 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="absolute inset-0 z-0"
          >
            {heroImage ? (
              <img src={heroImage} alt="Hero" className="w-full h-full object-cover opacity-60" />
            ) : (
              <div className="w-full h-full bg-neutral-900" />
            )}
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black" />
          </motion.div>

          {/* Diagonal Text Overlay */}
          <div className="relative z-10 w-full max-w-[1400px] px-6 text-center">
            <motion.div
              initial={{ opacity: 0, rotate: -5, y: 100 }}
              animate={{ opacity: 1, rotate: -2, y: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="inline-block"
            >
              <h1 className="font-display text-[clamp(4rem,15vw,12rem)] leading-[0.8] tracking-tighter italic text-white mix-blend-difference">
                {headline.split(' ')[0]} <br />
                <span className="text-primary not-italic font-black block ml-[10%]">
                   {headline.split(' ')[1] || 'Stages'}
                </span>
              </h1>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="mt-12 flex flex-col items-center gap-6"
            >
              <p className="font-body text-[10px] uppercase tracking-[0.8em] text-white/60 font-bold max-w-md mx-auto leading-relaxed">
                {description}
              </p>
              <Link
                to="/book"
                className="group relative flex items-center justify-center w-20 h-20 rounded-full border border-white/20 hover:border-primary transition-all duration-500 overflow-hidden"
              >
                <div className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                <ArrowUpRight className="relative z-10 text-white group-hover:text-black transition-colors duration-500" size={24} />
              </Link>
            </motion.div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30"
          >
            <span className="font-body text-[8px] uppercase tracking-[0.4em]">Explore</span>
            <ChevronDown size={14} />
          </motion.div>
        </section>

        {/* ── MATERIALS: Typographic / Blurred ─────────────── */}
        <section className="relative py-40 md:py-60 overflow-hidden">
          {/* Background Blurred Image */}
          <div className="absolute inset-0 z-0">
             {materialsMainImage ? (
                <img src={materialsMainImage} className="w-full h-full object-cover blur-3xl opacity-20 scale-110" alt="Material background" />
             ) : (
                <div className="w-full h-full bg-primary/5" />
             )}
             <div className="absolute inset-0 bg-black/40" />
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-6">
             <div className="flex flex-col items-center text-center space-y-12">
                <motion.span 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  className="font-body text-[10px] uppercase tracking-[1em] text-primary font-black"
                >
                  {materialsSubheadline}
                </motion.span>
                
                <motion.h2 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  className="font-display text-[clamp(3rem,10vw,8rem)] font-black leading-none tracking-tighter uppercase text-white"
                >
                  {materialsHeadline}
                </motion.h2>

                <motion.p 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  className="font-body text-sm md:text-lg text-white/50 max-w-2xl leading-relaxed italic"
                >
                  {materialsDescription}
                </motion.p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 w-full pt-20">
                   {displayMaterials.slice(0, 4).map((item: any, i: number) => (
                      <div key={i} className="flex flex-col items-center gap-4 group">
                         <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-black transition-all duration-500">
                            {typeof item.icon === 'string' ? <div className="w-5 h-5" dangerouslySetInnerHTML={{ __html: item.icon }} /> : item.icon}
                         </div>
                         <h4 className="font-display text-lg font-bold text-white italic">{item.title}</h4>
                      </div>
                   ))}
                </div>
             </div>
          </div>
        </section>

        {/* ── GALLERY: Editorial Masonry ──────────────────── */}
        <section className="py-24 md:py-40 bg-black">
          <div className="mx-auto max-w-[1600px] px-6">
            
            <div className="mb-24 flex flex-col md:flex-row items-baseline justify-between gap-6 border-b border-white/5 pb-10">
               <h2 className="font-display text-6xl md:text-9xl font-light italic tracking-tighter">
                 Portfolio <span className="text-primary not-italic font-black">Archive</span>
               </h2>
               <p className="font-body text-[10px] uppercase tracking-[0.5em] text-white/30 font-bold max-w-xs text-right">
                 Curated architectural executions from our premier repertoire.
               </p>
            </div>

            {gallery.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-2 gap-x-6 md:gap-x-12 gap-y-16 md:gap-y-32">
                {gallery.map((item, i) => {
                  const isPortrait = i % 2 === 0;
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 50 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: (i % 2) * 0.2 }}
                      className={`group flex flex-col gap-6 md:gap-10 ${isPortrait ? 'lg:mt-40' : ''}`}
                    >
                      <div className={`relative overflow-hidden rounded-sm bg-neutral-900 transition-all duration-700 shadow-2xl ${isPortrait ? 'aspect-[3/4]' : 'aspect-square md:aspect-[4/5]'}`}>
                        <img
                          src={item.url}
                          alt={item.title}
                          className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:opacity-0 transition-opacity duration-700" />
                      </div>
                      
                      <div className="space-y-3 px-1">
                        <div className="flex items-center gap-4">
                           <span className="text-primary font-body text-[10px] uppercase tracking-[0.4em] font-black italic">Collection</span>
                           <div className="h-px flex-1 bg-white/10" />
                        </div>
                        <h3 className="font-display text-3xl md:text-5xl font-black italic tracking-tighter text-white leading-tight uppercase">
                          {item.title}
                        </h3>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            ) : (
              <div className="py-40 text-center text-white/20 uppercase tracking-[1em] font-body text-[10px]">
                Archive Empty
              </div>
            )}
          </div>
        </section>

        {/* ── CTA: Minimalist ─────────────────────────────── */}
        <section className="py-40 md:py-60 bg-black border-t border-white/5">
           <div className="mx-auto max-w-7xl px-6 text-center space-y-12">
              <h2 className="font-display text-4xl md:text-7xl italic text-white tracking-tighter leading-tight">
                Design your <span className="font-black not-italic text-primary">Masterpiece</span> <br /> 
                with our structural team.
              </h2>
              <div className="flex flex-col md:flex-row items-center justify-center gap-8">
                 <Link to="/contact" className="font-body text-[10px] uppercase tracking-[0.5em] font-black text-white hover:text-primary transition-colors">
                    Get Consultation —
                 </Link>
                 <Link to="/book" className="bg-primary text-black px-12 py-5 font-body text-[10px] uppercase tracking-[0.5em] font-black hover:bg-white transition-all">
                    Secure Dates
                 </Link>
              </div>
           </div>
        </section>

      </div>
    </MainLayout>
  );
};

export default Stages;
