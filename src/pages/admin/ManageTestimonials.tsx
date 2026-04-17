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
        <Loader2 className="animate-spin text-teal-500" size={40} />
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white">Manage Testimonials</h2>
          <p className="text-gray-400 mt-1">Add or edit client success stories and reviews.</p>
        </div>
        <button
          onClick={() => openModal()}
          className="flex items-center justify-center space-x-2 px-6 py-3 bg-teal-500 hover:bg-teal-400 text-black font-bold rounded-xl shadow-lg shadow-teal-500/20 transition-all"
        >
          <Plus size={20} />
          <span>Add New Review</span>
        </button>
      </div>

      <div className="bg-gray-900/50 border border-gray-800 rounded-2xl overflow-hidden backdrop-blur-xl">
        <div className="p-6 border-b border-gray-800 flex items-center bg-gray-950/30">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
            <input
              type="text"
              placeholder="Search by author or quote..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-gray-950 border border-gray-800 rounded-lg pl-10 pr-4 py-2 text-white focus:border-teal-500 outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
          {filteredTestimonials.map((testimonial) => (
            <div 
              key={testimonial._id} 
              className="bg-gray-950 border border-gray-800 rounded-2xl p-8 relative hover:border-teal-500/50 transition-all group"
            >
              <Quote className="absolute top-6 right-8 text-gray-800 group-hover:text-teal-500/10 transition-colors" size={60} strokeWidth={1} />
              
              <div className="relative z-10 space-y-6">
                <p className="text-lg text-gray-300 italic leading-relaxed">
                  "{testimonial.quote}"
                </p>
                
                <div className="flex items-center justify-between pt-6 border-t border-gray-900">
                  <div>
                    <h4 className="font-bold text-white">{testimonial.author}</h4>
                    <p className="text-xs uppercase tracking-widest text-teal-500 font-bold">{testimonial.role}</p>
                  </div>
                  <div className="flex items-center space-x-1">
                    <button
                      onClick={() => openModal(testimonial)}
                      className="p-2 text-gray-400 hover:text-teal-400 hover:bg-teal-400/10 rounded-lg transition-colors"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(testimonial._id)}
                      className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          {filteredTestimonials.length === 0 && (
            <div className="col-span-full py-20 text-center text-gray-500 italic">
              No testimonials found. Click "Add New" to get started.
            </div>
          )}
        </div>
      </div>

      {/* Add/Edit Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-xl bg-gray-900 border-gray-800 text-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">
              {editingTestimonial ? 'Edit Testimonial' : 'New Testimonial'}
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-6 py-4">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400">Author Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                  <input
                    type="text"
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    className="w-full bg-gray-950 border border-gray-800 rounded-lg pl-10 pr-4 py-2 text-white focus:border-teal-500 outline-none"
                    placeholder="e.g. Aditya & Sneha"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400">Client Role</label>
                <div className="relative">
                  <Award className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                  <input
                    type="text"
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full bg-gray-950 border border-gray-800 rounded-lg pl-10 pr-4 py-2 text-white focus:border-teal-500 outline-none"
                    placeholder="e.g. Luxury Wedding Clients"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">The Quote</label>
              <textarea
                value={formData.quote}
                onChange={(e) => setFormData({ ...formData, quote: e.target.value })}
                className="w-full bg-gray-950 border border-gray-800 rounded-lg p-4 text-white focus:border-teal-500 outline-none leading-relaxed italic"
                rows={5}
                placeholder="Paste the client review here..."
              />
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
                <span>{saving ? 'Saving...' : 'Save Review'}</span>
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
