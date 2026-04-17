import { useState, useEffect } from 'react';
import { Link, Outlet, useLocation, Navigate } from 'react-router-dom';
import { LayoutDashboard, Calendar, Image as ImageIcon, Settings, LogOut, Grid, Menu, X } from 'lucide-react';
import { useAdminAuth } from '../hooks/useAdminAuth';
import { motion, AnimatePresence } from 'framer-motion';

// Only allow access from admin.mirasco.in or localhost (for dev)
const ALLOWED_HOSTS = ['adminpanel.mirasco.in', 'localhost', '127.0.0.1'];
const isAllowedHost = ALLOWED_HOSTS.some(h => window.location.hostname === h || window.location.hostname.startsWith('localhost'));

export default function AdminLayout() {
  const { isAdmin, loading, logout } = useAdminAuth();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Block access if not on the admin subdomain
  if (!isAllowedHost) {
    window.location.replace('/');
    return null;
  }

  // Close sidebar on navigation and screen resize
  useEffect(() => {
    setIsSidebarOpen(false);
  }, [location.pathname]);

  if (loading) {
    return <div className="h-screen w-full flex items-center justify-center bg-gray-900 text-white">Loading...</div>;
  }

  if (!isAdmin) {
    return <Navigate to="/admin/login" replace />;
  }

  const navItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Home Content', path: '/admin/home', icon: LayoutDashboard },
    { name: 'Services', path: '/admin/services', icon: ImageIcon },
    { name: 'Testimonials', path: '/admin/testimonials', icon: Grid },
    { name: 'Social Reels', path: '/admin/reels', icon: ImageIcon },
    { name: 'Events', path: '/admin/events', icon: Calendar },
    { name: 'Media Upload', path: '/admin/media', icon: ImageIcon },
    { name: 'Showcase Control', path: '/admin/showcase', icon: Grid },
    { name: 'Bookings', path: '/admin/bookings', icon: Grid },
    { name: 'Settings', path: '/admin/settings', icon: Settings },
  ];

  const SidebarContent = () => (
    <div className="h-full flex flex-col">
      <div className="p-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-blue-500">Mirasco Admin</h2>
        <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden text-gray-400 hover:text-white">
          <X size={24} />
        </button>
      </div>
      <nav className="flex-1 px-4 space-y-2 mt-4">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? 'bg-gradient-to-r from-teal-500/20 to-blue-500/20 text-teal-400 border border-teal-500/30'
                  : 'text-gray-400 hover:bg-gray-800 hover:text-gray-100'
              }`}
            >
              <Icon size={20} />
              <span className="font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-gray-800">
        <button
          onClick={logout}
          className="w-full flex items-center space-x-3 px-4 py-3 text-red-400 hover:bg-red-500/10 hover:text-red-300 rounded-lg transition-colors"
        >
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 flex font-sans overflow-hidden">
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex w-64 bg-gray-900 border-r border-gray-800 h-screen sticky top-0 flex-col transition-all duration-300 shrink-0">
        <SidebarContent />
      </div>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 lg:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-72 bg-gray-900 shadow-2xl z-50 lg:hidden"
            >
              <SidebarContent />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden min-w-0">
        <header className="h-16 bg-gray-900 border-b border-gray-800 flex items-center justify-between px-4 lg:px-8 shrink-0">
          <div className="flex items-center space-x-3 lg:space-x-0">
            <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden text-gray-400 hover:text-white">
              <Menu size={24} />
            </button>
            <h1 className="text-xl font-semibold opacity-90 truncate">
              {navItems.find((i) => i.path === location.pathname)?.name || 'Admin'}
            </h1>
          </div>
          <div className="flex items-center space-x-4">
             <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-teal-500 to-blue-500 p-[2px] transition-transform hover:rotate-12">
               <div className="h-full w-full rounded-full bg-gray-900 flex items-center justify-center text-xs font-bold">A</div>
             </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 lg:p-8 bg-gray-950">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
