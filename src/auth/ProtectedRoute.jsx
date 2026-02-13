import React from "react";
import { Navigate } from "react-router-dom";
import { getSession } from "./auth";

export default function ProtectedRoute({ children }) {
  const session = getSession();
  if (!session) return <Navigate to="/" replace />;
  return children;
}
