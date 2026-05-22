import { useState, useEffect } from 'react';
import api from '../../lib/api';
import { toast } from 'sonner';
import { 
  Plus, Search, Edit2, Trash2, Save, X, Loader2, 
  Image as ImageIcon, LayoutGrid, Type, Hash 
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

export default function ManageServices() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [services, setServices] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingService, setEditingService] = useState<any>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    tag: '',
    image: { url: '', public_id: '' }
  });

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const response = await api.get('/services');
      setServices(response.data);
    } catch (error) {
      toast.error('Failed to load services');
    } finally {
      setLoading(false);
    }
  };

  const openModal = (service: any = null) => {
    if (service) {
      setEditingService(service);
      setFormData({
        title: service.title,
        description: service.description,
        tag: service.tag,
        image: service.image
      });
    } else {
      setEditingService(null);
      setFormData({
        title: '',
        description: '',
        tag: '',
        image: { url: '', public_id: '' }
      });
    }
    setIsModalOpen(true);
  };

  const handleSave = async () => {
    if (!formData.title || !formData.image.url) {
      toast.error('Title and Image are required');
      return;
    }

    setSaving(true);
    try {
      if (editingService) {
        await api.put(`/services/${editingService._id}`, formData);
        toast.success('Service updated');
      } else {
        await api.post('/services', formData);
        toast.success('Service created');
      }
      fetchServices();
      setIsModalOpen(false);
    } catch (error) {
      toast.error('Failed to save service');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this service?')) return;
    
    try {
      await api.delete(`/services/${id}`);
      toast.success('Service deleted');
      fetchServices();
    } catch (error) {
      toast.error('Failed to delete service');
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const data = new FormData();
    data.append('file', file);

    try {
      setSaving(true);
      const response = await api.post('/media/upload', data);
      setFormData({ 
        ...formData, 
        image: { url: response.data.url, public_id: response.data.public_id } 
      });
      toast.success('Image uploaded');
    } catch (error) {
      toast.error('Upload failed');
    } finally {
      setSaving(false);
    }
  };

  const filteredServices = services.filter(s => 
    s.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="animate-spin text-primary" size={40} />
      </div>
    );
  }

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="font-display text-4xl font-bold text-black dark:text-white">Manage <span className="text-primary italic">Services</span></h2>
          <p className="font-body text-[10px] uppercase tracking-[0.4em] text-black/90 dark:text-black/50 dark:text-white/40 mt-2">Curate your elite offerings</p>
        </div>
        <button
          onClick={() => openModal()}
          className="group relative flex items-center justify-center space-x-3 px-8 py-4 bg-primary text-black font-body text-[10px] uppercase tracking-[0.3em] font-black rounded-2xl shadow-2xl shadow-primary/20 transition-all hover:bg-white active:scale-95 transition-all overflow-hidden"
        >
          <div className="absolute inset-0 bg-foreground/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
          <Plus size={20} className="relative z-10" />
          <span className="relative z-10">Add New Service</span>
        </button>
      </div>

      <div className="bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none backdrop-blur-xl border border-black/10 dark:border-black/10 dark:border-white/10 rounded-[2rem] overflow-hidden">
        <div className="p-8 border-b border-black/5 dark:border-black/5 dark:border-white/5 flex items-center bg-white/[0.02]">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-black/90 dark:text-black/30 dark:text-white/20" size={18} />
            <input
              type="text"
              placeholder="Filter services..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-black/10 dark:border-white/10 rounded-xl pl-12 pr-6 py-3 text-black dark:text-white focus:border-primary/50 outline-none font-body text-sm transition-all"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 p-10">
          {filteredServices.map((service) => (
            <div 
              key={service._id} 
              className="bg-transparent dark:bg-transparent dark:bg-black/20 border border-black/5 dark:border-black/5 dark:border-white/5 rounded-[1.5rem] overflow-hidden group hover:border-primary/30 transition-all duration-500"
            >
              <div className="aspect-[16/9] relative overflow-hidden">
                <img 
                  src={service.image.url} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-primary text-black text-[9px] uppercase tracking-widest font-black px-4 py-2 rounded-full">
                  {service.tag}
                </div>
              </div>
              <div className="p-8 space-y-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-black dark:text-white group-hover:text-primary transition-colors">{service.title}</h3>
                  <p className="font-body text-xs text-black/90 dark:text-black/50 dark:text-white/40 line-clamp-2 mt-2 leading-relaxed">{service.description}</p>
                </div>
                <div className="flex items-center justify-end space-x-2 pt-6 border-t border-black/5 dark:border-black/5 dark:border-white/5">
                  <button
                    onClick={() => openModal(service)}
                    className="p-3 text-black/90 dark:text-black/50 dark:text-white/40 hover:text-primary hover:bg-primary/10 rounded-xl transition-all"
                  >
                    <Edit2 size={16} />
                  </button>
                  <button
                    onClick={() => handleDelete(service._id)}
                    className="p-3 text-black/90 dark:text-black/50 dark:text-white/40 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
          
          {filteredServices.length === 0 && (
            <div className="col-span-full py-20 text-center text-black/90 dark:text-black/30 dark:text-white/20 font-body text-xs uppercase tracking-[0.4em] italic">
              No services found. Click "Add New" to get started.
            </div>
          )}
        </div>
      </div>

      {/* Add/Edit Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-2xl bg-background border-black/10 dark:border-black/10 dark:border-white/10 text-black dark:text-white rounded-[2rem] p-0 overflow-hidden shadow-3xl">
          <div className="p-10">
            <DialogHeader className="mb-8">
              <DialogTitle className="font-display text-3xl font-bold italic">
                {editingService ? 'Refine Service' : 'New Creation'}
              </DialogTitle>
              <p className="text-black/90 dark:text-black/50 dark:text-white/40 font-body text-[10px] uppercase tracking-widest">Studio Workspace</p>
            </DialogHeader>
            
            <div className="space-y-8">
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="font-body text-[10px] uppercase tracking-widest text-primary font-bold ml-1">Title</label>
                  <div className="relative">
                    <Type className="absolute left-4 top-1/2 -translate-y-1/2 text-black/90 dark:text-black/30 dark:text-white/20" size={16} />
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-black/10 dark:border-white/10 rounded-xl pl-12 pr-6 py-4 text-black dark:text-white focus:border-primary/50 outline-none font-body text-sm"
                      placeholder="Cinematic Stages"
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="font-body text-[10px] uppercase tracking-widest text-primary font-bold ml-1">Category Tag</label>
                  <div className="relative">
                    <Hash className="absolute left-4 top-1/2 -translate-y-1/2 text-black/90 dark:text-black/30 dark:text-white/20" size={16} />
                    <input
                      type="text"
                      value={formData.tag}
                      onChange={(e) => setFormData({ ...formData, tag: e.target.value })}
                      className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-black/10 dark:border-white/10 rounded-xl pl-12 pr-6 py-4 text-black dark:text-white focus:border-primary/50 outline-none font-body text-sm"
                      placeholder="Architecture"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <label className="font-body text-[10px] uppercase tracking-widest text-primary font-bold ml-1">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-black/10 dark:border-white/10 rounded-xl p-6 text-black dark:text-white focus:border-primary/50 outline-none font-body text-sm leading-relaxed"
                  rows={4}
                  placeholder="Describe this elite service..."
                />
              </div>

              <div className="space-y-3">
                <label className="font-body text-[10px] uppercase tracking-widest text-primary font-bold ml-1">Service Visualization</label>
                <div className="relative group aspect-video rounded-2xl overflow-hidden border border-dashed border-black/10 dark:border-black/10 dark:border-white/10 hover:border-primary/30 transition-all flex items-center justify-center bg-transparent dark:bg-black/40">
                  {formData.image.url ? (
                    <>
                      <img src={formData.image.url} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-6">
                         <label className="cursor-pointer bg-primary text-black p-4 rounded-full hover:bg-white transition-all scale-90 group-hover:scale-100 duration-500">
                          <ImageIcon size={22} />
                          <input type="file" className="hidden" onChange={handleImageUpload} accept="image/*" />
                        </label>
                        <button onClick={() => setFormData({...formData, image: {url: '', public_id: ''}})} className="bg-red-500 text-black dark:text-white p-4 rounded-full hover:bg-red-400 transition-all scale-90 group-hover:scale-100 duration-500">
                          <X size={22} />
                        </button>
                      </div>
                    </>
                  ) : (
                    <label className="cursor-pointer flex flex-col items-center space-y-3 text-black/90 dark:text-black/30 dark:text-white/20 hover:text-primary transition-all duration-500">
                      <div className="p-6 rounded-full bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none group-hover:bg-primary/10 transition-colors">
                        <ImageIcon size={40} strokeWidth={1} />
                      </div>
                      <span className="text-[10px] uppercase tracking-[0.4em] font-black">Transfer Media Asset</span>
                      <input type="file" className="hidden" onChange={handleImageUpload} accept="image/*" />
                    </label>
                  )}
                </div>
              </div>

              <div className="flex justify-end space-x-4 pt-6">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="px-8 py-4 text-black/90 dark:text-black/50 dark:text-white/40 hover:text-black dark:text-white font-body text-[10px] uppercase tracking-widest transition-colors"
                >
                  Discard
                </button>
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="flex items-center space-x-3 px-10 py-4 bg-primary text-black font-body text-[10px] uppercase tracking-[0.3em] font-black rounded-2xl shadow-xl transition-all hover:bg-white active:scale-95 disabled:opacity-50"
                >
                  {saving ? <Loader2 className="animate-spin h-4 w-4" /> : <Save size={18} />}
                  <span>{saving ? 'Syncing...' : 'Confirm Service'}</span>
                </button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
