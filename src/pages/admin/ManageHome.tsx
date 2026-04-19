import { useState, useEffect } from 'react';
import api from '../../lib/api';
import { toast } from 'sonner';
import { Save, Loader2, Layout, Type, Info, BarChart3 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ManageHome() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [content, setContent] = useState<any[]>([]);
  
  // Hero section states
  const [heroHeadline, setHeroHeadline] = useState('');
  const [heroSubheadline, setHeroSubheadline] = useState('');
  
  // About section states
  const [aboutHeadline, setAboutHeadline] = useState('');
  const [aboutDescription, setAboutDescription] = useState('');
  
  // Stats row states
  const [stats, setStats] = useState<{label: string, value: string}[]>([
    { label: '', value: '' },
    { label: '', value: '' },
    { label: '', value: '' },
    { label: '', value: '' }
  ]);

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      const response = await api.get('/content');
      const data = response.data;
      setContent(data);
      
      // Map keys to states
      data.forEach((item: any) => {
        if (item.key === 'hero_headline') setHeroHeadline(item.value);
        if (item.key === 'hero_subheadline') setHeroSubheadline(item.value);
        if (item.key === 'about_headline') setAboutHeadline(item.value);
        if (item.key === 'about_description') setAboutDescription(item.value);
        if (item.key === 'home_stats') setStats(item.value);
      });
    } catch (error) {
      toast.error('Failed to load home content');
    } finally {
      setLoading(false);
    }
  };

  const saveSection = async (key: string, value: any, section: string) => {
    try {
      await api.post('/content', { key, value, section });
    } catch (error) {
      throw error;
    }
  };

  const handleSaveAll = async () => {
    setSaving(true);
    try {
      await Promise.all([
        saveSection('hero_headline', heroHeadline, 'hero'),
        saveSection('hero_subheadline', heroSubheadline, 'hero'),
        saveSection('about_headline', aboutHeadline, 'about'),
        saveSection('about_description', aboutDescription, 'about'),
        saveSection('home_stats', stats, 'stats')
      ]);
      toast.success('Home page content updated successfully');
    } catch (error) {
      toast.error('Failed to update some sections');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="animate-spin text-primary" size={40} />
      </div>
    );
  }

  return (
    <div className="space-y-10 max-w-5xl animate-in fade-in slide-in-from-bottom-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="font-display text-4xl font-bold text-black dark:text-white">Home Page <span className="text-primary italic">Content</span></h2>
          <p className="text-black/40 dark:text-white/40 font-body text-[10px] uppercase tracking-[0.4em] mt-2">Manage your cinematic landing page</p>
        </div>
        <button
          onClick={handleSaveAll}
          disabled={saving}
          className="group relative flex items-center space-x-3 px-8 py-4 bg-primary text-black font-body text-[10px] uppercase tracking-[0.3em] font-black rounded-2xl shadow-2xl shadow-primary/20 transition-all hover:bg-white active:scale-95 disabled:opacity-50 overflow-hidden"
        >
          <div className="absolute inset-0 bg-foreground/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
          {saving ? <Loader2 className="animate-spin h-4 w-4" /> : <Save size={18} />}
          <span className="relative z-10">{saving ? 'Syncing...' : 'Save All Changes'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-10">
        {/* Hero Section */}
        <div className="bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none backdrop-blur-xl border border-black/10 dark:border-white/10 rounded-[2rem] p-10 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/10 transition-colors" />
          
          <div className="flex items-center space-x-4 mb-8">
            <div className="p-3 bg-primary/10 rounded-xl text-primary">
              <Layout size={24} />
            </div>
            <h3 className="font-display text-2xl font-bold text-black dark:text-white">Hero Section</h3>
          </div>

          <div className="space-y-8">
            <div className="space-y-3">
              <label className="font-body text-[10px] uppercase tracking-widest text-primary font-bold ml-1">Main Headline</label>
              <textarea
                value={heroHeadline}
                onChange={(e) => setHeroHeadline(e.target.value)}
                className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-white/10 rounded-2xl p-6 text-black dark:text-white focus:border-primary/50 focus:ring-1 focus:ring-primary/20 outline-none transition-all font-display text-2xl leading-tight italic"
                rows={2}
                placeholder="The Art of Cinematic Event Production"
              />
            </div>
            <div className="space-y-3">
              <label className="font-body text-[10px] uppercase tracking-widest text-primary font-bold ml-1">Animated Subline (Subtitle)</label>
              <input
                type="text"
                value={heroSubheadline}
                onChange={(e) => setHeroSubheadline(e.target.value)}
                className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-white/10 rounded-2xl p-6 text-black dark:text-white focus:border-primary/50 focus:ring-1 focus:ring-primary/20 outline-none transition-all font-body text-sm"
                placeholder="Elite Stages, Sound & Lights in Kozichena"
              />
            </div>
          </div>
        </div>

        {/* About Section */}
        <div className="bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none backdrop-blur-xl border border-black/10 dark:border-white/10 rounded-[2rem] p-10 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/10 transition-colors" />

          <div className="flex items-center space-x-4 mb-8">
            <div className="p-3 bg-primary/10 rounded-xl text-primary">
              <Info size={24} />
            </div>
            <h3 className="font-display text-2xl font-bold text-black dark:text-white">About Section</h3>
          </div>

          <div className="space-y-8">
            <div className="space-y-3">
              <label className="font-body text-[10px] uppercase tracking-widest text-primary font-bold ml-1">About Headline</label>
              <input
                type="text"
                value={aboutHeadline}
                onChange={(e) => setAboutHeadline(e.target.value)}
                className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-white/10 rounded-2xl p-6 text-black dark:text-white focus:border-primary/50 focus:ring-1 focus:ring-primary/20 outline-none transition-all font-display text-xl italic"
                placeholder="Mastering the Cinematic Stage"
              />
            </div>
            <div className="space-y-3">
              <label className="font-body text-[10px] uppercase tracking-widest text-primary font-bold ml-1">About Description (Paragraph)</label>
              <textarea
                value={aboutDescription}
                onChange={(e) => setAboutDescription(e.target.value)}
                className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-white/10 rounded-2xl p-6 text-black dark:text-white focus:border-primary/50 focus:ring-1 focus:ring-primary/20 outline-none transition-all font-body text-sm leading-relaxed"
                rows={5}
                placeholder="Share your cinematic vision..."
              />
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none backdrop-blur-xl border border-black/10 dark:border-white/10 rounded-[2rem] p-10 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/10 transition-colors" />

          <div className="flex items-center space-x-4 mb-8">
            <div className="p-3 bg-primary/10 rounded-xl text-primary">
              <BarChart3 size={24} />
            </div>
            <h3 className="font-display text-2xl font-bold text-black dark:text-white">Highlights & Stats</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {stats.map((stat, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-8 bg-transparent dark:bg-black/20 border border-black/5 dark:border-white/5 rounded-[1.5rem] flex flex-col gap-6 hover:border-primary/20 transition-all group/stat"
              >
                <div className="space-y-3">
                  <label className="font-body text-[9px] uppercase tracking-widest text-black/30 dark:text-white/30 font-bold ml-1 group-hover/stat:text-primary transition-colors">Value</label>
                  <input
                    type="text"
                    value={stat.value}
                    onChange={(e) => {
                      const newStats = [...stats];
                      newStats[i].value = e.target.value;
                      setStats(newStats);
                    }}
                    className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-white/10 rounded-xl p-4 text-black dark:text-white font-display text-2xl focus:border-primary/50 outline-none"
                    placeholder="12+"
                  />
                </div>
                <div className="space-y-3">
                  <label className="font-body text-[9px] uppercase tracking-widest text-black/30 dark:text-white/30 font-bold ml-1 group-hover/stat:text-primary transition-colors">Label</label>
                  <input
                    type="text"
                    value={stat.label}
                    onChange={(e) => {
                      const newStats = [...stats];
                      newStats[i].label = e.target.value;
                      setStats(newStats);
                    }}
                    className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-white/10 rounded-xl p-4 text-black dark:text-white font-body text-xs uppercase tracking-[0.2em] focus:border-primary/50 outline-none"
                    placeholder="Years of Excellence"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
