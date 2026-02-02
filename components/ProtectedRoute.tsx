import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Permission } from '../types';

interface ProtectedRouteProps {
  requiredPermission?: Permission;
  redirectTo?: string;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ 
  requiredPermission, 
  redirectTo = '/login' 
}) => {
  const { isAuthenticated, hasPermission } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to={redirectTo} replace />;
  }

  if (requiredPermission && !hasPermission(requiredPermission)) {
    // User is authenticated but doesn't have the required permission
    // Redirect to a safe default page like Dashboard or Home
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
};