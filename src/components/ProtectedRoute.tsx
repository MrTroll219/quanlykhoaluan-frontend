import { Navigate } from 'react-router-dom';
import React from 'react';

const ProtectedRoute = ({ children, role }: { children: React.ReactNode, role: string }) => {
  const currentUserRole = "admin"; // Giả lập role hiện tại

  if (currentUserRole !== role) {
    return <Navigate to="/" replace />; // Nếu không đúng quyền, đá về trang chủ
  }

  return children;
};

export default ProtectedRoute;