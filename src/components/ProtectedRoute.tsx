import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
  const userInfoStr = localStorage.getItem('adminInfo');
  let isAuthenticated = false;
  if (userInfoStr) {
    try {
      const userInfo = JSON.parse(userInfoStr);
      if (userInfo && userInfo.token) isAuthenticated = true;
    } catch (e) {
      isAuthenticated = false;
    }
  }
  if (!isAuthenticated) return <Navigate to="/admin/login" replace />;
  return <Outlet />;
};

export default ProtectedRoute;
