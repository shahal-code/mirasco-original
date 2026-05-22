import { useState } from 'react';
import api from '../../lib/api';
import { toast } from 'sonner';
import { ShieldCheck, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Security() {
  const [emailForm, setEmailForm] = useState({ currentPassword: '', newEmail: '' });
  const [passForm, setPassForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [loading, setLoading] = useState(false);

  const [showIdentityPass, setShowIdentityPass] = useState(false);
  const [showKeyCurrent, setShowKeyCurrent] = useState(false);
  const [showKeyNew, setShowKeyNew] = useState(false);
  const [showKeyConfirm, setShowKeyConfirm] = useState(false);

  const handleUpdateEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailForm.currentPassword || !emailForm.newEmail) {
      toast.error('Identity change requires the current password');
      return;
    }
    setLoading(true);
    try {
      await api.put('/auth/profile', { 
        currentPassword: emailForm.currentPassword, 
        newEmail: emailForm.newEmail 
      });
      toast.success('Admin identity updated successfully');
      setEmailForm({ currentPassword: '', newEmail: '' });
    } catch (error: any) {
      if (error.response?.data?.errors?.length > 0) {
        error.response.data.errors.forEach((err: any) => toast.error(err.message));
      } else {
        toast.error(error.response?.data?.message || 'Update failed');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passForm.newPassword !== passForm.confirmPassword) {
      toast.error('Encryption keys do not match (Confirm Password)');
      return;
    }
    setLoading(true);
    try {
      await api.put('/auth/profile', { 
        currentPassword: passForm.currentPassword, 
        newPassword: passForm.newPassword 
      });
      toast.success('Encryption key updated. Please re-authenticate.');
      // Auto-logout after password change
      setTimeout(() => {
        localStorage.removeItem('mirasco_admin_token');
        window.location.href = '/admin/login';
      }, 2000);
    } catch (error: any) {
      if (error.response?.data?.errors?.length > 0) {
        error.response.data.errors.forEach((err: any) => toast.error(err.message));
      } else {
        toast.error(error.response?.data?.message || 'Update failed');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="flex flex-col items-center text-center space-y-4">
        <div className="p-4 bg-primary/10 rounded-full border border-primary/20">
          <ShieldCheck className="text-primary" size={40} />
        </div>
        <div>
          <h2 className="font-display text-5xl font-bold text-black dark:text-white italic">Security <span className="text-primary italic">Matrix</span></h2>
          <p className="font-body text-[10px] uppercase tracking-[0.5em] text-black/90 dark:text-black/50 dark:text-white/40 mt-3">Advanced administrative credential oversight</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Email Form */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none backdrop-blur-xl border border-black/10 dark:border-black/10 dark:border-white/10 p-10 rounded-[2.5rem] space-y-8 shadow-2xl"
        >
          <div className="flex items-center space-x-4 border-b border-black/5 dark:border-black/5 dark:border-white/5 pb-6">
             <div className="p-2 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none rounded-xl"><Mail className="text-primary/60" size={20} /></div>
             <h3 className="font-display text-lg font-bold text-black dark:text-white uppercase tracking-tight">Identity Update</h3>
          </div>
          
          <form onSubmit={handleUpdateEmail} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[9px] uppercase tracking-widest text-[#D4af37] font-black ml-1">Current Password</label>
              <div className="relative">
                <input 
                  type={showIdentityPass ? "text" : "password"} 
                  value={emailForm.currentPassword}
                  onChange={(e) => setEmailForm({...emailForm, currentPassword: e.target.value})}
                  className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-black/10 dark:border-white/10 rounded-xl p-4 pr-12 text-black dark:text-white focus:border-primary/50 outline-none transition-all font-body text-sm"
                  placeholder="Verify current key..."
                />
                <button
                  type="button"
                  onClick={() => setShowIdentityPass(!showIdentityPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-black/40 hover:text-black dark:text-white/40 dark:hover:text-white transition-colors"
                >
                  {showIdentityPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[9px] uppercase tracking-widest text-[#D4af37] font-black ml-1">New Admin Email</label>
              <input 
                type="email" 
                value={emailForm.newEmail}
                onChange={(e) => setEmailForm({...emailForm, newEmail: e.target.value})}
                className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-black/10 dark:border-white/10 rounded-xl p-4 text-black dark:text-white focus:border-primary/50 outline-none transition-all font-body text-sm"
                placeholder="Enter new administrator email..."
              />
            </div>
            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-4 bg-primary text-black font-body text-[10px] uppercase tracking-widest font-black rounded-xl shadow-xl shadow-primary/10 hover:bg-white transition-all active:scale-95 disabled:opacity-50"
            >
              Update Identity
            </button>
          </form>
        </motion.div>

        {/* Password Form */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none backdrop-blur-xl border border-black/10 dark:border-black/10 dark:border-white/10 p-10 rounded-[2.5rem] space-y-8 shadow-2xl"
        >
          <div className="flex items-center space-x-4 border-b border-black/5 dark:border-black/5 dark:border-white/5 pb-6">
             <div className="p-2 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none rounded-xl"><Lock className="text-primary/60" size={20} /></div>
             <h3 className="font-display text-lg font-bold text-black dark:text-white uppercase tracking-tight">Secure Key Update</h3>
          </div>

          <form onSubmit={handleUpdatePassword} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[9px] uppercase tracking-widest text-[#D4af37] font-black ml-1">Current Password</label>
              <div className="relative">
                <input 
                  type={showKeyCurrent ? "text" : "password"} 
                  value={passForm.currentPassword}
                  onChange={(e) => setPassForm({...passForm, currentPassword: e.target.value})}
                  className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-black/10 dark:border-white/10 rounded-xl p-4 pr-12 text-black dark:text-white focus:border-primary/50 outline-none transition-all font-body text-sm"
                  placeholder="Current key..."
                />
                <button
                  type="button"
                  onClick={() => setShowKeyCurrent(!showKeyCurrent)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-black/40 hover:text-black dark:text-white/40 dark:hover:text-white transition-colors"
                >
                  {showKeyCurrent ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            <div className="space-y-4 pt-2 border-t border-black/5 dark:border-black/5 dark:border-white/5">
              <div className="space-y-2">
                <label className="text-[9px] uppercase tracking-widest text-[#D4af37] font-black ml-1">New Password</label>
                <div className="relative">
                  <input 
                    type={showKeyNew ? "text" : "password"} 
                    value={passForm.newPassword}
                    onChange={(e) => setPassForm({...passForm, newPassword: e.target.value})}
                    className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-black/10 dark:border-white/10 rounded-xl p-4 pr-12 text-black dark:text-white focus:border-primary/50 outline-none transition-all font-body text-sm"
                    placeholder="Master key..."
                  />
                  <button
                    type="button"
                    onClick={() => setShowKeyNew(!showKeyNew)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-black/40 hover:text-black dark:text-white/40 dark:hover:text-white transition-colors"
                  >
                    {showKeyNew ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[9px] uppercase tracking-widest text-[#D4af37] font-black ml-1">Confirm New Password</label>
                <div className="relative">
                  <input 
                    type={showKeyConfirm ? "text" : "password"} 
                    value={passForm.confirmPassword}
                    onChange={(e) => setPassForm({...passForm, confirmPassword: e.target.value})}
                    className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-black/10 dark:border-white/10 rounded-xl p-4 pr-12 text-black dark:text-white focus:border-primary/50 outline-none transition-all font-body text-sm"
                    placeholder="Repeat master key..."
                  />
                  <button
                    type="button"
                    onClick={() => setShowKeyConfirm(!showKeyConfirm)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-black/40 hover:text-black dark:text-white/40 dark:hover:text-white transition-colors"
                  >
                    {showKeyConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
            </div>
            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-4 bg-primary text-black font-body text-[10px] uppercase tracking-widest font-black rounded-xl shadow-xl shadow-primary/10 hover:bg-white transition-all active:scale-95 disabled:opacity-50"
            >
              Update Key
            </button>
          </form>
        </motion.div>
      </div>

      <div className="text-center">
         <p className="font-body text-[8px] uppercase tracking-[0.5em] text-black/90 dark:text-black/30 dark:text-white/20 italic">Manual system override required for further lifecycle adjustments</p>
      </div>
    </div>
  );
}
