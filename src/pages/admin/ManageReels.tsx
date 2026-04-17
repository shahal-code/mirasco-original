import { useState, useEffect } from 'react';
import api from '../../lib/api';
import { toast } from 'sonner';
import { 
  Plus, Search, Edit2, Trash2, Save, X, Loader2, 
  Link as LinkIcon, Video 
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

export default function ManageReels() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [reels, setReels] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingReel, setEditingReel] = useState<any>(null);
  const [formData, setFormData] = useState({
    title: '',
    videoUrl: ''
  });

  useEffect(() => {
    fetchReels();
  }, []);

  const fetchReels = async () => {
    try {
      const response = await api.get('/reels');
      setReels(response.data);
    } catch (error) {
      toast.error('Failed to load reels');
    } finally {
      setLoading(false);
    }
  };

  const openModal = (reel: any = null) => {
    if (reel) {
      setEditingReel(reel);
      setFormData({
        title: reel.title || '',
        videoUrl: reel.videoUrl
      });
    } else {
      setEditingReel(null);
      setFormData({
        title: '',
        videoUrl: ''
      });
    }
    setIsModalOpen(true);
  };

  const handleSave = async () => {
    if (!formData.videoUrl) {
      toast.error('Instagram URL is required');
      return;
    }

    setSaving(true);
    try {
      if (editingReel) {
        await api.put(`/reels/${editingReel._id}`, formData);
        toast.success('Reel updated');
      } else {
        await api.post('/reels', formData);
        toast.success('Reel added successfully');
      }
      fetchReels();
      setIsModalOpen(false);
    } catch (error) {
      toast.error('Failed to save reel');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this reel link?')) return;
    try {
      await api.delete(`/reels/${id}`);
      toast.success('Reel removed');
      fetchReels();
    } catch (error) {
      toast.error('Failed to delete reel');
    }
  };

  const filteredReels = reels.filter(r => 
    (r.title || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.videoUrl.toLowerCase().includes(searchTerm.toLowerCase())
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
          <h2 className="text-3xl font-bold text-white uppercase tracking-tight font-display">Social Reels</h2>
          <p className="text-gray-400 mt-1">Manage your Instagram Highlights by pasting links.</p>
        </div>
        <button
          onClick={() => openModal()}
          className="flex items-center justify-center space-x-2 px-6 py-3 bg-teal-500 hover:bg-teal-400 text-black font-bold rounded-xl shadow-lg transition-all uppercase text-xs tracking-widest"
        >
          <Plus size={18} />
          <span>Add New Reel</span>
        </button>
      </div>

      <div className="bg-gray-900/50 border border-gray-800 rounded-2xl overflow-hidden backdrop-blur-xl">
        <div className="p-6 border-b border-gray-800 flex items-center bg-gray-950/30">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
            <input
              type="text"
              placeholder="Search reels..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-gray-950 border border-gray-800 rounded-lg pl-10 pr-4 py-2 text-white focus:border-teal-500 outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
          {filteredReels.map((reel) => (
            <div 
              key={reel._id} 
              className="bg-gray-950 border border-gray-800 rounded-xl p-6 group hover:border-teal-500/30 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="h-10 w-10 bg-teal-500/10 rounded-lg flex items-center justify-center mb-4">
                  <Video className="text-teal-400" size={20} />
                </div>
                <h3 className="text-lg font-bold text-white truncate mb-2">{reel.title || 'Untitled Reel'}</h3>
                <div className="flex items-center space-x-2 text-xs text-gray-500 font-mono break-all line-clamp-2">
                   <LinkIcon size={12} className="shrink-0" />
                   <span>{reel.videoUrl}</span>
                </div>
              </div>
              
              <div className="flex items-center justify-end space-x-2 mt-6">
                <button
                  onClick={() => openModal(reel)}
                  className="p-2 text-teal-400 hover:bg-teal-400/10 rounded-lg transition-colors"
                >
                  <Edit2 size={16} />
                </button>
                <button
                  onClick={() => handleDelete(reel._id)}
                  className="p-2 text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
          
          {filteredReels.length === 0 && (
            <div className="col-span-full py-20 text-center text-gray-500 italic">
              No reels found. Paste a link to get started.
            </div>
          )}
        </div>
      </div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-md bg-gray-900 border-gray-800 text-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold uppercase tracking-tight">
              {editingReel ? 'Edit Reel Link' : 'Add New Reel Link'}
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-6 py-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Instagram Reel URL</label>
                <div className="relative">
                  <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                  <input
                    type="url"
                    value={formData.videoUrl}
                    onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
                    className="w-full bg-gray-950 border border-gray-800 rounded-lg pl-10 pr-4 py-2 text-white focus:border-teal-500 outline-none"
                    placeholder="https://www.instagram.com/reels/..."
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Caption / Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full bg-gray-950 border border-gray-800 rounded-lg px-4 py-2 text-white focus:border-teal-500 outline-none"
                  placeholder="e.g. Cinematic Wedding Highlights"
                />
              </div>
            </div>

            <div className="flex justify-end space-x-4 pt-4">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-6 py-2 text-gray-400 hover:text-white transition-colors uppercase text-xs font-bold tracking-widest"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex items-center space-x-2 px-8 py-2 bg-teal-500 hover:bg-teal-400 text-black font-bold rounded-lg shadow-lg transition-all disabled:opacity-50 uppercase text-xs tracking-widest"
              >
                {saving ? <Loader2 className="animate-spin h-4 w-4" /> : <Save size={16} />}
                <span>{saving ? 'Saving...' : 'Save Reel'}</span>
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
