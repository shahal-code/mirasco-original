import React, { useState, useEffect, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import api from '../../lib/api';
import { toast } from 'sonner';
import { Save, Loader2, Info, Image as ImageIcon, Zap, Flame, Sparkles, Mic2, UploadCloud } from 'lucide-react';

export default function ManageProduction() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  // States
  const [headline, setHeadline] = useState('');
  const [description, setDescription] = useState('');
  const [mainImage, setMainImage] = useState('');
  const [features, setFeatures] = useState([
    { title: '', description: '', icon: 'fire' },
    { title: '', description: '', icon: 'light' },
    { title: '', description: '', icon: 'sfx' },
    { title: '', description: '', icon: 'sync' }
  ]);

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      const { data } = await api.get('/content');
      data.forEach((item: any) => {
        if (item.key === 'production_headline') setHeadline(item.value);
        if (item.key === 'production_description') setDescription(item.value);
        if (item.key === 'production_main_image') setMainImage(item.value);
        if (item.key === 'production_features') setFeatures(item.value);
      });
    } catch (error) {
      toast.error('Failed to load production content');
    } finally {
      setLoading(false);
    }
  };

  const saveSection = async (key: string, value: any, section: string) => {
    await api.post('/content', { key, value, section });
  };

  const handleSaveAll = async () => {
    setSaving(true);
    try {
      await Promise.all([
        saveSection('production_headline', headline, 'production'),
        saveSection('production_description', description, 'production'),
        saveSection('production_main_image', mainImage, 'production'),
        saveSection('production_features', features, 'production'),
      ]);
      toast.success('Production section updated successfully');
    } catch (error) {
      toast.error('Failed to update some fields');
    } finally {
      setSaving(false);
    }
  };

  const onMediaDrop = useCallback(async (acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return;
    setUploadingImage(true);
    const formData = new FormData();
    formData.append('file', acceptedFiles[0]);
    try {
      const res = await api.post('/media/upload', formData);
      setMainImage(res.data.url);
      toast.success('Media uploaded!');
    } catch {
      toast.error('Media upload failed');
    } finally {
      setUploadingImage(false);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: onMediaDrop,
    accept: { 
      'image/*': ['.jpeg', '.jpg', '.png', '.webp'],
      'video/*': ['.mp4', '.mov', '.webm']
    },
    maxFiles: 1,
  });

  const isVideo = (url: string) => {
    return url?.match(/\.(mp4|webm|mov|ogg)$/i) || url?.includes('video/upload');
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
          <h2 className="font-display text-4xl font-bold text-black dark:text-white">Technical Section <span className="text-primary italic">Customization</span></h2>
          <p className="text-black/90 dark:text-black/50 dark:text-white/40 font-body text-[10px] uppercase tracking-[0.4em] mt-2">Manage your Light, Fireworks, and SFX content</p>
        </div>
        <button
          onClick={handleSaveAll}
          disabled={saving}
          className="flex items-center space-x-3 px-8 py-4 bg-primary text-black font-body text-[10px] uppercase tracking-[0.3em] font-black rounded-2xl shadow-2xl transition-all hover:bg-white active:scale-95 disabled:opacity-50"
        >
          {saving ? <Loader2 className="animate-spin h-4 w-4" /> : <Save size={18} />}
          <span>{saving ? 'Syncing...' : 'Save Changes'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-10">
        {/* Main Content */}
        <div className="bg-white dark:bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none backdrop-blur-xl border border-black/10 dark:border-black/10 dark:border-white/10 rounded-[2rem] p-10">
          <div className="flex items-center space-x-4 mb-8">
            <div className="p-3 bg-primary/10 rounded-xl text-primary">
              <Info size={24} />
            </div>
            <h3 className="font-display text-2xl font-bold text-black dark:text-white">Main Content</h3>
          </div>

          <div className="space-y-8">
            <div className="space-y-3">
              <label className="font-body text-[10px] uppercase tracking-widest text-primary font-bold">Section Headline</label>
              <input
                type="text"
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-black/10 dark:border-white/10 rounded-2xl p-6 text-black dark:text-white outline-none font-display text-2xl italic"
                placeholder="The Art of Light & Fireworks"
              />
            </div>
            <div className="space-y-3">
              <label className="font-body text-[10px] uppercase tracking-widest text-primary font-bold">Sub-description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-black/10 dark:border-white/10 rounded-2xl p-6 text-black dark:text-white outline-none font-body text-sm"
                rows={3}
              />
            </div>
          </div>
        </div>

        {/* Image/Video Upload */}
        <div className="bg-white dark:bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none backdrop-blur-xl border border-black/10 dark:border-black/10 dark:border-white/10 rounded-[2rem] p-10">
          <div className="flex items-center space-x-4 mb-8">
            <div className="p-3 bg-primary/10 rounded-xl text-primary">
              <ImageIcon size={24} />
            </div>
            <h3 className="font-display text-2xl font-bold text-black dark:text-white">Featured Media (Image or Video)</h3>
          </div>
          
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${
              isDragActive ? 'border-primary bg-primary/10' : 'border-black/10 dark:border-black/10 dark:border-white/10'
            }`}
          >
            <input {...getInputProps()} />
            {mainImage ? (
              <div className="relative group max-w-md mx-auto">
                {isVideo(mainImage) ? (
                  <video src={mainImage} className="w-full aspect-[4/5] object-cover rounded-xl shadow-2xl" autoPlay muted loop />
                ) : (
                  <img src={mainImage} alt="Preview" className="w-full aspect-[4/5] object-cover rounded-xl shadow-2xl" />
                )}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all rounded-xl">
                  <p className="text-black dark:text-white text-xs font-bold uppercase tracking-widest">Change Media</p>
                </div>
              </div>
            ) : (
              <div className="py-12 flex flex-col items-center">
                <UploadCloud size={40} className="text-black/30 dark:text-white/20 mb-4" />
                <p className="text-black/50 dark:text-white/40 text-xs uppercase tracking-widest">Upload Masterpiece (Image or Video)</p>
                <p className="text-black/30 dark:text-white/20 text-[8px] uppercase tracking-widest mt-2">MP4, MOV, WEBM or JPG, PNG</p>
              </div>
            )}
          </div>
        </div>

        {/* 4 Feature Pillars */}
        <div className="bg-white dark:bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none backdrop-blur-xl border border-black/10 dark:border-black/10 dark:border-white/10 rounded-[2rem] p-10">
          <div className="flex items-center space-x-4 mb-8">
            <div className="p-3 bg-primary/10 rounded-xl text-primary">
              <Zap size={24} />
            </div>
            <h3 className="font-display text-2xl font-bold text-black dark:text-white">Pillars of Excellence</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, i) => (
              <div key={i} className="p-8 bg-transparent dark:bg-black/20 border border-black/5 dark:border-white/5 rounded-2xl space-y-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/20 rounded-xl text-primary">
                    {i === 0 ? <Flame size={20} /> : i === 1 ? <Zap size={20} /> : i === 2 ? <Sparkles size={20} /> : <Mic2 size={20} />}
                  </div>
                  <span className="font-body text-[10px] uppercase tracking-widest text-black/50 dark:text-white/40 font-black">Pillar {i + 1}</span>
                </div>
                <div className="space-y-4">
                  <input
                    type="text"
                    value={feature.title}
                    onChange={(e) => {
                      const newFeatures = [...features];
                      newFeatures[i].title = e.target.value;
                      setFeatures(newFeatures);
                    }}
                    className="w-full bg-transparent border-b border-black/10 dark:border-white/10 pb-2 text-black dark:text-white font-display text-xl italic outline-none"
                    placeholder="Title"
                  />
                  <textarea
                    value={feature.description}
                    onChange={(e) => {
                      const newFeatures = [...features];
                      newFeatures[i].description = e.target.value;
                      setFeatures(newFeatures);
                    }}
                    className="w-full bg-transparent text-black/70 dark:text-white/60 font-body text-xs leading-relaxed outline-none"
                    rows={3}
                    placeholder="Description..."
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
