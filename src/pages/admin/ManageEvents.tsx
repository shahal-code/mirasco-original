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

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Manage Events</h2>
        <button 
          onClick={openNewModal}
          className="bg-teal-500 hover:bg-teal-400 text-white px-4 py-2 flex items-center space-x-2 rounded-lg transition-colors"
        >
          <Plus size={18} />
          <span>New Event</span>
        </button>
      </div>

      {/* Mobile Card Layout */}
      <div className="grid grid-cols-1 gap-4 md:hidden">
        {events.length === 0 ? (
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 text-center text-gray-500">
            No events found
          </div>
        ) : (
          events.map((event) => (
            <div key={event._id} className="bg-gray-900 border border-gray-800 rounded-2xl p-5 space-y-4">
              <div className="flex justify-between items-start">
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-bold text-gray-100 truncate">{event.title}</h3>
                  <p className="text-xs text-gray-500 mt-1 line-clamp-2">{event.description}</p>
                </div>
                <div className="flex items-center space-x-2 shrink-0 ml-4">
                  <button onClick={() => openEditModal(event)} className="p-2 bg-gray-800 text-gray-400 hover:text-white rounded-lg transition-colors">
                    <Edit2 size={18} />
                  </button>
                  <button onClick={() => handleDelete(event._id)} className="p-2 bg-gray-800 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
              <div className="flex items-center space-x-3 pt-3 border-t border-gray-800/50">
                <span className="px-2 py-1 bg-gray-800 rounded-full text-[10px] uppercase font-bold tracking-widest text-teal-400 border border-gray-700">
                  {event.category}
                </span>
                <span className="text-[10px] uppercase tracking-widest font-bold text-gray-500">
                  {event.displaySection || 'portfolio'}
                </span>
                {event.media && event.media.length > 0 && (
                  <div className="ml-auto flex items-center text-blue-400 text-[10px] font-bold">
                    <ImageIcon size={14} className="mr-1" /> MEDIA
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-300 min-w-[600px]">
            <thead className="bg-gray-950 text-gray-400 border-b border-gray-800">
            <tr>
              <th className="px-6 py-4 font-medium">Event</th>
              <th className="px-6 py-4 font-medium">Section</th>
              <th className="px-6 py-4 font-medium">Category</th>
              <th className="px-6 py-4 font-medium">Media</th>
              <th className="px-6 py-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {events.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-gray-500">No events found</td>
              </tr>
            ) : (
              events.map((event) => (
                <tr key={event._id} className="border-b border-gray-800/50 hover:bg-gray-800/20 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-semibold text-gray-200">{event.title}</p>
                    <p className="text-xs text-gray-500 mt-1 truncate max-w-[250px]">{event.description}</p>
                  </td>
                  <td className="px-6 py-4 uppercase text-[10px] tracking-widest font-bold text-gray-400">
                    {event.displaySection || 'portfolio'}
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-gray-800 rounded-full text-xs text-teal-400 border border-gray-700">
                      {event.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    {event.media && event.media.length > 0 ? (
                       <ImageIcon size={20} className="text-blue-400" />
                    ) : (
                       <span className="text-gray-600 text-xs">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right space-x-3">
                    <button onClick={() => openEditModal(event)} className="text-gray-400 hover:text-white transition-colors">
                      <Edit2 size={18} />
                    </button>
                    <button onClick={() => handleDelete(event._id)} className="text-gray-400 hover:text-red-400 transition-colors">
                      <Trash2 size={18} />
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
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
           <div className="bg-gray-900 border border-gray-800 rounded-2xl w-full max-w-lg p-6 shadow-2xl relative">
            <h3 className="text-xl font-bold mb-4">{editingEvent ? 'Edit Event' : 'Create New Event'}</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">Title</label>
                  <input type="text" value={formData.title} onChange={e => {setFormData({...formData, title: e.target.value}); setFormErrors({...formErrors, title: ''})}} className={`w-full bg-gray-950 border ${formErrors.title ? 'border-red-500' : 'border-gray-800'} rounded p-2 text-white`} />
                  {formErrors.title && <p className="text-red-500 text-[10px] mt-1">{formErrors.title}</p>}
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Display Section</label>
                    <select value={formData.displaySection} onChange={e => setFormData({...formData, displaySection: e.target.value})} className="w-full bg-gray-950 border border-gray-800 rounded p-2 text-white">
                        <option value="portfolio">Portfolio (Our Works)</option>
                        <option value="energy">The Energy (Scene 2)</option>
                        <option value="moments">The Moments (Scene 3)</option>
                    </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">Category</label>
                  <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full bg-gray-950 border border-gray-800 rounded p-2 text-white">
                    <option value="Wedding">Wedding</option>
                    <option value="Corporate">Corporate</option>
                    <option value="Party">Party</option>
                    <option value="Showcase">Showcase</option>
                  </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Upload Media</label>
                    <div className="flex items-center space-x-3">
                        <input type="file" onChange={(e) => {handleFileUpload(e); setFormErrors({...formErrors, media: ''})}} accept="image/*,video/*" disabled={uploadingMedia} className="block w-full text-xs text-gray-400 file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-gray-800 file:text-teal-400 hover:file:bg-gray-700" />
                        {uploadingMedia && <Loader2 className="animate-spin text-teal-400" size={16} />}
                    </div>
                    {formErrors.media && <p className="text-red-500 text-[10px] mt-1">{formErrors.media}</p>}
                </div>
              </div>

              {formData.mediaUrl && (
                <div className="p-2 bg-emerald-500/10 border border-emerald-500/20 rounded">
                    <p className="text-[10px] text-emerald-400 truncate">URL: {formData.mediaUrl}</p>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Description</label>
                <textarea rows={3} value={formData.description} onChange={e => {setFormData({...formData, description: e.target.value}); setFormErrors({...formErrors, description: ''})}} className={`w-full bg-gray-950 border ${formErrors.description ? 'border-red-500' : 'border-gray-800'} rounded p-2 text-white resize-none`} />
                {formErrors.description && <p className="text-red-500 text-[10px] mt-1">{formErrors.description}</p>}
              </div>

              <div className="flex justify-end space-x-3 pt-4 border-t border-gray-800 font-medium">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-gray-400 hover:text-white">Cancel</button>
                <button type="submit" disabled={uploadingMedia} className="px-6 py-2 bg-teal-500 text-white rounded hover:bg-teal-400 disabled:opacity-50">
                    {editingEvent ? 'Update' : 'Create'} Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
