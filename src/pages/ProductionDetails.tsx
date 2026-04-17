import { motion } from "framer-motion";
import MainLayout from "@/layouts/MainLayout";
import { Mic2, Sparkles, Sliders, Zap, CheckCircle2, Waves, Radio, Music } from "lucide-react";

const ProductionDetails = () => {
  return (
    <MainLayout>
      <div className="bg-[#1A0406] text-white overflow-hidden min-h-screen pt-20">
        
        {/* --- HERO SECTION --- */}
        <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
          <motion.div 
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ duration: 5, ease: "linear" }}
            className="absolute inset-0 z-0"
          >
            <img 
              src="https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=2070&auto=format&fit=crop" 
              alt="Professional Audio Setup" 
              className="w-full h-full object-cover opacity-50 grayscale"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A0406] via-transparent to-transparent z-10" />
          
          <div className="relative z-20 text-center px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              <p className="font-body text-xs uppercase tracking-[0.5em] text-[#D4af37] mb-6">Mirasco Technical Excellence</p>
              <h1 className="font-display text-5xl md:text-8xl font-light italic leading-tight">
                The <span className="text-[#D4af37] font-bold not-italic">Production</span> <br />Experience
              </h1>
            </motion.div>
          </div>
        </section>

        {/* --- THE AUDIO STACK --- */}
        <section className="py-24 md:py-40 bg-[#1A0406]">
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
                  <p className="font-body text-xs uppercase tracking-[0.5em] text-[#D4af37]">Precision Sound</p>
                </div>
                <h2 className="font-display text-4xl md:text-6xl font-bold mb-8">The Audio <span className="text-white/20">Stack.</span></h2>
                <p className="font-body text-white/60 text-lg leading-relaxed mb-12 italic">
                  "Combining concert-grade acoustics with surgical precision. We don't just amplify sound; we sculpt it to fit the soul of your venue."
                </p>
                
                <div className="space-y-8">
                  {[
                    { icon: Waves, title: "Line Array Systems", desc: "Premium JBL & RCF line-arrays for precise coverage across large-scale wedding venues." },
                    { icon: Sliders, title: "Digital Soundscapes", desc: "Allen & Heath digital consoles ensuring crystal-clear audio processing and zero failure points." },
                    { icon: Radio, title: "Wireless Fidelity", desc: "Sennheiser & Shure G4 wireless management for uninterrupted, high-fidelity speech and vocals." }
                  ].map((tech, i) => (
                    <div key={i} className="flex gap-6 group">
                      <div className="shrink-0 text-[#D4af37] group-hover:scale-110 transition-transform">
                        <tech.icon size={28} />
                      </div>
                      <div>
                        <h4 className="font-display text-xl font-bold mb-2">{tech.title}</h4>
                        <p className="font-body text-sm text-white/40">{tech.desc}</p>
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
                  src="https://images.unsplash.com/photo-1590602847861-f357a9332bbc?q=80&w=2070&auto=format&fit=crop" 
                  alt="Mixing Console" 
                  className="w-full aspect-square object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* --- SFX & ATMOSPHERE --- */}
        <section className="py-24 md:py-40 bg-[#25080A]">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center mb-20">
              <p className="font-body text-xs uppercase tracking-[0.4em] text-[#D4af37] mb-4">Atmospheric Design</p>
              <h2 className="font-display text-4xl md:text-7xl font-light italic">World-Class <span className="font-bold not-italic">SFX</span></h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { title: "Cold Pyrotechnics", desc: "Stunning sparkular shows that are 100% indoor safe and heat-free.", img: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=2070&auto=format&fit=crop" },
                { title: "Atmospheric CO2", desc: "High-pressure fog cannons for high-energy dance floors and grand entries.", img: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop" },
                { title: "Intelligent Lasers", desc: "Precision-programmed laser architecture designed to fit your theme.", img: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop" },
                { title: "Professional Lighting", desc: "Concert-grade moving heads and architectural washes to set the mood.", img: "https://images.unsplash.com/photo-1514525253344-99a42999aa2e?q=80&w=2070&auto=format&fit=crop" }
              ].map((sfx, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white/5 rounded-2xl overflow-hidden border border-white/5 group hover:border-[#D4af37]/30 transition-all"
                >
                  <div className="h-48 overflow-hidden">
                    <img src={sfx.img} alt={sfx.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  </div>
                  <div className="p-8">
                    <h3 className="font-display text-xl font-bold mb-4">{sfx.title}</h3>
                    <p className="font-body text-sm text-white/40 leading-relaxed">{sfx.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* --- TECHNICAL SPECS --- */}
        <section className="py-24 md:py-40 px-6">
          <div className="mx-auto max-w-4xl bg-white/5 border border-white/10 rounded-3xl p-8 md:p-16">
            <h3 className="font-display text-3xl font-bold mb-12 text-center">Technical Specifications</h3>
            <div className="space-y-6">
              {[
                { label: "Max Audio Coverage", value: "3000+ Guests" },
                { label: "Mixer Type", value: "Digital Consoles (A&H / Yamaha)" },
                { label: "SFX Safety Rating", value: "Certified Indoor-Safe" },
                { label: "Broadcasting", value: "4K Multi-Camera Live Feed" },
                { label: "Power Redundancy", value: "Dual Backup Implementation" }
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
            Ready for a <span className="text-[#D4af37] font-bold not-italic">Technical Consultation?</span>
          </h2>
          <a
            href="/contact"
            className="bg-[#D4af37] text-black hover:bg-white transition-all px-12 py-5 rounded-full font-body text-xs uppercase tracking-widest font-bold"
          >
            Inquire About Production
          </a>
        </section>

      </div>
    </MainLayout>
  );
};

export default ProductionDetails;
