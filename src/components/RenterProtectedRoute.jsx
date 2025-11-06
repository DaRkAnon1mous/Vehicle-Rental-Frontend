import React, { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import Unauthorized from "../pages/Unauthorized";

const RenterProtectedRoute = ({ children }) => {
  const { user } = useContext(AuthContext);
  if (!user || user.role !== "RENTER") {
    return <Unauthorized />;
  }
  return children;
};

export default RenterProtectedRoute;