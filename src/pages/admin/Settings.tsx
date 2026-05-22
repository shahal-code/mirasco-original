import React, { useEffect, useState } from 'react';
import api from '../../lib/api';
import { toast } from 'sonner';
import { Globe, Search, X, Check, Loader2, Edit2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const countries = [
  { name: 'United Arab Emirates', code: '971', flag: '🇦🇪' },
  { name: 'Saudi Arabia', code: '966', flag: '🇸🇦' },
  { name: 'Qatar', code: '974', flag: '🇶🇦' },
  { name: 'Kuwait', code: '965', flag: '🇰🇼' },
  { name: 'Oman', code: '968', flag: '🇴🇲' },
  { name: 'Bahrain', code: '973', flag: '🇧🇭' },
  { name: 'Egypt', code: '20', flag: '🇪🇬' },
  { name: 'Jordan', code: '962', flag: '🇯🇴' },
  { name: 'Lebanon', code: '961', flag: '🇱🇧' },
  { name: 'United Kingdom', code: '44', flag: '🇬🇧' },
  { name: 'United States', code: '1', flag: '🇺🇸' },
  { name: 'India', code: '91', flag: '🇮🇳' },
  { name: 'Pakistan', code: '92', flag: '🇵🇰' },
  { name: 'Turkey', code: '90', flag: '🇹🇷' },
  { name: 'France', code: '33', flag: '🇫🇷' },
  { name: 'Germany', code: '49', flag: '🇩🇪' },
].sort((a, b) => a.name.localeCompare(b.name));

export default function Settings() {
  const [settings, setSettings] = useState({ whatsappNumber: '', whatsappCountryCode: '91', whatsappMessageTemplate: '' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [showCountryModal, setShowCountryModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await api.get('/settings');
        setSettings({
          whatsappNumber: res.data.whatsappNumber || '',
          whatsappCountryCode: res.data.whatsappCountryCode || '91',
          whatsappMessageTemplate: res.data.whatsappMessageTemplate || ''
        });
      } catch (error) {
        toast.error('Failed to load settings');
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, []);



  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation (only if number is provided)
    const cleanNumber = settings.whatsappNumber.replace(/\s/g, '');
    if (cleanNumber) {
      if (!/^\d+$/.test(cleanNumber)) {
        setError('Phone number must contain only digits');
        return;
      }
      if (cleanNumber.length < 7 || cleanNumber.length > 15) {
        setError('Phone number must be between 7 and 15 digits');
        return;
      }
    }

    setError('');
    setSaving(true);
    try {
      await api.put('/settings', settings);
      toast.success('Settings updated successfully');
    } catch (error) {
      toast.error('Failed to update settings');
    } finally {
      setSaving(false);
    }
  };

  const filteredCountries = countries.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.code.includes(searchTerm)
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="animate-spin text-primary" size={40} />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4">
      <div>
        <h2 className="font-display text-4xl font-bold text-black dark:text-white italic">Global <span className="text-primary">Directives</span></h2>
        <p className="font-body text-[10px] uppercase tracking-[0.4em] text-black/90 dark:text-black/50 dark:text-white/40 mt-2">Adjust the master parameters of your digital presence</p>
      </div>
      
      <form onSubmit={handleSave} className="bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none backdrop-blur-xl border border-black/10 dark:border-black/10 dark:border-white/10 p-12 rounded-[2rem] space-y-10 shadow-3xl">
        <div className="space-y-10">
          <div className="flex items-center space-x-4 border-b border-black/5 dark:border-black/5 dark:border-white/5 pb-8">
            <div className="p-3 bg-primary/10 rounded-2xl">
              <Globe className="text-primary" size={24} />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-black dark:text-white uppercase tracking-tight">WhatsApp Linkage</h3>
              <p className="font-body text-[10px] uppercase tracking-widest text-black/90 dark:text-black/30 dark:text-white/20">Real-time client synchronization</p>
            </div>
          </div>
          
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="md:col-span-1 space-y-3">
                <label className="font-body text-[10px] uppercase tracking-widest text-primary font-black ml-1">Country Dial</label>
                <button 
                  type="button"
                  onClick={() => setShowCountryModal(true)}
                  className="w-full flex items-center justify-between bg-transparent dark:bg-black/40 border border-black/10 dark:border-black/10 dark:border-white/10 rounded-xl p-4 text-black dark:text-white hover:border-primary/50 transition-all group"
                >
                  <span className="flex items-center font-body text-sm">
                    <span className="mr-3 scale-125">{countries.find(c => c.code === settings.whatsappCountryCode)?.flag || '🌐'}</span>
                    <span className="text-black/90 dark:text-black/50 dark:text-white/40 font-black">+{settings.whatsappCountryCode}</span>
                  </span>
                  <Edit2 size={14} className="text-primary/40 group-hover:text-primary transition-colors" />
                </button>
              </div>
              <div className="md:col-span-2 space-y-3">
                <label className="font-body text-[10px] uppercase tracking-widest text-primary font-black ml-1">Terminal Number</label>
                <input 
                  type="text" 
                  value={settings.whatsappNumber} 
                  onChange={e => {setSettings({...settings, whatsappNumber: e.target.value}); setError('')}}
                  placeholder="e.g. 501234567" 
                  className={`w-full bg-transparent dark:bg-black/40 border ${error ? 'border-red-500' : 'border-black/10 dark:border-black/10 dark:border-white/10'} rounded-xl p-4 text-black dark:text-white focus:border-primary/50 transition-all outline-none font-body text-sm font-medium tracking-widest`} 
                />
                {error && <p className="text-red-500 text-[9px] uppercase tracking-widest mt-2 ml-1">{error}</p>}
              </div>
            </div>

            <div className="space-y-3">
              <label className="font-body text-[10px] uppercase tracking-widest text-primary font-black ml-1">Automatic Salutation</label>
              <textarea 
                rows={5}
                value={settings.whatsappMessageTemplate} 
                onChange={e => setSettings({...settings, whatsappMessageTemplate: e.target.value})}
                className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-black/10 dark:border-white/10 rounded-2xl p-6 text-black dark:text-white resize-none focus:border-primary/50 outline-none transition-all font-body text-sm leading-relaxed italic" 
                placeholder="Enter bridge message..."
              />
              <p className="font-body text-[9px] text-black/90 dark:text-black/30 dark:text-white/20 mt-3 italic uppercase tracking-[0.2em] px-1">Tip: This dialogue is presented to the client upon initiation.</p>
            </div>
          </div>
        </div>



        <div className="pt-8 border-t border-black/5 dark:border-black/5 dark:border-white/5 flex justify-end">
          <button 
            type="submit" 
            disabled={saving}
            className="group relative flex items-center justify-center space-x-3 px-12 py-4 bg-primary text-black font-body text-[10px] uppercase tracking-[0.3em] font-black rounded-2xl shadow-2xl shadow-primary/20 transition-all hover:bg-white active:scale-95 overflow-hidden"
          >
            <div className="absolute inset-0 bg-foreground/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
            <span className="relative z-10">{saving ? 'Syncing...' : 'Commit Configuration'}</span>
          </button>
        </div>
      </form>

      {/* Country Picker Modal */}
      <AnimatePresence>
        {showCountryModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCountryModal(false)}
              className="absolute inset-0 bg-background/90 backdrop-blur-md"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-md bg-background border border-black/10 dark:border-black/10 dark:border-white/10 rounded-[2rem] shadow-3xl flex flex-col max-h-[80vh] overflow-hidden"
            >
              <div className="p-8 border-b border-black/5 dark:border-black/5 dark:border-white/5 flex items-center justify-between">
                <div>
                  <h3 className="font-display text-2xl font-bold text-black dark:text-white italic">Select <span className="text-primary italic">Origin</span></h3>
                  <p className="font-body text-[9px] uppercase tracking-widest text-black/90 dark:text-black/30 dark:text-white/20">Choose country code</p>
                </div>
                <button onClick={() => setShowCountryModal(false)} className="p-3 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none text-black/90 dark:text-black/50 dark:text-white/40 hover:text-black dark:text-white rounded-xl transition-all">
                  <X size={18} />
                </button>
              </div>
              
              <div className="px-8 py-6 bg-white/[0.01]">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-black/90 dark:text-black/30 dark:text-white/20" size={16} />
                  <input 
                    type="text" 
                    placeholder="Search regional identifiers..."
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-black/10 dark:border-white/10 rounded-xl py-4 pl-12 pr-6 text-[11px] uppercase tracking-widest font-black text-black dark:text-white focus:border-primary/50 outline-none"
                    autoFocus
                  />
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-4 scrollbar-none divide-y divide-foreground/[0.02]">
                {filteredCountries.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => {
                      setSettings({ ...settings, whatsappCountryCode: c.code });
                      setShowCountryModal(false);
                      setSearchTerm('');
                    }}
                    className={`w-full flex items-center justify-between p-5 rounded-2xl transition-all group
                      ${settings.whatsappCountryCode === c.code ? 'bg-primary text-black' : 'hover:bg-foreground/[0.03] text-black dark:text-white'}
                    `}
                  >
                    <span className="flex items-center">
                      <span className="text-2xl mr-4 group-hover:scale-125 transition-transform duration-500">{c.flag}</span>
                      <span className="font-body text-[11px] uppercase tracking-widest font-black">{c.name}</span>
                    </span>
                    <span className={`font-body text-[10px] font-black tracking-widest ${settings.whatsappCountryCode === c.code ? 'opacity-100' : 'opacity-40'}`}>
                      +{c.code}
                      {settings.whatsappCountryCode === c.code && <Check size={14} className="inline ml-3" />}
                    </span>
                  </button>
                ))}
                {filteredCountries.length === 0 && (
                  <div className="text-center py-20 text-black/90 dark:text-black/30 dark:text-white/20 font-body text-[9px] uppercase tracking-[0.4em] italic">
                    Origin not identified
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}


      </AnimatePresence>
    </div>
  );
}

// Helper icons specifically for this page
function Edit2({ size, className }: { size: number, className?: string }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/>
        </svg>
    )
}
