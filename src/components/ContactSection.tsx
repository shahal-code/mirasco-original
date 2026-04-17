import { motion } from "framer-motion";
import { Instagram, Mail, MessageCircle, MapPin, ArrowRight } from "lucide-react";
import { useSettings } from "../hooks/useSettings";

interface ContactSectionProps {
  onBookClick?: () => void;
}

const ContactSection = ({ onBookClick }: ContactSectionProps) => {
  const { getFullWhatsAppNumber } = useSettings();

  const handleWhatsApp = () => {
    const fullNumber = getFullWhatsAppNumber() || "919000000000";
    window.open(`https://wa.me/${fullNumber}`, "_blank");
  };

  const contactMethods = [
    {
      icon: MessageCircle,
      title: "WhatsApp Concierge",
      value: "Direct Consultation",
      action: handleWhatsApp,
      color: "hover:text-[#25D366]",
      tag: "Fastest Response"
    },
    {
      icon: Mail,
      title: "Email Inquiries",
      value: "info@mirascoevents.com",
      action: () => window.location.href = "mailto:info@mirascoevents.com",
      color: "hover:text-primary",
      tag: "Professional"
    },
    {
      icon: Instagram,
      title: "Instagram",
      value: "@mirasco_events",
      action: () => window.open("https://www.instagram.com/mirasco_events", "_blank"),
      color: "hover:text-[#E4405F]",
      tag: "Full Portfolio"
    }
  ];

  return (
    <section className="relative py-24 md:py-48 overflow-hidden">
      <div className="absolute inset-0 bg-radial-gold opacity-5" />
      
      <div className="mx-auto max-w-7xl px-6 relative z-10">
        <div className="text-center mb-24">
          <motion.p
            initial={{ opacity: 0, tracking: "0.2em" }}
            whileInView={{ opacity: 1, tracking: "0.8em" }}
            viewport={{ once: true }}
            className="mb-8 font-body text-xs uppercase text-primary font-bold"
          >
            Connect With Us
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="font-display text-5xl md:text-9xl font-light italic text-foreground tracking-tighter leading-none"
          >
            Direct <span className="text-gradient-gold block md:inline font-bold not-italic">Lines.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {contactMethods.map((method, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              viewport={{ once: true }}
              onClick={method.action}
              className={`glass-panel group relative p-10 md:p-14 rounded-[3rem] border border-primary/10 cursor-pointer overflow-hidden transition-all duration-700 bg-black/20 ${method.color}`}
            >
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              <div className="mb-10 text-primary group-hover:scale-110 transition-transform duration-700">
                <method.icon size={48} strokeWidth={1} />
              </div>
              
              <div className="flex flex-col gap-2 mb-8">
                <span className="font-body text-[10px] uppercase tracking-widest text-muted-foreground opacity-60 font-bold">{method.tag}</span>
                <h3 className="font-display text-2xl font-bold text-foreground">{method.title}</h3>
              </div>
              
              <p className="font-body text-lg text-muted-foreground group-hover:text-foreground transition-colors break-words">
                {method.value}
              </p>
              
              <div className="mt-10 h-px w-8 bg-primary/30 group-hover:w-full transition-all duration-700" />
            </motion.div>
          ))}
        </div>

        {/* Global Action */}
        <div className="mt-32 text-center">
          <div className="inline-flex flex-col items-center gap-12">
            <div className="flex flex-col items-center gap-4">
              <MapPin size={24} className="text-primary opacity-40" />
              <p className="font-body text-sm uppercase tracking-[0.4em] text-muted-foreground">Kozichena, Kerala, India</p>
            </div>
            
            <motion.button
              onClick={onBookClick}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary text-black px-16 py-6 rounded-full font-body text-xs uppercase tracking-[0.3em] font-bold shadow-[0_20px_50px_rgba(212,175,55,0.3)] hover:bg-white transition-all flex items-center gap-4 group"
            >
              Start a Bespoke Project
              <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
