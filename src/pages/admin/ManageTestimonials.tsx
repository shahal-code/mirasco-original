import { useState, useEffect } from 'react';
import api from '../../lib/api';
import { toast } from 'sonner';
import { 
  Plus, Search, Edit2, Trash2, Save, X, Loader2, 
  Quote, User, Award 
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

export default function ManageTestimonials() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState<any>(null);
  const [formData, setFormData] = useState({
    author: '',
    role: '',
    quote: ''
  });

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    try {
      const response = await api.get('/testimonials');
      setTestimonials(response.data);
    } catch (error) {
      toast.error('Failed to load testimonials');
    } finally {
      setLoading(false);
    }
  };

  const openModal = (testimonial: any = null) => {
    if (testimonial) {
      setEditingTestimonial(testimonial);
      setFormData({
        author: testimonial.author,
        role: testimonial.role,
        quote: testimonial.quote
      });
    } else {
      setEditingTestimonial(null);
      setFormData({
        author: '',
        role: '',
        quote: ''
      });
    }
    setIsModalOpen(true);
  };

  const handleSave = async () => {
    if (!formData.author || !formData.quote) {
      toast.error('Author and Quote are required');
      return;
    }

    setSaving(true);
    try {
      if (editingTestimonial) {
        await api.put(`/testimonials/${editingTestimonial._id}`, formData);
        toast.success('Testimonial updated');
      } else {
        await api.post('/testimonials', formData);
        toast.success('Testimonial created');
      }
      fetchTestimonials();
      setIsModalOpen(false);
    } catch (error) {
      toast.error('Failed to save testimonial');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this testimonial?')) return;
    
    try {
      await api.delete(`/testimonials/${id}`);
      toast.success('Testimonial deleted');
      fetchTestimonials();
    } catch (error) {
      toast.error('Failed to delete testimonial');
    }
  };

  const filteredTestimonials = testimonials.filter(t => 
    t.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.quote.toLowerCase().includes(searchTerm.toLowerCase())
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
          <h2 className="font-display text-4xl font-bold text-black dark:text-white italic">Client <span className="text-primary">Echos</span></h2>
          <p className="font-body text-[10px] uppercase tracking-[0.4em] text-black/90 dark:text-black/50 dark:text-white/40 mt-2">Manage cinematic success stories</p>
        </div>
        <button
          onClick={() => openModal()}
          className="group relative flex items-center justify-center space-x-3 px-8 py-4 bg-primary text-black font-body text-[10px] uppercase tracking-[0.3em] font-black rounded-2xl shadow-2xl shadow-primary/20 transition-all hover:bg-white active:scale-95 transition-all overflow-hidden"
        >
          <div className="absolute inset-0 bg-foreground/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
          <Plus size={20} className="relative z-10" />
          <span className="relative z-10">New Revelation</span>
        </button>
      </div>

      <div className="bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none backdrop-blur-xl border border-black/10 dark:border-black/10 dark:border-white/10 rounded-[2rem] overflow-hidden">
        <div className="p-8 border-b border-black/5 dark:border-black/5 dark:border-white/5 flex items-center bg-white/[0.02]">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-black/90 dark:text-black/30 dark:text-white/20" size={18} />
            <input
              type="text"
              placeholder="Filter by author or insight..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-black/10 dark:border-white/10 rounded-xl pl-12 pr-6 py-3 text-black dark:text-white focus:border-primary/50 outline-none font-body text-sm transition-all"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-10">
          {filteredTestimonials.map((testimonial) => (
            <div 
              key={testimonial._id} 
              className="bg-transparent dark:bg-transparent dark:bg-black/20 border border-black/5 dark:border-black/5 dark:border-white/5 rounded-[1.5rem] p-10 relative hover:border-primary/20 transition-all duration-500 group"
            >
              <Quote className="absolute top-8 right-10 text-black dark:text-white/[0.03] group-hover:text-primary/5 transition-colors" size={80} strokeWidth={1} />
              
              <div className="relative z-10 flex flex-col h-full justify-between">
                <p className="font-display text-xl text-black dark:text-white italic leading-relaxed mb-10">
                  "{testimonial.quote}"
                </p>
                
                <div className="flex items-center justify-between pt-8 border-t border-black/5 dark:border-black/5 dark:border-white/5">
                  <div>
                    <h4 className="font-display text-lg font-bold text-black dark:text-white group-hover:text-primary transition-colors">{testimonial.author}</h4>
                    <p className="font-body text-[9px] uppercase tracking-widest text-primary font-black mt-1">{testimonial.role}</p>
                  </div>
                  <div className="flex items-center space-x-1">
                    <button
                      onClick={() => openModal(testimonial)}
                      className="p-3 text-black/90 dark:text-black/30 dark:text-white/20 hover:text-primary hover:bg-primary/10 rounded-xl transition-all"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(testimonial._id)}
                      className="p-3 text-black/90 dark:text-black/30 dark:text-white/20 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          {filteredTestimonials.length === 0 && (
            <div className="col-span-full py-20 text-center text-black/90 dark:text-black/30 dark:text-white/20 font-body text-xs uppercase tracking-[0.4em] italic">
              No testimonials found. Click "Add New" to get started.
            </div>
          )}
        </div>
      </div>

      {/* Add/Edit Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-2xl bg-background border-black/10 dark:border-black/10 dark:border-white/10 text-black dark:text-white rounded-[2rem] p-0 overflow-hidden shadow-3xl">
          <div className="p-10">
            <DialogHeader className="mb-8">
              <DialogTitle className="font-display text-3xl font-bold italic text-black dark:text-white">
                {editingTestimonial ? 'Refine Insight' : 'New Creation'}
              </DialogTitle>
              <p className="text-black/90 dark:text-black/50 dark:text-white/40 font-body text-[10px] uppercase tracking-widest mt-1">Review Workspace</p>
            </DialogHeader>
            
            <div className="space-y-8">
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="font-body text-[10px] uppercase tracking-widest text-primary font-bold ml-1">Author Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-black/90 dark:text-black/30 dark:text-white/20" size={16} />
                    <input
                      type="text"
                      value={formData.author}
                      onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                      className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-black/10 dark:border-white/10 rounded-xl pl-12 pr-6 py-4 text-black dark:text-white focus:border-primary/50 outline-none font-body text-sm"
                      placeholder="Aditya & Sneha"
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="font-body text-[10px] uppercase tracking-widest text-primary font-bold ml-1">Client Role</label>
                  <div className="relative">
                    <Award className="absolute left-4 top-1/2 -translate-y-1/2 text-black/90 dark:text-black/30 dark:text-white/20" size={16} />
                    <input
                      type="text"
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-black/10 dark:border-white/10 rounded-xl pl-12 pr-6 py-4 text-black dark:text-white focus:border-primary/50 outline-none font-body text-sm"
                      placeholder="Luxury Wedding Clients"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <label className="font-body text-[10px] uppercase tracking-widest text-primary font-bold ml-1">The Insight</label>
                <textarea
                  value={formData.quote}
                  onChange={(e) => setFormData({ ...formData, quote: e.target.value })}
                  className="w-full bg-transparent dark:bg-black/40 border border-black/10 dark:border-black/10 dark:border-white/10 rounded-2xl p-6 text-black dark:text-white focus:border-primary/50 outline-none font-display text-lg italic leading-relaxed"
                  rows={5}
                  placeholder="Paste the client review here..."
                />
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
                  <span>{saving ? 'Syncing...' : 'Confirm Insight'}</span>
                </button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
