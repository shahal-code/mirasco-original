import { motion } from "framer-motion";
import MainLayout from "@/layouts/MainLayout";
import { Layers, Palette, PenTool, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const Stages = () => {
  return (
    <MainLayout>
      <div className="bg-[#050505] text-white min-h-screen overflow-hidden selection:bg-primary/20 selection:text-primary">

        {/* --- CINEMATIC HERO --- */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden border-b border-white/5">
          <motion.div
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ duration: 5, ease: "easeOut" }}
            className="absolute inset-0 z-0"
          >
            <img
              src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop"
              alt="Grand Wedding Stage Architecture"
              className="w-full h-full object-cover opacity-40 grayscale-[0.5]"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-[#050505] z-10" />
          
          <div className="relative z-20 text-center px-6 max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="space-y-8"
            >
              <div className="flex items-center justify-center gap-4 mb-4">
                <div className="h-px w-8 bg-primary" />
                <p className="font-body text-[10px] uppercase tracking-[0.8em] text-primary font-black">Malappuram's Finest</p>
                <div className="h-px w-8 bg-primary" />
              </div>
              <h1 className="font-display text-6xl md:text-9xl font-light italic leading-[0.9] tracking-tighter">
                Stage <br />
                <span className="text-primary font-bold not-italic">Architecture.</span>
              </h1>
              <p className="font-body text-white/40 text-sm md:text-base max-w-xl mx-auto uppercase tracking-[0.4em] leading-relaxed font-bold">
                Directing the space between fantasy and reality.
              </p>
              
              <div className="pt-12">
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-px h-24 bg-gradient-to-b from-primary to-transparent mx-auto opacity-50"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* --- THE PHILOSOPHY --- */}
        <section className="py-32 md:py-56 relative">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
              <div className="space-y-12">
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                >
                  <span className="font-body text-[10px] uppercase tracking-[0.5em] text-primary font-black mb-6 block font-bold italic">Our Craft</span>
                  <h2 className="font-display text-5xl md:text-7xl font-bold italic leading-tight mb-8 tracking-tighter">
                    Cinematic <br />
                    <span className="text-white/20">Craftsmanship.</span>
                  </h2>
                  <p className="font-body text-white/40 text-lg leading-relaxed italic border-l border-primary/30 pl-8 mb-12">
                    "A stage is not just a platform; it is a movie set where the most important story of your life is told. We build the frame for your memories."
                  </p>
                </motion.div>

                <div className="grid grid-cols-1 gap-12">
                  {[
                    { icon: PenTool, title: "3D VISUALIZATION", desc: "Every stage starts as a digital blueprint, ensuring mathematical perfection and visual balance." },
                    { icon: Layers, title: "MULTI-DIMENSIONAL", desc: "We use depth and verticality to create a 360-degree immersive experience for your guests." },
                    { icon: Palette, title: "LUXURY TEXTURES", desc: "Sourcing premium fabrics and artisanal finishes from around the world to ensure absolute luxury." }
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.2 }}
                      className="flex gap-8 group"
                    >
                      <div className="shrink-0 p-4 bg-white/5 rounded-sm text-primary group-hover:bg-primary group-hover:text-black transition-all duration-500 self-start border border-white/5 shadow-2xl">
                        <item.icon size={24} />
                      </div>
                      <div>
                        <h4 className="font-display text-2xl font-bold mb-3 italic tracking-tight">{item.title}</h4>
                        <p className="font-body text-sm text-white/30 leading-relaxed max-w-md">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="relative">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5 }}
                  className="relative aspect-[4/5] rounded-sm overflow-hidden shadow-3xl border border-white/5"
                >
                  <img
                    src="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop"
                    alt="Stage Detail"
                    className="w-full h-full object-cover grayscale-[0.3] hover:grayscale-0 transition-all duration-1000"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                </motion.div>
                
                {/* Float Card */}
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8 }}
                  className="absolute -bottom-12 -right-12 bg-[#111] p-10 border border-white/5 shadow-4xl max-w-xs"
                >
                  <p className="font-display text-5xl font-black text-primary italic mb-4 tracking-tighter">01</p>
                  <p className="font-body text-[10px] uppercase tracking-[0.3em] text-white/40 font-bold leading-tight">
                    THE PREMIER CHOICE FOR HIGH-END STAGE ARCHITECTURE IN KOZICHENA.
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* --- THE COLLECTION --- */}
        <section className="py-32 md:py-56 bg-[#080808] border-y border-white/5">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-12">
              <div className="space-y-4">
                <span className="font-body text-[10px] uppercase tracking-[0.5em] text-primary font-black block font-bold italic">Signature Portfolios</span>
                <h2 className="font-display text-5xl md:text-8xl font-light italic tracking-tighter">The <span className="font-bold not-italic">Collection.</span></h2>
              </div>
              <p className="font-body text-white/30 text-xs max-w-xs leading-relaxed font-bold uppercase tracking-widest">
                CURATED ARCHITECTURAL DESIGNS FOR KERALA'S MOST ELITE MILESTONES.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              {[
                { title: "THE GRAND ROYALE", desc: "A massive multi-tiered architectural statement for venues with 2000+ guest capacity.", img: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069" },
                { title: "MINIMALIST NOIR", desc: "Sleek lines, matte finishes, and dramatic intelligent lighting for modern urban celebrations.", img: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2070" },
                { title: "HERITAGE REIMAGINED", desc: "Intricate artisanal details and cultural motifs elevated with cinematic SFX and lighting.", img: "https://images.unsplash.com/photo-1505236858219-8359eb29e329?q=80&w=2062" }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="group relative"
                >
                  <div className="relative aspect-[4/5] overflow-hidden rounded-sm grayscale-[0.8] group-hover:grayscale-0 transition-all duration-1000 border border-white/5 shadow-2xl">
                    <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />
                    
                    <div className="absolute bottom-0 left-0 p-10 w-full space-y-4">
                      <h3 className="font-display text-3xl font-bold italic tracking-tight">{item.title}</h3>
                      <p className="font-body text-[10px] text-white/60 leading-relaxed uppercase tracking-widest font-black line-clamp-2 transition-all group-hover:text-primary">
                        {item.desc}
                      </p>
                    </div>
                    
                    <Link to="/contact" className="absolute top-8 right-8 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-black opacity-0 group-hover:opacity-100 transition-all scale-75 group-hover:scale-100 duration-500 shadow-2xl">
                      <ArrowUpRight size={20} />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* --- TECHNICAL SPECS --- */}
        <section className="py-32 md:py-56 px-6">
          <div className="mx-auto max-w-4xl">
            <div className="text-center mb-24">
              <span className="font-body text-[10px] uppercase tracking-[0.8em] text-primary font-black mb-6 block font-bold italic">Structural Standards</span>
              <h3 className="font-display text-4xl md:text-6xl font-light italic tracking-tighter">Engineering <span className="font-bold not-italic">Excellence.</span></h3>
            </div>
            
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-sm p-12 md:p-20 space-y-8 shadow-4xl">
              {[
                { label: "Fabrication Method", value: "CNC Precision Engineering" },
                { label: "Max Design Span", value: "140 Feet Continuous" },
                { label: "Digital Integration", value: "P2.5 4K LED Mapping" },
                { label: "Safety Rating", value: "International TUV Certified" },
                { label: "Load Capacity", value: "5000KG Dynamic Load" }
              ].map((spec, i) => (
                <div key={i} className="flex justify-between items-end py-6 border-b border-white/5 group">
                  <span className="font-body text-[10px] uppercase tracking-[0.4em] text-white/30 group-hover:text-white transition-colors font-bold">{spec.label}</span>
                  <span className="font-display text-xl font-bold text-primary italic tracking-tight">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- FINAL CTA --- */}
        <section className="py-40 text-center relative">
          <div className="absolute inset-0 bg-primary/5 blur-[120px] pointer-events-none rounded-full" />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative z-10 space-y-12"
          >
            <h2 className="font-display text-4xl md:text-7xl font-light italic leading-tight tracking-tighter">
              Build your <span className="text-primary font-bold not-italic">Legacy Stage.</span>
            </h2>
            <Link
              to="/contact"
              className="inline-flex items-center gap-6 bg-primary text-black hover:bg-white transition-all px-16 py-6 rounded-full font-body text-[10px] uppercase tracking-[0.5em] font-black shadow-4xl active:scale-95"
            >
              Consult with Architects <ArrowUpRight size={18} />
            </Link>
          </motion.div>
        </section>

      </div>
    </MainLayout>
  );
};

export default Stages;
