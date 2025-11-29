import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
  // Check if the user is authenticated
  const { isAuthenticated } = useSelector((state) => state.auth);

  if (isAuthenticated) {
    // If logged in, show the child route (the page)
    return <Outlet />;
  } else {
    // If not logged in, redirect them to the /login page
    // 'replace' stops them from using the back button to go back to the protected page
    return <Navigate to="/login" replace />;
  }
};

export default ProtectedRoute;