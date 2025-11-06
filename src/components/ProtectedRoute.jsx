import React, { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import Unauthorized from "../pages/Unauthorized";

/**
 * A generic protected route for any logged-in user.
 * If a `role` prop is provided, only allows users with that role.
 * Usage:
 *   <ProtectedRoute>...</ProtectedRoute>                    // any logged in user
 *   <ProtectedRoute role="ADMIN">...</ProtectedRoute>        // only admin
 */
const ProtectedRoute = ({ children, role }) => {
  const { user } = useContext(AuthContext);
  if (!user) {
    return <Unauthorized />;
  }
  if (role && user.role !== role) {
    return <Unauthorized />;
  }
  return children;
};

export default ProtectedRoute;