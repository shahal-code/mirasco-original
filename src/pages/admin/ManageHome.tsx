import { useState, useEffect } from 'react';
import api from '../../lib/api';
import { toast } from 'sonner';
import { Save, Loader2, Layout, Type, Info, BarChart3 } from 'lucide-react';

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
        <Loader2 className="animate-spin text-teal-500" size={40} />
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-5xl animate-in fade-in slide-in-from-bottom-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-white">Home Page Content</h2>
          <p className="text-gray-400 mt-1">Manage all headlines and descriptions on your landing page.</p>
        </div>
        <button
          onClick={handleSaveAll}
          disabled={saving}
          className="flex items-center space-x-2 px-6 py-3 bg-teal-500 hover:bg-teal-400 text-black font-bold rounded-xl shadow-lg shadow-teal-500/20 transition-all disabled:opacity-50"
        >
          {saving ? <Loader2 className="animate-spin h-5 w-5" /> : <Save size={20} />}
          <span>{saving ? 'Saving...' : 'Save All Changes'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {/* Hero Section */}
        <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8 backdrop-blur-xl">
          <div className="flex items-center space-x-3 mb-6">
            <Layout className="text-teal-400" size={24} />
            <h3 className="text-xl font-bold text-white">Hero Section</h3>
          </div>
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">Main Headline</label>
              <textarea
                value={heroHeadline}
                onChange={(e) => setHeroHeadline(e.target.value)}
                className="w-full bg-gray-950 border border-gray-800 rounded-xl p-4 text-white focus:border-teal-500 outline-none transition-all font-display text-xl leading-tight"
                rows={2}
                placeholder="e.g. The Art of Cinematic Event Production"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">Animated Subline (Subtitle)</label>
              <input
                type="text"
                value={heroSubheadline}
                onChange={(e) => setHeroSubheadline(e.target.value)}
                className="w-full bg-gray-950 border border-gray-800 rounded-xl p-4 text-white focus:border-teal-500 outline-none transition-all"
                placeholder="e.g. Elite Stages, Sound & Lights in Kozichena"
              />
            </div>
          </div>
        </div>

        {/* About Section */}
        <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8 backdrop-blur-xl">
          <div className="flex items-center space-x-3 mb-6">
            <Info className="text-teal-400" size={24} />
            <h3 className="text-xl font-bold text-white">About Section</h3>
          </div>
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">About Headline</label>
              <input
                type="text"
                value={aboutHeadline}
                onChange={(e) => setAboutHeadline(e.target.value)}
                className="w-full bg-gray-950 border border-gray-800 rounded-xl p-4 text-white focus:border-teal-500 outline-none transition-all"
                placeholder="e.g. Mastering the Cinematic Stage"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">About Description (Paragraph)</label>
              <textarea
                value={aboutDescription}
                onChange={(e) => setAboutDescription(e.target.value)}
                className="w-full bg-gray-950 border border-gray-800 rounded-xl p-4 text-white focus:border-teal-500 outline-none transition-all leading-relaxed"
                rows={4}
                placeholder="Share your cinematic vision..."
              />
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8 backdrop-blur-xl">
          <div className="flex items-center space-x-3 mb-6">
            <BarChart3 className="text-teal-400" size={24} />
            <h3 className="text-xl font-bold text-white">Highlights & Stats</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {stats.map((stat, i) => (
              <div key={i} className="p-6 bg-gray-950/50 border border-gray-800/50 rounded-xl flex gap-4">
                <div className="flex-1 space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Number/Value</label>
                  <input
                    type="text"
                    value={stat.value}
                    onChange={(e) => {
                      const newStats = [...stats];
                      newStats[i].value = e.target.value;
                      setStats(newStats);
                    }}
                    className="w-full bg-gray-900 border border-gray-800 rounded-lg p-2 text-white focus:border-teal-500 outline-none"
                    placeholder="e.g. 12+"
                  />
                </div>
                <div className="flex-[2] space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Label</label>
                  <input
                    type="text"
                    value={stat.label}
                    onChange={(e) => {
                      const newStats = [...stats];
                      newStats[i].label = e.target.value;
                      setStats(newStats);
                    }}
                    className="w-full bg-gray-900 border border-gray-800 rounded-lg p-2 text-white focus:border-teal-500 outline-none"
                    placeholder="e.g. Years of Excellence"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
