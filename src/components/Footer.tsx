import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Instagram, Facebook, Twitter, Youtube, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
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
    <footer className="relative bg-background border-t border-primary/10 pt-20 pb-10 overflow-hidden">
      <div className="absolute inset-0 bg-radial-gold opacity-5" />
      
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand Column */}
          <div className="flex flex-col gap-6">
            <div className="flex flex-col">
              <span className="font-display text-2xl font-bold tracking-tighter text-white">MIRASCO</span>
              <span className="font-body text-[8px] uppercase tracking-[0.4em] text-primary">Events & Experiences</span>
            </div>
            <p className="font-body text-sm text-muted-foreground leading-relaxed">
              Based in Kozichena, Kerala, we craft luxury event experiences across the globe. From grand stage architecture to elite sound and lighting productions.
            </p>
            <div className="flex gap-4">
              {socials.map((s, i) => (
                <motion.a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -5, color: "var(--primary)" }}
                  className="text-muted-foreground transition-colors"
                  aria-label={s.name}
                >
                  <s.icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-6">
            <h4 className="font-display text-xl font-bold text-white">Quick Links</h4>
            <ul className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="font-body text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-6 text-left">
            <h4 className="font-display text-xl font-bold text-white">Contact Us</h4>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-primary mt-1 shrink-0" />
                <p className="font-body text-sm text-muted-foreground">Kozichena, Kerala<br />India</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-primary shrink-0" />
                <p className="font-body text-sm text-muted-foreground">+91 98XXX XXXXX</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-primary shrink-0" />
                <p className="font-body text-sm text-muted-foreground">info@mirascoevents.com</p>
              </div>
            </div>
          </div>

          {/* Newsletter / Inquiry */}
          <div className="flex flex-col gap-6">
            <h4 className="font-display text-xl font-bold text-white">Inquiries</h4>
            <p className="font-body text-sm text-muted-foreground">Ready to start planning your next extraordinary event?</p>
            <button className="glass-panel border-primary/30 rounded-full px-8 py-3 font-body text-[10px] uppercase tracking-widest text-primary hover:glow-gold transition-all self-start">
              Get an Estimate
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-primary/5 gap-4">
          <p className="font-body text-[10px] uppercase tracking-widest text-muted-foreground text-center md:text-left">
            © {currentYear} Mirasco Events & Catering. All rights reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" className="font-body text-[10px] uppercase tracking-widest text-muted-foreground hover:text-primary">Privacy Policy</a>
            <a href="#" className="font-body text-[10px] uppercase tracking-widest text-muted-foreground hover:text-primary">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
