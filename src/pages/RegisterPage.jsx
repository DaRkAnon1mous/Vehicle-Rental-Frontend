import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../api/user";
import "./RegisterPage.css";
import registerImage from "../assets/register_page.jpeg";

/* --- Notification Bar --- */
function NotificationBar({ message, type, show, onClose }) {
  React.useEffect(() => {
    if (show) {
      const timer = setTimeout(onClose, 3000);
      return () => clearTimeout(timer);
    }
  }, [show, onClose]);

  if (!show || !message) return null;
  return (
    <div className={`notification-bar ${type}`}>
      <span>{message}</span>
      <button className="notification-close" onClick={onClose}>×</button>
    </div>
  );
}

/* --- Password Validation --- */
function validatePassword(password) {
  if (password.length < 6) return "Password must be at least 6 characters.";
  if (!/[A-Z]/.test(password)) return "Password must contain an uppercase letter.";
  if (!/[0-9]/.test(password)) return "Password must contain a number.";
  if (!/[!@#$%^&*(),.?\":{}|<>]/.test(password)) return "Password must contain a special character.";
  return "";
}

const RegisterPage = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    isLender: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [notification, setNotification] = useState({ show: false, message: "", type: "info" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Only validate password on submit
    const passwordError = validatePassword(form.password);
    if (passwordError) {
      setNotification({ show: true, message: passwordError, type: "error" });
      return;
    }

    try {
      await registerUser(form);
      setNotification({
        show: true,
        message: "User registered successfully! Please login.",
        type: "success"
      });
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      if (err.response?.status === 409) {
        setNotification({
          show: true,
          message: "This email is already registered. Please login instead.",
          type: "error"
        });
      } else {
        setNotification({
          show: true,
          message: err.response?.data?.message || "Registration failed. Please check your details.",
          type: "error"
        });
      }
    }
  };

  return (
    <div className="register-outer">
      <NotificationBar
        message={notification.message}
        type={notification.type}
        show={notification.show}
        onClose={() => setNotification({ ...notification, show: false })}
      />
      <div className="register-card">
        <div className="register-left">
          <div className="register-form-title">SIGN UP</div>
          <form className="register-form" onSubmit={handleSubmit} autoComplete="off">
            <div className="register-input-group">
              <input
                type="text"
                className="form-control register-input"
                placeholder="Your name"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                autoComplete="off"
              />
            </div>
            <div className="register-input-group">
              <input
                type="email"
                className="form-control register-input"
                placeholder="Your email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                autoComplete="off"
              />
            </div>
            <div className="register-input-group" style={{ position: "relative" }}>
              <input
                type={showPassword ? "text" : "password"}
                className="form-control register-input"
                placeholder="Password"
                name="password"
                value={form.password}
                onChange={handleChange}
                required
                autoComplete="off"
              />
              <button
                type="button"
                className="password-toggle-btn"
                style={{
                  position: "absolute",
                  right: 12,
                  top: 8,
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "1.2rem"
                }}
                tabIndex={-1}
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((v) => !v)}
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>
            <div style={{height:"1.3rem"}} />
            <div className="register-checkbox-group">
              <label>
                <input
                  type="checkbox"
                  name="isLender"
                  checked={form.isLender}
                  onChange={handleChange}
                />
                Register as vehicle lender (Renter)
              </label>
            </div>
            <button
              type="submit"
              className="btn register-blue-btn"
            >
              SIGN UP
            </button>
          </form>
          <div className="register-signin-link">
            Already have an account?{" "}
            <Link to="/login" className="register-link">
              Sign in
            </Link>
          </div>
        </div>
        <div className="register-img-side">
          <img src={registerImage} alt="Register visual" className="register-img" />
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;