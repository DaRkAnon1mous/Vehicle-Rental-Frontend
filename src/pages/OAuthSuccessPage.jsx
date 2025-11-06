import React, { useEffect, useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";

const OAuthSuccessPage = () => {
  const { login } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const token = queryParams.get("token");
    const role = queryParams.get("role");
    const userId = queryParams.get("userId");
  
    if (token && role && userId) {
      login({ token, role, userId });
  
      // Ensure React catches context update THEN navigate
      setTimeout(() => {
        if (role === "ADMIN") navigate("/admin/dashboard");
        else if (role === "RENTER") navigate("/renter/dashboard");
        else navigate("/home");
      }, 0); // Delay allows context to update first
    } else {
      navigate("/login");
    }
  }, [location, login, navigate]);

  return <div>Logging you in via Google...</div>;
};

export default OAuthSuccessPage;
