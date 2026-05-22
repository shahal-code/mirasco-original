import { useEffect, useState } from 'react';
import api from '../../lib/api';
import { Calendar, Inbox, Activity, Loader2 } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { motion } from 'framer-motion';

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

        setBookingChartData([
          { name: 'Pending', value: pending, color: '#fbbf24' },
          { name: 'Contacted', value: contacted, color: '#60a5fa' },
          { name: 'Completed', value: completed, color: '#34d399' }
        ]);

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
        
        combinedActivity.sort((a, b) => b.date.getTime() - a.date.getTime());
        setActivityFeed(combinedActivity.slice(0, 5));

      } catch (error) {
        console.error('Failed to fetch stats', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return (
    <div className="h-[60vh] flex flex-col items-center justify-center text-black/90 dark:text-black/30 dark:text-white/20">
      <Loader2 className="animate-spin mb-4" size={32} />
      <p className="font-body text-[10px] uppercase tracking-[0.5em]">Synchronizing Ecosystem...</p>
    </div>
  );

  const statCards = [
    { title: 'Total Events', value: stats.events, icon: Calendar, color: 'text-primary', bg: 'bg-primary/10' },
    { title: 'Total Bookings', value: stats.bookings, icon: Inbox, color: 'text-black dark:text-white', bg: 'bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none' },
    { title: 'Pending Pulse', value: stats.paddingBookings, icon: Activity, color: 'text-primary', bg: 'bg-primary/5' },
  ];

  return (
    <div className="space-y-12 transition-opacity duration-500">
      {/* Welcome Header */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col md:flex-row md:items-center justify-between gap-8"
      >
        <div>
          <h2 className="font-display text-5xl font-bold text-black dark:text-white mb-2 italic">Executive <span className="text-primary">Pulse</span></h2>
          <p className="font-body text-[10px] uppercase tracking-[0.5em] text-black/90 dark:text-black/50 dark:text-white/40 mt-3">Live algorithmic oversight of the Mirasco Ecosystem</p>
        </div>
        <div className="flex gap-4">
           <button className="group relative px-8 py-4 bg-primary text-black rounded-2xl font-body text-[10px] uppercase tracking-[0.3em] font-black transition-all active:scale-95 overflow-hidden shadow-2xl shadow-primary/20">
             <div className="absolute inset-0 bg-foreground/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500" />
             <span className="relative z-10">Export Intelligence</span>
           </button>
        </div>
      </motion.div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {statCards.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              className="bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none backdrop-blur-md border border-black/10 dark:border-black/10 dark:border-white/10 p-10 rounded-[2.5rem] flex items-center space-x-8 hover:border-primary/30 transition-all group relative overflow-hidden active:scale-[0.98]"
              style={{ transform: 'translateZ(0)' }}
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 blur-3xl rounded-full pointer-events-none" />
              <div className={`relative z-10 p-6 rounded-2xl ${stat.bg} ${stat.color} group-hover:scale-105 transition-transform duration-300`}>
                <Icon size={32} />
              </div>
              <div className="relative z-10">
                <p className="text-black dark:text-black/70 dark:text-white/60 text-[9px] uppercase tracking-[0.3em] font-black mb-2">{stat.title}</p>
                <h3 className="text-5xl font-display font-light text-black dark:text-white italic">{stat.value}</h3>
              </div>
            </motion.div>
          );
        })}
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-16">
         {/* Chart Section */}
         <motion.div 
           initial={{ opacity: 0, scale: 0.98 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 0.5 }}
           className="bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none backdrop-blur-md border border-black/10 dark:border-black/10 dark:border-white/10 rounded-[3rem] p-10 flex flex-col shadow-2xl"
           style={{ transform: 'translateZ(0)' }}
         >
           <div className="flex items-center justify-between mb-10">
             <div>
               <h3 className="font-display text-2xl font-bold italic tracking-tight text-black dark:text-white">Demand <span className="text-primary italic">Geometry</span></h3>
               <p className="font-body text-[9px] uppercase tracking-widest text-black dark:text-black/60 dark:text-white/50 mt-1">Status distribution analysis</p>
             </div>
             <div className="h-px w-24 bg-gradient-to-r from-primary/40 to-transparent" />
           </div>
           
           <div className="flex-1 min-h-[350px]">
             {stats.bookings > 0 ? (
               <ResponsiveContainer width="100%" height="100%">
                 <PieChart>
                   <Pie
                     data={bookingChartData}
                     cx="50%"
                     cy="50%"
                     innerRadius={80}
                     outerRadius={120}
                     paddingAngle={10}
                     dataKey="value"
                     stroke="none"
                   >
                     {bookingChartData.map((entry, index) => (
                       <Cell 
                        key={`cell-${index}`} 
                        fill={index === 0 ? '#D4af37' : index === 1 ? 'rgba(212,175,55,0.4)' : 'rgba(212,175,55,0.15)'} 
                       />
                     ))}
                   </Pie>
                   <Tooltip 
                     contentStyle={{ 
                       backgroundColor: 'hsl(var(--card))', 
                       border: '1px solid rgba(212,175,55,0.2)', 
                       borderRadius: '20px',
                       padding: '16px',
                     }} 
                     itemStyle={{ color: 'hsl(var(--foreground))', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em' }}
                   />
                   <Legend 
                     verticalAlign="bottom" 
                     height={40} 
                     iconType="circle" 
                     formatter={(value) => <span style={{ fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.2em', color: 'hsl(var(--foreground) / 0.4)', marginLeft: '8px', fontWeight: 900 }}>{value}</span>}
                   />
                 </PieChart>
               </ResponsiveContainer>
             ) : (
               <div className="h-full flex items-center justify-center text-black dark:text-black/10 dark:text-white/10 font-body text-[9px] uppercase tracking-[0.5em] italic">Awaiting System pulse...</div>
             )}
           </div>
         </motion.div>

         {/* Activity Feed Section */}
         <motion.div 
           initial={{ opacity: 0, scale: 0.98 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 0.5 }}
           className="bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none backdrop-blur-md border border-black/10 dark:border-black/10 dark:border-white/10 rounded-[3rem] p-10 shadow-2xl overflow-hidden relative"
           style={{ transform: 'translateZ(0)' }}
         >
           <div className="absolute bottom-0 right-0 w-64 h-64 bg-primary/5 blur-[100px] pointer-events-none" />
           
           <div className="flex items-center justify-between mb-10 relative z-10">
             <div>
               <h3 className="font-display text-2xl font-bold italic tracking-tight text-black dark:text-white">Recent <span className="text-primary italic">Vibrations</span></h3>
               <p className="font-body text-[9px] uppercase tracking-widest text-black dark:text-black/40 dark:text-white/30 mt-1">Chronological event stream</p>
             </div>
             <div className="h-px w-24 bg-gradient-to-l from-primary/40 to-transparent" />
           </div>
  
            <div className="space-y-6 relative z-10">
              {activityFeed.length > 0 ? (
                activityFeed.map((activity, idx) => (
                  <div key={`${activity.id}-${idx}`} className="flex items-center space-x-6 p-5 bg-foreground/[0.03] rounded-2xl border border-foreground/[0.07] hover:border-primary/20 transition-all group cursor-default">
                    <div className={`p-4 rounded-xl ${activity.type === 'event' ? 'bg-primary/10 text-primary shadow-xl shadow-primary/5' : 'bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none text-black/90 dark:text-black/50 dark:text-white/40'}`}>
                      {activity.type === 'event' ? <Calendar size={18} /> : <Inbox size={18} />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-bold text-black dark:text-white truncate group-hover:text-primary transition-colors italic">{activity.title}</p>
                      <p className="text-[8px] text-black dark:text-black/60 dark:text-white/50 uppercase tracking-[0.3em] font-black mt-2">{activity.date.toLocaleString()}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-24 text-center">
                  <p className="text-black/90 dark:text-black/30 dark:text-white/20 text-[10px] uppercase tracking-[0.5em] italic">Zero vibrations detected</p>
                </div>
              )}
            </div>
           </motion.div>
      </div>
    </div>
  );
}
