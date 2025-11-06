import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./AdminSideNav.css";

// Adjust sidebar links as needed
const navLinks = [
  { label: "Dashboard", to: "/admin/dashboard", icon: "🏠" },
  { label: "Users", to: "/admin/users", icon: "👤" },
  { label: "Vehicles", to: "/admin/vehicles", icon: "🚗" },
  { label: "Bookings", to: "/admin/bookings", icon: "📄" },
  { label: "Payments", to: "/admin/payments", icon: "💳" },
  { label: "Profile", to: "/admin/profile", icon: "⚙️" },
  { label: "Logout", to: "/login", icon: "🚪" },
];

const AdminSideNav = ({ adminName }) => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <nav className="admin-sidenav">
      <div className="admin-sidenav-logo">VeRent</div>
      <div className="admin-sidenav-adminname">{adminName}</div>
      <ul className="admin-sidenav-list">
        {navLinks.map(link => (
          <li
            key={link.label}
            className={location.pathname === link.to ? "active" : ""}
            onClick={() => navigate(link.to)}
          >
            <span className="admin-sidenav-icon">{link.icon}</span>
            {link.label}
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default AdminSideNav;