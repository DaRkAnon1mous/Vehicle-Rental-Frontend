import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../api/user";
import { AuthContext } from "../contexts/AuthContext";
import "./LoginPage.css";

import loginImage from "../assets/login_car_image.jpeg";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await loginUser({ email, password });
      const { token, userId, role } = res.data;
      login({ token, userId, role, email });
      if (role === "ADMIN") navigate("/admin/dashboard");
      else if (role === "RENTER") navigate("/renter/dashboard");
      else navigate("/home");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Login failed. Please check your credentials."
      );
    }
  };

  // Correct way: redirect user to Spring Security Google OAuth2 URL
  const handleGoogleLogin = () => {
    const redirectUri = `${window.location.origin}/oauth-success`;
    window.location.href = `http://localhost:8080/oauth2/authorization/google?redirect_uri=${redirectUri}`;
  };

  return (
    <div className="login-outer">
      <div className="login-card">
        <div className="login-img-side">
          <img src={loginImage} alt="Login visual" className="login-img" />
        </div>
        <div className="login-right">
          <div className="login-form-title">LOGIN</div>
          <form className="login-form" onSubmit={handleSubmit}>
            <div className="login-input-group">
              <input
                type="email"
                className="form-control login-input"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="login-input-group">
              <input
                type="password"
                className="form-control login-input"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            {error && <div className="login-error">{error}</div>}
            <button type="submit" className="btn login-blue-btn">
              LOGIN
            </button>
          </form>

          {/* Google OAuth2 Login Button */}
          <div className="google-login-wrapper" style={{ marginTop: "20px" }}>
            <button
              onClick={handleGoogleLogin}
              className="btn login-google-btn"
              style={{
                backgroundColor: "#4285F4",
                color: "#fff",
                padding: "10px 20px",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
                marginTop: "10px"
              }}
            >
              Sign in with Google
            </button>
          </div>

          <div className="login-signup-link">
            Don't have an account?{" "}
            <Link to="/register" className="login-link">
              Sign up
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
