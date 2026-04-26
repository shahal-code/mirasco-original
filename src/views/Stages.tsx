"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import MainLayout from "@/layouts/MainLayout";
import { ArrowUpRight, Loader2 } from "lucide-react";
import api from "@/lib/api";

import Image from "next/image";

const Stages = () => {
  const [loading, setLoading] = useState(true);
  const [headline, setHeadline] = useState('Cinematic Stages');
  const [description, setDescription] = useState('Stage Architecture & Design');
  const [heroImage, setHeroImage] = useState('');
  const [gallery, setGallery] = useState<{ url: string; title: string }[]>([]);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const { data } = await api.get('/content');
        data.forEach((item: any) => {
          if (item.key === 'stages_headline') setHeadline(item.value || 'Cinematic Stages');
          if (item.key === 'stages_description') setDescription(item.value || 'Stage Architecture & Design');
          if (item.key === 'stages_hero_image') setHeroImage(item.value || '');
          if (item.key === 'stages_gallery') {
            try {
              setGallery(JSON.parse(item.value));
            } catch {
              setGallery([]);
            }
          }
        });
      } catch (err) {
        console.error('Failed to load stages content');
      } finally {
        setLoading(false);
      }
    };
    fetchContent();
  }, []);

  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-black">
        <Loader2 className="animate-spin text-primary" size={40} />
      </div>
    );
  }

  return (
    <MainLayout>
      <div className="bg-black text-white min-h-screen overflow-hidden selection:bg-primary/20 selection:text-primary">

        {/* --- RESTORED ORIGINAL HERO SECTION (INCREASED HEIGHT) --- */}
        <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
          <motion.div
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 4, ease: "linear" }}
            className="absolute inset-0 z-0 will-change-transform"
          >
            {heroImage ? (
              <Image
                src={heroImage}
                alt="Mirasco Stage Hero"
                fill
                priority
                className="object-cover opacity-70"
              />
            ) : (
              <div className="w-full h-full bg-black flex items-center justify-center border-b border-white/5">
                <p className="font-body text-[10px] uppercase tracking-[1em] text-white/20">Please upload a Hero Image in Admin</p>
              </div>
            )}
          </motion.div>
          
          {/* Black Vignette Gradient (Softer) */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
          <div className="absolute inset-0 bg-black/40 z-5" />

          <div className="relative z-20 text-center px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              <p className="font-body text-xs uppercase tracking-[0.5em] text-primary mb-6 font-bold">{description}</p>
              <h1 className="font-display text-5xl md:text-8xl font-light italic leading-tight">
                {(headline || "").split(' ').map((word, i) => (
                  <span key={i} className={i === 1 ? "text-primary font-bold not-italic" : ""}>
                    {word}{' '}
                  </span>
                ))}
              </h1>
            </motion.div>
          </div>
        </section>

        {/* --- STAGE WORKS GALLERY --- */}
        <section className="py-24 md:py-40 bg-black relative border-t border-white/5">
          <div className="mx-auto max-w-[1600px] px-6 relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-12">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-4"
              >
                <span className="font-body text-[10px] uppercase tracking-[0.5em] text-primary font-black block italic font-bold">Portfolio</span>
                <h2 className="font-display text-5xl md:text-8xl font-light italic tracking-tighter">Client <span className="font-bold not-italic">Works.</span></h2>
              </motion.div>
              <p className="font-body text-white/30 text-[10px] max-w-[200px] leading-relaxed font-black uppercase tracking-[0.3em]">
                Authentic structural designs from our most prestigious celebrations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {gallery.length > 0 ? (
                gallery.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: (i % 3) * 0.2 }}
                    className="group relative aspect-[4/5] overflow-hidden rounded-xl border border-white/5 bg-white/5"
                  >
                    <Image 
                      src={item.url} 
                      alt={item.title} 
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-all duration-1000 scale-[1.01] group-hover:scale-110" 
                    />
                    
                    {/* Cinematic Hover Gradients */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-700" />
                    
                    <div className="absolute bottom-0 left-0 p-10 w-full translate-y-4 group-hover:translate-y-0 transition-all duration-700">
                      <p className="font-body text-[10px] text-primary mb-2 uppercase tracking-[0.4em] font-black opacity-0 group-hover:opacity-100 transition-all delay-100 italic">Featured Architecture</p>
                      <h3 className="font-display text-3xl font-bold italic tracking-tight text-white">{item.title}</h3>
                    </div>

                    <div className="absolute top-10 right-10 w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all scale-75 group-hover:scale-100 duration-500 border border-white/10">
                      <ArrowUpRight size={20} />
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="col-span-full py-64 text-center border-2 border-dashed border-white/5 rounded-3xl bg-white/5 backdrop-blur-sm">
                  <p className="font-body text-[10px] uppercase tracking-[0.8em] text-primary font-black italic mb-4">Architecture Gallery Pending</p>
                  <p className="font-body text-xs text-white/30 max-w-xs mx-auto leading-relaxed">
                    Please upload your stage design works from the Admin Panel.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* --- FINAL CTA --- */}
        <section className="py-24 text-center">
          <h2 className="font-display text-3xl md:text-5xl font-light italic mb-12">
            Build your <span className="text-primary font-bold not-italic">Dream Stage.</span>
          </h2>
          <Link
            href="/contact"
            className="inline-flex items-center gap-4 bg-primary text-black hover:bg-white transition-all px-12 py-5 rounded-full font-body text-xs uppercase tracking-widest font-bold"
          >
            Start Designing <ArrowUpRight size={18} />
          </Link>
        </section>

      </div>
    </MainLayout>
  );
};

export default Stages;
