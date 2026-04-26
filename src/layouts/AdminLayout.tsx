"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, Calendar, Image as ImageIcon, Settings, LogOut, Grid, Menu, X, Sun, Moon, ShieldCheck, User, Zap } from 'lucide-react';
import { useAdminAuth } from '../hooks/useAdminAuth';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '@/assets/mirasco-client-logo.png';
import Image from 'next/image';
import React, { memo } from 'react';
import { useTheme } from '../context/ThemeContext';

// Only allow access from admin.mirasco.in or localhost (for dev)
const ALLOWED_HOSTS = ['adminpanel.mirasco.in', 'localhost', '127.0.0.1'];

const SidebarContent = memo(({ navItems, pathname, logout }: { navItems: any[], pathname: string, logout: () => void }) => (
  <div
    className="h-full flex flex-col bg-background/95 backdrop-blur-md border-r border-primary/10"
    style={{ transform: 'translateZ(0)' }}
  >
    <div className="p-8 pb-4">
      <Link href="/" className="flex items-center space-x-4 group">
        <div className="w-12 h-12 rounded-full border border-primary/20 p-0.5 overflow-hidden transition-transform group-hover:scale-105">
          <Image src={logo} alt="Logo" width={48} height={48} className="w-full h-full object-cover rounded-full" />
        </div>
        <div className="flex flex-col">
          <span className="font-display text-lg font-bold tracking-tighter text-black dark:text-white group-hover:text-primary transition-colors">MIRASCO</span>
          <span className="block font-body text-[7px] uppercase tracking-[0.4em] text-primary/80">Admin Suite</span>
        </div>
      </Link>
    </div>

    <nav className="flex-1 px-6 space-y-1 mt-4 overflow-y-auto no-scrollbar">
      {navItems.map((item, i) => {
        const isActive = pathname === item.path;
        const Icon = item.icon;
        return (
          <div key={item.name}>
            <Link
              href={item.path}
              className={`flex items-center space-x-4 px-4 py-3.5 rounded-xl transition-all duration-300 group
                ${isActive
                  ? 'bg-primary/10 text-primary border border-primary/20 shadow-[0_0_20px_rgba(212,175,55,0.05)]'
                  : 'text-black dark:text-white/50 hover:bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none hover:text-black dark:text-white'
                }`}
            >
              <Icon size={18} className={isActive ? 'text-primary' : 'text-inherit'} />
              <span className="font-body text-[11px] uppercase tracking-[0.2em] font-bold">{item.name}</span>
              {isActive && (
                <motion.div
                  layoutId="desktop-active-pill"
                  className="ml-auto w-1 h-4 bg-[#D4af37] rounded-full"
                />
              )}
            </Link>
          </div>
        );
      })}
    </nav>

    <div className="p-6 border-t border-[#D4af37]/10">
      <button
        onClick={logout}
        className="w-full flex items-center justify-center space-x-3 px-4 py-4 text-red-400/80 hover:bg-red-500/10 hover:text-red-400 rounded-xl transition-all font-body text-[10px] uppercase tracking-widest font-black"
      >
        <LogOut size={16} />
        <span>Secure Logout</span>
      </button>
    </div>
  </div>
));

SidebarContent.displayName = 'SidebarContent';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { isAdmin, loading, logout } = useAdminAuth();
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const [isAllowedHost, setIsAllowedHost] = useState(true);

  // If on the login page, skip the auth guard entirely — just render the page
  const isLoginPage = pathname === '/admin/login';

  useEffect(() => {
    const host = window.location.hostname;
    const allowed = ALLOWED_HOSTS.some(h => host === h || host.startsWith('localhost'));
    setIsAllowedHost(allowed);
    if (!allowed) {
      window.location.replace('/');
    }
  }, []);

  // Close menus on navigation
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsProfileOpen(false);
  }, [pathname]);

  if (!isAllowedHost) {
    return null;
  }

  // Bypass layout shell for the login page
  if (isLoginPage) {
    return <>{children}</>;
  }

  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-[#0A0203] text-[#D4af37]">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-2 border-[#D4af37]/20 border-t-[#D4af37] rounded-full"
        />
      </div>
    );
  }

  if (!isAdmin) {
    router.replace('/admin/login');
    return null;
  }

  const navItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Home Content', path: '/admin/home', icon: LayoutDashboard },
    { name: 'About Section', path: '/admin/about', icon: User },
    { name: 'Technical Section', path: '/admin/production', icon: Zap },
    { name: 'Stages Works', path: '/admin/stages', icon: LayoutDashboard },
    { name: 'Services', path: '/admin/services', icon: ImageIcon },
    { name: 'Testimonials', path: '/admin/testimonials', icon: Grid },
    { name: 'Social Reels', path: '/admin/reels', icon: ImageIcon },
    { name: 'Bookings', path: '/admin/bookings', icon: Grid },
    { name: 'Settings', path: '/admin/settings', icon: Settings },
  ];

  const primaryMobileItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Bookings', path: '/admin/bookings', icon: Grid },
    { name: 'Stages', path: '/admin/stages', icon: LayoutDashboard },
    { name: 'Services', path: '/admin/services', icon: ImageIcon },
  ];

  return (
    <div className="min-h-screen bg-background text-black dark:text-white flex font-body overflow-hidden selection:bg-primary/20 selection:text-primary">
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex w-72 h-screen sticky top-0 flex-col transition-all duration-300 shrink-0">
        <SidebarContent navItems={navItems} pathname={pathname} logout={logout} />
      </div>

      {/* Cinematic Mobile Full-Screen Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-md flex flex-col items-center justify-center p-10 lg:hidden"
            style={{ transform: 'translateZ(0)' }}
          >
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-10 right-10 p-4 rounded-full bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none text-primary border border-black/10 dark:border-white/10"
            >
              <X size={24} />
            </button>

            <div className="w-full max-w-sm space-y-2 overflow-y-auto no-scrollbar py-20">
              <div className="text-center mb-12">
                <span className="font-display text-4xl font-bold tracking-tighter text-black dark:text-white">MIRASCO</span>
                <p className="font-body text-[10px] uppercase tracking-[0.5em] text-[#D4af37] mt-2 italic">Management Matrix</p>
              </div>

              {navItems.map((item, i) => {
                const isActive = pathname === item.path;
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      href={item.path}
                      className={`flex items-center space-x-6 px-4 py-4 rounded-2xl transition-all
                        ${pathname === item.path ? 'text-primary bg-primary/5' : 'text-black/90 dark:text-white/40'}
                      `}
                    >
                      <Icon size={20} />
                      <span className="font-display text-2xl font-bold italic">{item.name}</span>
                    </Link>
                  </motion.div>
                );
              })}

              <div className="pt-10">
                <button
                  onClick={logout}
                  className="w-full py-5 rounded-2xl bg-red-500/10 text-red-500 font-body text-[10px] uppercase tracking-widest font-black border border-red-500/20"
                >
                  Terminate Session
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden min-w-0">
        <header
          className="h-20 bg-background/80 backdrop-blur-md border-b border-primary/10 flex items-center justify-between px-6 lg:px-10 shrink-0 relative z-50"
          style={{ transform: 'translateZ(0)' }}
        >
          <div className="flex items-center gap-6">
            <div>
              <h1 className="font-display text-2xl font-light italic text-black/90 dark:text-white/90">
                {navItems.find((i) => i.path === pathname)?.name || 'Management'}
              </h1>
            </div>
          </div>

          <div className="flex items-center space-x-6 relative">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-3 rounded-xl bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none text-primary border border-black/10 dark:border-white/10 hover:bg-foreground/10 transition-all active:scale-95"
              title="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <div className="hidden sm:flex flex-col items-end">
              <span className="text-[10px] uppercase tracking-widest text-primary font-bold">Administrator</span>
              <span className="text-[8px] text-black/90 dark:text-white/40 uppercase tracking-widest">Active Session</span>
            </div>

            {/* Profile Dropdown Trigger */}
            <div className="relative">
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="h-10 w-10 rounded-full bg-gradient-to-tr from-[#D4af37]/20 to-[#D4af37]/40 p-[1px] transition-transform hover:scale-105 active:scale-95 overflow-hidden"
              >
                <div className="h-full w-full rounded-full bg-background flex items-center justify-center border border-primary/20 overflow-hidden">
                  <Image src={logo} alt="M" width={40} height={40} className="w-full h-full object-cover rounded-full" />
                </div>
              </button>

              {/* Profile Dropdown Menu */}
              <AnimatePresence>
                {isProfileOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-40 bg-transparent"
                      onClick={() => setIsProfileOpen(false)}
                    />
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-4 w-64 bg-background/95 backdrop-blur-2xl border border-primary/20 rounded-2xl shadow-3xl z-50 overflow-hidden"
                      style={{ transformOrigin: 'top right' }}
                    >
                      <div className="p-6 border-b border-black/5 dark:border-white/5 bg-gradient-to-b from-primary/5 to-transparent">
                        <p className="text-[10px] uppercase tracking-[0.3em] text-[#D4af37] font-black">Secure Profile</p>
                        <p className="text-[11px] text-black/90 dark:text-white/40 mt-1 truncate">Main Administrative Hub</p>
                      </div>

                      <div className="p-3 space-y-1">
                        <Link
                          href="/admin/security"
                          className="flex items-center space-x-3 p-4 rounded-xl text-black dark:text-white/60 hover:text-primary hover:bg-primary/5 transition-all group"
                        >
                          <ShieldCheck size={18} className="group-hover:scale-110 transition-transform" />
                          <span className="font-body text-[11px] uppercase tracking-widest font-bold">Security Matrix</span>
                        </Link>

                        <button
                          onClick={logout}
                          className="w-full flex items-center space-x-3 p-4 rounded-xl text-red-500/60 hover:text-red-500 hover:bg-red-500/5 transition-all group"
                        >
                          <LogOut size={18} className="group-hover:scale-110 transition-transform" />
                          <span className="font-body text-[11px] uppercase tracking-widest font-bold">Secure Logout</span>
                        </button>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto overflow-x-hidden p-6 lg:p-10 bg-background relative pb-32 lg:pb-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4af37]/5 blur-[120px] pointer-events-none rounded-full -translate-y-1/2 translate-x-1/2" />

          <div className="relative z-10 max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>

      {/* Modern Glassmorphic Floating Dock (Mobile Only) */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-sm lg:hidden">
        <div
          className="bg-background/90 backdrop-blur-md border border-black/10 dark:border-white/10 rounded-[2rem] p-2 flex items-center justify-between shadow-2xl shadow-primary/20"
          style={{ transform: 'translateZ(0)' }}
        >
          {primaryMobileItems.map((item) => {
            const isActive = pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                href={item.path}
                className={`relative p-4 rounded-2xl transition-all duration-500
                  ${pathname === item.path ? 'text-primary' : 'text-black/90 dark:text-white/20 hover:text-black/90 dark:text-white/40'}
                `}
              >
                <Icon size={20} />
                {isActive && (
                  <motion.div
                    layoutId="mobile-active-glow"
                    className="absolute inset-0 bg-[#D4af37]/10 rounded-2xl shadow-[0_0_20px_rgba(212,175,55,0.2)]"
                  />
                )}
              </Link>
            );
          })}

          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="relative w-14 h-14 bg-primary text-black rounded-2xl flex items-center justify-center shadow-xl shadow-primary/20 transition-transform active:scale-90 overflow-hidden p-0.5"
          >
            <Image src={logo} alt="M" width={56} height={56} className="w-full h-full object-cover rounded-2xl" />
          </button>
        </div>
      </div>
    </div>
  );
}
