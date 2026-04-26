import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Mic2, Sparkles, Zap, Flame } from "lucide-react";
import { useState, useEffect } from "react";
import api from "../lib/api";

const ProductionSection = () => {
   const [headline, setHeadline] = useState("The Art of Light & Fireworks");
  const [description, setDescription] = useState("Transforming the night sky into a cinematic masterpiece through intelligent light design and breathtaking pyrotechnics.");
  const [image, setImage] = useState("https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop");
  const [featuresData, setFeaturesData] = useState([
    { title: 'Grand Pyrotechnics', description: 'Spectacular firework displays and aerial narratives that transform the sky into a masterpiece.', icon: 'fire' },
    { title: 'Intelligent Lighting', description: 'Luminous architecture and laser designs that sync perfectly with the rhythm of your celebration.', icon: 'light' },
    { title: 'Atmospheric Magic', description: 'Creating breathtaking moments with cold fire pyrotechnics, CO2 jets, and professional stage fog.', icon: 'sfx' },
    { title: 'Spectacle Sync', description: 'Flawless synchronization between intelligent lighting, pyrotechnics, and concert-level audio.', icon: 'sync' }
  ]);

  const getIcon = (type: string) => {
    switch(type) {
      case 'fire': return <Flame size={36} strokeWidth={1} />;
      case 'light': return <Zap size={36} strokeWidth={1} />;
      case 'sfx': return <Sparkles size={36} strokeWidth={1} />;
      case 'sync': return <Mic2 size={36} strokeWidth={1} />;
      default: return <Zap size={36} strokeWidth={1} />;
    }
  };

  useEffect(() => {
    const fetchProduction = async () => {
      try {
        const response = await api.get('/content');
        const headlineItem = response.data.find((item: any) => item.key === 'production_headline');
        const descItem = response.data.find((item: any) => item.key === 'production_description');
        const imageItem = response.data.find((item: any) => item.key === 'production_main_image');
        const featuresItem = response.data.find((item: any) => item.key === 'production_features');
        
        if (headlineItem) setHeadline(headlineItem.value);
        if (descItem) setDescription(descItem.value);
        if (imageItem) setImage(imageItem.value);
        if (featuresItem) setFeaturesData(featuresItem.value);
      } catch (error) {
        console.error("Failed to load production content:", error);
      }
    };
    fetchProduction();
  }, []);
  
  const isVideo = (url: string) => {
    return url?.match(/\.(mp4|webm|mov|ogg)$/i) || url?.includes('video/upload');
  };

  return (
    <section className="relative bg-black py-24 md:py-48 overflow-hidden text-white">
      <div className="absolute inset-0 bg-radial-gold opacity-10" />
      <div className="mx-auto max-w-7xl px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">

          {/* Left: Highlight Media */}
          <div className="w-full lg:w-5/12 relative">
            <motion.div
              className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10"
            >
              {isVideo(image) ? (
                <video
                  src={image}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="h-full w-full object-cover transition-all duration-1000"
                />
              ) : (
                <img
                  src={image}
                  alt="Mirasco Fireworks & Light Setup"
                  className="h-full w-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-1000"
                />
              )}

              {/* Floating Badge */}
              <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[85%]">
                <div className="bg-primary p-6 rounded-xl shadow-2xl flex flex-col gap-1 glow-gold-strong transition-transform group-hover:scale-105 duration-700">
                  <p className="text-black font-display text-2xl font-black italic tracking-tighter uppercase">Light & Pyro</p>
                  <p className="text-black/70 font-body text-[10px] uppercase tracking-widest font-bold text-center">Cinematic Sky Design</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: Content Grid */}
          <div className="w-full lg:w-7/12">
            <motion.div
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
                to="/lights"
                className="inline-flex items-center gap-3 bg-primary text-black hover:bg-white transition-all px-10 py-5 rounded-full font-body text-[10px] uppercase tracking-[0.3em] font-bold shadow-2xl"
              >
                Experience the Spectacle
              </Link>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              {featuresData.map((item: any, i: number) => (
                <motion.div
                  key={i}
                  className="bg-white/5 p-8 rounded-2xl border border-white/5 hover:bg-white/10 transition-all group"
                >
                  <div className="mb-6 text-primary group-hover:scale-110 transition-transform duration-500">
                    {getIcon(item.icon)}
                  </div>
                  <h3 className="font-display text-xl font-bold mb-3 tracking-tight uppercase">
                    {item.title}
                  </h3>
                  <p className="font-body text-sm text-white/40 leading-relaxed">
                    {item.description}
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
