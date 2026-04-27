import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useContent } from "../hooks/useContent";

const PhilosophySection = () => {
  const { getContentValue } = useContent();
  const flyerImage = getContentValue('philosophy_flyer_image', '');

  return (
    <section className="relative bg-[#FCF9F5] py-24 md:py-40 overflow-hidden text-[#1A0406]">
      <div className="mx-auto max-w-7xl px-6 relative z-10">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

          {/* Left Side: Text Content */}
          <div className="flex flex-col">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="font-body text-[10px] uppercase tracking-[0.4em] text-[#D4AF37] font-black mb-10"
            >
              Our Philosophy
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="font-display text-6xl md:text-8xl leading-[0.9] mb-12 tracking-tighter uppercase font-bold"
            >
              Trust Us <br />
              With <br />
              <span className="text-[#D4AF37] italic font-light">Your <br /> Moments</span>
            </motion.h2>

            <div className="space-y-8 mb-16 max-w-xl">
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="font-body text-base md:text-lg leading-relaxed text-[#1A0406]/70"
              >
                At Mirasco Events & Catering, we believe that a truly grand occasion is a masterpiece of precision, passion, and professional artistry. Our philosophy is rooted in the pursuit of perfection—where every flavor, every floral arrangement, and every interaction is curated to transcend the ordinary.
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="font-body text-base md:text-lg leading-relaxed text-[#1A0406]/70"
              >
                For over a decade, we have been the silent architects behind Kerala's most prestigious gatherings. We don't just manage events; we cultivate experiences that resonate with elegance and heritage, ensuring that your legacy is celebrated with the dignity it deserves.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <Link
                to="/contact"
                className="inline-flex items-center gap-4 bg-[#5C161C] text-white hover:bg-[#1A0406] transition-all px-12 py-6 rounded-sm font-body text-xs uppercase tracking-widest font-bold shadow-xl"
              >
                Book Catering Services <ArrowRight size={18} />
              </Link>
            </motion.div>

            {/* Bottom Accents */}
            <div className="mt-24 pt-12 border-t border-[#1A0406]/10 flex gap-16">
              <div className="flex flex-col gap-1">
                <p className="font-display text-2xl font-bold uppercase tracking-tighter">Bespoke</p>
                <p className="font-body text-[9px] uppercase tracking-widest text-[#D4AF37] font-black">Uniquely Yours</p>
              </div>
              <div className="flex flex-col gap-1">
                <p className="font-display text-2xl font-bold uppercase tracking-tighter">Exquisite</p>
                <p className="font-body text-[9px] uppercase tracking-widest text-[#D4AF37] font-black">Artisan Quality</p>
              </div>
            </div>
          </div>

          {/* Right Side: Flyer Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            {/* Elegant Frame */}
            <div className="absolute inset-0 border border-[#D4AF37]/30 translate-x-4 translate-y-4 rounded-sm" />
            <div className="relative aspect-square overflow-hidden shadow-2xl rounded-sm border-4 border-white bg-white/5 flex items-center justify-center">
              {flyerImage ? (
                <>
                  <img
                    src={flyerImage}
                    alt="Philosophy Flyer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A0406]/20 to-transparent" />
                </>
              ) : (
                <div className="flex flex-col items-center gap-4 text-[#1A0406]/20">
                  <p className="font-body text-[10px] uppercase tracking-widest font-black">Flyer Media Pending</p>
                </div>
              )}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default PhilosophySection;
