import { useState, useEffect, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Save, Loader2, Info, Image as ImageIcon, UploadCloud, Trash2, Plus, Grid } from 'lucide-react';
import api from '../../lib/api';
import { toast } from 'sonner';

export default function ManageStages() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  
  // Hero Section
  const [headline, setHeadline] = useState('');
  const [description, setDescription] = useState('');
  const [heroImage, setHeroImage] = useState('');
  
  // Gallery Section
  const [gallery, setGallery] = useState<{ url: string; title: string }[]>([]);
  
  // Materials Section
  const [materials, setMaterials] = useState<{ title: string; desc: string; icon: string }[]>([]);
  const [materialsHeadline, setMaterialsHeadline] = useState('');
  const [materialsSubheadline, setMaterialsSubheadline] = useState('');
  const [materialsDescription, setMaterialsDescription] = useState('');
  const [materialsMainImage, setMaterialsMainImage] = useState('');
  const [materialsImageLabel, setMaterialsImageLabel] = useState('');
  
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      const { data } = await api.get('/content');
      data.forEach((item: any) => {
        if (item.key === 'stages_headline') setHeadline(item.value);
        if (item.key === 'stages_description') setDescription(item.value);
        if (item.key === 'stages_hero_image') setHeroImage(item.value);
        if (item.key === 'stages_gallery') {
          try {
            setGallery(JSON.parse(item.value));
          } catch {
            setGallery([]);
          }
        }
        if (item.key === 'stages_materials') {
          try {
            setMaterials(JSON.parse(item.value));
          } catch {
            setMaterials([]);
          }
        }
        if (item.key === 'stages_materials_headline') setMaterialsHeadline(item.value);
        if (item.key === 'stages_materials_subheadline') setMaterialsSubheadline(item.value);
        if (item.key === 'stages_materials_description') setMaterialsDescription(item.value);
        if (item.key === 'stages_materials_main_image') setMaterialsMainImage(item.value);
        if (item.key === 'stages_materials_image_label') setMaterialsImageLabel(item.value);
      });
    } catch (err) {
      toast.error('Failed to load content');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveAll = async () => {
    setSaving(true);
    try {
      const updates = [
        { key: 'stages_headline', value: headline, section: 'stages' },
        { key: 'stages_description', value: description, section: 'stages' },
        { key: 'stages_hero_image', value: heroImage, section: 'stages' },
        { key: 'stages_gallery', value: JSON.stringify(gallery), section: 'stages' },
        { key: 'stages_materials', value: JSON.stringify(materials), section: 'stages' },
        { key: 'stages_materials_headline', value: materialsHeadline, section: 'stages' },
        { key: 'stages_materials_subheadline', value: materialsSubheadline, section: 'stages' },
        { key: 'stages_materials_description', value: materialsDescription, section: 'stages' },
        { key: 'stages_materials_main_image', value: materialsMainImage, section: 'stages' },
        { key: 'stages_materials_image_label', value: materialsImageLabel, section: 'stages' }
      ];

      for (const update of updates) {
        await api.post('/content', update);
      }
      
      toast.success('Stages Page updated successfully!');
    } catch (err) {
      toast.error('Failed to save changes');
    } finally {
      setSaving(false);
    }
  };

  const onHeroDrop = useCallback(async (acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return;
    setUploading(true);
    const formData = new FormData();
    formData.append('file', acceptedFiles[0]);
    try {
      const res = await api.post('/media/upload', formData);
      setHeroImage(res.data.url);
      toast.success('Hero image uploaded!');
    } catch {
      toast.error('Upload failed');
    } finally {
      setUploading(false);
    }
  }, []);

  const onGalleryDrop = useCallback(async (acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return;
    setUploading(true);
    try {
      for (const file of acceptedFiles) {
        const formData = new FormData();
        formData.append('file', file);
        const res = await api.post('/media/upload', formData);
        setGallery(prev => [...prev, { url: res.data.url, title: 'New Work' }]);
      }
      toast.success('Gallery updated!');
    } catch {
      toast.error('Some uploads failed');
    } finally {
      setUploading(false);
    }
  }, []);

  const { getRootProps: getHeroProps, getInputProps: getHeroInput } = useDropzone({
    onDrop: onHeroDrop,
    accept: { 'image/*': ['.jpeg', '.jpg', '.png', '.webp'] },
    maxFiles: 1,
  });

  const { getRootProps: getGalleryProps, getInputProps: getGalleryInput } = useDropzone({
    onDrop: onGalleryDrop,
    accept: { 'image/*': ['.jpeg', '.jpg', '.png', '.webp'] },
  });

  if (loading) return <div className="flex items-center justify-center min-h-[400px]"><Loader2 className="animate-spin text-primary" size={40} /></div>;

  return (
    <div className="space-y-10 max-w-6xl animate-in fade-in slide-in-from-bottom-4 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="font-display text-4xl font-bold text-black dark:text-white">Stages <span className="text-primary italic">Manager</span></h2>
          <p className="text-black/90 dark:text-black/50 dark:text-white/40 font-body text-[10px] uppercase tracking-[0.4em] mt-2">Design your architectural showcase</p>
        </div>
        <button
          onClick={handleSaveAll}
          disabled={saving}
          className="flex items-center space-x-3 px-8 py-4 bg-primary text-black font-body text-[10px] uppercase tracking-[0.3em] font-black rounded-2xl shadow-2xl transition-all hover:bg-white active:scale-95 disabled:opacity-50"
        >
          {saving ? <Loader2 className="animate-spin h-4 w-4" /> : <Save size={18} />}
          <span>{saving ? 'Syncing...' : 'Save All Changes'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-10">
        {/* HERO CONFIG */}
        <div className="bg-white dark:bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none backdrop-blur-xl border border-black/10 dark:border-black/10 dark:border-white/10 rounded-[2rem] p-10">
          <div className="flex items-center space-x-4 mb-8">
            <div className="p-3 bg-primary/10 rounded-xl text-primary"><ImageIcon size={24} /></div>
            <h3 className="font-display text-2xl font-bold text-black dark:text-white">Hero Background & Text</h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="space-y-8">
              <div className="space-y-3">
                <label className="font-body text-[10px] uppercase tracking-widest text-primary font-bold">Headline</label>
                <input
                  type="text"
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-black/10 dark:border-white/10 rounded-2xl p-6 text-black dark:text-white outline-none font-display text-2xl italic"
                  placeholder="Stage Architecture"
                />
              </div>
              <div className="space-y-3">
                <label className="font-body text-[10px] uppercase tracking-widest text-primary font-bold">Short Slogan</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-black/10 dark:border-white/10 rounded-2xl p-6 text-black dark:text-white outline-none font-body text-sm"
                  rows={3}
                />
              </div>
            </div>

            <div {...getHeroProps()} className="border-2 border-dashed border-black/10 dark:border-white/10 rounded-2xl p-4 cursor-pointer hover:border-primary transition-all">
              <input {...getHeroInput()} />
              {heroImage ? (
                <div className="relative aspect-video">
                  <img src={heroImage} className="w-full h-full object-cover rounded-xl" />
                  <div className="absolute inset-0 bg-transparent dark:bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                    <p className="text-black dark:text-white text-[10px] font-bold uppercase tracking-widest">Change Background</p>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-20">
                  <UploadCloud size={40} className="text-black/30 dark:text-white/20 mb-4" />
                  <p className="text-black/50 dark:text-white/40 text-[10px] uppercase tracking-widest">Upload Hero Image</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* MATERIALS SECTION */}
        <div className="bg-white dark:bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none backdrop-blur-xl border border-black/10 dark:border-black/10 dark:border-white/10 rounded-[2rem] p-10">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-primary/10 rounded-xl text-primary"><Plus size={24} /></div>
              <h3 className="font-display text-2xl font-bold text-black dark:text-white">Material Excellence Section</h3>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-10 border-b border-black/5 dark:border-white/5 pb-10">
            <div className="space-y-6">
              <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-widest text-primary font-bold">Section Subheadline</label>
                <input 
                  type="text" 
                  value={materialsSubheadline} 
                  onChange={(e) => setMaterialsSubheadline(e.target.value)} 
                  className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-white/10 rounded-xl p-4 text-black dark:text-white outline-none"
                  placeholder="Material Excellence"
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-widest text-primary font-bold">Section Headline</label>
                <input 
                  type="text" 
                  value={materialsHeadline} 
                  onChange={(e) => setMaterialsHeadline(e.target.value)} 
                  className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-white/10 rounded-xl p-4 text-black dark:text-white font-display text-2xl italic outline-none"
                  placeholder="The Fabric of Grandeur"
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-widest text-primary font-bold">Section Description</label>
                <textarea 
                  value={materialsDescription} 
                  onChange={(e) => setMaterialsDescription(e.target.value)} 
                  className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-white/10 rounded-xl p-4 text-black dark:text-white text-sm outline-none h-32"
                />
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-widest text-primary font-bold">Featured Showcase Image</label>
                <div 
                  onClick={async () => {
                    const input = document.createElement('input');
                    input.type = 'file';
                    input.onchange = async (e: any) => {
                      const file = e.target.files[0];
                      if (!file) return;
                      const formData = new FormData();
                      formData.append('file', file);
                      try {
                        const res = await api.post('/media/upload', formData);
                        setMaterialsMainImage(res.data.url);
                        toast.success('Showcase image updated!');
                      } catch {
                        toast.error('Upload failed');
                      }
                    };
                    input.click();
                  }}
                  className="border-2 border-dashed border-black/10 dark:border-white/10 rounded-2xl p-4 cursor-pointer hover:border-primary transition-all aspect-video relative overflow-hidden"
                >
                  {materialsMainImage ? (
                    <img src={materialsMainImage} className="w-full h-full object-cover rounded-xl" />
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full">
                      <UploadCloud size={32} className="text-black/30 dark:text-white/20 mb-2" />
                      <p className="text-black/30 dark:text-white/20 text-[8px] uppercase">Upload Showcase Image</p>
                    </div>
                  )}
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-widest text-primary font-bold">Image Label / Signature</label>
                <input 
                  type="text" 
                  value={materialsImageLabel} 
                  onChange={(e) => setMaterialsImageLabel(e.target.value)} 
                  className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-white/10 rounded-xl p-4 text-black dark:text-white text-xs outline-none"
                  placeholder="Bespoke Drape Artistry"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mb-6">
            <h4 className="text-[10px] uppercase tracking-widest text-primary font-bold">Individual Material Cards</h4>
            <button 
              onClick={() => setMaterials([...materials, { title: 'New Material', desc: 'Description...', icon: 'layers' }])}
              className="px-4 py-2 bg-primary/10 text-primary rounded-xl hover:bg-primary hover:text-black transition-all text-[10px] uppercase font-bold"
            >
              Add Card
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {materials.map((item, index) => (
              <div key={index} className="p-6 bg-transparent dark:bg-black/20 rounded-2xl border border-black/5 dark:border-white/5 space-y-4">
                <div className="flex justify-between items-start">
                  <input
                    type="text"
                    value={item.title}
                    onChange={(e) => {
                      const newM = [...materials];
                      newM[index].title = e.target.value;
                      setMaterials(newM);
                    }}
                    className="bg-transparent border-b border-black/10 dark:border-white/10 text-lg font-bold outline-none text-primary"
                  />
                  <button onClick={() => setMaterials(materials.filter((_, i) => i !== index))} className="text-red-500 hover:scale-110 transition-transform">
                    <Trash2 size={18} />
                  </button>
                </div>
                <textarea
                  value={item.desc}
                  onChange={(e) => {
                    const newM = [...materials];
                    newM[index].desc = e.target.value;
                    setMaterials(newM);
                  }}
                  className="w-full bg-transparent text-sm text-black/70 dark:text-white/60 outline-none h-20 resize-none"
                />
                <div className="flex items-center space-x-2">
                  <label className="text-[8px] uppercase tracking-widest text-black/40 dark:text-white/30">Icon Key:</label>
                  <input
                    type="text"
                    value={item.icon}
                    onChange={(e) => {
                      const newM = [...materials];
                      newM[index].icon = e.target.value;
                      setMaterials(newM);
                    }}
                    className="bg-transparent dark:bg-black/40 border border-black/10 dark:border-white/10 rounded px-2 py-1 text-[10px] text-black/90 dark:text-white/80 outline-none"
                    placeholder="layers, wind, etc."
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* WORKS GALLERY */}
        <div className="bg-white dark:bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none backdrop-blur-xl border border-black/10 dark:border-black/10 dark:border-white/10 rounded-[2rem] p-10">
          <div className="flex items-center space-x-4 mb-8">
            <div className="p-3 bg-primary/10 rounded-xl text-primary"><Grid size={24} /></div>
            <h3 className="font-display text-2xl font-bold text-black dark:text-white">Stage Works Gallery</h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {gallery.map((item, index) => (
              <div key={index} className="relative group aspect-[4/5] rounded-xl overflow-hidden border border-black/5 dark:border-white/5">
                <img src={item.url} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/10 dark:bg-black/60 opacity-0 group-hover:opacity-100 transition-all flex flex-col items-center justify-center p-4">
                  <input
                    type="text"
                    value={item.title}
                    onChange={(e) => {
                      const newGallery = [...gallery];
                      newGallery[index].title = e.target.value;
                      setGallery(newGallery);
                    }}
                    className="w-full bg-transparent dark:bg-black/40 border border-black/20 dark:border-white/20 rounded-md text-[8px] p-2 text-black dark:text-white outline-none mb-2 text-center"
                  />
                  <button
                    onClick={() => setGallery(gallery.filter((_, i) => i !== index))}
                    className="p-2 bg-red-500/20 text-red-500 rounded-full hover:bg-red-500 transition-all"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
            
            <div {...getGalleryProps()} className="border-2 border-dashed border-black/10 dark:border-white/10 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-primary transition-all aspect-[4/5]">
              <input {...getGalleryInput()} />
              <Plus size={32} className="text-black/30 dark:text-white/20" />
              <p className="text-black/30 dark:text-white/20 text-[8px] uppercase tracking-widest mt-2">Add Works</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
