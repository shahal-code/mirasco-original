import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Mic2, Sparkles, Sliders, Zap } from "lucide-react";
import { useState, useEffect } from "react";
import api from "../lib/api";

const features = [
  {
    icon: Mic2,
    title: "Audio Engineering",
    desc: "State-of-the-art sound systems for grand concert-level venues and intimate gatherings."
  },
  {
    icon: Sparkles,
    title: "Visual SFX",
    desc: "Breathtaking atmospheres with cold pyrotechnics, CO2 jets, and professional stage fog."
  },
  {
    icon: Sliders,
    title: "Technical Production",
    desc: "Seamless synchronization of complex audio-visual flows and precise stage management."
  },
  {
    icon: Zap,
    title: "Intelligent Lighting",
    desc: "Dynamic light architecture designed to enhance every beat and emotional milestone."
  }
];

const ProductionSection = () => {
  const [headline, setHeadline] = useState("Production & SFX Mastery");
  const [description, setDescription] = useState("Impactful soundscapes and breathtaking effects that define the atmosphere of every grand milestone.");
  const [image, setImage] = useState("https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=2070&auto=format&fit=crop");

  useEffect(() => {
    const fetchProduction = async () => {
      try {
        const response = await api.get('/content/production');
        const headlineItem = response.data.find((item: any) => item.key === 'production_headline');
        const descItem = response.data.find((item: any) => item.key === 'production_description');
        const imageItem = response.data.find((item: any) => item.key === 'production_main_image');
        if (headlineItem) setHeadline(headlineItem.value);
        if (descItem) setDescription(descItem.value);
        if (imageItem) setImage(imageItem.value);
      } catch (error) {
        console.error("Failed to load production content:", error);
      }
    };
    fetchProduction();
  }, []);
  return (
    <section className="relative bg-black py-24 md:py-48 overflow-hidden text-white">
      <div className="absolute inset-0 bg-radial-gold opacity-10" />
      <div className="mx-auto max-w-7xl px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          
          {/* Left: Highlight Image */}
          <div className="w-full lg:w-5/12 relative">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10"
            >
              <img 
                src={image} 
                alt="Mirasco SFX & Audio Setup" 
                className="h-full w-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-1000"
              />
              
              {/* Floating Badge */}
              <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[85%]">
                <div className="bg-primary p-6 rounded-xl shadow-2xl flex flex-col gap-1 glow-gold-strong transition-transform group-hover:scale-105 duration-700">
                  <p className="text-black font-display text-2xl font-black italic tracking-tighter">SFX & SOUND</p>
                  <p className="text-black/70 font-body text-[10px] uppercase tracking-widest font-bold">Ultra-HD Audio Capture</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: Content Grid */}
          <div className="w-full lg:w-7/12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="h-px w-12 bg-primary" />
                <p className="font-body text-xs uppercase tracking-[0.5em] text-primary">Technical Excellence</p>
              </div>
              <h2 className="font-display text-5xl md:text-8xl font-light italic leading-tight mb-8">
                {headline}
              </h2>
              <p className="font-body text-white/60 text-lg leading-relaxed max-w-xl italic mb-10">
                "{description}"
              </p>
              
              <Link
                to="/sound"
                className="inline-flex items-center gap-3 bg-primary text-black hover:bg-white transition-all px-10 py-5 rounded-full font-body text-[10px] uppercase tracking-[0.3em] font-bold shadow-2xl"
              >
                Discover our Sound System
              </Link>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              {features.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.8 }}
                  viewport={{ once: true }}
                  className="bg-white/5 p-8 rounded-2xl border border-white/5 hover:bg-white/10 transition-all group"
                >
                  <div className="mb-6 text-primary group-hover:scale-110 transition-transform duration-500">
                    <item.icon size={36} strokeWidth={1} />
                  </div>
                  <h3 className="font-display text-xl font-bold mb-3 tracking-tight">
                    {item.title}
                  </h3>
                  <p className="font-body text-sm text-white/40 leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ProductionSection;
