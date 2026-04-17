import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import api from "../lib/api";

const AboutSection = () => {
  const [headline, setHeadline] = useState("Mastering the Cinematic Stage.");
  const [description, setDescription] = useState("At Mirasco Events, we define the intersection of world-class architecture and advanced production.");

  useEffect(() => {
    const fetchAbout = async () => {
      try {
        const response = await api.get('/content/about');
        const headlineItem = response.data.find((item: any) => item.key === 'about_headline');
        const descItem = response.data.find((item: any) => item.key === 'about_description');
        if (headlineItem) setHeadline(headlineItem.value);
        if (descItem) setDescription(descItem.value);
      } catch (error) {
        console.error("Failed to load about content:", error);
      }
    };
    fetchAbout();
  }, []);
  return (
    <section id="about" className="relative bg-background py-24 md:py-40 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
          {/* Left Side: Images/Creative elements */}
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="relative aspect-square overflow-hidden rounded-3xl border border-primary/20 shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2070&auto=format&fit=crop" 
                alt="Luxury event layout" 
                className="h-full w-full object-cover grayscale-[0.5] hover:grayscale-0 transition-all duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
            </motion.div>
            
            {/* Small floating detail image/info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 1 }}
              viewport={{ once: true }}
              className="absolute -bottom-10 -right-6 md:-right-12 glass-panel p-6 rounded-2xl border border-primary/30 max-w-[200px] hidden sm:block"
            >
              <p className="font-display text-4xl font-bold text-primary mb-1">12+</p>
              <p className="font-body text-[10px] uppercase tracking-widest text-muted-foreground">Years of Award-Winning event management</p>
            </motion.div>
          </div>

          {/* Right Side: Content */}
          <div className="flex flex-col gap-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <p className="font-body text-xs uppercase tracking-[0.5em] text-primary mb-8 font-bold">The Mirasco Legacy</p>
              <h2 className="font-display text-5xl md:text-9xl font-light italic leading-[0.9] text-foreground mb-10 tracking-tighter">
                {headline.split(' ').map((word, i) => (
                   word.toLowerCase() === 'cinematic' 
                   ? <span key={i} className="text-gradient-gold block font-bold not-italic font-display">{word} </span>
                   : <span key={i}>{word} </span>
                ))}
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              viewport={{ once: true }}
              className="font-body text-xl text-muted-foreground leading-relaxed md:text-2xl italic opacity-80"
            >
              "{description}"
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              viewport={{ once: true }}
              className="flex flex-col gap-6"
            >
              <div className="flex items-start gap-4">
                <div className="h-px w-8 bg-primary mt-3" />
                <p className="font-body text-sm text-foreground/80">From massive stadium-level stage architecture to intimate, acoustically perfect wedding celebrations, we orchestrate every technical detail with surgical precision.</p>
              </div>
              <div className="flex items-start gap-4">
                <div className="h-px w-8 bg-primary mt-3" />
                <p className="font-body text-sm text-foreground/80">Our mission is simple: to push the boundaries of technical production and create experiences that leave an indelible mark on the soul.</p>
              </div>
            </motion.div>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="mt-8 border border-primary/30 rounded-full px-10 py-4 font-body text-xs uppercase tracking-widest text-primary hover:bg-primary/5 transition-all self-start"
            >
              Our Story
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
