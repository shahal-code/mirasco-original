import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import api from '../../lib/api';
import { toast } from 'sonner';
import { KeyRound, Mail, Loader2 } from 'lucide-react';

// Only allow access from admin.mirasco.in or localhost (for dev)
const ALLOWED_HOSTS = ['adminpanel.mirasco.in', 'localhost', '127.0.0.1'];
const isAllowedHost = ALLOWED_HOSTS.some(h => window.location.hostname === h || window.location.hostname.startsWith('localhost'));

export default function Login() {
  // If the user is on mirasco.in/admin, quietly redirect them home
  if (!isAllowedHost) {
    window.location.replace('/');
    return null;
  }

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({ email: '', password: '' });
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  // If already logged in, skip the login page rendering completely
  const userInfoStr = localStorage.getItem('adminInfo');
  if (userInfoStr) {
    try {
      const userInfo = JSON.parse(userInfoStr);
      if (userInfo && userInfo.token) {
        return <Navigate to="/admin/dashboard" replace />;
      }
    } catch (e) {
      // invalid JSON, ignore
    }
  }

  const validate = () => {
    let isValid = true;
    const newErrors = { email: '', password: '' };

    if (!email) {
      newErrors.email = 'Email is required';
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
      isValid = false;
    }

    if (!password) {
      newErrors.password = 'Password is required';
      isValid = false;
    } else if (password.length < 5) {
      newErrors.password = 'Password must be at least 5 characters long';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    
    setIsLoading(true);
    try {
      const response = await api.post('/auth/login', { email, password });
      localStorage.setItem('adminInfo', JSON.stringify(response.data));
      toast.success('Logged in successfully');
      navigate('/admin/dashboard', { replace: true });
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 font-sans relative overflow-hidden">
      {/* Decorative gradient orb */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-500/20 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-[100px]" />

      <div className="relative z-10 w-full max-w-md p-8 bg-gray-900/80 backdrop-blur-xl border border-gray-800 rounded-2xl shadow-2xl">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gray-800 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-gray-700 shadow-inner">
             <KeyRound className="text-teal-400" size={32} />
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">Mirasco Admin</h2>
          <p className="text-gray-400">Enter your credentials to access the dashboard</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300">Email Address</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className="text-gray-500 h-5 w-5" />
              </div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full pl-10 pr-4 py-3 bg-gray-950/50 border ${errors.email ? 'border-red-500' : 'border-gray-800'} rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all`}
                placeholder="admin@mirasco.com"
              />
            </div>
            {errors.email && <p className="text-red-500 text-xs mt-1 ml-1">{errors.email}</p>}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300">Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <KeyRound className="text-gray-500 h-5 w-5" />
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full pl-10 pr-4 py-3 bg-gray-950/50 border ${errors.password ? 'border-red-500' : 'border-gray-800'} rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all`}
                placeholder="••••••••"
              />
            </div>
            {errors.password && <p className="text-red-500 text-xs mt-1 ml-1">{errors.password}</p>}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 px-4 bg-gradient-to-r from-teal-500 to-blue-500 hover:from-teal-400 hover:to-blue-400 text-white font-semibold rounded-xl shadow-lg shadow-teal-500/20 transform transition-all active:scale-[0.98] flex items-center justify-center"
          >
            {isLoading ? <Loader2 className="animate-spin h-5 w-5" /> : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}
