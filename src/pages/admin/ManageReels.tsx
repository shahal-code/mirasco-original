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
        <Loader2 className="animate-spin text-primary" size={40} />
      </div>
    );
  }

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="font-display text-4xl font-bold text-black dark:text-white italic uppercase tracking-tight">Social <span className="text-primary">Reels</span></h2>
          <p className="font-body text-[10px] uppercase tracking-[0.4em] text-black/90 dark:text-black/50 dark:text-white/40 mt-2">Manage your cinematic highlights</p>
        </div>
        <button
          onClick={() => openModal()}
          className="group relative flex items-center justify-center space-x-3 px-8 py-4 bg-primary text-black font-body text-[10px] uppercase tracking-[0.3em] font-black rounded-2xl shadow-2xl shadow-primary/20 transition-all hover:bg-white active:scale-95 overflow-hidden"
        >
          <div className="absolute inset-0 bg-foreground/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
          <Plus size={18} className="relative z-10" />
          <span className="relative z-10">Sync New Reel</span>
        </button>
      </div>

      <div className="bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none backdrop-blur-xl border border-black/10 dark:border-black/10 dark:border-white/10 rounded-[2rem] overflow-hidden">
        <div className="p-8 border-b border-black/5 dark:border-black/5 dark:border-white/5 flex items-center bg-white/[0.02]">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-black/90 dark:text-black/30 dark:text-white/20" size={18} />
            <input
              type="text"
              placeholder="Filter reels..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-black/10 dark:border-white/10 rounded-xl pl-12 pr-6 py-3 text-black dark:text-white focus:border-primary/50 outline-none font-body text-sm transition-all"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 p-10">
          {filteredReels.map((reel) => (
            <div 
              key={reel._id} 
              className="bg-transparent dark:bg-transparent dark:bg-black/20 border border-black/5 dark:border-black/5 dark:border-white/5 rounded-[1.5rem] p-8 group hover:border-primary/20 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="h-12 w-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                  <Video className="text-primary" size={24} />
                </div>
                <h3 className="font-display text-xl font-bold text-black dark:text-white truncate mb-2 group-hover:text-primary transition-colors">{reel.title || 'Untitled Creation'}</h3>
                <div className="flex items-center space-x-3 text-[10px] text-black/90 dark:text-black/30 dark:text-white/20 font-body uppercase tracking-widest break-all line-clamp-1">
                   <LinkIcon size={12} className="shrink-0" />
                   <span>{reel.videoUrl}</span>
                </div>
              </div>
              
              <div className="flex items-center justify-end space-x-2 mt-8 pt-6 border-t border-black/5 dark:border-black/5 dark:border-white/5">
                <button
                  onClick={() => openModal(reel)}
                  className="p-3 text-black/90 dark:text-black/30 dark:text-white/20 hover:text-primary hover:bg-primary/10 rounded-xl transition-all"
                >
                  <Edit2 size={16} />
                </button>
                <button
                  onClick={() => handleDelete(reel._id)}
                  className="p-3 text-black/90 dark:text-black/30 dark:text-white/20 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
          
          {filteredReels.length === 0 && (
            <div className="col-span-full py-20 text-center text-black/90 dark:text-black/30 dark:text-white/20 font-body text-xs uppercase tracking-[0.4em] italic leading-relaxed">
              No reels identified in the database.<br/>Connect an Instagram link to begin.
            </div>
          )}
        </div>
      </div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-lg bg-background border-black/10 dark:border-black/10 dark:border-white/10 text-black dark:text-white rounded-[2rem] p-0 overflow-hidden shadow-3xl">
          <div className="p-10">
            <DialogHeader className="mb-8">
              <DialogTitle className="font-display text-3xl font-bold italic text-black dark:text-white">
                {editingReel ? 'Synchronize Reel' : 'Add New Reel'}
              </DialogTitle>
              <p className="text-black/90 dark:text-black/50 dark:text-white/40 font-body text-[10px] uppercase tracking-widest mt-1">Social Feed Control</p>
            </DialogHeader>
            
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="space-y-3">
                  <label className="font-body text-[10px] uppercase tracking-widest text-primary font-bold ml-1">Instagram Reel URL</label>
                  <div className="relative">
                    <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-black/90 dark:text-black/30 dark:text-white/20" size={16} />
                    <input
                      type="url"
                      value={formData.videoUrl}
                      onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
                      className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-black/10 dark:border-white/10 rounded-xl pl-12 pr-6 py-4 text-black dark:text-white focus:border-primary/50 outline-none font-body text-sm"
                      placeholder="https://www.instagram.com/reels/..."
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="font-body text-[10px] uppercase tracking-widest text-primary font-bold ml-1">Display Caption</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-black/10 dark:border-white/10 rounded-xl px-6 py-4 text-black dark:text-white focus:border-primary/50 outline-none font-body text-sm"
                    placeholder="e.g. Cinematic Wedding Highlights"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-6 pt-8 border-t border-black/5 dark:border-black/5 dark:border-white/5">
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
                  <span>{saving ? 'Syncing...' : 'Confirm Sync'}</span>
                </button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
