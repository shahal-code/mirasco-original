"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import api from '../../lib/api';
import { toast } from 'sonner';
import { KeyRound, Mail, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import logo from '@/assets/mirasco-client-logo.png';

// Only allow access from admin.mirasco.in or localhost (for dev)
const ALLOWED_HOSTS = ['adminpanel.mirasco.in', 'localhost', '127.0.0.1'];

export default function Login() {
  const [isAllowedHost, setIsAllowedHost] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const host = window.location.hostname;
    const allowed = ALLOWED_HOSTS.some(h => host === h || host.startsWith('localhost'));
    setIsAllowedHost(allowed);
    if (!allowed) {
      window.location.replace('/');
    }
  }, []);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({ email: '', password: '' });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const userInfoStr = localStorage.getItem('adminInfo');
    if (userInfoStr) {
      try {
        const userInfo = JSON.parse(userInfoStr);
        if (userInfo && userInfo.token) {
          router.replace('/admin/dashboard');
        }
      } catch (e) {
        // ignore
      }
    }
  }, [router]);

  if (!isAllowedHost) return null;

  const validate = () => {
    let isValid = true;
    const newErrors = { email: '', password: '' };

    if (!email) {
      newErrors.email = 'Email is required';
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
      isValid = false;
    }

    if (!password) {
      newErrors.password = 'Password is required';
      isValid = false;
    } else if (password.length < 5) {
      newErrors.password = 'Password must be at least 5 characters long';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    
    setIsLoading(true);
    try {
      const response = await api.post('/auth/login', { email, password });
      localStorage.setItem('adminInfo', JSON.stringify(response.data));
      toast.success('Logged in successfully');
      // Use a hard redirect so the auth hook re-initializes fresh with the new token
      window.location.href = '/admin/dashboard';
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background font-body relative overflow-hidden selection:bg-[#D4af37]/20 selection:text-[#D4af37]">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#D4af37]/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#D4af37]/5 blur-[120px] rounded-full" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md p-10 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none backdrop-blur-2xl border border-black/10 dark:border-white/10 rounded-[2.5rem] shadow-3xl"
      >
        <div className="text-center mb-10">
          <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center p-1 bg-gradient-to-tr from-[#D4af37]/20 to-[#D4af37]/40 rounded-full border border-[#D4af37]/30 shadow-[0_0_30px_rgba(212,175,55,0.1)] overflow-hidden">
             <Image src={logo} alt="Logo" width={80} height={80} className="w-full h-full object-cover rounded-full" />
          </div>
          <h2 className="font-display text-4xl font-bold text-black dark:text-white mb-2 tracking-tight">Mirasco <span className="text-[#D4af37] italic">Admin</span></h2>
          <p className="font-body text-[10px] uppercase tracking-[0.4em] text-black/90 dark:text-white/40">Secure Executive Access</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-8">
          <div className="space-y-3">
            <label className="font-body text-[10px] uppercase tracking-widest text-[#D4af37] font-bold ml-1">Email Terminal</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Mail className="text-[#D4af37]/40 h-5 w-5" />
              </div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full pl-12 pr-6 py-4 bg-transparent dark:bg-black/40 border ${errors.email ? 'border-red-500' : 'border-black/10 dark:border-white/10'} rounded-2xl text-black dark:text-white placeholder-white/10 focus:outline-none focus:ring-1 focus:ring-[#D4af37]/50 transition-all font-body text-sm`}
                placeholder="admin@mirasco.com"
              />
            </div>
            {errors.email && <p className="text-red-500 font-body text-[9px] uppercase tracking-wider mt-1 ml-1">{errors.email}</p>}
          </div>

          <div className="space-y-3">
            <label className="font-body text-[10px] uppercase tracking-widest text-[#D4af37] font-bold ml-1">Access Key</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <KeyRound className="text-[#D4af37]/40 h-5 w-5" />
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full pl-12 pr-6 py-4 bg-transparent dark:bg-black/40 border ${errors.password ? 'border-red-500' : 'border-black/10 dark:border-white/10'} rounded-2xl text-black dark:text-white placeholder-white/10 focus:outline-none focus:ring-1 focus:ring-[#D4af37]/50 transition-all font-body text-sm`}
                placeholder="••••••••"
              />
            </div>
            {errors.password && <p className="text-red-500 font-body text-[9px] uppercase tracking-wider mt-1 ml-1">{errors.password}</p>}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-5 px-6 bg-[#D4af37] hover:bg-white text-black font-body text-[10px] uppercase tracking-[0.3em] font-black rounded-2xl shadow-[0_10px_30px_rgba(212,175,55,0.2)] transform transition-all active:scale-[0.98] flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden group"
          >
            {isLoading ? <Loader2 className="animate-spin h-5 w-5" /> : (
              <>
                <span className="relative z-10">Authorize Session</span>
                <motion.div 
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  className="absolute inset-0 bg-foreground/20 skew-x-12"
                  transition={{ duration: 0.5 }}
                />
              </>
            )}
          </button>
        </form>

        <div className="mt-12 text-center">
           <p className="font-body text-[8px] uppercase tracking-[0.6em] text-black dark:text-white/10">Protected by Mirasco Security Protocols</p>
        </div>
      </motion.div>
    </div>
  );
}
