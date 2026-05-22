import React, { useState, useEffect, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import api from '../../lib/api';
import { toast } from 'sonner';
import { Save, Loader2, Info, Image as ImageIcon, Sparkles, Award, Target, UploadCloud, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ManageAbout() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  // States for all About section content
  const [aboutHeadline, setAboutHeadline] = useState('');
  const [aboutDescription, setAboutDescription] = useState('');
  const [aboutParagraph, setAboutParagraph] = useState('');
  const [aboutImage, setAboutImage] = useState('');
  const [sinceYear, setSinceYear] = useState('');
  const [sinceText, setSinceText] = useState('');
  
  const [features, setFeatures] = useState([
    { title: '', description: '', icon: 'vision' },
    { title: '', description: '', icon: 'hospitality' },
    { title: '', description: '', icon: 'production' }
  ]);

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      const { data } = await api.get('/content');
      
      data.forEach((item: any) => {
        if (item.key === 'about_headline') setAboutHeadline(item.value);
        if (item.key === 'about_description') setAboutDescription(item.value);
        if (item.key === 'about_paragraph') setAboutParagraph(item.value);
        if (item.key === 'about_image') setAboutImage(item.value);
        if (item.key === 'about_since_year') setSinceYear(item.value);
        if (item.key === 'about_since_text') setSinceText(item.value);
        if (item.key === 'about_features') setFeatures(item.value);
      });
    } catch (error) {
      toast.error('Failed to load about content');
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
        saveSection('about_headline', aboutHeadline, 'about'),
        saveSection('about_description', aboutDescription, 'about'),
        saveSection('about_paragraph', aboutParagraph, 'about'),
        saveSection('about_image', aboutImage, 'about'),
        saveSection('about_since_year', sinceYear, 'about'),
        saveSection('about_since_text', sinceText, 'about'),
        saveSection('about_features', features, 'about'),
      ]);
      toast.success('About section updated successfully');
    } catch (error) {
      toast.error('Failed to update some fields');
    } finally {
      setSaving(false);
    }
  };

  const onImageDrop = useCallback(async (acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return;
    setUploadingImage(true);
    const formData = new FormData();
    formData.append('file', acceptedFiles[0]);
    try {
      const res = await api.post('/media/upload', formData);
      setAboutImage(res.data.url);
      toast.success('Image uploaded!');
    } catch {
      toast.error('Image upload failed');
    } finally {
      setUploadingImage(false);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: onImageDrop,
    accept: { 'image/*': ['.jpeg', '.jpg', '.png', '.webp'] },
    maxFiles: 1,
  });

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
          <h2 className="font-display text-4xl font-bold text-black dark:text-white">About Section <span className="text-primary italic">Customization</span></h2>
          <p className="text-black/90 dark:text-black/50 dark:text-white/40 font-body text-[10px] uppercase tracking-[0.4em] mt-2">Manage your philosophy and brand heritage</p>
        </div>
        <button
          onClick={handleSaveAll}
          disabled={saving}
          className="group relative flex items-center space-x-3 px-8 py-4 bg-primary text-black font-body text-[10px] uppercase tracking-[0.3em] font-black rounded-2xl shadow-2xl shadow-primary/20 transition-all hover:bg-white active:scale-95 disabled:opacity-50 overflow-hidden"
        >
          {saving ? <Loader2 className="animate-spin h-4 w-4" /> : <Save size={18} />}
          <span className="relative z-10">{saving ? 'Syncing...' : 'Save Changes'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-10">
        {/* Main Content */}
        <div className="bg-white dark:bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none backdrop-blur-xl border border-black/10 dark:border-black/10 dark:border-white/10 rounded-[2rem] p-10">
          <div className="flex items-center space-x-4 mb-8">
            <div className="p-3 bg-primary/10 rounded-xl text-primary">
              <Info size={24} />
            </div>
            <h3 className="font-display text-2xl font-bold text-black dark:text-white">Main Narrative</h3>
          </div>

          <div className="space-y-8">
            <div className="space-y-3">
              <label className="font-body text-[10px] uppercase tracking-widest text-primary font-bold ml-1">Headline</label>
              <input
                type="text"
                value={aboutHeadline}
                onChange={(e) => setAboutHeadline(e.target.value)}
                className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-black/10 dark:border-white/10 rounded-2xl p-6 text-black dark:text-white outline-none font-display text-2xl italic"
                placeholder="Directing the Extraordinary."
              />
            </div>
            <div className="space-y-3">
              <label className="font-body text-[10px] uppercase tracking-widest text-primary font-bold ml-1">Quote / Short Description</label>
              <textarea
                value={aboutDescription}
                onChange={(e) => setAboutDescription(e.target.value)}
                className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-black/10 dark:border-white/10 rounded-2xl p-6 text-black dark:text-white outline-none font-body text-sm leading-relaxed"
                rows={3}
              />
            </div>
            <div className="space-y-3">
              <label className="font-body text-[10px] uppercase tracking-widest text-primary font-bold ml-1">Full Paragraph</label>
              <textarea
                value={aboutParagraph}
                onChange={(e) => setAboutParagraph(e.target.value)}
                className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-black/10 dark:border-white/10 rounded-2xl p-6 text-black dark:text-white outline-none font-body text-sm leading-relaxed"
                rows={5}
              />
            </div>
          </div>
        </div>

        {/* Media & Since Box */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="bg-white dark:bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none backdrop-blur-xl border border-black/10 dark:border-black/10 dark:border-white/10 rounded-[2rem] p-10">
            <div className="flex items-center space-x-4 mb-8">
              <div className="p-3 bg-primary/10 rounded-xl text-primary">
                <ImageIcon size={24} />
              </div>
              <h3 className="font-display text-2xl font-bold text-black dark:text-white">Section Image</h3>
            </div>
            
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${
                isDragActive ? 'border-primary bg-primary/10' : 'border-black/10 dark:border-black/10 dark:border-white/10'
              }`}
            >
              <input {...getInputProps()} />
              {aboutImage ? (
                <div className="relative group">
                  <img src={aboutImage} alt="Preview" className="w-full aspect-[4/5] object-cover rounded-xl" />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all rounded-xl">
                    <p className="text-black dark:text-white text-xs font-bold uppercase tracking-widest">Click to Change</p>
                  </div>
                </div>
              ) : (
                <div className="py-12 flex flex-col items-center">
                  <UploadCloud size={40} className="text-black/30 dark:text-white/20 mb-4" />
                  <p className="text-black/50 dark:text-white/40 text-xs uppercase tracking-widest">Upload Portrait Image</p>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white dark:bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none backdrop-blur-xl border border-black/10 dark:border-black/10 dark:border-white/10 rounded-[2rem] p-10">
            <div className="flex items-center space-x-4 mb-8">
              <div className="p-3 bg-primary/10 rounded-xl text-primary">
                <Award size={24} />
              </div>
              <h3 className="font-display text-2xl font-bold text-black dark:text-white">Heritage Box</h3>
            </div>
            
            <div className="space-y-6">
              <div className="space-y-3">
                <label className="font-body text-[10px] uppercase tracking-widest text-primary font-bold ml-1">Since Year</label>
                <input
                  type="text"
                  value={sinceYear}
                  onChange={(e) => setSinceYear(e.target.value)}
                  className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-black/10 dark:border-white/10 rounded-xl p-4 text-black dark:text-white font-display text-2xl outline-none"
                  placeholder="2014"
                />
              </div>
              <div className="space-y-3">
                <label className="font-body text-[10px] uppercase tracking-widest text-primary font-bold ml-1">Sub-text</label>
                <textarea
                  value={sinceText}
                  onChange={(e) => setSinceText(e.target.value)}
                  className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-black/10 dark:border-white/10 rounded-xl p-4 text-black dark:text-white outline-none font-body text-xs uppercase tracking-widest"
                  rows={4}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Features Row */}
        <div className="bg-white dark:bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none backdrop-blur-xl border border-black/10 dark:border-black/10 dark:border-white/10 rounded-[2rem] p-10">
          <div className="flex items-center space-x-4 mb-8">
            <div className="p-3 bg-primary/10 rounded-xl text-primary">
              <Sparkles size={24} />
            </div>
            <h3 className="font-display text-2xl font-bold text-black dark:text-white">Feature Pillars</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <div key={i} className="p-6 bg-transparent dark:bg-black/20 border border-black/5 dark:border-white/5 rounded-2xl space-y-4">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-primary/20 rounded-lg text-primary">
                    {i === 0 ? <Target size={16} /> : i === 1 ? <Sparkles size={16} /> : <Award size={16} />}
                  </div>
                  <span className="font-body text-[10px] uppercase tracking-widest text-black/50 dark:text-white/40 font-black">Pillar {i + 1}</span>
                </div>
                <input
                  type="text"
                  value={feature.title}
                  onChange={(e) => {
                    const newFeatures = [...features];
                    newFeatures[i].title = e.target.value;
                    setFeatures(newFeatures);
                  }}
                  className="w-full bg-transparent border-b border-black/10 dark:border-white/10 p-2 text-black dark:text-white font-display text-lg italic outline-none"
                  placeholder="Title"
                />
                <textarea
                  value={feature.description}
                  onChange={(e) => {
                    const newFeatures = [...features];
                    newFeatures[i].description = e.target.value;
                    setFeatures(newFeatures);
                  }}
                  className="w-full bg-transparent p-2 text-black/70 dark:text-white/60 font-body text-[10px] leading-relaxed outline-none"
                  rows={4}
                  placeholder="Description..."
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
