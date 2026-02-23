import { Navigate } from "react-router-dom";
import { useAuth } from "./authContext";
import { ReactNode } from "react";
import { Role } from "./types";

interface ProtectedRouteProps {
  children: ReactNode;
  allowedRoles: Role[];
}

export const ProtectedRoute = ({
  children,
  allowedRoles,
}: ProtectedRouteProps) => {
  const { user } = useAuth();

  // If not logged in
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // If role not allowed
  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/login" replace />;
  }

  // If everything is correct
  return <>{children}</>;
};
