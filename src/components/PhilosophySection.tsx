import { motion } from "framer-motion";
import { Star, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const brands = [
  { name: "Luxury Weddings", logo: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070" },
  { name: "Corporate Galas", logo: "https://images.unsplash.com/photo-1540575861501-7ad058a64234?q=80&w=2070" },
  { name: "Private Estates", logo: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070" },
  { name: "Arena Concerts", logo: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070" }
];

const PhilosophySection = () => {
  return (
    <section className="relative bg-black py-32 md:py-48 overflow-hidden text-white border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6 relative z-10">
        
        {/* Top Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-4 mb-8">
              <Star className="text-primary" size={14} />
              <p className="font-body text-[10px] uppercase tracking-[0.5em] text-primary font-black italic">The Mirasco Standard</p>
            </div>
            <h2 className="font-display text-5xl md:text-8xl font-light italic tracking-tighter leading-[0.9]">
              Trust in <span className="font-bold not-italic">Legacy.</span>
            </h2>
          </motion.div>
          <p className="font-body text-white/30 text-[10px] uppercase tracking-[0.3em] max-w-[250px] leading-relaxed font-black">
            Endorsed by the region's most discerning families and corporate institutions.
          </p>
        </div>

        {/* Brand/Trust Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 mb-32">
          {brands.map((brand, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative aspect-square bg-[#0A0A0A] border border-white/5 overflow-hidden flex items-center justify-center grayscale transition-all duration-700 hover:grayscale-0 hover:border-primary/20"
            >
              <img src={brand.logo} alt={brand.name} className="w-full h-full object-cover opacity-20 group-hover:opacity-60 transition-opacity" />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors" />
              <span className="absolute bottom-6 left-6 font-body text-[9px] uppercase tracking-widest text-white/40 group-hover:text-primary transition-colors font-black italic">{brand.name}</span>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative bg-[#111] border border-white/10 p-12 md:p-24 overflow-hidden rounded-2xl group"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 blur-[120px] rounded-full -mr-48 -mt-48 transition-all group-hover:bg-primary/10" />
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12 text-center md:text-left">
            <div className="space-y-6">
              <h3 className="font-display text-4xl md:text-6xl font-light italic tracking-tight">Ready to direct your <span className="font-bold not-italic">next masterpiece?</span></h3>
              <p className="font-body text-white/40 text-sm tracking-widest uppercase italic">Inquire today for bespoke event architecture.</p>
            </div>
            <Link to="/contact" className="group/btn relative px-12 py-6 bg-primary text-black font-body text-[10px] uppercase tracking-[0.4em] font-black hover:bg-white transition-all inline-flex items-center gap-4">
              Reserve Event <ArrowUpRight size={16} />
            </Link>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default PhilosophySection;
