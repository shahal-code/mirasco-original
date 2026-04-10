import { useEffect, useState } from 'react';
import api from '../../lib/api';
import { toast } from 'sonner';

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

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Booking Requests</h2>

      {/* Mobile Card Layout */}
      <div className="grid grid-cols-1 gap-4 md:hidden">
        {bookings.length === 0 ? (
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 text-center text-gray-500">
            No booking requests yet.
          </div>
        ) : (
          bookings.map((booking) => (
            <div key={booking._id} className="bg-gray-900 border border-gray-800 rounded-2xl p-5 space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-bold text-gray-100">{booking.name}</h3>
                  <p className="text-xs text-teal-500 font-medium">{booking.phone}</p>
                </div>
                <button 
                  onClick={() => handleDelete(booking._id)} 
                  className="text-red-400 p-2 bg-red-500/10 rounded-lg hover:bg-red-500/20 transition-colors"
                >
                  Delete
                </button>
              </div>
              
              <div className="bg-gray-950/50 p-3 rounded-lg border border-gray-800/50">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-bold text-teal-400 uppercase tracking-wider">{booking.eventType}</span>
                  <span className="text-[10px] text-gray-500">{new Date(booking.date).toLocaleDateString()}</span>
                </div>
                <p className="text-xs text-gray-400 italic line-clamp-3">"{booking.message}"</p>
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Status:</span>
                <select 
                  value={booking.status}
                  onChange={(e) => handleUpdateStatus(booking._id, e.target.value)}
                  className={`bg-gray-950 border border-gray-700 rounded px-3 py-1.5 text-xs font-semibold outline-none
                    ${booking.status === 'pending' ? 'text-amber-400 border-amber-500/30' : ''}
                    ${booking.status === 'contacted' ? 'text-blue-400 border-blue-500/30' : ''}
                    ${booking.status === 'completed' ? 'text-emerald-400 border-emerald-500/30' : ''}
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
      <div className="hidden md:block bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
        <table className="w-full text-left text-sm text-gray-300">
          <thead className="bg-gray-950 text-gray-400 border-b border-gray-800">
            <tr>
              <th className="px-6 py-4 font-medium">Client Info</th>
              <th className="px-6 py-4 font-medium">Event Details</th>
              <th className="px-6 py-4 font-medium">Status</th>
              <th className="px-6 py-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-6 py-8 text-center text-gray-500">No booking requests yet.</td>
              </tr>
            ) : (
              bookings.map((booking) => (
                <tr key={booking._id} className="border-b border-gray-800/50 hover:bg-gray-800/20 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-semibold text-gray-200">{booking.name}</p>
                    <p className="text-xs text-gray-500">{booking.phone}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-semibold text-teal-400">{booking.eventType}</p>
                    <p className="text-xs text-gray-500">{new Date(booking.date).toLocaleDateString()}</p>
                    <p className="text-xs text-gray-400 mt-1 line-clamp-2 max-w-xs">{booking.message}</p>
                  </td>
                  <td className="px-6 py-4">
                     <select 
                       value={booking.status}
                       onChange={(e) => handleUpdateStatus(booking._id, e.target.value)}
                       className={`bg-gray-950 border border-gray-700 rounded px-2 py-1 text-xs font-semibold
                         ${booking.status === 'pending' ? 'text-amber-400' : ''}
                         ${booking.status === 'contacted' ? 'text-blue-400' : ''}
                         ${booking.status === 'completed' ? 'text-emerald-400' : ''}
                       `}
                     >
                       <option value="pending" className="text-amber-400">Pending</option>
                       <option value="contacted" className="text-blue-400">Contacted</option>
                       <option value="completed" className="text-emerald-400">Completed</option>
                     </select>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => handleDelete(booking._id)} 
                      className="text-red-400 hover:text-red-300 text-xs font-medium px-3 py-1 bg-red-500/10 rounded transition-colors"
                    >
                      Delete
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
