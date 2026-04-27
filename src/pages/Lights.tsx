import { motion } from "framer-motion";
import MainLayout from "@/layouts/MainLayout";
import { Zap, Sun, Sparkles, Eye, Palette, Layers, Box, Maximize2, Loader2 } from "lucide-react";
import { useContent } from "@/hooks/useContent";

const Lights = () => {
  const { loading, getContentValue } = useContent();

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

  const armoryHeadline = getContentValue('lights_armory_headline', 'Luminous Engineering');
  const fixtures = JSON.parse(getContentValue('lights_fixtures', JSON.stringify([
    { title: "Intelligent Moving Heads", desc: "DMX-controlled beam, spot, and wash fixtures for dynamic motion graphics.", icon: 'Maximize2' },
    { icon: 'Sun', title: "Architectural Uplighting", desc: "High-power wireless LED pars for painting venue facades and trees in light.", },
    { icon: 'Zap', title: "Cold Pyrotechnics", desc: "Indoor-safe sparkular machines for grand entrances and stage highlights.", },
    { icon: 'Eye', title: "Precision Lasers", desc: "Full-color laser architecture for high-tech fests and grand galas." }
  ])));

  const specs = JSON.parse(getContentValue('lights_specs', JSON.stringify([
    { label: "Control Protocol", value: "MA Lighting (GrandMA) / DMX512" },
    { label: "Fixture Count", value: "Scalable from 20 to 500+ Fixtures" },
    { label: "Power Efficiency", value: "100% LED Low-Thermal Impact" },
    { label: "Live Visuals", value: "Resolume Arena Media Integration" }
  ])));

  const iconMap: any = { Zap, Sun, Sparkles, Eye, Palette, Layers, Box, Maximize2 };

  if (loading) {
    return (
      <MainLayout>
        <div className="bg-[#1A0406] text-white min-h-screen flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-[#D4af37]" />
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="bg-[#1A0406] text-white min-h-screen pt-20 overflow-hidden">
        
        {/* --- HERO SECTION --- */}
        <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
          <motion.div 
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ duration: 5, ease: "linear" }}
            className="absolute inset-0 z-0"
          >
            {heroImage ? (
              <img 
                src={heroImage} 
                alt="Elite Lighting Production" 
                className="w-full h-full object-cover opacity-50 grayscale"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-black/40 text-white/20 font-display text-sm uppercase tracking-widest">
                Please Upload Hero Image
              </div>
            )}
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A0406] via-transparent to-transparent z-10" />
          
          <div className="relative z-20 text-center px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              <p className="font-body text-xs uppercase tracking-[0.5em] text-[#D4af37] mb-6">{description}</p>
              <h1 className="font-display text-5xl md:text-8xl font-light italic leading-tight">
                {headline.includes('Lights') ? (
                  <>Elite <span className="text-[#D4af37] font-bold not-italic">Lights</span></>
                ) : headline}
              </h1>
            </motion.div>
          </div>
        </section>

        {/* --- LIGHTING ARCHITECTURE --- */}
        <section className="py-24 md:py-40">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
              <motion.div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-px w-12 bg-[#D4af37]" />
                  <p className="font-body text-xs uppercase tracking-[0.5em] text-[#D4af37]">Visual Mastery</p>
                </div>
                <h2 className="font-display text-4xl md:text-6xl font-bold mb-8">{archHeadline}</h2>
                <p className="font-body text-white/60 text-lg leading-relaxed mb-12">
                  {archDescription}
                </p>
                
                <div className="space-y-8">
                  {features.map((feature: any, i: number) => {
                    const Icon = iconMap[feature.icon] || Palette;
                    return (
                      <div key={i} className="flex gap-6 group">
                        <div className="shrink-0 text-[#D4af37] group-hover:scale-110 transition-transform">
                          <Icon size={28} />
                        </div>
                        <div>
                          <h4 className="font-display text-xl font-bold mb-2">{feature.title}</h4>
                          <p className="font-body text-sm text-white/40">{feature.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>

              <motion.div
                className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-black/20 aspect-[4/5] flex items-center justify-center"
              >
                {archImage ? (
                  <>
                    <img 
                      src={archImage} 
                      alt="Lighting Rig Setup" 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  </>
                ) : (
                  <span className="text-white/20 font-display text-xs uppercase tracking-widest text-center px-6">
                    Please Upload Architecture Showcase Image
                  </span>
                )}
              </motion.div>
            </div>
          </div>
        </section>

        {/* --- FIXTURES GALLERY --- */}
        <section className="py-24 md:py-40 bg-[#25080A]">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center mb-20">
              <p className="font-body text-xs uppercase tracking-[0.4em] text-[#D4af37] mb-4">The Armory</p>
              <h2 className="font-display text-4xl md:text-7xl font-light italic">
                {armoryHeadline.includes('Luminous') ? (
                  <>Luminous <span className="font-bold not-italic">Engineering</span></>
                ) : armoryHeadline}
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {fixtures.map((item: any, i: number) => {
                const Icon = iconMap[item.icon] || Maximize2;
                return (
                  <motion.div
                    key={i}
                    className="bg-white/5 rounded-2xl p-8 border border-white/5 group hover:border-[#D4af37]/30 transition-all text-center"
                  >
                    <div className="mb-6 inline-block text-[#D4af37] group-hover:scale-110 transition-transform">
                      <Icon size={48} />
                    </div>
                    <h3 className="font-display text-xl font-bold mb-4">{item.title}</h3>
                    <p className="font-body text-sm text-white/40 leading-relaxed">{item.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* --- TECHNICAL SPECS --- */}
        <section className="py-24 md:py-40 px-6">
          <div className="mx-auto max-w-4xl bg-white/5 border border-white/10 rounded-3xl p-8 md:p-16">
            <h3 className="font-display text-3xl font-bold mb-12 text-center">Lighting Standards</h3>
            <div className="space-y-6">
              {specs.map((spec: any, i: number) => (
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
            Visualize the <span className="text-[#D4af37] font-bold not-italic">Immersion.</span>
          </h2>
          <a
            href="/contact"
            className="bg-[#D4af37] text-black hover:bg-white transition-all px-12 py-5 rounded-full font-body text-xs uppercase tracking-widest font-bold"
          >
            Light Up Your Event
          </a>
        </section>

      </div>
    </MainLayout>
  );
};
export default Lights;
