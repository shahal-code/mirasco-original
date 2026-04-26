import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
  // Check if admin is authenticated
  const userInfoStr = localStorage.getItem('adminInfo');
  
  let isAuthenticated = false;
  
  if (userInfoStr) {
    try {
      const userInfo = JSON.parse(userInfoStr);
      if (userInfo && userInfo.token) {
        isAuthenticated = true;
      }
    } catch (e) {
      // Invalid JSON
      isAuthenticated = false;
    }
  }

  // If not authenticated, redirect to login page
  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  // If authenticated, render the child route (Outlet)
  return <Outlet />;
};

export default ProtectedRoute;
