import React, { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { isAdminAuthenticated } from '../utils/admin';

interface AdminProtectedProps {
  children: React.ReactNode;
}

export const AdminProtected: React.FC<AdminProtectedProps> = ({ children }) => {
  const authenticated = isAdminAuthenticated();

  if (!authenticated) {
    return <Navigate to="/hide/admin/login" replace />;
  }

  return <>{children}</>;
};

