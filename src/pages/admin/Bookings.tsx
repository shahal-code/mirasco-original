import { useEffect, useState } from 'react';
import api from '../../lib/api';
import { toast } from 'sonner';
import { Loader2, Trash2 } from 'lucide-react';

export default function Bookings() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    try {
      const res = await api.get('/bookings');
      setBookings(res.data);
    } catch (error) {
      toast.error('Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleUpdateStatus = async (id: string, status: string) => {
    try {
      await api.put(`/bookings/${id}`, { status });
      toast.success('Status updated');
      fetchBookings();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Delete this booking request forever?')) {
      try {
        await api.delete(`/bookings/${id}`);
        toast.success('Booking deleted');
        fetchBookings();
      } catch (error) {
        toast.error('Failed to delete booking');
      }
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
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="font-display text-4xl font-bold text-black dark:text-white italic">Booking <span className="text-primary text-3xl">Pulses</span></h2>
          <p className="font-body text-[10px] uppercase tracking-[0.4em] text-black/90 dark:text-black/50 dark:text-white/40 mt-2">Manage your elite clientele requests</p>
        </div>
      </div>

      {/* Mobile Card Layout */}
      <div className="grid grid-cols-1 gap-6 md:hidden">
        {bookings.length === 0 ? (
          <div className="bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none border border-black/10 dark:border-black/10 dark:border-white/10 rounded-[2rem] p-12 text-center text-black/90 dark:text-black/30 dark:text-white/20 font-body text-xs uppercase tracking-widest italic leading-relaxed">
            No booking requests identified.<br/>Awaiting the next pulse.
          </div>
        ) : (
          bookings.map((booking) => (
            <div key={booking._id} className="bg-transparent dark:bg-transparent dark:bg-black/20 backdrop-blur-xl border border-black/5 dark:border-black/5 dark:border-white/5 rounded-[1.5rem] p-6 space-y-5 animate-in slide-in-from-right-4 transition-all group">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <h3 className="font-display text-lg font-bold text-black dark:text-white group-hover:text-primary transition-colors">{booking.name}</h3>
                  <p className="font-body text-[10px] text-primary/80 font-black tracking-widest uppercase">{booking.phone}</p>
                </div>
                <button 
                  onClick={() => handleDelete(booking._id)} 
                  className="p-3 text-black/90 dark:text-black/30 dark:text-white/20 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all"
                >
                  <Trash2 size={16} />
                </button>
              </div>
              
              <div className="bg-foreground/[0.02] p-4 rounded-xl border border-black/5 dark:border-black/5 dark:border-white/5 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="font-body text-[9px] font-black text-primary uppercase tracking-[0.2em]">{booking.eventType}</span>
                  <span className="font-body text-[9px] text-black/90 dark:text-black/30 dark:text-white/20 uppercase tracking-widest">{new Date(booking.date).toLocaleDateString()}</span>
                </div>
                <p className="font-body text-[11px] text-black/90 dark:text-black/50 dark:text-white/40 italic leading-relaxed line-clamp-3">"{booking.message}"</p>
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="font-body text-[9px] text-black/90 dark:text-black/30 dark:text-white/20 font-black uppercase tracking-widest">Current Status</span>
                <select 
                  value={booking.status}
                  onChange={(e) => handleUpdateStatus(booking._id, e.target.value)}
                  className={`bg-transparent dark:bg-black/40 border border-black/10 dark:border-black/10 dark:border-white/10 rounded-xl px-4 py-2 text-[10px] font-black uppercase tracking-widest outline-none transition-all
                    ${booking.status === 'pending' ? 'text-amber-400 border-amber-500/20 shadow-lg shadow-amber-500/5' : ''}
                    ${booking.status === 'contacted' ? 'text-blue-400 border-blue-500/20 shadow-lg shadow-blue-500/5' : ''}
                    ${booking.status === 'completed' ? 'text-primary border-primary/20 shadow-lg shadow-primary/5' : ''}
                  `}
                >
                  <option value="pending">Pending</option>
                  <option value="contacted">Contacted</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none backdrop-blur-xl border border-black/10 dark:border-black/10 dark:border-white/10 rounded-[2rem] overflow-hidden shadow-2xl">
        <table className="w-full text-left font-body text-sm text-black dark:text-black/70 dark:text-white/60 min-w-full">
          <thead className="bg-foreground/[0.02] text-black/90 dark:text-black/30 dark:text-white/20 border-b border-black/5 dark:border-black/5 dark:border-white/5 font-body text-[10px] uppercase tracking-[0.3em]">
            <tr>
              <th className="px-8 py-6 font-black">Elite Client</th>
              <th className="px-8 py-6 font-black">Pulse Details</th>
              <th className="px-8 py-6 font-black">Stage</th>
              <th className="px-8 py-6 font-black text-right">Control</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/10 dark:divide-white/5">
            {bookings.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-8 py-20 text-center text-black/90 dark:text-black/30 dark:text-white/20 italic font-body text-[10px] tracking-widest uppercase">Awaiting the next pulse...</td>
              </tr>
            ) : (
              bookings.map((booking) => (
                <tr key={booking._id} className="group hover:bg-foreground/[0.01] transition-colors">
                  <td className="px-8 py-6">
                    <p className="font-display text-base font-bold text-black dark:text-white group-hover:text-primary transition-colors">{booking.name}</p>
                    <p className="font-body text-[10px] text-primary font-black tracking-widest mt-1 opacity-60 uppercase">{booking.phone}</p>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center space-x-3 mb-1">
                      <span className="font-body text-[9px] font-black text-primary uppercase tracking-widest border border-primary/20 px-2 py-0.5 rounded-full bg-primary/5">{booking.eventType}</span>
                      <span className="font-body text-[9px] text-black/90 dark:text-black/30 dark:text-white/20 font-black uppercase tracking-widest">{new Date(booking.date).toLocaleDateString()}</span>
                    </div>
                    <p className="font-body text-[11px] text-black dark:text-black/40 dark:text-white/30 italic mt-2 line-clamp-1 max-w-sm">"{booking.message}"</p>
                  </td>
                  <td className="px-8 py-6">
                     <select 
                       value={booking.status}
                       onChange={(e) => handleUpdateStatus(booking._id, e.target.value)}
                       className={`bg-transparent dark:bg-black/40 border border-black/10 dark:border-black/10 dark:border-white/10 rounded-xl px-4 py-2 text-[10px] font-black uppercase tracking-widest outline-none transition-all cursor-pointer
                         ${booking.status === 'pending' ? 'text-amber-400 border-amber-500/20' : ''}
                         ${booking.status === 'contacted' ? 'text-blue-400 border-blue-500/20' : ''}
                         ${booking.status === 'completed' ? 'text-primary border-primary/20' : ''}
                       `}
                     >
                       <option value="pending">Pending</option>
                       <option value="contacted">Contacted</option>
                       <option value="completed">Completed</option>
                     </select>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button 
                      onClick={() => handleDelete(booking._id)} 
                      className="p-3 text-black/90 dark:text-black/30 dark:text-white/20 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all"
                    >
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
  );
}
