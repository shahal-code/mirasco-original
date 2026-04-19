import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Stages", href: "/stages" },
    { name: "Sound", href: "/sound" },
    { name: "Lights", href: "/lights" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          mobileMenuOpen
            ? "bg-background py-4 px-0"
            : isScrolled
              ? "bg-background/80 backdrop-blur-2xl py-4 border-b border-white/5 shadow-[0_8px_30px_rgba(0,0,0,0.3)]"
              : "bg-transparent py-8 border-b border-white/0"
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex flex-col cursor-pointer group reltive z-[60]"
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="relative"
            >
              <span className="font-display text-2xl md:text-3xl font-bold tracking-tighter text-white group-hover:text-primary transition-colors duration-500">MIRASCO</span>
              <span className="block font-body text-[8px] uppercase tracking-[0.5em] text-primary/80 group-hover:text-primary transition-colors duration-500">Events & Experiences</span>
              <div className="absolute -bottom-1 left-0 w-0 h-px bg-primary group-hover:w-full transition-all duration-700" />
            </motion.div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-16">
            {navLinks.map((link, i) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  to={link.href}
                  className={`font-body text-[10px] uppercase tracking-[0.3em] font-medium transition-all duration-500 ${
                    isActive(link.href) ? "text-primary tracking-[0.4em] font-bold" : "text-white/60 hover:text-primary hover:tracking-[0.4em]"
                  }`}
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <Link
                to="/book"
                className="relative group overflow-hidden border border-primary/30 rounded-full px-10 py-3 font-body text-[10px] uppercase tracking-[0.3em] font-black text-primary hover:text-black transition-all duration-500 flex items-center justify-center whitespace-nowrap"
              >
                {/* Hover Fill Effect */}
                <div className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out" />
                <span className="relative z-10">Book Now</span>
              </Link>
            </motion.div>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden relative z-[60] flex items-center justify-center rounded-full border border-white/20 bg-black/50 backdrop-blur-md px-5 py-2 transition-all hover:bg-white/10"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <motion.span
              key={mobileMenuOpen ? "close" : "menu"}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="font-body text-[10px] uppercase tracking-[0.2em] font-bold text-white block"
            >
              {mobileMenuOpen ? "Close" : "Menu"}
            </motion.span>
          </button>
        </div>
      </nav>

      {/* Cinematic Fullscreen Mobile Menu - Isolated outside nav for perfect layering */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "circle(0% at right top)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at right top)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at right top)" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[100] md:hidden bg-black flex flex-col"
          >
            {/* Mobile Menu Header - Logo & Close Button */}
            <div className="flex items-center justify-between px-6 py-4">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex flex-col cursor-pointer"
              >
                <span className="font-display text-2xl font-bold tracking-tighter text-white">MIRASCO</span>
                <span className="block font-body text-[8px] uppercase tracking-[0.5em] text-primary/80">Events & Experiences</span>
              </Link>

              <button
                className="flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-5 py-2 transition-all hover:bg-white/10"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="font-body text-[10px] uppercase tracking-[0.2em] font-bold text-white block">Close</span>
              </button>
            </div>

            {/* Background Art */}
            <div className="absolute inset-0 bg-radial-gold opacity-10 pointer-events-none" />
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-px h-1/2 bg-gradient-to-b from-transparent via-primary/30 to-transparent pointer-events-none" />

            <div className="px-8 h-full flex flex-col justify-center">
              <div className="flex flex-col gap-6 items-start">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 40 }}
                    transition={{ delay: 0.1 + i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <Link
                      to={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`font-display text-5xl md:text-6xl uppercase italic transition-all block ${isActive(link.href) ? "text-primary font-bold" : "text-white hover:text-primary font-light"
                        }`}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}

                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 40 }}
                  transition={{ delay: 0.1 + navLinks.length * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full mt-8"
                >
                  <Link
                    to="/book"
                    onClick={() => setMobileMenuOpen(false)}
                    className="bg-primary text-black w-full flex items-center justify-center py-5 rounded-full font-body text-xs uppercase tracking-[0.3em] font-bold shadow-2xl hover:bg-white transition-all duration-300"
                  >
                    Book Your Experience
                  </Link>
                </motion.div>
              </div>
            </div>

            {/* Decorative Footer Info */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="absolute bottom-8 left-8 right-8 flex justify-between items-center text-[10px] uppercase font-body tracking-widest text-white/40"
            >
              <span>© {new Date().getFullYear()} Mirasco</span>
              <span className="text-primary tracking-widest">Kozichena</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
