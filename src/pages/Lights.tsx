import { motion } from "framer-motion";
import MainLayout from "@/layouts/MainLayout";
import { Zap, Sun, Sparkles, Eye, Palette, Layers, Box, Maximize2, Loader2, ArrowUpRight, ChevronDown } from "lucide-react";
import { useContent } from "@/hooks/useContent";
import { Link } from "react-router-dom";

const Lights = () => {
  const { content, loading, getContentValue } = useContent();

  const headline = getContentValue('lights_headline', 'Elite Lights');
  const description = getContentValue('lights_description', 'Luminescent Illumination');
  const heroImage = getContentValue('lights_hero_image', '');
  
  const archHeadline = getContentValue('lights_arch_headline', 'Painting With Light.');
  const archDescription = getContentValue('lights_arch_description', "Lighting is the emotional heartbeat of an event. We design multi-layered luminescent environments that transform venues from static spaces into living, breathing cinematic experiences.");
  const archImage = getContentValue('lights_arch_image', '');

  const features = JSON.parse(getContentValue('lights_features', JSON.stringify([
    { icon: 'Palette', title: "Dynamic Themes", desc: "Programmable LED ecosystems that transition from elegant sunset washes to high-energy party vibes." },
    { icon: 'Layers', title: "Atmospheric Layers", desc: "Coordinating moving heads, architectural washes, and pin-spotting for perfect depth and focus." },
    { icon: 'Sparkles', title: "Cinematic SFX", desc: "Cold pyrotechnics, intelligent lasers, and atmospheric haze designed to amplify visual drama." }
  ])));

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

  const iconMap: any = { Zap, Sun, Sparkles, Eye, Palette, Layers, Box, Maximize2 };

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
      <div className="bg-background text-foreground min-h-screen overflow-hidden selection:bg-primary/20 selection:text-primary transition-colors duration-500">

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
              <img src={heroImage} alt="Hero" className="w-full h-full object-cover opacity-60" />
            ) : (
              <div className="w-full h-full bg-card" />
            )}
            <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/20 to-background" />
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
              <h1 className="font-display font-light italic leading-[1.1] tracking-tighter text-[clamp(2.5rem,8vw,7rem)] text-foreground break-words max-w-full">
                {(headline || "").split(' ').map((word, i) => (
                  <span key={i} className={`${i === 1 ? 'text-primary font-bold not-italic' : ''} inline-block mr-[0.2em]`}>
                    {word}
                  </span>
                ))}
              </h1>
              <div className="mx-auto w-10 h-px bg-primary/50" />
              <p className="font-body text-foreground/50 text-sm md:text-lg max-w-2xl mx-auto leading-relaxed italic">
                Illumination that transforms a static room into a living cinematic environment.
              </p>
              <div className="pt-4">
                <Link to="/book" className="inline-flex items-center gap-3 bg-primary text-background px-12 py-5 rounded-full font-body text-[10px] uppercase tracking-widest font-black hover:bg-foreground hover:text-background transition-all shadow-xl">
                  Design Your Light <ArrowUpRight size={14} />
                </Link>
              </div>
            </motion.div>
            <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2.5, repeat: Infinity }} className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-foreground/20">
               <ChevronDown size={18} />
            </motion.div>
          </div>
        </section>

        {/* ── MATERIALS: Glass Overlay Style ──────────────── */}
        <section className="py-24 md:py-40 bg-background relative transition-colors duration-500">
          <div className="mx-auto max-w-7xl px-6">
            <div className="relative rounded-[2.5rem] overflow-hidden aspect-video md:aspect-[21/9] group shadow-2xl">
              {archImage ? (
                <img src={archImage} alt="Light Architecture" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
              ) : (
                <div className="w-full h-full bg-foreground/5" />
              )}
              <div className="absolute inset-0 bg-background/40 backdrop-blur-[2px]" />
              
              <div className="absolute inset-0 flex items-center justify-center p-8 md:p-20">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  className="bg-background/40 backdrop-blur-xl border border-border p-10 md:p-16 rounded-[2rem] max-w-2xl text-center shadow-2xl text-foreground"
                >
                  <span className="font-body text-[10px] uppercase tracking-[0.8em] text-primary mb-4 block font-black">Visual Engineering</span>
                  <h2 className="font-display text-4xl md:text-6xl font-light italic tracking-tighter mb-6">{archHeadline}</h2>
                  <p className="font-body text-sm opacity-60 leading-relaxed italic mb-10">{archDescription}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                    {features.map((f: any, i: number) => {
                       const Icon = iconMap[f.icon] || Sparkles;
                       return (
                         <div key={i} className="space-y-2">
                           <Icon size={20} className="text-primary" />
                           <h4 className="font-display text-xs font-bold uppercase tracking-widest">{f.title}</h4>
                         </div>
                       );
                    })}
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* ── GALLERY: Asymmetric Bento ───────────────────── */}
        <section className="py-24 md:py-40 bg-background transition-colors duration-500">
          <div className="mx-auto max-w-[1600px] px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
              <h2 className="font-display text-5xl md:text-8xl font-light italic tracking-tighter leading-none text-foreground">
                Luminous <span className="font-bold not-italic">Gallery.</span>
              </h2>
              <p className="font-body text-foreground/30 text-[10px] max-w-[200px] leading-relaxed uppercase tracking-[0.3em] font-black">
                Painting with light across Kerala's grandest galas.
              </p>
            </div>

            {gallery.length > 0 ? (
              <>
                {/* Desktop: Alternating Bento */}
                <div className="hidden md:grid grid-cols-3 auto-rows-[350px] gap-6">
                  {gallery.map((item, i) => {
                    const isLarge = i % 3 === 0;
                    return (
                      <motion.div
                        key={i}
                        className={`group relative overflow-hidden rounded-3xl bg-card ring-1 ring-border shadow-2xl transition-all duration-700 hover:-translate-y-2 ${isLarge ? 'col-span-2 row-span-2' : ''}`}
                      >
                        <img src={item.url} alt={item.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                        <div className="absolute bottom-0 left-0 p-10 w-full translate-y-2 group-hover:translate-y-0 transition-all duration-700">
                           <p className="font-body text-[9px] text-primary uppercase tracking-[0.4em] font-black mb-1 opacity-0 group-hover:opacity-100 transition-opacity italic">Visual Archive</p>
                           <h3 className={`font-display font-bold italic text-foreground ${isLarge ? 'text-5xl' : 'text-2xl'}`}>{item.title}</h3>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Mobile: Horizontal Swipe */}
                <div className="md:hidden flex gap-5 overflow-x-auto pb-10 snap-x -mx-6 px-6 no-scrollbar">
                  {gallery.map((item, i) => (
                    <div key={i} className="flex-none w-[85vw] snap-start relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl bg-card ring-1 ring-border">
                       <img src={item.url} alt={item.title} className="w-full h-full object-cover" />
                       <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                       <div className="absolute bottom-8 left-8 text-foreground">
                          <p className="font-body text-[8px] text-primary uppercase tracking-[0.5em] font-black italic mb-1">Visual Archive</p>
                          <h3 className="font-display text-3xl font-bold italic">{item.title}</h3>
                       </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="py-20 text-center border-2 border-dashed border-border rounded-3xl bg-foreground/[0.02]">
                 <p className="font-body text-[10px] uppercase tracking-widest text-foreground/20 font-black">Luminous Gallery Pending</p>
              </div>
            )}
          </div>
        </section>

        {/* ── FINAL CTA ───────────────────────────────────── */}
        <section className="py-32 md:py-48 bg-background text-center transition-colors duration-500">
           <div className="mx-auto max-w-4xl px-6 space-y-8">
              <h2 className="font-display text-5xl md:text-8xl italic tracking-tighter leading-none text-foreground">
                Visualize the <span className="font-black not-italic text-primary">Immersion.</span>
              </h2>
              <Link to="/contact" className="inline-block bg-primary text-background px-12 py-5 font-body text-[10px] uppercase tracking-[0.5em] font-black hover:bg-foreground hover:text-background transition-all shadow-2xl rounded-full">
                 Request Lighting Design
              </Link>
           </div>
        </section>

      </div>
    </MainLayout>
  );
};

export default Lights;
