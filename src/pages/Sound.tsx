import { motion } from "framer-motion";
import MainLayout from "@/layouts/MainLayout";
import { Mic2, Radio, Music, Waves, Sliders, Volume2, Activity, Headphones, Loader2, ArrowUpRight, ChevronDown } from "lucide-react";
import { useContent } from "@/hooks/useContent";
import { Link } from "react-router-dom";

const Sound = () => {
  const { content, loading, getContentValue } = useContent();

  const headline = getContentValue('sound_headline', 'Elite Sound');
  const description = getContentValue('sound_description', 'Acoustic Excellence');
  const heroImage = getContentValue('sound_hero_image', '');
  
  const stackHeadline = getContentValue('sound_stack_headline', 'The Audio Experience.');
  const stackDescription = getContentValue('sound_stack_description', "At Mirasco, we don't just amplify sound; we sculpt it. Our proprietary audio stack ensures every whisper of a vow and every beat of the celebration is experienced with crystal-clear fidelity.");
  const stackImage = getContentValue('sound_stack_image', '');

  const features = JSON.parse(getContentValue('sound_features', JSON.stringify([
    { icon: 'Waves', title: "Line Array Precision", desc: "Symmetrically balanced line-arrays that ensure uniform sound pressure from the first row to the last." },
    { icon: 'Sliders', title: "Digital Sculpting", desc: "Live-mixing by veteran engineers using Allen & Heath digital ecosystems for surgical frequency control." },
    { icon: 'Radio', title: "RF Integrity", desc: "Advanced radio-frequency management for zero-latency, interference-free wireless microphone performance." }
  ])));

  const capabilitiesHeadline = getContentValue('sound_capabilities_headline', 'Sonic Superiority');
  
  // Parse gallery
  const galleryItem = content.find(i => i.key === 'sound_gallery');
  let gallery: { url: string; title: string }[] = [];
  if (galleryItem) {
    try {
      gallery = typeof galleryItem.value === 'string'
        ? JSON.parse(galleryItem.value)
        : galleryItem.value;
    } catch { gallery = []; }
  }

  const iconMap: any = { Waves, Sliders, Radio, Music, Volume2, Activity, Headphones };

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

        {/* ── HERO: Split Screen (Option A Variant) ────────── */}
        <section className="relative min-h-screen flex flex-col md:flex-row overflow-hidden">
          {/* Left: Image Panel */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative w-full md:w-[58%] h-[55vh] md:h-screen overflow-hidden"
          >
            {heroImage ? (
              <img src={heroImage} alt="Hero" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-white/5 flex items-center justify-center">
                <p className="font-body text-[10px] uppercase tracking-[1em] text-white/20">Upload Hero Image</p>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-black hidden md:block" />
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
              <h1 className="font-display font-light italic leading-[0.9] tracking-tighter text-[clamp(3.5rem,7vw,6rem)] text-white">
                {words.map((word, i) => (
                  <span key={i} className={`block ${i === 1 ? 'text-primary font-bold not-italic' : ''}`}>
                    {word}
                  </span>
                ))}
              </h1>
              <div className="w-10 h-px bg-primary/50" />
              <p className="font-body text-white/40 text-sm leading-relaxed italic">
                Acoustics that don't just fill a room — they define an atmosphere.
              </p>
              <Link to="/book" className="inline-flex items-center gap-3 bg-primary text-black px-8 py-4 rounded-full font-body text-[10px] uppercase tracking-widest font-black hover:bg-white transition-all w-fit">
                Book Sound Experience <ArrowUpRight size={14} />
              </Link>
            </motion.div>
            <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2.5, repeat: Infinity }} className="absolute bottom-10 left-8 md:left-14 flex flex-col items-center gap-2 text-white/20">
               <ChevronDown size={18} />
            </motion.div>
          </div>
        </section>

        {/* ── MATERIALS: Glass Overlay Style ──────────────── */}
        <section className="py-24 md:py-40 bg-[#080808] relative">
          <div className="mx-auto max-w-7xl px-6">
            <div className="relative rounded-[2.5rem] overflow-hidden aspect-video md:aspect-[21/9] group">
              {stackImage ? (
                <img src={stackImage} alt="Sound Stack" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
              ) : (
                <div className="w-full h-full bg-white/5" />
              )}
              <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
              
              <div className="absolute inset-0 flex items-center justify-center p-8 md:p-20">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  className="bg-black/40 backdrop-blur-xl border border-white/10 p-10 md:p-16 rounded-[2rem] max-w-2xl text-center shadow-2xl"
                >
                  <span className="font-body text-[10px] uppercase tracking-[0.8em] text-primary mb-4 block font-black">Audio Engineering</span>
                  <h2 className="font-display text-4xl md:text-6xl font-light italic tracking-tighter mb-6">{stackHeadline}</h2>
                  <p className="font-body text-sm text-white/60 leading-relaxed italic mb-10">{stackDescription}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                    {features.map((f: any, i: number) => {
                       const Icon = iconMap[f.icon] || Music;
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
        <section className="py-24 md:py-40 bg-black">
          <div className="mx-auto max-w-[1600px] px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
              <h2 className="font-display text-5xl md:text-8xl font-light italic tracking-tighter leading-none">
                Sonic <span className="font-bold not-italic">Repertoire.</span>
              </h2>
              <p className="font-body text-white/30 text-[10px] max-w-[200px] leading-relaxed uppercase tracking-[0.3em] font-black">
                Capturing the frequency of every celebration.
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
                        className={`group relative overflow-hidden rounded-3xl bg-neutral-900 ring-1 ring-white/10 shadow-2xl transition-all duration-700 hover:-translate-y-2 ${isLarge ? 'col-span-2 row-span-2' : ''}`}
                      >
                        <img src={item.url} alt={item.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                        <div className="absolute bottom-0 left-0 p-10 w-full translate-y-2 group-hover:translate-y-0 transition-all duration-700">
                           <p className="font-body text-[9px] text-primary uppercase tracking-[0.4em] font-black mb-1 opacity-0 group-hover:opacity-100 transition-opacity">Acoustic Archive</p>
                           <h3 className={`font-display font-bold italic text-white ${isLarge ? 'text-5xl' : 'text-2xl'}`}>{item.title}</h3>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Mobile: Horizontal Swipe */}
                <div className="md:hidden flex gap-5 overflow-x-auto pb-10 snap-x -mx-6 px-6 no-scrollbar">
                  {gallery.map((item, i) => (
                    <div key={i} className="flex-none w-[85vw] snap-start relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl bg-neutral-900 ring-1 ring-white/10">
                       <img src={item.url} alt={item.title} className="w-full h-full object-cover" />
                       <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                       <div className="absolute bottom-8 left-8">
                          <p className="font-body text-[8px] text-primary uppercase tracking-[0.5em] font-black italic mb-1">Acoustic Archive</p>
                          <h3 className="font-display text-3xl font-bold italic text-white">{item.title}</h3>
                       </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="py-20 text-center border-2 border-dashed border-white/5 rounded-3xl">
                 <p className="font-body text-[10px] uppercase tracking-widest text-white/20">Sonic Gallery Pending</p>
              </div>
            )}
          </div>
        </section>

        {/* ── FINAL CTA ───────────────────────────────────── */}
        <section className="py-32 md:py-48 bg-[#0a0a0a] text-center">
           <div className="mx-auto max-w-4xl px-6 space-y-8">
              <h2 className="font-display text-5xl md:text-8xl italic tracking-tighter leading-none text-white">
                Hear the <span className="font-black not-italic text-primary">Difference.</span>
              </h2>
              <Link to="/contact" className="inline-block bg-white text-black px-12 py-5 font-body text-[10px] uppercase tracking-[0.5em] font-black hover:bg-primary transition-all">
                 Request Audio Design
              </Link>
           </div>
        </section>

      </div>
    </MainLayout>
  );
};

export default Sound;
