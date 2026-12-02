import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { RefreshCw } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute() {
  const { isAuthenticated, checkingAuth } = useAuth();

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-[#090909] text-white flex flex-col items-center justify-center gap-3">
        <RefreshCw className="animate-spin text-red-500" size={28} />
        <p className="text-xs text-neutral-400">Restoring your session...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
