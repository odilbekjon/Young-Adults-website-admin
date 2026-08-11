import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { admin } = useAuth();
  const hasToken = !!localStorage.getItem("ya_admin_token");

  if (!admin && !hasToken) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
}
