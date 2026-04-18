import { useEffect, useState } from 'react';
import api from '../../lib/api';
import { Calendar, Inbox, Activity } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

export default function Dashboard() {
  const [stats, setStats] = useState({ events: 0, bookings: 0, paddingBookings: 0 });
  const [activityFeed, setActivityFeed] = useState<any[]>([]);
  const [bookingChartData, setBookingChartData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [eventsRes, bookingsRes] = await Promise.all([
          api.get('/events'),
          api.get('/bookings')
        ]);
        
        const pending = bookingsRes.data.filter((b: any) => b.status === 'pending').length;
        const contacted = bookingsRes.data.filter((b: any) => b.status === 'contacted').length;
        const completed = bookingsRes.data.filter((b: any) => b.status === 'completed').length;
        
        setStats({
          events: eventsRes.data.length,
          bookings: bookingsRes.data.length,
          paddingBookings: pending
        });

        // Setup Chart Data
        setBookingChartData([
          { name: 'Pending', value: pending, color: '#fbbf24' },
          { name: 'Contacted', value: contacted, color: '#60a5fa' },
          { name: 'Completed', value: completed, color: '#34d399' }
        ]);

        // Combine events and bookings for Activity Feed
        const combinedActivity = [
          ...eventsRes.data.map((e: any) => ({
            id: e._id,
            type: 'event',
            title: `Event created: ${e.title}`,
            date: new Date(e.createdAt || e.date),
          })),
          ...bookingsRes.data.map((b: any) => ({
            id: b._id,
            type: 'booking',
            title: `New booking: ${b.name} for ${b.eventType}`,
            date: new Date(b.createdAt || b.date),
          }))
        ];
        
        // Sort by most recent
        combinedActivity.sort((a, b) => b.date.getTime() - a.date.getTime());
        setActivityFeed(combinedActivity.slice(0, 5)); // Show top 5

      } catch (error) {
        console.error('Failed to fetch stats', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <div className="text-white p-8">Loading dashboard...</div>;

  const statCards = [
    { title: 'Total Events', value: stats.events, icon: Calendar, color: 'text-blue-400', bg: 'bg-blue-500/10' },
    { title: 'Total Bookings', value: stats.bookings, icon: Inbox, color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
    { title: 'Pending Bookings', value: stats.paddingBookings, icon: Activity, color: 'text-amber-400', bg: 'bg-amber-500/10' },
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
         {/* Chart Section */}
         <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 min-h-[350px] flex flex-col">
           <h3 className="text-xl font-semibold mb-4 border-b border-gray-800 pb-2">Booking Status Overview</h3>
           <div className="flex-1 min-h-[300px]">
             {stats.bookings > 0 ? (
               <ResponsiveContainer width="100%" height="100%">
                 <PieChart>
                   <Pie
                     data={bookingChartData}
                     cx="50%"
                     cy="50%"
                     innerRadius={60}
                     outerRadius={100}
                     paddingAngle={5}
                     dataKey="value"
                     stroke="none"
                   >
                     {bookingChartData.map((entry, index) => (
                       <Cell key={`cell-${index}`} fill={entry.color} />
                     ))}
                   </Pie>
                   <Tooltip 
                     contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', color: '#fff', borderRadius: '8px' }} 
                     itemStyle={{ color: '#fff' }}
                   />
                   <Legend verticalAlign="bottom" height={36} iconType="circle" />
                 </PieChart>
               </ResponsiveContainer>
             ) : (
               <div className="h-full flex items-center justify-center text-gray-500">No booking data available</div>
             )}
           </div>
         </div>

         {/* Activity Feed Section */}
         <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 min-h-[350px]">
           <h3 className="text-xl font-semibold mb-4 border-b border-gray-800 pb-2">Recent Activity</h3>
           <div className="space-y-4 mt-4">
             {activityFeed.length > 0 ? (
               activityFeed.map((activity, idx) => (
                 <div key={`${activity.id}-${idx}`} className="flex items-start space-x-4 p-3 bg-gray-950/50 rounded-xl border border-gray-800/50">
                   <div className={`p-2 rounded-full mt-1 ${activity.type === 'event' ? 'bg-blue-500/20 text-blue-400' : 'bg-teal-500/20 text-teal-400'}`}>
                     {activity.type === 'event' ? <Calendar size={16} /> : <Inbox size={16} />}
                   </div>
                   <div className="flex-1">
                     <p className="text-sm font-medium text-gray-200">{activity.title}</p>
                     <p className="text-xs text-gray-500 mt-1">{activity.date.toLocaleString()}</p>
                   </div>
                 </div>
               ))
             ) : (
               <p className="text-gray-500 text-sm italic">No recent activity.</p>
             )}
           </div>
         </div>
      </div>
    </div>
  );
}
