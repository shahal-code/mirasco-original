import { useEffect, useState } from 'react';
import api from '../../lib/api';
import { Calendar, Inbox, Image as ImageIcon } from 'lucide-react';

export default function Dashboard() {
  const [stats, setStats] = useState({ events: 0, bookings: 0, paddingBookings: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [eventsRes, bookingsRes] = await Promise.all([
          api.get('/events'),
          api.get('/bookings')
        ]);
        
        const pending = bookingsRes.data.filter((b: any) => b.status === 'pending').length;
        
        setStats({
          events: eventsRes.data.length,
          bookings: bookingsRes.data.length,
          paddingBookings: pending
        });
      } catch (error) {
        console.error('Failed to fetch stats', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <div>Loading...</div>;

  const statCards = [
    { title: 'Total Events', value: stats.events, icon: Calendar, color: 'text-blue-400', bg: 'bg-blue-500/10' },
    { title: 'Total Bookings', value: stats.bookings, icon: Inbox, color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
    { title: 'Pending Bookings', value: stats.paddingBookings, icon: Inbox, color: 'text-amber-400', bg: 'bg-amber-500/10' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {statCards.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="bg-gray-900 border border-gray-800 p-6 rounded-2xl flex items-center space-x-4">
              <div className={`p-4 rounded-xl ${stat.bg} ${stat.color}`}>
                <Icon size={32} />
              </div>
              <div>
                <p className="text-gray-400 text-sm font-medium">{stat.title}</p>
                <h3 className="text-3xl font-bold text-white">{stat.value}</h3>
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
         <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 min-h-[300px]">
           <h3 className="text-xl font-semibold mb-4 border-b border-gray-800 pb-2">Recent Activity</h3>
           <p className="text-gray-500 text-sm italic">Activity feed coming soon...</p>
         </div>
      </div>
    </div>
  );
}
