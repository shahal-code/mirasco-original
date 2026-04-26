import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

export const useAdminAuth = () => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const checkAuth = () => {
      const userInfoStr = localStorage.getItem('adminInfo');
      if (userInfoStr) {
        try {
          const userInfo = JSON.parse(userInfoStr);
          if (userInfo && userInfo.token) {
            setIsAdmin(true);
          } else {
            setIsAdmin(false);
          }
        } catch (e) {
          setIsAdmin(false);
          localStorage.removeItem('adminInfo');
        }
      } else {
        setIsAdmin(false);
      }
      setLoading(false);
    };

    checkAuth();

    // Listen for the custom unauthorized event from the axios interceptor
    const handleUnauthorized = () => {
      setIsAdmin(false);
      toast.error('Session expired. Please log in again.');
      router.push('/admin/login');
    };

    window.addEventListener('auth-unauthorized', handleUnauthorized);

    return () => {
      window.removeEventListener('auth-unauthorized', handleUnauthorized);
    };
  }, [router]);

  const logout = () => {
    localStorage.removeItem('adminInfo');
    setIsAdmin(false);
    router.push('/admin/login');
    toast.success('Logged out successfully');
  };

  return { isAdmin, loading, logout };
};
