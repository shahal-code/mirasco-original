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
  
  // New Dynamic Material Sections
  const materialsHeadline = getContentValue('stages_materials_headline', 'The Fabric of Grandeur.');
  const materialsSubheadline = getContentValue('stages_materials_subheadline', 'Material Excellence');
  const materialsDescription = getContentValue('stages_materials_description', 'We believe that the soul of a stage lies in its texture. Our curated collection of premium fabrics is sourced globally to ensure every drape reflects the cinematic vision of your event.');
  const materialsMainImage = getContentValue('stages_materials_main_image', '');
  const materialsImageLabel = getContentValue('stages_materials_image_label', 'Bespoke Drape Artistry');
  
  // Parse gallery from content
  const galleryItem = content.find(i => i.key === 'stages_gallery');
  let gallery: { url: string; title: string }[] = [];
  if (galleryItem) {
    try {
      gallery = typeof galleryItem.value === 'string' 
        ? JSON.parse(galleryItem.value) 
        : galleryItem.value;
    } catch {
      gallery = [];
    }
  }

  // Parse materials from content
  const materialsItem = content.find(i => i.key === 'stages_materials');
  let displayMaterials = stageMaterials;
  if (materialsItem) {
    try {
      displayMaterials = typeof materialsItem.value === 'string'
        ? JSON.parse(materialsItem.value)
        : materialsItem.value;
    } catch {
      displayMaterials = stageMaterials;
    }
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

        {/* --- RESTORED ORIGINAL HERO SECTION (INCREASED HEIGHT) --- */}
        <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
          <motion.div
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 4, ease: "linear" }}
            className="absolute inset-0 z-0 will-change-transform"
          >
            {heroImage ? (
              <img
                src={heroImage}
                alt="Mirasco Stage Hero"
                className="w-full h-full object-cover opacity-70"
                decoding="async"
              />
            ) : (
              <div className="w-full h-full bg-black flex items-center justify-center border-b border-white/5">
                <p className="font-body text-[10px] uppercase tracking-[1em] text-white/20">Please upload a Hero Image in Admin</p>
              </div>
            )}
          </motion.div>
          
          {/* Black Vignette Gradient (Softer) */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
          <div className="absolute inset-0 bg-black/40 z-5" />

          <div className="relative z-20 text-center px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              <p className="font-body text-xs uppercase tracking-[0.5em] text-primary mb-6 font-bold">{description}</p>
              <h1 className="font-display text-5xl md:text-8xl font-light italic leading-tight">
                {(headline || "").split(' ').map((word, i) => (
                  <span key={i} className={i === 1 ? "text-primary font-bold not-italic" : ""}>
                    {word}{' '}
                  </span>
                ))}
              </h1>
            </motion.div>
          </div>
        </section>

        {/* --- MATERIAL EXCELLENCE SECTION --- */}
        <section className="py-24 md:py-40 bg-[#0A0A0A] relative overflow-hidden">
          <div className="mx-auto max-w-7xl px-6 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              
              {/* Left Content */}
              <div className="space-y-12">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                >
                  <span className="font-body text-[10px] uppercase tracking-[0.6em] text-[#D4af37] mb-6 block font-bold">{materialsSubheadline}</span>
                  <h2 className="font-display text-5xl md:text-7xl font-light italic leading-tight text-white mb-8 tracking-tighter">
                    {materialsHeadline.includes('Fabric') ? (
                      <>The Fabric of <span className="font-bold not-italic">Grandeur.</span></>
                    ) : materialsHeadline}
                  </h2>
                  <p className="font-body text-base text-white/40 max-w-lg leading-relaxed font-light">
                    {materialsDescription}
                  </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {displayMaterials.map((item: any, i: number) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="group p-8 rounded-3xl bg-white/[0.03] border border-white/[0.05] hover:border-[#D4af37]/30 transition-all"
                    >
                      <div className="w-12 h-12 rounded-full bg-[#D4af37]/10 flex items-center justify-center text-[#D4af37] mb-6 group-hover:scale-110 transition-transform">
                        {/* Handle both Lucide components and string keys from DB */}
                        {typeof item.icon === 'string' ? (
                          <div dangerouslySetInnerHTML={{ __html: item.icon }} />
                        ) : (
                          item.icon
                        )}
                      </div>
                      <h3 className="font-display text-xl font-bold mb-3">{item.title}</h3>
                      <p className="font-body text-sm text-white/40 leading-relaxed">{item.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Right Image Showcase */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative rounded-[2.5rem] overflow-hidden aspect-[4/5] bg-white/5 flex items-center justify-center border border-white/[0.08]"
              >
                {materialsMainImage ? (
                  <>
                    <img 
                      src={materialsMainImage} 
                      alt="Premium Stage Material" 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-8 left-8">
                      <p className="font-display text-lg font-bold text-white mb-1">{materialsImageLabel}</p>
                      <p className="font-body text-xs text-primary uppercase tracking-widest">Global Sourcing</p>
                    </div>
                  </>
                ) : (
                  <span className="text-white/20 font-display text-xs uppercase tracking-widest text-center px-6">
                    Please Upload Material Showcase Image
                  </span>
                )}
              </motion.div>
            </div>
          </div>

          {/* Background Decorative Element */}
          <div className="absolute -right-20 top-40 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
        </section>

        {/* --- STAGE WORKS GALLERY --- */}
        <section className="py-24 md:py-40 bg-black relative">
          <div className="mx-auto max-w-[1600px] px-6 relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-12">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-4"
              >
                <span className="font-body text-[10px] uppercase tracking-[0.5em] text-primary font-black block italic font-bold">Portfolio</span>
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
                    className="group flex flex-col gap-6 md:block"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-gradient-to-b from-white/[0.05] to-transparent md:aspect-[4/5]">
                      <img 
                        src={item.url} 
                        alt={item.title} 
                        className="w-full h-full object-cover transition-all duration-1000 scale-[1.01] group-hover:scale-110" 
                      />
                      
                      {/* Fading Gradient Border Overlay (More aggressive fade) */}
                      <div className="absolute inset-0 rounded-3xl border-t border-x border-white/10 [mask-image:linear-gradient(to_bottom,black_20%,transparent_90%)] pointer-events-none" />
                      
                      {/* Bottom Gradient for cinematic blend */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 pointer-events-none" />
                      
                      {/* Cinematic Hover Gradients (Desktop Only) */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-700 hidden md:block" />
                      
                      {/* Desktop Hover Content */}
                      <div className="absolute bottom-0 left-0 p-10 w-full translate-y-4 group-hover:translate-y-0 transition-all duration-700 hidden md:block">
                        <p className="font-body text-[10px] text-primary mb-2 uppercase tracking-[0.4em] font-black opacity-0 group-hover:opacity-100 transition-all delay-100 italic">Featured Architecture</p>
                        <h3 className="font-display text-3xl font-bold italic tracking-tight text-white">{item.title}</h3>
                      </div>

                      <div className="absolute top-10 right-10 w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all scale-75 group-hover:scale-100 duration-500 border border-white/10 hidden md:flex">
                        <ArrowUpRight size={20} />
                      </div>
                    </div>

                    {/* Mobile Visible Content (Structured Below) */}
                    <div className="md:hidden space-y-3 pt-2">
                      <div className="flex items-center gap-3">
                        <div className="h-px w-8 bg-primary/40" />
                        <p className="font-body text-[10px] text-primary uppercase tracking-[0.4em] font-bold italic">Featured Architecture</p>
                      </div>
                      <h3 className="font-display text-4xl font-bold italic tracking-tight text-white leading-tight">
                        {item.title}
                      </h3>
                      <button className="flex items-center gap-2 text-white/40 text-[10px] uppercase tracking-widest font-black pt-2">
                        View Details <ArrowUpRight size={14} className="text-primary" />
                      </button>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="col-span-full py-64 text-center border-2 border-dashed border-white/5 rounded-3xl bg-white/5 backdrop-blur-sm">
                  <p className="font-body text-[10px] uppercase tracking-[0.8em] text-primary font-black italic mb-4">Architecture Gallery Pending</p>
                  <p className="font-body text-xs text-white/30 max-w-xs mx-auto leading-relaxed">
                    Please upload your stage design works from the Admin Panel.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* --- FINAL CTA --- */}
        <section className="py-32 md:py-48 bg-[#1A0406] relative overflow-hidden text-center">
          <div className="absolute inset-0 bg-radial-gold opacity-5" />
          
          <div className="relative z-10 mx-auto max-w-4xl px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <p className="font-body text-[10px] uppercase tracking-[0.5em] text-primary font-black">Elevate Your Occasion</p>
              
              <h2 className="font-display text-5xl md:text-8xl font-light italic text-white leading-[0.9] tracking-tighter">
                Ready to Decorate <br />
                <span className="font-bold not-italic text-primary">Your Stage?</span>
              </h2>
              
              <p className="font-body text-white/40 text-sm md:text-lg max-w-2xl mx-auto leading-relaxed italic">
                Partner with Kerala's leading artisans and planners to create a sensory experience that defines luxury and professional excellence.
              </p>

              <div className="pt-8 flex flex-col md:flex-row items-center justify-center gap-6">
                <Link
                  to="/contact"
                  className="bg-white text-[#1A0406] hover:bg-primary hover:text-black transition-all px-12 py-6 rounded-sm font-body text-xs uppercase tracking-widest font-bold shadow-2xl"
                >
                  Consult Our Team
                </Link>
                <Link
                  to="/about"
                  className="border border-white/20 text-white hover:bg-white hover:text-[#1A0406] transition-all px-12 py-6 rounded-sm font-body text-xs uppercase tracking-widest font-bold"
                >
                  Learn the Process
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Decorative vertical lines */}
          <div className="absolute left-[15%] top-0 w-px h-full bg-white/[0.03] pointer-events-none" />
          <div className="absolute right-[15%] top-0 w-px h-full bg-white/[0.03] pointer-events-none" />
        </section>

      </div>
    </MainLayout>
  );
};

export default Stages;
