"use client";

import { motion } from "framer-motion";
import { Star, Target, Sparkles, Award, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useContent } from "../hooks/useContent";

import Image from "next/image";

const AboutSection = () => {
  const { getContentValue } = useContent();

  const headline = getContentValue('about_headline', 'Directing the Extraordinary.');
  const description = getContentValue('about_description', 'In the world of Mirasco, every event is a narrative waiting to be told. We view hospitality as an art form and stage design as architecture.');
  const paragraph = getContentValue('about_paragraph', 'For over a decade, we have been the silent architects behind the region\'s most prestigious gatherings. Our journey is defined by a relentless pursuit of cinematic perfection.');
  const image = getContentValue('about_image', '');
  const sinceYear = getContentValue('about_since_year', '2014');
  const sinceText = getContentValue('about_since_text', 'Kerala\'s premier cinematic event production house.');
  const featuresData = getContentValue('about_features', [
    { title: 'DIRECTORIAL VISION', description: 'We treat every event like a cinematic production, focusing on lighting, sound, and narrative flow.', icon: 'vision' },
    { title: 'ARTISAN HOSPITALITY', description: 'Our catering is a performance of flavors, rooted in Kerala\'s heritage and elevated for the modern palate.', icon: 'hospitality' },
    { title: 'ELITE PRODUCTION', description: 'From architectural stage design to immersive sound systems, we build the worlds where memories happen.', icon: 'production' }
  ]);

  const getIcon = (type: string) => {
    switch (type) {
      case 'vision': return <Target className="w-6 h-6" />;
      case 'hospitality': return <Sparkles className="w-6 h-6" />;
      case 'production': return <Award className="w-6 h-6" />;
      default: return <Star className="w-6 h-6" />;
    }
  };

  return (
    <section id="about" className="relative bg-[#0D0D0D] py-24 md:py-40 overflow-hidden border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start mb-32">

          {/* Content Left */}
          <div className="flex flex-col pt-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="font-body text-[10px] uppercase tracking-[0.6em] text-[#E8D5B5] mb-8 block font-black">The Mirasco Narrative</span>
              <h2 className="font-display text-5xl md:text-8xl font-light italic leading-[0.95] text-white mb-12 tracking-tighter">
                {headline}
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="font-body text-xl md:text-2xl text-white/60 leading-relaxed italic mb-16 border-l border-[#E8D5B5]/30 pl-8"
            >
              "{description}"
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="space-y-8"
            >
              <p className="font-body text-base md:text-lg text-white/40 max-w-xl leading-relaxed font-light">
                {paragraph}
              </p>

              <Link href="/contact" className="inline-flex items-center gap-4 text-[#E8D5B5] font-body text-[10px] uppercase tracking-[0.4em] font-black group pt-4">
                The Heritage <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
              </Link>
            </motion.div>
          </div>

          {/* Cinematic Gallery Right */}
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 1.1 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2 }}
              className="relative aspect-[4/5] overflow-hidden rounded-sm grayscale-[0.5] hover:grayscale-0 transition-all duration-1000"
            >
              {image ? (
                <Image
                  src={image}
                  alt="Mirasco Production"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-12 text-center space-y-6 bg-white/5">
                  <div className="w-20 h-20 rounded-full border border-[#E8D5B5]/20 flex items-center justify-center">
                    <Target className="text-[#E8D5B5]/40" size={32} strokeWidth={1} />
                  </div>
                  <div>
                    <p className="font-body text-[10px] uppercase tracking-[0.5em] text-[#E8D5B5] font-black italic mb-2">Narrative Image Pending</p>
                    <p className="font-body text-xs text-white/20 leading-relaxed max-w-xs mx-auto">Please upload a hallmark brand image from the Admin Panel.</p>
                  </div>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-transparent opacity-60" />
            </motion.div>

            {/* Floating Info Card */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 1 }}
              className="absolute -bottom-10 -left-10 bg-[#1A1A1A] p-8 border border-white/5 shadow-2xl max-w-[280px]"
            >
              <p className="font-display text-4xl font-bold text-[#E8D5B5] mb-2">Since {sinceYear}</p>
              <p className="font-body text-[10px] uppercase tracking-[0.3em] text-white/40 font-bold leading-tight">
                {sinceText}
              </p>
            </motion.div>
          </div>
        </div>

        {/* Cinematic Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-40">
          {featuresData.map((item: any, i: number) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="group p-8 border-l border-white/5 hover:border-[#E8D5B5]/30 transition-all"
            >
              <div className="text-[#E8D5B5] mb-8 opacity-40 group-hover:opacity-100 transition-opacity">
                {getIcon(item.icon)}
              </div>
              <h3 className="font-display text-2xl font-bold text-white mb-4 italic uppercase tracking-tighter">
                {item.title}
              </h3>
              <p className="font-body text-sm text-white/40 leading-relaxed font-light">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Decorative vertical lines */}
      <div className="absolute left-[10%] top-0 w-px h-full bg-white/[0.03] pointer-events-none" />
      <div className="absolute left-[20%] top-0 w-px h-full bg-white/[0.03] pointer-events-none" />
    </section>
  );
};

export default AboutSection;
