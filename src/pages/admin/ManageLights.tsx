import React, { useState, useEffect } from 'react';
import AdminLayout from '@/layouts/AdminLayout';
import { useContent } from '@/hooks/useContent';
import { Save, Upload, Trash2, Plus, Zap, Sun, Sparkles, Settings, Loader2, Palette, Layers, Box, Maximize2 } from 'lucide-react';
import axios from 'axios';
import { toast } from 'react-hot-toast';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const ManageLights = () => {
  const { loading: contentLoading, getContentValue, refreshContent } = useContent();
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState<string | null>(null);

  // Content States
  const [headline, setHeadline] = useState('');
  const [description, setDescription] = useState('');
  const [heroImage, setHeroImage] = useState('');
  
  // Lighting Architecture States
  const [archHeadline, setArchHeadline] = useState('');
  const [archDescription, setArchDescription] = useState('');
  const [archImage, setArchImage] = useState('');
  const [features, setFeatures] = useState<any[]>([]);
  
  // Armory/Fixtures States
  const [armoryHeadline, setArmoryHeadline] = useState('');
  const [fixtures, setFixtures] = useState<any[]>([]);
  
  // Technical Specs
  const [specs, setSpecs] = useState<any[]>([]);

  useEffect(() => {
    if (!contentLoading) {
      setHeadline(getContentValue('lights_headline', 'Elite Lights'));
      setDescription(getContentValue('lights_description', 'Luminescent Illumination'));
      setHeroImage(getContentValue('lights_hero_image', 'https://images.unsplash.com/photo-1514525253344-99a42999aa2e?q=80&w=2070&auto=format&fit=crop'));
      
      setArchHeadline(getContentValue('lights_arch_headline', 'Painting With Light.'));
      setArchDescription(getContentValue('lights_arch_description', "Lighting is the emotional heartbeat of an event. We design multi-layered luminescent environments that transform venues from static spaces into living, breathing cinematic experiences."));
      setArchImage(getContentValue('lights_arch_image', 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop'));
      
      try {
        const featData = getContentValue('lights_features', '[]');
        setFeatures(JSON.parse(featData));
      } catch (e) { setFeatures([]); }

      setArmoryHeadline(getContentValue('lights_armory_headline', 'Luminous Engineering'));
      try {
        const fixtureData = getContentValue('lights_fixtures', '[]');
        setFixtures(JSON.parse(fixtureData));
      } catch (e) { setFixtures([]); }

      try {
        const specData = getContentValue('lights_specs', '[]');
        setSpecs(JSON.parse(specData));
      } catch (e) { setSpecs([]); }
    }
  }, [contentLoading]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, setter: (url: string) => void, id: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(id);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const token = localStorage.getItem('token');
      const res = await axios.post(`${API_URL}/media/upload`, formData, {
        headers: { 
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`
        }
      });
      setter(res.data.url);
      toast.success('Image uploaded successfully');
    } catch (error) {
      toast.error('Upload failed');
    } finally {
      setUploading(null);
    }
  };

  const saveAll = async () => {
    setSaving(true);
    try {
      const updates = [
        { key: 'lights_headline', value: headline, section: 'lights' },
        { key: 'lights_description', value: description, section: 'lights' },
        { key: 'lights_hero_image', value: heroImage, section: 'lights' },
        { key: 'lights_arch_headline', value: archHeadline, section: 'lights' },
        { key: 'lights_arch_description', value: archDescription, section: 'lights' },
        { key: 'lights_arch_image', value: archImage, section: 'lights' },
        { key: 'lights_features', value: JSON.stringify(features), section: 'lights' },
        { key: 'lights_armory_headline', value: armoryHeadline, section: 'lights' },
        { key: 'lights_fixtures', value: JSON.stringify(fixtures), section: 'lights' },
        { key: 'lights_specs', value: JSON.stringify(specs), section: 'lights' }
      ];

      const token = localStorage.getItem('token');
      for (const update of updates) {
        await axios.post(`${API_URL}/content`, update, {
          headers: { Authorization: `Bearer ${token}` }
        });
      }

      toast.success('Lights page updated successfully');
      refreshContent();
    } catch (error) {
      toast.error('Failed to save changes');
    } finally {
      setSaving(false);
    }
  };

  if (contentLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <Loader2 className="animate-spin text-burgundy" />
        </div>
      </AdminLayout>
    );
  }

  const iconOptions = [
    { name: 'Palette', icon: Palette },
    { name: 'Layers', icon: Layers },
    { name: 'Sparkles', icon: Sparkles },
    { name: 'Maximize2', icon: Maximize2 },
    { name: 'Sun', icon: Sun },
    { name: 'Zap', icon: Zap },
  ];

  return (
    <AdminLayout title="Manage Lighting">
      <div className="max-w-6xl mx-auto space-y-12 pb-20">
        
        {/* Header Section */}
        <div className="flex justify-between items-center bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800 sticky top-4 z-50 backdrop-blur-md">
          <div>
            <h2 className="text-2xl font-display font-bold text-white flex items-center gap-3">
              <Zap className="text-burgundy" /> Lighting Production
            </h2>
            <p className="text-zinc-400 text-sm">Control the visual mastery and SFX</p>
          </div>
          <button
            onClick={saveAll}
            disabled={saving}
            className="bg-burgundy hover:bg-burgundy/80 text-white px-8 py-3 rounded-full flex items-center gap-2 font-bold transition-all disabled:opacity-50"
          >
            {saving ? <Loader2 className="animate-spin w-4 h-4" /> : <Save size={18} />}
            {saving ? 'Saving...' : 'Save All Changes'}
          </button>
        </div>

        {/* Hero Section Editor */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-zinc-900/30 p-8 rounded-3xl border border-zinc-800 space-y-6">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Settings size={18} className="text-burgundy" /> Hero Configuration
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="text-xs uppercase tracking-widest text-zinc-500 mb-2 block">Hero Headline</label>
                <input
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-white focus:border-burgundy outline-none transition-all"
                  placeholder="e.g. Elite Lights"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-widest text-zinc-500 mb-2 block">Hero Subheadline</label>
                <input
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-white focus:border-burgundy outline-none transition-all"
                  placeholder="e.g. Luminescent Illumination"
                />
              </div>
            </div>
          </div>

          <div className="bg-zinc-900/30 p-8 rounded-3xl border border-zinc-800 space-y-6">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Upload size={18} className="text-burgundy" /> Hero Background
            </h3>
            <div className="relative group aspect-video rounded-2xl overflow-hidden bg-black border border-zinc-800">
              {heroImage ? (
                <img src={heroImage} className="w-full h-full object-cover opacity-60 shadow-inner" />
              ) : (
                <div className="flex items-center justify-center h-full text-zinc-600 italic">No image selected</div>
              )}
              <label className="absolute inset-0 flex flex-col items-center justify-center cursor-pointer opacity-0 group-hover:opacity-100 transition-all bg-black/60">
                <Upload className="text-white mb-2" />
                <span className="text-white text-xs font-bold uppercase tracking-widest">Change Hero</span>
                <input type="file" className="hidden" onChange={(e) => handleFileUpload(e, setHeroImage, 'hero')} />
              </label>
              {uploading === 'hero' && (
                <div className="absolute inset-0 bg-black/80 flex items-center justify-center">
                  <Loader2 className="animate-spin text-burgundy" />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Lighting Architecture Section */}
        <div className="bg-zinc-900/30 p-8 rounded-3xl border border-zinc-800 space-y-8">
          <h3 className="text-xl font-bold text-white flex items-center gap-2 border-b border-zinc-800 pb-4">
            <Palette className="text-burgundy" /> Lighting Architecture
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div>
                <label className="text-xs uppercase tracking-widest text-zinc-500 mb-2 block">Architecture Headline</label>
                <input
                  value={archHeadline}
                  onChange={(e) => setArchHeadline(e.target.value)}
                  className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-white focus:border-burgundy outline-none"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-widest text-zinc-500 mb-2 block">Architecture Description</label>
                <textarea
                  value={archDescription}
                  onChange={(e) => setArchDescription(e.target.value)}
                  rows={4}
                  className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-white focus:border-burgundy outline-none resize-none"
                />
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="text-sm font-bold text-white uppercase tracking-widest">Mastery Features</h4>
                  <button 
                    onClick={() => setFeatures([...features, { title: 'New Technique', desc: '', icon: 'Palette' }])}
                    className="text-burgundy hover:text-white flex items-center gap-2 text-xs font-bold"
                  >
                    <Plus size={14} /> ADD FEATURE
                  </button>
                </div>
                
                {features.map((feat, idx) => (
                  <div key={idx} className="bg-black/50 p-4 rounded-2xl border border-zinc-800 relative group">
                    <button 
                      onClick={() => setFeatures(features.filter((_, i) => i !== idx))}
                      className="absolute top-4 right-4 text-zinc-600 hover:text-red-500"
                    >
                      <Trash2 size={14} />
                    </button>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <input
                        value={feat.title}
                        onChange={(e) => {
                          const newF = [...features];
                          newF[idx].title = e.target.value;
                          setFeatures(newF);
                        }}
                        className="bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white outline-none"
                        placeholder="Feature Title"
                      />
                      <select
                        value={feat.icon}
                        onChange={(e) => {
                          const newF = [...features];
                          newF[idx].icon = e.target.value;
                          setFeatures(newF);
                        }}
                        className="bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white outline-none"
                      >
                        {iconOptions.map(opt => (
                          <option key={opt.name} value={opt.name}>{opt.name}</option>
                        ))}
                      </select>
                    </div>
                    <textarea
                      value={feat.desc}
                      onChange={(e) => {
                        const newF = [...features];
                        newF[idx].desc = e.target.value;
                        setFeatures(newF);
                      }}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-xs text-zinc-400 outline-none resize-none"
                      placeholder="Feature description..."
                      rows={2}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <label className="text-xs uppercase tracking-widest text-zinc-500 block">Architecture Showcase</label>
              <div className="relative group aspect-[4/5] rounded-3xl overflow-hidden bg-black border border-zinc-800 shadow-2xl">
                {archImage ? (
                  <img src={archImage} className="w-full h-full object-cover opacity-80" />
                ) : (
                  <div className="flex items-center justify-center h-full text-zinc-600 italic">No image selected</div>
                )}
                <label className="absolute inset-0 flex flex-col items-center justify-center cursor-pointer opacity-0 group-hover:opacity-100 transition-all bg-black/60">
                  <Upload className="text-white mb-2" />
                  <span className="text-white text-xs font-bold uppercase tracking-widest">Change Image</span>
                  <input type="file" className="hidden" onChange={(e) => handleFileUpload(e, setArchImage, 'arch')} />
                </label>
                {uploading === 'arch' && (
                  <div className="absolute inset-0 bg-black/80 flex items-center justify-center">
                    <Loader2 className="animate-spin text-burgundy" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Luminous Engineering / Armory Section */}
        <div className="bg-zinc-900/30 p-8 rounded-3xl border border-zinc-800 space-y-8">
          <div className="flex justify-between items-center border-b border-zinc-800 pb-4">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Sun className="text-burgundy" /> Luminous Engineering
            </h3>
            <button 
              onClick={() => setFixtures([...fixtures, { title: 'New Fixture', desc: '', icon: 'Maximize2' }])}
              className="bg-zinc-800 hover:bg-zinc-700 text-white px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-2"
            >
              <Plus size={14} /> ADD FIXTURE
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {fixtures.map((fixture, idx) => (
              <div key={idx} className="bg-black/40 p-6 rounded-2xl border border-zinc-800 relative group">
                <button 
                  onClick={() => setFixtures(fixtures.filter((_, i) => i !== idx))}
                  className="absolute top-6 right-6 text-zinc-600 hover:text-red-500"
                >
                  <Trash2 size={16} />
                </button>
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-zinc-900 p-3 rounded-xl text-burgundy">
                    <Maximize2 size={24} />
                  </div>
                  <input
                    value={fixture.title}
                    onChange={(e) => {
                      const newF = [...fixtures];
                      newF[idx].title = e.target.value;
                      setFixtures(newF);
                    }}
                    className="bg-transparent text-lg font-bold text-white outline-none w-full"
                    placeholder="Fixture Name"
                  />
                </div>
                <textarea
                  value={fixture.desc}
                  onChange={(e) => {
                    const newF = [...fixtures];
                    newF[idx].desc = e.target.value;
                    setFixtures(newF);
                  }}
                  className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-400 outline-none resize-none"
                  placeholder="Describe this fixture..."
                  rows={3}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Technical Specs Section */}
        <div className="bg-zinc-900/30 p-8 rounded-3xl border border-zinc-800 space-y-6">
          <div className="flex justify-between items-center border-b border-zinc-800 pb-4">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Settings className="text-burgundy" /> Lighting Standards
            </h3>
            <button 
              onClick={() => setSpecs([...specs, { label: 'New Spec', value: '' }])}
              className="text-burgundy hover:text-white flex items-center gap-2 text-xs font-bold"
            >
              <Plus size={14} /> ADD SPEC
            </button>
          </div>

          <div className="space-y-4 max-w-2xl">
            {specs.map((spec, idx) => (
              <div key={idx} className="flex gap-4 items-center group">
                <input
                  value={spec.label}
                  onChange={(e) => {
                    const newS = [...specs];
                    newS[idx].label = e.target.value;
                    setSpecs(newS);
                  }}
                  className="flex-1 bg-black border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white"
                  placeholder="Label (e.g. Protocol)"
                />
                <input
                  value={spec.value}
                  onChange={(e) => {
                    const newS = [...specs];
                    newS[idx].value = e.target.value;
                    setSpecs(newS);
                  }}
                  className="flex-1 bg-black border border-zinc-800 rounded-xl px-4 py-3 text-sm text-burgundy font-bold"
                  placeholder="Value"
                />
                <button 
                  onClick={() => setSpecs(specs.filter((_, i) => i !== idx))}
                  className="p-3 text-zinc-600 hover:text-red-500"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>
    </AdminLayout>
  );
};

export default ManageLights;
