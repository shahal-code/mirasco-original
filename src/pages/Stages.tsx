import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import MainLayout from "@/layouts/MainLayout";
import { ArrowUpRight, Loader2 } from "lucide-react";
import { useContent } from "@/hooks/useContent";
import { stageMaterials } from "@/data/stageMaterials";

const Stages = () => {
  const { content, loading, getContentValue } = useContent();

  const headline = getContentValue('stages_headline', 'Cinematic Stages');
  const description = getContentValue('stages_description', 'Architectural Grandeur');
  const heroImage = getContentValue('stages_hero_image', '');

  const materialsHeadline = getContentValue('stages_materials_headline', 'The Fabric of Grandeur.');
  const materialsSubheadline = getContentValue('stages_materials_subheadline', 'Material Excellence');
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

  const stats = [
    { label: "Years Experience", value: "15+" },
    { label: "Events Managed", value: "500+" },
    { label: "Global Locations", value: "3" }
  ];

  return (
    <MainLayout>
      <div className="bg-black text-white min-h-screen overflow-hidden selection:bg-primary/20 selection:text-primary">

        {/* ── HERO: Split Cinematic ───────────────────────── */}
        <section className="relative min-h-screen flex flex-col md:flex-row overflow-hidden bg-black">
          {/* Left: Full Bleed Image */}
          <div className="relative w-full md:w-1/2 h-[50vh] md:h-screen">
             {heroImage ? (
                <img src={heroImage} alt="Hero" className="w-full h-full object-cover" />
             ) : (
                <div className="w-full h-full bg-neutral-900" />
             )}
             <div className="absolute inset-0 bg-black/20" />
          </div>

          {/* Right: Stats Panel */}
          <div className="w-full md:w-1/2 flex flex-col justify-center px-10 md:px-20 py-20 bg-neutral-950">
             <motion.div
               initial={{ opacity: 0, x: 50 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ duration: 1 }}
               className="space-y-12"
             >
                <div className="space-y-4">
                   <p className="font-body text-[10px] uppercase tracking-[0.8em] text-primary font-black">{description}</p>
                   <h1 className="font-display text-5xl md:text-8xl font-black italic tracking-tighter leading-none text-white uppercase">
                      {headline}
                   </h1>
                </div>

                <div className="grid grid-cols-1 gap-10 pt-10 border-t border-white/5">
                   {stats.map((stat, i) => (
                      <div key={i} className="flex items-baseline gap-6 group">
                         <span className="font-display text-6xl md:text-8xl text-primary font-black group-hover:scale-110 transition-transform duration-500">{stat.value}</span>
                         <span className="font-body text-[10px] uppercase tracking-[0.5em] text-white/30 font-bold">{stat.label}</span>
                      </div>
                   ))}
                </div>

                <Link
                  to="/book"
                  className="inline-flex items-center gap-6 bg-white text-black px-12 py-6 font-body text-[10px] uppercase tracking-[0.5em] font-black hover:bg-primary transition-all duration-300"
                >
                  Reserve Experience <ArrowUpRight size={18} />
                </Link>
             </motion.div>
          </div>
        </section>

        {/* ── MATERIALS: Horizontal Marquee ───────────────── */}
        <section className="py-24 bg-black overflow-hidden border-y border-white/5">
           <div className="px-10 mb-16">
              <span className="font-body text-[10px] uppercase tracking-[1em] text-primary block mb-2">{materialsSubheadline}</span>
              <h2 className="font-display text-4xl md:text-6xl font-black italic uppercase">{materialsHeadline}</h2>
           </div>
           
           <div className="relative">
              <motion.div 
                animate={{ x: ["0%", "-50%"] }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="flex gap-4 md:gap-8 whitespace-nowrap"
              >
                 {[...Array(2)].map((_, rep) => (
                    <div key={rep} className="flex gap-4 md:gap-8">
                       {displayMaterials.map((item: any, i: number) => (
                          <div key={i} className="w-[300px] md:w-[450px] aspect-video relative group overflow-hidden rounded-sm">
                             <div className="absolute inset-0 bg-neutral-900" />
                             {/* Mock Material Image if none present */}
                             <div className="absolute inset-0 flex items-center justify-center bg-primary/5 group-hover:bg-primary/20 transition-all duration-500">
                                <span className="font-display text-xl font-bold italic text-white/40">{item.title}</span>
                             </div>
                             <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                             <div className="absolute bottom-6 left-6">
                                <p className="font-body text-[8px] uppercase tracking-widest text-primary font-black mb-1">Material Source</p>
                                <h4 className="font-display text-lg font-bold italic text-white">{item.title}</h4>
                             </div>
                          </div>
                       ))}
                    </div>
                 ))}
              </motion.div>
           </div>
        </section>

        {/* ── GALLERY: Full Bleed No Gap ──────────────────── */}
        <section className="bg-black">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2">
            {gallery.length > 0 ? (
              gallery.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5 }}
                  className="relative aspect-[4/5] md:aspect-square lg:aspect-video group overflow-hidden bg-neutral-900"
                >
                  <img
                    src={item.url}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:opacity-0 transition-opacity duration-1000" />
                  
                  {/* Overlay Title */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-10 opacity-0 group-hover:opacity-100 transition-all duration-700 translate-y-10 group-hover:translate-y-0">
                     <p className="font-body text-[10px] uppercase tracking-[1em] text-primary font-black mb-4 italic">Stage No. {i + 1}</p>
                     <h3 className="font-display text-4xl md:text-7xl font-black italic tracking-tighter text-white leading-none uppercase">
                       {item.title}
                     </h3>
                     <div className="mt-10 w-20 h-20 rounded-full border border-white/20 flex items-center justify-center">
                        <ArrowUpRight className="text-white" size={32} />
                     </div>
                  </div>

                  {/* Corner Label */}
                  <div className="absolute top-10 left-10 opacity-60 group-hover:opacity-0 transition-opacity">
                     <span className="font-body text-[10px] text-white/50 tracking-[0.5em] uppercase font-bold italic">Archive {i + 1}</span>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full py-40 text-center text-white/10 uppercase tracking-[1em] font-body text-xs">
                Zero Archives Found
              </div>
            )}
          </div>
        </section>

        {/* ── MOBILE: Story Swipe Hint ────────────────────── */}
        <div className="md:hidden py-10 bg-black text-center">
           <p className="font-body text-[8px] uppercase tracking-[0.5em] text-white/20">Vertical Story Mode Active</p>
        </div>

        {/* ── FINAL CTA: Cinematic ────────────────────────── */}
        <section className="py-40 bg-neutral-950 text-center relative overflow-hidden">
           <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
           <div className="relative z-10 space-y-16">
              <h2 className="font-display text-5xl md:text-[10vw] font-black italic tracking-tighter text-white leading-[0.85] uppercase">
                Ready to <br />
                <span className="text-primary">Innovate?</span>
              </h2>
              <div className="flex flex-col md:flex-row items-center justify-center gap-10">
                 <Link to="/book" className="bg-white text-black px-16 py-8 font-body text-[12px] uppercase tracking-[0.5em] font-black hover:bg-primary transition-all shadow-2xl">
                    Secure Consultation
                 </Link>
                 <Link to="/contact" className="text-white/40 hover:text-white transition-colors font-body text-[10px] uppercase tracking-[0.4em] font-bold">
                    View Pricing Details
                 </Link>
              </div>
           </div>
        </section>

      </div>
    </MainLayout>
  );
};

export default Stages;
