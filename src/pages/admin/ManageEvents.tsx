import { useEffect, useState } from 'react';
import api from '../../lib/api';
import { Plus, Edit2, Trash2, Image as ImageIcon, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export default function ManageEvents() {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<any>(null);
  
  // Form State
  const [uploadingMedia, setUploadingMedia] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Wedding',
    mediaUrl: '',
    displaySection: 'portfolio'
  });
  const [formErrors, setFormErrors] = useState({ title: '', description: '', media: '' });

  const fetchEvents = async () => {
    try {
      const res = await api.get('/events');
      setEvents(res.data);
    } catch (error) {
      toast.error('Failed to load events');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];
    
    setUploadingMedia(true);
    const uploadForm = new FormData();
    uploadForm.append('file', file);
    
    try {
      const res = await api.post('/media/upload', uploadForm);
      setFormData(prev => ({ ...prev, mediaUrl: res.data.url }));
      toast.success('Media successfully processed and attached!');
    } catch (error) {
      console.error(error);
      toast.error('Media upload failed');
    } finally {
      setUploadingMedia(false);
    }
  };

  const validateForm = () => {
    let isValid = true;
    const errors = { title: '', description: '', media: '' };

    if (!formData.title || formData.title.trim().length < 3) {
      errors.title = 'Title must be at least 3 characters long';
      isValid = false;
    }

    if (!formData.description || formData.description.trim().length < 10) {
      errors.description = 'Description must be at least 10 characters long';
      isValid = false;
    }

    if (!formData.mediaUrl) {
      errors.media = 'Please upload an image or video';
      isValid = false;
    }

    setFormErrors(errors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    
    try {
      const payload = {
        title: formData.title,
        description: formData.description,
        category: formData.category,
        displaySection: formData.displaySection,
        media: formData.mediaUrl ? [{ url: formData.mediaUrl, public_id: 'manual_entry', resource_type: formData.mediaUrl.includes('.mp4') || formData.mediaUrl.includes('.mov') ? 'video' : 'image' }] : []
      };

      if (editingEvent) {
        await api.put(`/events/${editingEvent._id}`, payload);
        toast.success('Event updated');
      } else {
        await api.post('/events', payload);
        toast.success('Event created');
      }
      setIsModalOpen(false);
      fetchEvents();
    } catch (error) {
      toast.error('Operation failed');
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this event?')) {
      try {
        await api.delete(`/events/${id}`);
        toast.success('Event deleted');
        fetchEvents();
      } catch (error) {
        toast.error('Failed to delete');
      }
    }
  };

  const openEditModal = (event: any) => {
    setFormErrors({ title: '', description: '', media: '' });
    setEditingEvent(event);
    setFormData({
      title: event.title,
      description: event.description,
      category: event.category,
      displaySection: event.displaySection || 'portfolio',
      mediaUrl: event.media && event.media.length > 0 ? event.media[0].url : ''
    });
    setIsModalOpen(true);
  };

  const openNewModal = () => {
    setFormErrors({ title: '', description: '', media: '' });
    setEditingEvent(null);
    setFormData({ title: '', description: '', category: 'Wedding', displaySection: 'portfolio', mediaUrl: '' });
    setIsModalOpen(true);
  };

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
          <h2 className="font-display text-4xl font-bold text-black dark:text-white">Event <span className="text-primary italic">Gallery</span></h2>
          <p className="font-body text-[10px] uppercase tracking-[0.3em] text-black/40 dark:text-white/40 mt-2">Manage your cinematic portfolio</p>
        </div>
        <button 
          onClick={openNewModal}
          className="group relative flex items-center space-x-3 px-8 py-4 bg-primary text-black font-body text-[10px] uppercase tracking-[0.3em] font-black rounded-2xl shadow-2xl shadow-primary/20 transition-all hover:bg-white active:scale-95 overflow-hidden"
        >
          <div className="absolute inset-0 bg-foreground/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
          <Plus size={18} className="relative z-10" />
          <span className="relative z-10">New Creation</span>
        </button>
      </div>

      {/* Mobile Card Layout */}
      <div className="grid grid-cols-1 gap-6 md:hidden">
        {events.length === 0 ? (
          <div className="bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none border border-black/10 dark:border-white/10 rounded-[2rem] p-12 text-center text-black/20 dark:text-white/20 font-body text-xs uppercase tracking-widest italic">
            No events found
          </div>
        ) : (
          events.map((event) => (
            <div key={event._id} className="bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none backdrop-blur-xl border border-black/10 dark:border-white/10 rounded-[1.5rem] p-6 space-y-5 group">
              <div className="flex justify-between items-start">
                <div className="flex-1 min-w-0">
                  <h3 className="font-display text-lg font-bold text-black dark:text-white group-hover:text-primary transition-colors truncate">{event.title}</h3>
                  <p className="font-body text-xs text-black/30 dark:text-white/30 mt-1 line-clamp-2">{event.description}</p>
                </div>
                <div className="flex items-center space-x-2 shrink-0 ml-4">
                  <button onClick={() => openEditModal(event)} className="p-3 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none text-black/40 dark:text-white/40 hover:text-primary rounded-xl transition-all">
                    <Edit2 size={16} />
                  </button>
                  <button onClick={() => handleDelete(event._id)} className="p-3 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none text-black/40 dark:text-white/40 hover:text-red-400 rounded-xl transition-all">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              <div className="flex items-center space-x-3 pt-4 border-t border-black/5 dark:border-white/5">
                <span className="px-3 py-1 bg-primary/10 rounded-full text-[9px] uppercase font-black tracking-widest text-primary border border-primary/20">
                  {event.category}
                </span>
                <span className="text-[9px] uppercase tracking-widest font-bold text-black/20 dark:text-white/20">
                  {event.displaySection || 'portfolio'}
                </span>
                {event.media && event.media.length > 0 && (
                  <div className="ml-auto flex items-center text-primary/40 text-[9px] font-black tracking-widest uppercase">
                    <ImageIcon size={14} className="mr-1.5" /> Media Active
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none backdrop-blur-xl border border-black/10 dark:border-white/10 rounded-[2rem] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left font-body text-sm text-black/60 dark:text-white/60 min-w-[700px]">
            <thead className="bg-foreground/[0.02] text-black/20 dark:text-white/20 border-b border-black/5 dark:border-white/5 font-body text-[10px] uppercase tracking-[0.3em]">
            <tr>
              <th className="px-8 py-6 font-black">Event Identifier</th>
              <th className="px-8 py-6 font-black">Section</th>
              <th className="px-8 py-6 font-black">Genre</th>
              <th className="px-8 py-6 font-black">Asset</th>
              <th className="px-8 py-6 font-black text-right">Control</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/10 dark:divide-white/5">
            {events.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-8 py-16 text-center text-black/20 dark:text-white/20 italic">Awaiting events...</td>
              </tr>
            ) : (
              events.map((event) => (
                <tr key={event._id} className="group hover:bg-foreground/[0.01] transition-colors">
                  <td className="px-8 py-6">
                    <p className="font-display text-base font-bold text-black dark:text-white group-hover:text-primary transition-colors">{event.title}</p>
                    <p className="font-body text-[10px] text-black/20 dark:text-white/20 mt-1 truncate max-w-[250px] italic">{event.description}</p>
                  </td>
                  <td className="px-8 py-6 uppercase text-[9px] tracking-[0.2em] font-black text-black/30 dark:text-white/30">
                    {event.displaySection || 'portfolio'}
                  </td>
                  <td className="px-8 py-6">
                    <span className="px-3 py-1 bg-primary/5 rounded-full text-[9px] text-primary font-black tracking-widest border border-primary/10">
                      {event.category}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    {event.media && event.media.length > 0 ? (
                       <div className="flex items-center text-primary">
                         <div className="p-2 rounded-lg bg-primary/10">
                           <ImageIcon size={18} />
                         </div>
                       </div>
                    ) : (
                       <span className="text-black/10 dark:text-white/10 text-xs">-</span>
                    )}
                  </td>
                  <td className="px-8 py-6 text-right space-x-2">
                    <button onClick={() => openEditModal(event)} className="p-3 text-black/20 dark:text-white/20 hover:text-primary hover:bg-primary/10 rounded-xl transition-all">
                      <Edit2 size={16} />
                    </button>
                    <button onClick={() => handleDelete(event._id)} className="p-3 text-black/20 dark:text-white/20 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all">
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>

    {isModalOpen && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-md flex items-center justify-center z-50 p-4">
           <div className="bg-background border border-black/10 dark:border-white/10 rounded-[2rem] w-full max-w-2xl p-10 shadow-3xl relative animate-in zoom-in-95 duration-300">
            <div className="mb-8">
              <h3 className="font-display text-3xl font-bold italic text-black dark:text-white">{editingEvent ? 'Refine Creation' : 'New Creation'}</h3>
              <p className="text-black/40 dark:text-white/40 font-body text-[10px] uppercase tracking-widest mt-1">Event Workspace</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="font-body text-[10px] uppercase tracking-widest text-primary font-bold ml-1">Event Title</label>
                  <input 
                    type="text" 
                    value={formData.title} 
                    onChange={e => {setFormData({...formData, title: e.target.value}); setFormErrors({...formErrors, title: ''})}} 
                    className={`w-full bg-transparent dark:bg-black/40 border ${formErrors.title ? 'border-red-500' : 'border-black/10 dark:border-white/10'} rounded-xl p-4 text-black dark:text-white focus:border-primary/50 outline-none font-body text-sm`} 
                    placeholder="Grand Wedding 2024"
                  />
                  {formErrors.title && <p className="text-red-500 text-[9px] uppercase tracking-wider mt-1">{formErrors.title}</p>}
                </div>
                <div className="space-y-3">
                    <label className="font-body text-[10px] uppercase tracking-widest text-primary font-bold ml-1">Display Section</label>
                    <select 
                      value={formData.displaySection} 
                      onChange={e => setFormData({...formData, displaySection: e.target.value})} 
                      className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-white/10 rounded-xl p-4 text-black dark:text-white focus:border-primary/50 outline-none font-body text-sm"
                    >
                        <option value="portfolio">Portfolio (Our Works)</option>
                        <option value="energy">The Energy (Scene 2)</option>
                        <option value="moments">The Moments (Scene 3)</option>
                    </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="font-body text-[10px] uppercase tracking-widest text-primary font-bold ml-1">Genre / Category</label>
                  <select 
                    value={formData.category} 
                    onChange={e => setFormData({...formData, category: e.target.value})} 
                    className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-white/10 rounded-xl p-4 text-black dark:text-white focus:border-primary/50 outline-none font-body text-sm"
                  >
                    <option value="Wedding">Wedding</option>
                    <option value="Corporate">Corporate</option>
                    <option value="Party">Party</option>
                    <option value="Showcase">Showcase</option>
                  </select>
                </div>
                <div className="space-y-3">
                    <label className="font-body text-[10px] uppercase tracking-widest text-primary font-bold ml-1">Transfer Media Asset</label>
                    <div className="flex items-center space-x-4">
                        <input 
                          type="file" 
                          onChange={(e) => {handleFileUpload(e); setFormErrors({...formErrors, media: ''})}} 
                          accept="image/*,video/*" 
                          disabled={uploadingMedia} 
                          className="block w-full text-[10px] text-black/20 dark:text-white/20 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-[10px] file:font-black file:uppercase file:bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none file:text-primary hover:file:bg-foreground/10" 
                        />
                        {uploadingMedia && <Loader2 className="animate-spin text-primary" size={18} />}
                    </div>
                    {formErrors.media && <p className="text-red-500 text-[9px] uppercase tracking-wider mt-1">{formErrors.media}</p>}
                </div>
              </div>

              {formData.mediaUrl && (
                <div className="p-3 bg-primary/10 border border-primary/20 rounded-xl">
                    <p className="font-body text-[9px] text-primary/80 truncate tracking-widest">ENCODED: {formData.mediaUrl}</p>
                </div>
              )}

              <div className="space-y-3">
                <label className="font-body text-[10px] uppercase tracking-widest text-primary font-bold ml-1">Cinematic Description</label>
                <textarea 
                  rows={4} 
                  value={formData.description} 
                  onChange={e => {setFormData({...formData, description: e.target.value}); setFormErrors({...formErrors, description: ''})}} 
                  className={`w-full bg-transparent dark:bg-black/40 border ${formErrors.description ? 'border-red-500' : 'border-black/10 dark:border-white/10'} rounded-xl p-4 text-black dark:text-white focus:border-primary/50 outline-none font-body text-sm leading-relaxed resize-none`} 
                  placeholder="Tell the story of this event..."
                />
                {formErrors.description && <p className="text-red-500 text-[9px] uppercase tracking-wider mt-1">{formErrors.description}</p>}
              </div>
              <div className="flex justify-end space-x-6 pt-8 border-t border-black/5 dark:border-white/5">
                <button type="button" onClick={() => setIsModalOpen(false)} className="font-body text-[10px] uppercase tracking-widest text-black/40 dark:text-white/40 hover:text-black dark:text-white transition-colors">Discard</button>
                <button 
                  type="submit" 
                  disabled={uploadingMedia} 
                  className="px-10 py-4 bg-primary text-black font-body text-[10px] uppercase tracking-[0.3em] font-black rounded-2xl shadow-xl transition-all hover:bg-white active:scale-95 disabled:opacity-50"
                >
                    {editingEvent ? 'Synchronize' : 'Confirm'} Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
