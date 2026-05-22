import React, { useState, useEffect, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import api from '../../lib/api';
import { toast } from 'sonner';
import { Save, Loader2, Layout, Type, Info, BarChart3, Video, UploadCloud, Link2, Trash2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ManageHome() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [content, setContent] = useState<any[]>([]);
  
  // Video settings
  const [settings, setSettings] = useState({ heroVideoUrl: '', heroVideoRotation: 0 as 0 | 90 | 180 | 270 });
  const [videoUrlInput, setVideoUrlInput] = useState('');
  const [videoUploadMode, setVideoUploadMode] = useState<'url' | 'upload'>('url');
  const [previewMode, setPreviewMode] = useState<'desktop' | 'mobile'>('mobile');
  const [uploadingVideo, setUploadingVideo] = useState(false);
  const [deletingVideo, setDeletingVideo] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isCloudinaryDelete, setIsCloudinaryDelete] = useState(false);
  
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
      const [contentRes, settingsRes] = await Promise.all([
        api.get('/content'),
        api.get('/settings')
      ]);
      const data = contentRes.data;
      setContent(data);
      
      // Map keys to states
      data.forEach((item: any) => {
        if (item.key === 'hero_headline') setHeroHeadline(item.value);
        if (item.key === 'hero_subheadline') setHeroSubheadline(item.value);
        if (item.key === 'about_headline') setAboutHeadline(item.value);
        if (item.key === 'about_description') setAboutDescription(item.value);
        if (item.key === 'home_stats') setStats(item.value);
      });

      setSettings(settingsRes.data);
      setVideoUrlInput(settingsRes.data.heroVideoUrl || '');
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
        saveSection('home_stats', stats, 'stats'),
        api.put('/settings', settings)
      ]);
      toast.success('Home page content updated successfully');
    } catch (error) {
      toast.error('Failed to update some sections');
    } finally {
      setSaving(false);
    }
  };

  const onVideoDrop = useCallback(async (acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return;
    const file = acceptedFiles[0];
    setUploadingVideo(true);
    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await api.post('/media/upload', formData);
      setVideoUrlInput(res.data.url);
      setSettings(prev => ({ ...prev, heroVideoUrl: res.data.url }));
      toast.success('Video uploaded! Click Save to apply.');
    } catch {
      toast.error('Video upload failed');
    } finally {
      setUploadingVideo(false);
    }
  }, []);

  const { getRootProps: getVideoRootProps, getInputProps: getVideoInputProps, isDragActive: isVideoDragActive } = useDropzone({
    onDrop: onVideoDrop,
    accept: { 'video/*': ['.mp4', '.mov', '.webm'] },
    maxFiles: 1,
  });

  const handleDeleteVideo = () => {
    if (!settings.heroVideoUrl && !videoUrlInput) return;
    
    const isCloudinary = (settings.heroVideoUrl || videoUrlInput).includes('cloudinary.com');
    setIsCloudinaryDelete(isCloudinary);
    setShowDeleteModal(true);
  };

  const confirmDeleteVideo = async () => {
    setShowDeleteModal(false);
    setDeletingVideo(true);
    try {
      if (isCloudinaryDelete) {
        await api.delete('/media/delete', { data: { url: settings.heroVideoUrl || videoUrlInput } });
      }
      
      const newSettings = { ...settings, heroVideoUrl: '' };
      await api.put('/settings', newSettings);
      setSettings(newSettings);
      setVideoUrlInput('');
      toast.success('Video removed successfully');
    } catch (error) {
      toast.error('Failed to remove video');
    } finally {
      setDeletingVideo(false);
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
          <p className="text-black/90 dark:text-black/50 dark:text-white/40 font-body text-[10px] uppercase tracking-[0.4em] mt-2">Manage your cinematic landing page</p>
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
        <div className="bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none backdrop-blur-xl border border-black/10 dark:border-black/10 dark:border-white/10 rounded-[2rem] p-10 relative overflow-hidden group">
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
                className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-black/10 dark:border-white/10 rounded-2xl p-6 text-black dark:text-white focus:border-primary/50 focus:ring-1 focus:ring-primary/20 outline-none transition-all font-display text-2xl leading-tight italic"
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
                className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-black/10 dark:border-white/10 rounded-2xl p-6 text-black dark:text-white focus:border-primary/50 focus:ring-1 focus:ring-primary/20 outline-none transition-all font-body text-sm"
                placeholder="Elite Stages, Sound & Lights in Kozichena"
              />
            </div>
          </div>
        </div>

        {/* ── Landing Video Section ── */}
        <div className="bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none backdrop-blur-xl border border-black/10 dark:border-black/10 dark:border-white/10 rounded-[2rem] p-10 relative overflow-hidden group">
          <div className="flex items-center space-x-4 mb-8">
            <div className="p-3 bg-primary/10 rounded-xl text-primary">
              <Video size={24} />
            </div>
            <div>
              <h3 className="font-display text-2xl font-bold text-black dark:text-white uppercase tracking-tight">Landing Video</h3>
              <p className="font-body text-[10px] uppercase tracking-widest text-black/90 dark:text-black/30 dark:text-white/20">Full-screen hero background reel</p>
            </div>
          </div>

          <div className="space-y-8">
            {/* Mode Toggle */}
            <div className="flex items-center gap-2 p-1 bg-black/5 dark:bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none rounded-xl w-fit">
              {(['url', 'upload'] as const).map(mode => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setVideoUploadMode(mode)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-body text-[10px] uppercase tracking-widest font-black transition-all ${
                    videoUploadMode === mode
                      ? 'bg-primary text-black shadow'
                      : 'text-black/90 dark:text-black/50 dark:text-white/40 hover:text-black dark:hover:text-black dark:text-white'
                  }`}
                >
                  {mode === 'url' ? <Link2 size={13} /> : <UploadCloud size={13} />}
                  {mode === 'url' ? 'Paste URL' : 'Upload File'}
                </button>
              ))}
            </div>

            {videoUploadMode === 'url' ? (
              <div className="space-y-3">
                <label className="font-body text-[10px] uppercase tracking-widest text-primary font-bold ml-1">Video URL</label>
                <div className="flex gap-3">
                  <input
                    type="url"
                    value={videoUrlInput}
                    onChange={e => {
                      setVideoUrlInput(e.target.value);
                      setSettings(prev => ({ ...prev, heroVideoUrl: e.target.value }));
                    }}
                    placeholder="https://example.com/video.mp4"
                    className="flex-1 bg-transparent dark:bg-black/40 border border-black/10 dark:border-black/10 dark:border-white/10 rounded-xl p-4 text-black dark:text-white focus:border-primary/50 transition-all outline-none font-body text-sm"
                  />
                  {videoUrlInput && (
                    <button
                      type="button"
                      onClick={() => { setVideoUrlInput(''); setSettings(prev => ({ ...prev, heroVideoUrl: '' })); }}
                      className="p-4 text-red-400 hover:text-red-300 border border-red-500/20 rounded-xl transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div
                {...getVideoRootProps()}
                className={`relative overflow-hidden border border-dashed rounded-[1.5rem] p-12 text-center cursor-pointer transition-all duration-500 ${
                  isVideoDragActive
                    ? 'border-primary bg-primary/10'
                    : 'border-black/10 dark:border-black/10 dark:border-white/10 hover:border-primary/40 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none'
                } ${uploadingVideo ? 'pointer-events-none opacity-50' : ''}`}
              >
                <input {...getVideoInputProps()} />
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                  {uploadingVideo ? <Loader2 className="animate-spin text-primary" size={28} /> : <UploadCloud className={isVideoDragActive ? 'text-primary' : 'text-black/90 dark:text-black/30 dark:text-white/20'} size={28} />}
                </div>
                <p className="font-display text-xl font-bold text-black dark:text-white uppercase tracking-tight mb-2">
                  {uploadingVideo ? 'Uploading...' : isVideoDragActive ? 'Drop to Ingest' : 'Upload Hero Video'}
                </p>
                <p className="font-body text-[10px] uppercase tracking-widest text-black/90 dark:text-black/30 dark:text-white/20">MP4, MOV, WEBM supported</p>
              </div>
            )}

            {/* Live Preview */}
            {(settings.heroVideoUrl || videoUrlInput) && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-[1.5rem] overflow-hidden border border-black/5 dark:border-black/5 dark:border-white/5 bg-[#1A1A1A] relative"
              >
                <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                  <div className="px-3 py-1 bg-primary text-black font-body text-[9px] uppercase tracking-widest font-black rounded-full">
                    Live Preview
                  </div>
                  <div className="flex bg-black/50 backdrop-blur-md rounded-full p-1 border border-black/10 dark:border-white/10">
                    <button
                      type="button"
                      onClick={() => setPreviewMode('desktop')}
                      className={`px-3 py-1 text-[9px] uppercase tracking-widest font-bold rounded-full transition-all ${previewMode === 'desktop' ? 'bg-white text-black' : 'text-black/50 dark:text-white/40 hover:text-black/90 dark:text-white/80'}`}
                    >
                      Desktop
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewMode('mobile')}
                      className={`px-3 py-1 text-[9px] uppercase tracking-widest font-bold rounded-full transition-all ${previewMode === 'mobile' ? 'bg-white text-black' : 'text-black/50 dark:text-white/40 hover:text-black/90 dark:text-white/80'}`}
                    >
                      Mobile
                    </button>
                  </div>
                </div>
                
                <div className="absolute top-4 right-4 z-10">
                  <button
                    type="button"
                    onClick={handleDeleteVideo}
                    disabled={deletingVideo}
                    className="p-2 bg-red-500/20 hover:bg-red-500/40 text-red-500 border border-red-500/20 rounded-full transition-all backdrop-blur-md disabled:opacity-50"
                    title="Delete Video"
                  >
                    {deletingVideo ? <Loader2 size={16} className="animate-spin" /> : <Trash2 size={16} />}
                  </button>
                </div>

                <div className="w-full flex items-center justify-center py-16" style={{ minHeight: '300px' }}>
                  <div 
                    className="relative overflow-hidden bg-black shadow-2xl transition-all duration-500 ease-in-out border border-black/10 dark:border-white/10"
                    style={{
                      width: previewMode === 'desktop' ? '100%' : '225px',
                      height: previewMode === 'desktop' ? '280px' : '400px',
                      maxWidth: previewMode === 'desktop' ? '100%' : '225px',
                      borderRadius: previewMode === 'mobile' ? '24px' : '0'
                    }}
                  >
                    <video
                      key={(settings.heroVideoUrl || videoUrlInput) + settings.heroVideoRotation}
                      src={settings.heroVideoUrl || videoUrlInput}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="absolute inset-0 object-cover opacity-80"
                      style={{
                        width: (settings.heroVideoRotation === 90 || settings.heroVideoRotation === 270) ? '100vh' : '100%',
                        height: (settings.heroVideoRotation === 90 || settings.heroVideoRotation === 270) ? '100vw' : '100%',
                        top: '50%',
                        left: '50%',
                        translate: '-50% -50%',
                        transform: `rotate(${settings.heroVideoRotation}deg)`,
                        objectFit: 'cover'
                      }}
                    />
                    
                    {/* Mock Mobile UI Overlay */}
                    {previewMode === 'mobile' && (
                      <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-4">
                        <div className="w-full flex justify-between items-center opacity-50">
                          <div className="w-8 h-8 rounded-full border border-black/20 dark:border-white/20" />
                          <div className="w-6 h-6 rounded-sm border border-black/20 dark:border-white/20" />
                        </div>
                        <div className="w-full flex flex-col items-center gap-2 mb-8">
                          <div className="w-3/4 h-8 bg-white/20 rounded-md backdrop-blur-sm" />
                          <div className="w-1/2 h-4 bg-white/20 rounded-sm backdrop-blur-sm" />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Rotation Selector */}
            <div className="space-y-3">
              <label className="font-body text-[10px] uppercase tracking-widest text-primary font-black ml-1">Video Rotation</label>
              <div className="flex items-center gap-3 flex-wrap">
                {([0, 90, 180, 270] as const).map((deg) => (
                  <button
                    key={deg}
                    type="button"
                    onClick={() => setSettings(prev => ({ ...prev, heroVideoRotation: deg }))}
                    className={`flex flex-col items-center gap-2 px-5 py-3 rounded-xl border font-body text-[10px] uppercase tracking-widest font-black transition-all ${
                      settings.heroVideoRotation === deg
                        ? 'bg-primary text-black border-primary shadow'
                        : 'text-black/60 dark:text-black/50 dark:text-white/40 border-black/10 dark:border-black/10 dark:border-white/10 hover:border-primary/40'
                    }`}
                  >
                    <span
                      className="text-lg leading-none"
                      style={{ display: 'inline-block', transform: `rotate(${deg}deg)`, transition: 'transform 0.3s' }}
                    >
                      ▶
                    </span>
                    {deg}°
                  </button>
                ))}
              </div>
              <p className="font-body text-[9px] text-black/40 dark:text-black/30 dark:text-white/20 italic uppercase tracking-widest px-1">Use this if your video appears sideways or upside down.</p>
            </div>
          </div>
        </div>

        {/* About Section */}
        <div className="bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none backdrop-blur-xl border border-black/10 dark:border-black/10 dark:border-white/10 rounded-[2rem] p-10 relative overflow-hidden group">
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
                className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-black/10 dark:border-white/10 rounded-2xl p-6 text-black dark:text-white focus:border-primary/50 focus:ring-1 focus:ring-primary/20 outline-none transition-all font-display text-xl italic"
                placeholder="Mastering the Cinematic Stage"
              />
            </div>
            <div className="space-y-3">
              <label className="font-body text-[10px] uppercase tracking-widest text-primary font-bold ml-1">About Description (Paragraph)</label>
              <textarea
                value={aboutDescription}
                onChange={(e) => setAboutDescription(e.target.value)}
                className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-black/10 dark:border-white/10 rounded-2xl p-6 text-black dark:text-white focus:border-primary/50 focus:ring-1 focus:ring-primary/20 outline-none transition-all font-body text-sm leading-relaxed"
                rows={5}
                placeholder="Share your cinematic vision..."
              />
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none backdrop-blur-xl border border-black/10 dark:border-black/10 dark:border-white/10 rounded-[2rem] p-10 relative overflow-hidden group">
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
                className="p-8 bg-transparent dark:bg-transparent dark:bg-black/20 border border-black/5 dark:border-black/5 dark:border-white/5 rounded-[1.5rem] flex flex-col gap-6 hover:border-primary/20 transition-all group/stat"
              >
                <div className="space-y-3">
                  <label className="font-body text-[9px] uppercase tracking-widest text-black dark:text-black/40 dark:text-white/30 font-bold ml-1 group-hover/stat:text-primary transition-colors">Value</label>
                  <input
                    type="text"
                    value={stat.value}
                    onChange={(e) => {
                      const newStats = [...stats];
                      newStats[i].value = e.target.value;
                      setStats(newStats);
                    }}
                    className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-black/10 dark:border-white/10 rounded-xl p-4 text-black dark:text-white font-display text-2xl focus:border-primary/50 outline-none"
                    placeholder="12+"
                  />
                </div>
                <div className="space-y-3">
                  <label className="font-body text-[9px] uppercase tracking-widest text-black dark:text-black/40 dark:text-white/30 font-bold ml-1 group-hover/stat:text-primary transition-colors">Label</label>
                  <input
                    type="text"
                    value={stat.label}
                    onChange={(e) => {
                      const newStats = [...stats];
                      newStats[i].label = e.target.value;
                      setStats(newStats);
                    }}
                    className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-black/10 dark:border-white/10 rounded-xl p-4 text-black dark:text-white font-body text-xs uppercase tracking-[0.2em] focus:border-primary/50 outline-none"
                    placeholder="Years of Excellence"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      {/* Custom Delete Confirmation Modal */}
      <AnimatePresence>
        {showDeleteModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDeleteModal(false)}
              className="absolute inset-0 bg-background/90 backdrop-blur-md"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-sm bg-background border border-red-500/20 rounded-[2rem] shadow-3xl flex flex-col overflow-hidden p-8 text-center"
            >
              <div className="mx-auto w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mb-6">
                <Trash2 className="text-red-500" size={24} />
              </div>
              <h3 className="font-display text-2xl font-bold text-black dark:text-white italic mb-2">Delete <span className="text-red-500">Video</span></h3>
              <p className="font-body text-sm text-black/60 dark:text-black/70 dark:text-white/60 mb-8">
                {isCloudinaryDelete 
                  ? "This will permanently delete the video from Cloudinary and remove it from your site. This action cannot be undone."
                  : "Remove this video URL from your site?"}
              </p>
              
              <div className="flex gap-4 w-full">
                <button 
                  onClick={() => setShowDeleteModal(false)}
                  className="flex-1 py-4 bg-black/5 dark:bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none hover:bg-black/10 dark:hover:bg-white/10 text-black dark:text-white rounded-xl font-body text-[10px] uppercase tracking-widest font-black transition-all"
                >
                  Cancel
                </button>
                <button 
                  onClick={confirmDeleteVideo}
                  className="flex-1 py-4 bg-red-500 hover:bg-red-600 text-black dark:text-white rounded-xl font-body text-[10px] uppercase tracking-widest font-black transition-all"
                >
                  Confirm
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
