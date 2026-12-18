import React from "react";
import { Navigate } from "react-router-dom";

export function RoleRoute({ user, role, children }) {
  return user?.role === role ? children : <Navigate to="/login" replace />;
}
