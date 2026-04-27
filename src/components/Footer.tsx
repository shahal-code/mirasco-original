import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Instagram, Facebook, Twitter, Youtube, Mail, Phone, MapPin } from "lucide-react";
import { useSettings } from "../hooks/useSettings";

const Footer = () => {
  const { settings } = useSettings();
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Stages", href: "/stages" },
    { name: "Sound", href: "/sound" },
    { name: "Lights", href: "/lights" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const socials = [
    { icon: Instagram, href: "https://www.instagram.com/mirasco_events", name: "Instagram" },
    { icon: Facebook, href: "#", name: "Facebook" },
    { icon: Twitter, href: "#", name: "X (Twitter)" },
    { icon: Youtube, href: "#", name: "YouTube" },
  ];

  return (
    <footer className="relative bg-background border-t border-border pt-24 pb-12 overflow-hidden transition-colors duration-500">
      {/* Decorative Brand Watermark */}
      <div className="absolute bottom-0 left-0 w-full opacity-[0.01] pointer-events-none select-none z-0">
        <p className="font-display text-[20vw] font-black text-center uppercase tracking-tighter leading-none translate-y-1/2 text-foreground">MIRASCO</p>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          {/* Brand Column */}
          <div className="flex flex-col gap-8">
            <div className="flex flex-col">
              <span className="font-display text-3xl font-bold tracking-tighter text-foreground">MIRASCO</span>
              <span className="font-body text-[8px] uppercase tracking-[0.5em] text-primary font-black">Events & Experiences</span>
            </div>
            <p className="font-body text-sm text-foreground/40 leading-relaxed font-light italic">
              "We don't just manage events; we direct masterpieces of hospitality and design. Based in Kerala, operating globally."
            </p>
            <div className="flex gap-6">
              {socials.map((s, i) => (
                <motion.a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, color: "hsl(var(--primary))" }}
                  className="text-foreground/30 transition-colors"
                  aria-label={s.name}
                >
                  <s.icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-8">
            <h4 className="font-body text-[10px] uppercase tracking-[0.4em] text-primary font-black">Navigation</h4>
            <ul className="flex flex-col gap-5">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="font-body text-xs text-foreground/40 hover:text-foreground transition-colors uppercase tracking-widest">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-8">
            <h4 className="font-body text-[10px] uppercase tracking-[0.4em] text-primary font-black">Studio</h4>
            <div className="flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <MapPin size={16} className="text-primary mt-0.5 shrink-0" />
                <p className="font-body text-xs text-foreground/40 leading-relaxed tracking-wide">
                  Kerala Perummanna<br />India
                </p>
              </div>
              <div className="flex items-center gap-4">
                <Phone size={16} className="text-primary shrink-0" />
                <p className="font-body text-xs text-foreground/40 tracking-widest">+{settings?.whatsappCountryCode || "91"} {settings?.whatsappNumber || "9999 999 999"}</p>
              </div>
              <div className="flex items-center gap-4">
                <Mail size={16} className="text-primary shrink-0" />
                <p className="font-body text-xs text-foreground/40 tracking-widest italic">eventsmirasco@gmail.com</p>
              </div>
            </div>
          </div>

          {/* Newsletter / Inquiry */}
          <div className="flex flex-col gap-8">
            <h4 className="font-body text-[10px] uppercase tracking-[0.4em] text-primary font-black">Direct Access</h4>
            <p className="font-body text-xs text-foreground/40 leading-relaxed font-light italic">
              Ready to begin your cinematic journey with us?
            </p>
            <Link to="/book" className="inline-flex items-center justify-center bg-foreground/5 border border-foreground/10 rounded-sm px-8 py-4 font-body text-[10px] uppercase tracking-[0.3em] text-primary hover:bg-foreground hover:text-background transition-all font-black">
              Book a Session
            </Link>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-border gap-6">
          <p className="font-body text-[9px] uppercase tracking-[0.3em] text-foreground/20 text-center md:text-left">
            © {currentYear} Mirasco Events & Catering · Directed by Excellence
          </p>
          <div className="flex gap-10">
            <a href="#" className="font-body text-[9px] uppercase tracking-[0.3em] text-foreground/20 hover:text-foreground">Privacy</a>
            <a href="#" className="font-body text-[9px] uppercase tracking-[0.3em] text-foreground/20 hover:text-foreground">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
