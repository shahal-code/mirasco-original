import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronLeft, Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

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
            ? "bg-background py-4 px-0 z-[120]"
            : isScrolled
              ? "bg-background/80 backdrop-blur-2xl py-4 border-b border-white/5 shadow-[0_8px_30px_rgba(0,0,0,0.3)]"
              : "bg-transparent py-8 border-b border-white/0"
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 flex items-center justify-between">
          {/* Logo only - removed the permanent back button */}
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
              className="flex items-center gap-4"
            >
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-3 rounded-full bg-white/5 text-primary border border-white/10 hover:bg-primary/10 transition-all active:scale-95 group/theme"
                title="Toggle Theme"
              >
                {theme === "dark" ? <Sun size={14} className="group-hover/theme:rotate-90 transition-transform duration-500" /> : <Moon size={14} className="group-hover/theme:-rotate-12 transition-transform duration-500" />}
              </button>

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

          <div className="flex items-center gap-4 md:hidden">
            <button
               onClick={toggleTheme}
               className="p-3.5 rounded-full bg-black/40 backdrop-blur-xl border border-white/20 text-primary active:scale-90"
            >
               {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              className="relative z-[130] flex items-center justify-center rounded-full border border-white/20 bg-black/40 backdrop-blur-xl p-4 px-6 transition-all hover:bg-white/10 group active:scale-95"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <div className="text-white">
                 {mobileMenuOpen ? (
                   <div className="flex items-center gap-2 text-primary">
                     <ChevronLeft size={20} />
                     <span className="font-body text-[10px] uppercase tracking-[0.2em] font-black">Back</span>
                   </div>
                 ) : (
                   <span className="font-body text-[10px] uppercase tracking-[0.4em] font-black text-primary">Menu</span>
                 )}
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Cinematic Fullscreen Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "circle(0% at 85% 5%)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at 85% 5%)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at 85% 5%)" }}
            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[100] md:hidden bg-[#0A0203] flex flex-col"
          >
            {/* Background Texture & Art */}
            <div className="absolute inset-0 opacity-20 pointer-events-none">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=2070')] bg-cover bg-center mix-blend-overlay grayscale" />
              <div className="absolute inset-0 bg-gradient-to-br from-black via-black/90 to-primary/10" />
            </div>

            <div className="relative z-10 px-10 h-full flex flex-col justify-center pt-24">
              <div className="space-y-4">
                <p className="font-body text-[10px] uppercase tracking-[0.5em] text-primary mb-8 opacity-60">Experience Mirasco</p>
                
                <div className="flex flex-col gap-4">
                  {navLinks.map((link, i) => (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, rotateX: -90, y: 50 }}
                      animate={{ opacity: 1, rotateX: 0, y: 0 }}
                      exit={{ opacity: 0, rotateX: -90, y: 50 }}
                      transition={{ delay: 0.2 + i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                      className="perspective-1000"
                    >
                      <Link
                        to={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`font-display text-5xl italic transition-all block
                          ${isActive(link.href) ? "text-primary font-bold" : "text-white/80 hover:text-white font-light"}
                        `}
                      >
                        {link.name}
                      </Link>
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="pt-12"
                >
                  <Link
                    to="/book"
                    onClick={() => setMobileMenuOpen(false)}
                    className="group relative inline-flex items-center gap-4 text-primary"
                  >
                    <span className="font-body text-xs uppercase tracking-[0.4em] font-black">Reserve Event</span>
                    <div className="w-12 h-px bg-primary transition-all group-hover:w-20" />
                  </Link>
                </motion.div>
              </div>
            </div>

            {/* Decorative Sidebar Text */}
            <div className="absolute left-8 bottom-24 origin-left -rotate-90 pointer-events-none">
              <span className="font-body text-[8px] uppercase tracking-[1em] text-white/10 whitespace-nowrap">AUTHENTIC · LUXURY · KERALA</span>
            </div>

            {/* Mobile Menu Footer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="absolute bottom-10 left-10 right-10 flex justify-between items-end"
            >
              <div className="flex flex-col gap-1">
                <span className="font-body text-[8px] uppercase tracking-[0.2em] text-primary">Reach us</span>
                <span className="font-body text-[10px] text-white/40 italic">Inquiry@mirasco.in</span>
              </div>
              <div className="flex flex-col items-end gap-1">
                 <span className="font-body text-[8px] uppercase tracking-[0.2em] text-primary">Follow us</span>
                 <div className="flex gap-4 text-white/40 text-[10px]">
                    <span>IG</span>
                    <span>FB</span>
                 </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
