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
        <Loader2 className="animate-spin text-teal-500" size={40} />
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white">Manage Services</h2>
          <p className="text-gray-400 mt-1">Add or edit the "Elegance Defined" section cards.</p>
        </div>
        <button
          onClick={() => openModal()}
          className="flex items-center justify-center space-x-2 px-6 py-3 bg-teal-500 hover:bg-teal-400 text-black font-bold rounded-xl shadow-lg shadow-teal-500/20 transition-all"
        >
          <Plus size={20} />
          <span>Add New Service</span>
        </button>
      </div>

      <div className="bg-gray-900/50 border border-gray-800 rounded-2xl overflow-hidden backdrop-blur-xl">
        <div className="p-6 border-b border-gray-800 flex items-center bg-gray-950/30">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
            <input
              type="text"
              placeholder="Search services..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-gray-950 border border-gray-800 rounded-lg pl-10 pr-4 py-2 text-white focus:border-teal-500 outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 p-6">
          {filteredServices.map((service) => (
            <div 
              key={service._id} 
              className="bg-gray-950 border border-gray-800 rounded-2xl overflow-hidden group hover:border-teal-500/50 transition-all"
            >
              <div className="aspect-[16/9] relative overflow-hidden">
                <img 
                  src={service.image.url} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-teal-500 text-black text-[10px] uppercase font-bold px-3 py-1 rounded-full">
                  {service.tag}
                </div>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-white">{service.title}</h3>
                  <p className="text-sm text-gray-400 line-clamp-2 mt-1">{service.description}</p>
                </div>
                <div className="flex items-center justify-end space-x-2 pt-4 border-t border-gray-800">
                  <button
                    onClick={() => openModal(service)}
                    className="p-2 text-teal-400 hover:bg-teal-400/10 rounded-lg transition-colors"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(service._id)}
                    className="p-2 text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
          
          {filteredServices.length === 0 && (
            <div className="col-span-full py-20 text-center text-gray-500 italic">
              No services found. Click "Add New" to get started.
            </div>
          )}
        </div>
      </div>

      {/* Add/Edit Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-2xl bg-gray-900 border-gray-800 text-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">
              {editingService ? 'Edit Service' : 'Create New Service'}
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-6 py-4">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400">Title</label>
                <div className="relative">
                  <Type className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full bg-gray-950 border border-gray-800 rounded-lg pl-10 pr-4 py-2 text-white focus:border-teal-500 outline-none"
                    placeholder="e.g. Cinematic Stages"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400">Category Tag</label>
                <div className="relative">
                  <Hash className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                  <input
                    type="text"
                    value={formData.tag}
                    onChange={(e) => setFormData({ ...formData, tag: e.target.value })}
                    className="w-full bg-gray-950 border border-gray-800 rounded-lg pl-10 pr-4 py-2 text-white focus:border-teal-500 outline-none"
                    placeholder="e.g. Architecture"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full bg-gray-950 border border-gray-800 rounded-lg p-4 text-white focus:border-teal-500 outline-none leading-relaxed"
                rows={3}
                placeholder="Describe this service..."
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">Service Image</label>
              <div className="relative group aspect-video rounded-xl overflow-hidden border-2 border-dashed border-gray-800 hover:border-teal-500 transition-all flex items-center justify-center bg-gray-950">
                {formData.image.url ? (
                  <>
                    <img src={formData.image.url} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-4">
                       <label className="cursor-pointer bg-teal-500 text-black p-2 rounded-full hover:bg-teal-400 transition-all">
                        <ImageIcon size={20} />
                        <input type="file" className="hidden" onChange={handleImageUpload} accept="image/*" />
                      </label>
                      <button onClick={() => setFormData({...formData, image: {url: '', public_id: ''}})} className="bg-red-500 text-white p-2 rounded-full hover:bg-red-400 transition-all">
                        <X size={20} />
                      </button>
                    </div>
                  </>
                ) : (
                  <label className="cursor-pointer flex flex-col items-center space-y-2 text-gray-500 hover:text-teal-500 transition-all">
                    <ImageIcon size={40} strokeWidth={1} />
                    <span className="text-xs font-medium uppercase tracking-widest">Upload Service Image</span>
                    <input type="file" className="hidden" onChange={handleImageUpload} accept="image/*" />
                  </label>
                )}
              </div>
            </div>

            <div className="flex justify-end space-x-4 pt-6">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-6 py-2 text-gray-400 hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex items-center space-x-2 px-8 py-2 bg-teal-500 hover:bg-teal-400 text-black font-bold rounded-lg shadow-lg transition-all disabled:opacity-50"
              >
                {saving ? <Loader2 className="animate-spin h-5 w-5" /> : <Save size={18} />}
                <span>{saving ? 'Saving...' : 'Save Service'}</span>
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
