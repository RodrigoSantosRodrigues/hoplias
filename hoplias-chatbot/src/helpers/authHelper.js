/* eslint-disable import/no-cycle  */
import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { getCurrentToken } from './Utils';
import { isAuthGuardActive } from '../constants/defaultValues';

const ProtectedRoute = ({ children, roles }) => {
  const location = useLocation();
  const currentUser = getCurrentToken();

  if (!isAuthGuardActive || currentUser) {
    return children;
  }

  return <Navigate to="/user/login" state={{ from: location }} replace />;
};
const UserRole = {
  Admin: 'Admin',
  Editor: 'Editor',
};

export { ProtectedRoute, UserRole };
