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
  const materialsImageLabel = getContentValue('stages_materials_image_label', 'Bespoke Drape Artistry');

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

  const words = (headline || "").split(' ');

  return (
    <MainLayout>
      <div className="bg-black text-white min-h-screen overflow-hidden selection:bg-primary/20 selection:text-primary">

        {/* ── HERO: Split Screen ───────────────────────────── */}
        <section className="relative min-h-screen flex flex-col md:flex-row overflow-hidden">

          {/* Left: Image Panel */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative w-full md:w-[58%] h-[55vh] md:h-screen overflow-hidden"
          >
            {heroImage ? (
              <img
                src={heroImage}
                alt="Mirasco Stage Hero"
                className="w-full h-full object-cover"
                decoding="async"
              />
            ) : (
              <div className="w-full h-full bg-white/5 flex items-center justify-center">
                <p className="font-body text-[10px] uppercase tracking-[1em] text-white/20">Please upload a Hero Image in Admin</p>
              </div>
            )}
            {/* Right-side fade into dark panel */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-black hidden md:block" />
            {/* Bottom fade for mobile */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent md:hidden" />
          </motion.div>

          {/* Right: Text Panel */}
          <div className="relative w-full md:w-[42%] flex flex-col justify-center px-8 md:px-14 xl:px-20 py-14 md:py-0 bg-black">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="space-y-8 max-w-sm"
            >
              <p className="font-body text-[10px] uppercase tracking-[0.6em] text-primary font-bold">{description}</p>

              <h1 className="font-display font-light italic leading-[0.9] tracking-tighter text-[clamp(3.5rem,7vw,6rem)]">
                {words.map((word, i) => (
                  <span key={i} className={`block ${i === 1 ? 'text-primary font-bold not-italic' : ''}`}>
                    {word}
                  </span>
                ))}
              </h1>

              <div className="w-10 h-px bg-primary/50" />

              <p className="font-body text-white/40 text-sm leading-relaxed">
                Every stage we design is an architectural statement — crafted to frame the most precious moments of your life.
              </p>

              <div className="flex flex-col gap-3 pt-2">
                {["500+ Stages Delivered", "Premium Global Materials", "24/7 On-Site Support"].map((stat, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span className="font-body text-[10px] text-white/50 uppercase tracking-widest">{stat}</span>
                  </div>
                ))}
              </div>

              <Link
                to="/book"
                className="inline-flex items-center gap-3 bg-primary text-black px-8 py-4 rounded-full font-body text-[10px] uppercase tracking-widest font-black hover:bg-white transition-all duration-300 w-fit"
              >
                Reserve Your Stage <ArrowUpRight size={14} />
              </Link>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-8 left-8 md:left-14 xl:left-20 flex flex-col items-center gap-2 text-white/20"
            >
              <ChevronDown size={18} />
              <span className="font-body text-[8px] uppercase tracking-[0.4em]">Scroll</span>
            </motion.div>
          </div>
        </section>

        {/* ── MARQUEE STRIP ───────────────────────────────── */}
        <div className="overflow-hidden py-5 bg-white/[0.02] border-y border-white/[0.04]">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="flex gap-12 whitespace-nowrap"
          >
            {[...Array(2)].map((_, rep) =>
              ["Architectural Grandeur", "·", "Premium Fabrics", "·", "Cinematic Presence", "·", "Bespoke Design", "·", "Kerala's Finest", "·", "Global Sourcing", "·"].map((word, i) => (
                <span
                  key={`${rep}-${i}`}
                  className={`font-body text-[10px] uppercase tracking-[0.4em] font-bold ${word === "·" ? "text-primary" : "text-white/25"}`}
                >
                  {word}
                </span>
              ))
            )}
          </motion.div>
        </div>

        {/* ── MATERIAL EXCELLENCE ─────────────────────────── */}
        <section className="py-24 md:py-40 bg-[#080808] relative overflow-hidden">
          <div className="mx-auto max-w-7xl px-6">

            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16 md:mb-24"
            >
              <div>
                <span className="font-body text-[10px] uppercase tracking-[0.6em] text-primary mb-4 block font-bold">{materialsSubheadline}</span>
                <h2 className="font-display text-5xl md:text-7xl font-light italic leading-tight tracking-tighter">
                  {materialsHeadline.includes('Fabric') ? (
                    <>The Fabric of <span className="font-bold not-italic">Grandeur.</span></>
                  ) : materialsHeadline}
                </h2>
              </div>
              <p className="font-body text-sm text-white/40 max-w-sm leading-relaxed md:text-right">
                {materialsDescription}
              </p>
            </motion.div>

            {/* Bento Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">

              {/* Large Image Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative rounded-3xl overflow-hidden aspect-[4/5] bg-white/5 ring-1 ring-white/[0.08] shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
              >
                {materialsMainImage ? (
                  <>
                    <img src={materialsMainImage} alt="Premium Stage Material" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <div className="absolute bottom-8 left-8">
                      <p className="font-display text-2xl font-bold text-white mb-1">{materialsImageLabel}</p>
                      <p className="font-body text-xs text-primary uppercase tracking-widest">Global Sourcing</p>
                    </div>
                  </>
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-white/20 text-xs uppercase tracking-widest text-center px-8">Please Upload Material Showcase Image</span>
                  </div>
                )}
              </motion.div>

              {/* Material Cards 2x2 */}
              <div className="grid grid-cols-2 gap-5">
                {displayMaterials.slice(0, 4).map((item: any, i: number) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="group p-7 rounded-3xl bg-white/[0.03] border border-white/[0.06] hover:border-primary/30 hover:bg-white/[0.06] transition-all duration-500"
                  >
                    <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-5 group-hover:scale-110 group-hover:bg-primary/20 transition-all">
                      {typeof item.icon === 'string' ? (
                        <div dangerouslySetInnerHTML={{ __html: item.icon }} />
                      ) : item.icon}
                    </div>
                    <h3 className="font-display text-base font-bold mb-2">{item.title}</h3>
                    <p className="font-body text-xs text-white/40 leading-relaxed">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <div className="absolute -right-20 top-40 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
        </section>

        {/* ── GALLERY: Bento Grid + Mobile Swipe ──────────── */}
        <section className="py-24 md:py-40 bg-black relative">
          <div className="mx-auto max-w-[1600px] px-6">

            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-8">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <span className="font-body text-[10px] uppercase tracking-[0.5em] text-primary font-black block italic mb-4">Portfolio</span>
                <h2 className="font-display text-5xl md:text-8xl font-light italic tracking-tighter">
                  Client <span className="font-bold not-italic">Works.</span>
                </h2>
              </motion.div>
              <p className="font-body text-white/30 text-[10px] max-w-[200px] leading-relaxed font-black uppercase tracking-[0.3em]">
                Authentic structural designs from our most prestigious celebrations.
              </p>
            </div>

            {gallery.length > 0 ? (
              <>
                {/* ── Desktop: Asymmetric Bento ── */}
                <div className="hidden md:grid grid-cols-3 auto-rows-[320px] gap-5">
                  {gallery.map((item, i) => {
                    // Every 3rd card (0, 3, 6…) spans 2 rows = featured
                    const isFeatured = i % 3 === 0;
                    return (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: (i % 3) * 0.15 }}
                        className={`group relative overflow-hidden rounded-3xl bg-black
                          ring-1 ring-white/[0.1]
                          shadow-[0_20px_60px_rgba(0,0,0,0.8)]
                          hover:ring-white/[0.22]
                          hover:shadow-[0_30px_80px_rgba(0,0,0,0.95)]
                          hover:-translate-y-2
                          transition-all duration-700 ease-out cursor-pointer
                          ${isFeatured ? 'row-span-2' : ''}
                        `}
                      >
                        <img
                          src={item.url}
                          alt={item.title}
                          className="w-full h-full object-cover transition-transform duration-1000 scale-[1.01] group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />
                        <div className="absolute bottom-0 left-0 p-8 w-full translate-y-3 group-hover:translate-y-0 transition-all duration-700">
                          <p className="font-body text-[10px] text-primary mb-1 uppercase tracking-[0.4em] font-black opacity-0 group-hover:opacity-100 transition-all delay-75 italic">Featured Architecture</p>
                          <h3 className={`font-display font-bold italic tracking-tight text-white ${isFeatured ? 'text-4xl' : 'text-2xl'}`}>
                            {item.title}
                          </h3>
                        </div>
                        <div className="absolute top-7 right-7 w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-500">
                          <ArrowUpRight size={16} />
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* ── Mobile: Horizontal Swipe ── */}
                <div className="md:hidden flex gap-5 overflow-x-auto pb-6 snap-x snap-mandatory -mx-6 px-6 no-scrollbar">
                  {gallery.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      className="group flex-none w-[78vw] snap-start"
                    >
                      <div className="relative aspect-[4/5] rounded-3xl overflow-hidden ring-1 ring-white/[0.12] shadow-[0_20px_60px_rgba(0,0,0,0.8)] bg-black">
                        <img src={item.url} alt={item.title} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />
                        <div className="absolute bottom-0 left-0 p-6 w-full">
                          <p className="font-body text-[9px] text-primary mb-1 uppercase tracking-[0.4em] font-black italic">Featured Architecture</p>
                          <h3 className="font-display text-2xl font-bold italic tracking-tight text-white">{item.title}</h3>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Mobile scroll hint */}
                <p className="md:hidden text-center font-body text-[9px] uppercase tracking-[0.4em] text-white/20 mt-4">Swipe to explore →</p>
              </>
            ) : (
              <div className="py-40 text-center border-2 border-dashed border-white/5 rounded-3xl bg-white/[0.02]">
                <p className="font-body text-[10px] uppercase tracking-[0.8em] text-primary font-black italic mb-4">Architecture Gallery Pending</p>
                <p className="font-body text-xs text-white/30 max-w-xs mx-auto leading-relaxed">
                  Please upload your stage design works from the Admin Panel.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* ── FINAL CTA ───────────────────────────────────── */}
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
          <div className="absolute left-[15%] top-0 w-px h-full bg-white/[0.03] pointer-events-none" />
          <div className="absolute right-[15%] top-0 w-px h-full bg-white/[0.03] pointer-events-none" />
        </section>

      </div>
    </MainLayout>
  );
};

export default Stages;
