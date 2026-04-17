import { motion } from "framer-motion";
import MainLayout from "@/layouts/MainLayout";
import { Layers, Maximize, Palette, PenTool, CheckCircle2, Ruler, Box, Frame } from "lucide-react";

const Stages = () => {
  return (
    <MainLayout>
      <div className="bg-[#1A0406] text-white min-h-screen pt-20 overflow-hidden">
        
        {/* --- HERO SECTION --- */}
        <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
          <motion.div 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 4, ease: "linear" }}
            className="absolute inset-0 z-0 will-change-transform"
          >
            <img 
              src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop" 
              alt="Grand Wedding Stage Architecture" 
              className="w-full h-full object-cover opacity-50 grayscale"
              decoding="async"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A0406] via-transparent to-transparent z-10" />
          
          <div className="relative z-20 text-center px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              <p className="font-body text-xs uppercase tracking-[0.5em] text-[#D4af37] mb-6">Stage Architecture & Design</p>
              <h1 className="font-display text-5xl md:text-8xl font-light italic leading-tight">
                Cinematic <span className="text-[#D4af37] font-bold not-italic">Stages</span>
              </h1>
            </motion.div>
          </div>
        </section>

        {/* --- DESIGN PHILOSOPHY --- */}
        <section className="py-24 md:py-40">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-px w-12 bg-[#D4af37]" />
                  <p className="font-body text-xs uppercase tracking-[0.5em] text-[#D4af37]">Bespoke Craftsmanship</p>
                </div>
                <h2 className="font-display text-4xl md:text-6xl font-bold mb-8">Architectural <span className="text-white/20">Artistry.</span></h2>
                <p className="font-body text-white/60 text-lg leading-relaxed mb-12">
                  We don't just build stages; we craft environments. Each design is a unique response to the couple's story, the venue's spirit, and the cinematic vision of the event.
                </p>
                
                <div className="space-y-8">
                  {[
                    { icon: PenTool, title: "Custom Set Design", desc: "Hand-sketched concepts translated into complex 3D renders before a single board is cut." },
                    { icon: Layers, title: "Multi-Tiered Layouts", desc: "Dynamic stage heights and depths that create visual interest and perfect camera angles." },
                    { icon: Palette, title: "Texture & Materiality", desc: "A curated selection of premium fabrics, rare florals, and metallic finishes for ultimate luxury." }
                  ].map((feature, i) => (
                    <div key={i} className="flex gap-6 group">
                      <div className="shrink-0 text-[#D4af37] group-hover:scale-110 transition-transform">
                        <feature.icon size={28} />
                      </div>
                      <div>
                        <h4 className="font-display text-xl font-bold mb-2">{feature.title}</h4>
                        <p className="font-body text-sm text-white/40">{feature.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
                className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
              >
                <img 
                  src="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop" 
                  alt="Stage Design Detail" 
                  className="w-full aspect-[4/5] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* --- STAGE TYPES GALLERY --- */}
        <section className="py-24 md:py-40 bg-[#25080A]">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center mb-20">
              <p className="font-body text-xs uppercase tracking-[0.4em] text-[#D4af37] mb-4">The Collection</p>
              <h2 className="font-display text-4xl md:text-7xl font-light italic">Stage <span className="font-bold not-italic">Portfolios</span></h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: "Grand Royale", desc: "Massive scale architecture for venues with 2000+ guest capacity.", img: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop" },
                { title: "Minimalist Chic", desc: "Sleek lines and modern textures for contemporary urban celebrations.", img: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2070&auto=format&fit=crop" },
                { title: "Traditional Heritage", desc: "Intricate artisanal details and cultural motifs reimagined for the modern era.", img: "https://images.unsplash.com/photo-1505236858219-8359eb29e329?q=80&w=2062&auto=format&fit=crop" }
               ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white/5 rounded-2xl overflow-hidden border border-white/5 group hover:border-[#D4af37]/30 transition-all"
                >
                  <div className="h-64 overflow-hidden">
                    <img 
                      src={item.img} 
                      alt={item.title} 
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                    />
                  </div>
                  <div className="p-8">
                    <h3 className="font-display text-xl font-bold mb-4">{item.title}</h3>
                    <p className="font-body text-sm text-white/40 leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* --- TECHNICAL SPECS --- */}
        <section className="py-24 md:py-40 px-6">
          <div className="mx-auto max-w-4xl bg-white/5 border border-white/10 rounded-3xl p-8 md:p-16">
            <h3 className="font-display text-3xl font-bold mb-12 text-center">Structural Standards</h3>
            <div className="space-y-6">
              {[
                { label: "Fabrication Method", value: "CNC Precision Cutting" },
                { label: "Max Stage Width", value: "120 Feet" },
                { label: "Backdrop Tech", value: "P2.5 High-Res LED Integration" },
                { label: "Safety Rating", value: "International TUV Certified" }
              ].map((spec, i) => (
                <div key={i} className="flex justify-between items-center py-4 border-b border-white/10">
                  <span className="font-body text-sm text-white/60">{spec.label}</span>
                  <span className="font-display text-sm font-bold text-[#D4af37]">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- FINAL CTA --- */}
        <section className="py-24 text-center">
          <h2 className="font-display text-3xl md:text-5xl font-light italic mb-12">
            Build your <span className="text-[#D4af37] font-bold not-italic">Dream Stage.</span>
          </h2>
          <a
            href="/contact"
            className="bg-[#D4af37] text-black hover:bg-white transition-all px-12 py-5 rounded-full font-body text-xs uppercase tracking-widest font-bold"
          >
            Start Designing
          </a>
        </section>

      </div>
    </MainLayout>
  );
};

export default Stages;
