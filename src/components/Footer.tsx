import { motion } from "framer-motion";
import { Instagram, Facebook, Twitter, Youtube, Mail, Phone, MapPin } from "lucide-react";

const socials = [
  { icon: Instagram, href: "#" },
  { icon: Facebook, href: "#" },
  { icon: Twitter, href: "#" },
  { icon: Youtube, href: "#" },
];

const Footer = () => {
  return (
    <footer className="relative border-t border-border/30 py-16">
      <div className="absolute inset-0 bg-radial-gold opacity-10" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="mb-12 flex flex-col items-center gap-6 text-center">
          <h3 className="text-gradient-gold font-display text-3xl font-bold">Mirasco Events</h3>
          <p className="max-w-md font-body text-sm text-muted-foreground">
            Crafting extraordinary experiences that transcend the ordinary.
          </p>
        </div>

        <div className="mb-12 flex flex-wrap items-center justify-center gap-8 font-body text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Mail size={14} className="text-primary" />
            hello@mirasco.events
          </div>
          <div className="flex items-center gap-2">
            <Phone size={14} className="text-primary" />
            +1 (234) 567-890
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={14} className="text-primary" />
            Worldwide
          </div>
        </div>

        <div className="mb-12 flex justify-center gap-4">
          {socials.map((s, i) => (
            <motion.a
              key={i}
              href={s.href}
              whileHover={{ scale: 1.2 }}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-all hover:border-primary hover:text-primary hover:glow-gold"
            >
              <s.icon size={18} />
            </motion.a>
          ))}
        </div>

        <div className="line-gold mx-auto mb-8 w-40" />

        <p className="text-center font-body text-xs text-muted-foreground">
          © 2026 Mirasco Events. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
