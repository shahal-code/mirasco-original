import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import MainLayout from "@/layouts/MainLayout";
import { ArrowUpRight, Loader2, ChevronDown, Zap, Sun, Sparkles, Eye, Palette, Layers, Box, Maximize2 } from "lucide-react";
import { useContent } from "@/hooks/useContent";

const Lights = () => {
  const { content, loading, getContentValue } = useContent();

  const headline = getContentValue('lights_headline', 'Elite Lights');
  const description = getContentValue('lights_description', 'Luminescent Illumination');
  const heroImage = getContentValue('lights_hero_image', '');
  
  const archHeadline = getContentValue('lights_arch_headline', 'Painting With Light.');
  const archSubheadline = getContentValue('lights_arch_subheadline', 'Visual Engineering');
  const archDescription = getContentValue('lights_arch_description', "Lighting is the emotional heartbeat of an event. We design multi-layered luminescent environments that transform venues from static spaces into living, breathing cinematic experiences.");
  const archImage = getContentValue('lights_arch_image', '');
  const archImageLabel = getContentValue('lights_arch_image_label', 'Intelligent Illumination');

  const features = JSON.parse(getContentValue('lights_features', JSON.stringify([
    { icon: 'Palette', title: "Dynamic Themes", desc: "Programmable LED ecosystems that transition from elegant sunset washes to high-energy party vibes." },
    { icon: 'Layers', title: "Atmospheric Layers", desc: "Coordinating moving heads, architectural washes, and pin-spotting for perfect depth and focus." },
    { icon: 'Sparkles', title: "Cinematic SFX", desc: "Cold pyrotechnics, intelligent lasers, and atmospheric haze designed to amplify visual drama." },
    { icon: 'Zap', title: "Precision Beams", desc: "High-intensity beam projection for highlighting specific focal points and creating striking visual geometry." }
  ])));

  const iconMap: any = { Zap, Sun, Sparkles, Eye, Palette, Layers, Box, Maximize2 };

  // Parse gallery
  const galleryItem = content.find(i => i.key === 'lights_gallery');
  let gallery: { url: string; title: string }[] = [];
  if (galleryItem) {
    try {
      gallery = typeof galleryItem.value === 'string'
        ? JSON.parse(galleryItem.value)
        : galleryItem.value;
    } catch { gallery = []; }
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

        {/* ── HERO: Centered Overlay ───────────────────────── */}
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
          {/* Background Image */}
          <motion.div
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute inset-0 z-0"
          >
            {heroImage ? (
              <img
                src={heroImage}
                alt="Mirasco Lights Hero"
                className="w-full h-full object-cover opacity-60"
              />
            ) : (
              <div className="w-full h-full bg-neutral-900" />
            )}
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/20 to-black" />
          </motion.div>

          {/* Centered Text Content */}
          <div className="relative z-10 w-full max-w-4xl px-6 text-center flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="space-y-8"
            >
              <p className="font-body text-[10px] uppercase tracking-[0.8em] text-primary font-bold">{description}</p>

              <h1 className="font-display font-light italic leading-[1.1] tracking-tighter text-[clamp(2.5rem,8vw,7rem)] text-white break-words max-w-full">
                {headline.split(' ').map((word: string, i: number) => (
                  <span key={i} className={`${i === 1 ? 'text-primary font-bold not-italic' : ''} inline-block mr-[0.2em]`}>
                    {word}
                  </span>
                ))}
              </h1>

              <div className="mx-auto w-10 h-px bg-primary/50" />

              <p className="font-body text-white/50 text-sm md:text-lg max-w-2xl mx-auto leading-relaxed italic">
                Illumination that transforms a static room into a living cinematic environment.
              </p>

              <div className="pt-4">
                <Link
                  to="/book"
                  className="inline-flex items-center gap-3 bg-primary text-black px-12 py-5 rounded-full font-body text-[10px] uppercase tracking-widest font-black hover:bg-white transition-all duration-300"
                >
                  Design Your Light <ArrowUpRight size={14} />
                </Link>
              </div>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/20"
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
              ["Visual Engineering", "·", "Intelligent LED", "·", "Cinematic Environment", "·", "Atmospheric Focus", "·", "Kerala's Finest", "·", "Luminous Design", "·"].map((word, i) => (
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

        {/* ── MATERIAL EXCELLENCE (LIGHT ARCHITECTURE) ──────────── */}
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
                <span className="font-body text-[10px] uppercase tracking-[0.6em] text-primary mb-4 block font-bold">{archSubheadline}</span>
                <h2 className="font-display text-5xl md:text-7xl font-light italic leading-tight tracking-tighter">
                  {archHeadline}
                </h2>
              </div>
              <p className="font-body text-sm text-white/40 max-w-sm leading-relaxed md:text-right">
                {archDescription}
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
                {archImage ? (
                  <>
                    <img src={archImage} alt="Premium Light Architecture" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <div className="absolute bottom-8 left-8">
                      <p className="font-display text-2xl font-bold text-white mb-1">{archImageLabel}</p>
                      <p className="font-body text-xs text-primary uppercase tracking-widest">Global Standards</p>
                    </div>
                  </>
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-white/20 text-xs uppercase tracking-widest text-center px-8">Please Upload Light Architecture Image</span>
                  </div>
                )}
              </motion.div>

              {/* Material Cards 2x2 */}
              <div className="grid grid-cols-2 gap-5">
                {features.slice(0, 4).map((item: any, i: number) => {
                  const Icon = iconMap[item.icon] || Sparkles;
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="group p-7 rounded-3xl bg-white/[0.03] border border-white/[0.06] hover:border-primary/30 hover:bg-white/[0.06] transition-all duration-500"
                    >
                      <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-5 group-hover:scale-110 group-hover:bg-primary/20 transition-all">
                        <Icon size={20} />
                      </div>
                      <h3 className="font-display text-base font-bold mb-2">{item.title}</h3>
                      <p className="font-body text-xs text-white/40 leading-relaxed">{item.desc}</p>
                    </motion.div>
                  );
                })}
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
                <span className="font-body text-[10px] uppercase tracking-[0.5em] text-primary font-black block italic mb-4">Luminous Gallery</span>
                <h2 className="font-display text-5xl md:text-8xl font-light italic tracking-tighter">
                  Visual <span className="font-bold not-italic">Archive.</span>
                </h2>
              </motion.div>
              <p className="font-body text-white/30 text-[10px] max-w-[200px] leading-relaxed font-black uppercase tracking-[0.3em]">
                Painting with light across our most prestigious events.
              </p>
            </div>

            {gallery.length > 0 ? (
              <>
                {/* ── Desktop: Asymmetric Bento ── */}
                <div className="hidden md:grid grid-cols-3 auto-rows-[320px] gap-5">
                  {gallery.map((item, i) => {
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
                          <p className="font-body text-[10px] text-primary mb-1 uppercase tracking-[0.4em] font-black opacity-0 group-hover:opacity-100 transition-all delay-75 italic">Featured Lighting</p>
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
                          <p className="font-body text-[9px] text-primary mb-1 uppercase tracking-[0.4em] font-black italic">Featured Lighting</p>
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
                <p className="font-body text-[10px] uppercase tracking-[0.8em] text-primary font-black italic mb-4">Luminous Gallery Pending</p>
                <p className="font-body text-xs text-white/30 max-w-xs mx-auto leading-relaxed">
                  Please upload your lighting works from the Admin Panel.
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
                Visualize the <br />
                <span className="font-bold not-italic text-primary">Immersion.</span>
              </h2>
              <p className="font-body text-white/40 text-sm md:text-lg max-w-2xl mx-auto leading-relaxed italic">
                Partner with Kerala's leading lighting designers to create a visual experience that defines luxury and professional excellence.
              </p>
              <div className="pt-8 flex flex-col md:flex-row items-center justify-center gap-6">
                <Link
                  to="/contact"
                  className="bg-white text-[#1A0406] hover:bg-primary hover:text-black transition-all px-12 py-6 rounded-sm font-body text-xs uppercase tracking-widest font-bold shadow-2xl"
                >
                  Consult Our Visual Team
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

export default Lights;
