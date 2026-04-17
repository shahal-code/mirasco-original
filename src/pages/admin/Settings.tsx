import { useEffect, useState } from 'react';
import api from '../../lib/api';
import { toast } from 'sonner';
import { Globe, Search, X, Check } from 'lucide-react';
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
        setSettings(res.data);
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
    
    // Validation
    const cleanNumber = settings.whatsappNumber.replace(/\s/g, '');
    if (!cleanNumber) {
      setError('Phone number is required');
      return;
    }
    if (!/^\d+$/.test(cleanNumber)) {
      setError('Phone number must contain only digits');
      return;
    }
    if (cleanNumber.length < 7 || cleanNumber.length > 15) {
      setError('Phone number must be between 7 and 15 digits');
      return;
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

  if (loading) return <div>Loading...</div>;

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Global Configuration</h2>
      
      <form onSubmit={handleSave} className="bg-gray-900 border border-gray-800 p-8 rounded-2xl space-y-6 shadow-xl">
        <div>
          <h3 className="text-lg font-medium text-white mb-6 flex items-center">
            <Globe className="mr-2 text-teal-400" size={20} />
            WhatsApp Configuration
          </h3>
          
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-1">
                <label className="block text-sm font-medium text-gray-400 mb-1 font-sans">Country Code</label>
                <button 
                  type="button"
                  onClick={() => setShowCountryModal(true)}
                  className="w-full flex items-center justify-between bg-gray-950 border border-gray-800 rounded-lg p-3 text-white hover:border-teal-500/50 transition-colors"
                >
                  <span className="flex items-center">
                    <span className="mr-2">{countries.find(c => c.code === settings.whatsappCountryCode)?.flag || '🌐'}</span>
                    +{settings.whatsappCountryCode}
                  </span>
                  <Edit2 size={14} className="text-gray-500" />
                </button>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-400 mb-1 font-sans">Phone Number</label>
                <input 
                  type="text" 
                  value={settings.whatsappNumber} 
                  onChange={e => {setSettings({...settings, whatsappNumber: e.target.value}); setError('')}}
                  placeholder="e.g. 501234567" 
                  className={`w-full bg-gray-950 border ${error ? 'border-red-500' : 'border-gray-800'} rounded-lg p-3 text-white focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all outline-none`} 
                />
                {error && <p className="text-red-500 text-xs mt-1 ml-1">{error}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1 font-sans">Default Welcome Message</label>
              <textarea 
                rows={4}
                value={settings.whatsappMessageTemplate} 
                onChange={e => setSettings({...settings, whatsappMessageTemplate: e.target.value})}
                className="w-full bg-gray-950 border border-gray-800 rounded-lg p-3 text-white resize-none focus:border-teal-500 outline-none transition-all" 
              />
              <p className="text-[10px] text-gray-500 mt-2 italic px-1">Tip: This message appears automatically when the client clicks the button.</p>
            </div>
          </div>
        </div>

        <div className="pt-4 flex justify-end">
          <button 
            type="submit" 
            disabled={saving}
            className="px-8 py-3 bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-500 hover:to-blue-500 text-white font-bold rounded-xl transition-all active:scale-95 disabled:opacity-50 shadow-lg shadow-teal-500/10"
          >
            {saving ? 'Saving...' : 'Save Global Changes'}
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
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-md bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl flex flex-col max-h-[80vh] overflow-hidden"
            >
              <div className="p-4 border-b border-gray-800 flex items-center justify-between">
                <h3 className="font-bold text-lg">Select Country</h3>
                <button onClick={() => setShowCountryModal(false)} className="text-gray-500 hover:text-white p-1">
                  <X size={20} />
                </button>
              </div>
              
              <div className="p-4 bg-gray-950/50">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                  <input 
                    type="text" 
                    placeholder="Search country or code..."
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    className="w-full bg-gray-950 border border-gray-800 rounded-xl py-2 pl-10 pr-4 text-sm focus:border-teal-500 outline-none"
                    autoFocus
                  />
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-2 scrollbar-none">
                {filteredCountries.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => {
                      setSettings({ ...settings, whatsappCountryCode: c.code });
                      setShowCountryModal(false);
                      setSearchTerm('');
                    }}
                    className={`w-full flex items-center justify-between p-3 rounded-xl transition-colors mb-1
                      ${settings.whatsappCountryCode === c.code ? 'bg-teal-500/10 text-teal-400' : 'hover:bg-gray-800'}
                    `}
                  >
                    <span className="flex items-center">
                      <span className="text-xl mr-3">{c.flag}</span>
                      <span className="text-sm font-medium">{c.name}</span>
                    </span>
                    <span className="flex items-center font-mono text-xs opacity-60">
                      +{c.code}
                      {settings.whatsappCountryCode === c.code && <Check size={14} className="ml-2" />}
                    </span>
                  </button>
                ))}
                {filteredCountries.length === 0 && (
                  <div className="text-center py-8 text-gray-500 text-sm italic">
                    No matching countries found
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
