import React from "react";
import { Link } from "react-router-dom";
import "./Unauthorized.css";

const Unauthorized = () => (
  <div className="unauth-root">
    <div className="unauth-card">
      <div className="unauth-icon">🚫</div>
      <h2>You are not authorized</h2>
      <p>
        Sorry, you do not have permission to access this page.<br />
        Please log in with the appropriate account or sign up if you don't have one.
      </p>
      <div className="unauth-actions">
        <Link to="/login" className="unauth-btn">
          Log In
        </Link>
        <Link to="/register" className="unauth-btn unauth-btn-alt">
          Sign Up
        </Link>
      </div>
    </div>
  </div>
);

export default Unauthorized;