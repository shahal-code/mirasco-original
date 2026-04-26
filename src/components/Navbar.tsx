"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, MessageSquare, Calendar, Home, Phone } from "lucide-react";
import Image from "next/image";
import clientLogo from "@/assets/mirasco-logo-transparent.png";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Stages", href: "/stages" },
    { name: "Sound", href: "/sound" },
    { name: "About", href: "/about" },
    { name: "Lights", href: "/lights" },
    { name: "Contact", href: "/contact" },
  ];

  const isActive = (path: string) => pathname === path;

  return (
    <>
      {/* Desktop Top Navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 hidden md:block ${isScrolled ? "py-4" : "py-10"
          }`}
      >
        <div className="mx-auto max-w-7xl px-8 flex items-center justify-between">
          <Link href="/" className="relative z-[110]">
            <Image 
              src={clientLogo} 
              alt="Mirasco" 
              width={160}
              height={40}
              className="h-10 w-auto object-contain" 
            />
          </Link>

          <div className={`flex items-center gap-12 px-10 py-4 rounded-full transition-all duration-500 ${isScrolled ? "bg-white/5 backdrop-blur-2xl border border-white/10 shadow-2xl" : "bg-transparent"
            }`}>
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`font-body text-[10px] uppercase tracking-[0.3em] font-bold transition-colors ${isActive(link.href) ? "text-[#E8D5B5]" : "text-white/60 hover:text-white"
                  }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <Link
            href="/book"
            className="bg-[#E8D5B5] text-[#0D0D0D] px-8 py-3 rounded-full font-body text-[10px] uppercase tracking-[0.2em] font-black hover:scale-105 transition-transform"
          >
            Reserve Event
          </Link>
        </div>
      </nav>



      {/* Mobile Bottom-Docked Action Bar */}
      <nav className="fixed bottom-6 left-6 right-6 z-[100] md:hidden">
        <div className="bg-[#0D0D0D]/80 backdrop-blur-2xl border border-white/10 rounded-3xl p-3 flex items-center justify-between shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          <Link href="/" className={`p-4 rounded-2xl flex flex-col items-center gap-1 ${isActive('/') ? 'text-[#E8D5B5]' : 'text-white/40'}`}>
            <Home size={20} />
            <span className="text-[8px] uppercase tracking-widest font-bold">Home</span>
          </Link>

          <a href="https://wa.me/919999999999" className="p-4 rounded-2xl flex flex-col items-center gap-1 text-white/40">
            <MessageSquare size={20} />
            <span className="text-[8px] uppercase tracking-widest font-bold">WhatsApp</span>
          </a>

          <Link href="/book" className="bg-[#E8D5B5] text-[#0D0D0D] p-4 rounded-2xl flex flex-col items-center gap-1 shadow-lg">
            <Calendar size={20} />
            <span className="text-[8px] uppercase tracking-widest font-black">Book</span>
          </Link>

          <button
            onClick={() => setMobileMenuOpen(true)}
            className="p-4 rounded-2xl flex flex-col items-center gap-1 text-white/40"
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
            className="fixed inset-0 z-[120] bg-[#0D0D0D] flex flex-col p-10 md:hidden"
          >
            <div className="flex justify-between items-center mb-20">
              <Image 
                src={clientLogo} 
                alt="Mirasco" 
                width={120}
                height={32}
                className="h-8 w-auto" 
              />
              <button onClick={() => setMobileMenuOpen(false)} className="p-4 rounded-full bg-white/5 text-white">
                <X size={24} />
              </button>
            </div>

            <div className="flex flex-col gap-8">
              <p className="font-body text-[10px] uppercase tracking-[0.5em] text-[#E8D5B5] mb-4">Master Directory</p>
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-display text-5xl font-light italic text-white hover:text-[#E8D5B5] transition-colors"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="mt-auto pt-20 border-t border-white/5 flex flex-col gap-4">
              <div className="flex items-center gap-4 text-white/40">
                <Phone size={16} />
                <span className="font-body text-xs">+91 9999 999 999</span>
              </div>
              <p className="font-body text-[10px] uppercase tracking-[0.3em] text-[#E8D5B5]">Kerala · Dubai · London</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
