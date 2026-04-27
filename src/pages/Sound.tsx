import { motion } from "framer-motion";
import MainLayout from "@/layouts/MainLayout";
import { Mic2, Radio, Music, Waves, Sliders, Volume2, Activity, Headphones, Loader2 } from "lucide-react";
import { useContent } from "@/hooks/useContent";

const Sound = () => {
  const { loading, getContentValue } = useContent();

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
  const capabilities = JSON.parse(getContentValue('sound_capabilities', JSON.stringify([
    { title: "Point Source", desc: "High-definition point source systems for intimate garden weddings.", icon: 'Volume2' },
    { icon: 'Music', title: "Concert Arrays", desc: "Massive scale line-arrays for fests and stadium-level ceremonies.", },
    { icon: 'Activity', title: "Tuned Subs", desc: "Physically-felt low frequency management for high-energy dance floors.", },
    { icon: 'Headphones', title: "Silent Disco", desc: "Creative wireless headphone solutions for after-parties and noise-sensitive zones." }
  ])));

  const specs = JSON.parse(getContentValue('sound_specs', JSON.stringify([
    { label: "Hardware Ecosystem", value: "JBL Professional / RCF / Yamaha" },
    { label: "Guest Capacity", value: "Up to 5000+ per setup" },
    { label: "Mixing Protocol", value: "Dante Digital Audio Network" },
    { label: "Processing", value: "Real-time Acoustic Analytics" }
  ])));

  const iconMap: any = { Waves, Sliders, Radio, Music, Volume2, Activity, Headphones };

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
                alt="Elite Sound Production" 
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
                {headline.includes('Sound') ? (
                  <>Elite <span className="text-[#D4af37] font-bold not-italic">Sound</span></>
                ) : headline}
              </h1>
            </motion.div>
          </div>
        </section>

        {/* --- AUDIO STACK SECTION --- */}
        <section className="py-24 md:py-40">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
              <motion.div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-px w-12 bg-[#D4af37]" />
                  <p className="font-body text-xs uppercase tracking-[0.5em] text-[#D4af37]">Precision Engineering</p>
                </div>
                <h2 className="font-display text-4xl md:text-6xl font-bold mb-8">{stackHeadline}</h2>
                <p className="font-body text-white/60 text-lg leading-relaxed mb-12">
                  {stackDescription}
                </p>
                
                <div className="space-y-8">
                  {features.map((feature: any, i: number) => {
                    const Icon = iconMap[feature.icon] || Waves;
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
                className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-black/20 aspect-square flex items-center justify-center"
              >
                {stackImage ? (
                  <>
                    <img 
                      src={stackImage} 
                      alt="Sound System Setup" 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  </>
                ) : (
                  <span className="text-white/20 font-display text-xs uppercase tracking-widest text-center px-6">
                    Please Upload Stack Showcase Image
                  </span>
                )}
              </motion.div>
            </div>
          </div>
        </section>

        {/* --- SYSTEM CAPABILITIES --- */}
        <section className="py-24 md:py-40 bg-[#25080A]">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center mb-20">
              <p className="font-body text-xs uppercase tracking-[0.4em] text-[#D4af37] mb-4">The Rig</p>
              <h2 className="font-display text-4xl md:text-7xl font-light italic">
                {capabilitiesHeadline.includes('Sonic') ? (
                  <>Sonic <span className="font-bold not-italic">Superiority</span></>
                ) : capabilitiesHeadline}
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {capabilities.map((item: any, i: number) => {
                const Icon = iconMap[item.icon] || Volume2;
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
            <h3 className="font-display text-3xl font-bold mb-12 text-center">Audio Standards</h3>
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
            Hear the <span className="text-[#D4af37] font-bold not-italic">Difference.</span>
          </h2>
          <a
            href="/contact"
            className="bg-[#D4af37] text-black hover:bg-white transition-all px-12 py-5 rounded-full font-body text-xs uppercase tracking-widest font-bold"
          >
            Request Audio Consultation
          </a>
        </section>

      </div>
    </MainLayout>
  );
};
export default Sound;
