import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, MessageSquare, Calendar, Home, Phone, Instagram, Sun, Moon } from "lucide-react";
import clientLogo from "@/assets/mirasco-logo-transparent.png";
import { useSettings } from "../hooks/useSettings";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLightMode, setIsLightMode] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Theme Toggle Logic
  useEffect(() => {
    if (isLightMode) {
      document.documentElement.classList.add('light');
    } else {
      document.documentElement.classList.remove('light');
    }
  }, [isLightMode]);

  const navLinks = [
    { name: "Stages", href: "/stages" },
    { name: "Sound", href: "/sound" },
    { name: "About", href: "/about" },
    { name: "Lights", href: "/lights" },
    { name: "Contact", href: "/contact" },
  ];

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/' || location.pathname === '/preview' || location.pathname === '/home';
    }
    return location.pathname === path;
  };

  const { settings } = useSettings();

  return (
    <>
      {/* Desktop Top Navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 hidden md:block ${isScrolled ? "py-3" : "py-6"
          }`}
      >
        <div className="mx-auto max-w-7xl px-8 flex items-center justify-between">
          <Link to="/" className="relative z-[110]">
            <img src={clientLogo} alt="Mirasco" className="h-10 w-auto object-contain" />
          </Link>

          <div className={`flex items-center gap-12 px-10 py-4 rounded-full transition-all duration-500 ${isScrolled ? "bg-foreground/5 backdrop-blur-2xl border border-foreground/10 shadow-2xl" : "bg-transparent"
            }`}>
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={`font-body text-[10px] uppercase tracking-[0.3em] font-bold transition-colors ${isActive(link.href) ? "text-[#E8D5B5]" : "text-foreground/60 hover:text-foreground"
                  }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={() => setIsLightMode(!isLightMode)}
              className="p-2.5 rounded-full bg-foreground/5 text-foreground/40 hover:text-foreground hover:bg-foreground/10 transition-all duration-300"
              title={isLightMode ? "Dark Mode" : "Light Mode"}
            >
              {isLightMode ? <Moon size={18} /> : <Sun size={18} />}
            </button>
            <motion.a
              href="https://www.instagram.com/mirasco_events"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, color: "#E8D5B5" }}
              className="text-foreground/40 transition-colors"
            >
              <Instagram size={20} />
            </motion.a>
            <Link
              to="/book"
              className="bg-[#E8D5B5] text-black px-8 py-3 rounded-full font-body text-[10px] uppercase tracking-[0.2em] font-black hover:scale-105 transition-transform"
            >
              Reserve Event
            </Link>
          </div>
        </div>
      </nav>



      {/* Mobile Bottom-Docked Action Bar */}
      <nav className="fixed bottom-6 left-6 right-6 z-[100] md:hidden">
        <div className="bg-background/80 backdrop-blur-2xl border border-foreground/10 rounded-3xl p-3 flex items-center justify-between shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          <Link
            to="/"
            className={`p-4 rounded-2xl flex flex-col items-center gap-1 transition-all duration-300 ${
              isActive('/')
                ? 'bg-[#E8D5B5] text-black shadow-lg'
                : 'text-foreground/40 hover:text-foreground/60'
            }`}
          >
            <Home size={20} />
            <span className={`text-[8px] uppercase tracking-widest ${isActive('/') ? 'font-black' : 'font-bold'}`}>Home</span>
          </Link>

          <a href={`https://wa.me/${(settings?.whatsappCountryCode || "91")}${(settings?.whatsappNumber || "9000000000")}`} className="p-4 rounded-2xl flex flex-col items-center gap-1 text-foreground/40">
            <MessageSquare size={20} />
            <span className="text-[8px] uppercase tracking-widest font-bold">WhatsApp</span>
          </a>

          <Link
            to="/book"
            className={`p-4 rounded-2xl flex flex-col items-center gap-1 transition-all duration-300 ${
              isActive('/book')
                ? 'bg-[#E8D5B5] text-black shadow-lg'
                : 'text-foreground/40 hover:text-foreground/60'
            }`}
          >
            <Calendar size={20} />
            <span className={`text-[8px] uppercase tracking-widest ${isActive('/book') ? 'font-black' : 'font-bold'}`}>Book</span>
          </Link>

          <button
            onClick={() => setMobileMenuOpen(true)}
            className="p-4 rounded-2xl flex flex-col items-center gap-1 text-foreground/40"
          >
            <Menu size={20} />
            <span className="text-[8px] uppercase tracking-widest font-bold">Menu</span>
          </button>
        </div>
      </nav>

      {/* Fullscreen Mobile Menu (Triggered by Bottom Bar) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[120] bg-background flex flex-col p-10 md:hidden"
          >
            <div className="flex justify-between items-center mb-20">
              <img src={clientLogo} alt="Mirasco" className="h-8 w-auto invert-0 dark:invert-0 light:invert" />
              <button onClick={() => setMobileMenuOpen(false)} className="p-4 rounded-full bg-foreground/5 text-foreground">
                <X size={24} />
              </button>
            </div>

            <div className="flex flex-col gap-8">
              <div className="flex justify-between items-center mb-4">
                <p className="font-body text-[10px] uppercase tracking-[0.5em] text-[#E8D5B5]">Master Directory</p>
                <button
                  onClick={() => setIsLightMode(!isLightMode)}
                  className="p-3 rounded-full bg-foreground/5 text-foreground/40 hover:text-foreground transition-all"
                >
                  {isLightMode ? <Moon size={20} /> : <Sun size={20} />}
                </button>
              </div>
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    to={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-display text-5xl font-light italic text-foreground hover:text-[#E8D5B5] transition-colors"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="mt-auto pt-20 border-t border-foreground/5 flex flex-col gap-6">
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4 text-foreground/40">
                  <Phone size={16} />
                  <span className="font-body text-xs">+{settings?.whatsappCountryCode || "91"} {settings?.whatsappNumber || "9999 999 999"}</span>
                </div>
                <a 
                  href="https://www.instagram.com/mirasco_events" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 text-foreground/40 hover:text-[#E8D5B5] transition-colors"
                >
                  <Instagram size={16} />
                  <span className="font-body text-xs">@mirasco_events</span>
                </a>
              </div>
              <p className="font-body text-[10px] uppercase tracking-[0.3em] text-[#E8D5B5]">Kerala Perummanna</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
