import React from "react";
import { NavLink } from "react-router-dom";
import "./AdminLayout.css";

const navItems = [
  { label: "Dashboard", to: "/admin/dashboard", icon: "🏠" },
  { label: "Users", to: "/admin/users", icon: "👤" },
  { label: "Vehicles", to: "/admin/vehicles", icon: "🚗" },
  { label: "Bookings", to: "/admin/bookings", icon: "📄" },
  { label: "Payments", to: "/admin/payments", icon: "💳" },
  { label: "Profile", to: "/admin/profile", icon: "⚙️" },
  { label: "Logout", to: "/logout", icon: "📙" },
];

const AdminLayout = ({ children }) => (
  <div className="admin-layout-root">
    <aside className="admin-sidebar">
      <div className="admin-sidebar-logo">
        {/* You can put an <img> here if you want a logo */}
        <span style={{ fontWeight: "bold", color: "#f57c22", fontSize: "2.1rem", letterSpacing: 2 }}>VeRent</span>
      </div>
      <div className="admin-sidebar-header">Admin</div>
      <nav className="admin-sidebar-nav">
        {navItems.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => isActive ? "admin-sidebar-link active" : "admin-sidebar-link"}
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
      <footer className="admin-sidebar-footer">
        &copy; {new Date().getFullYear()} VeRent Admin
      </footer>
    </aside>
    {children}
  </div>
);

export default AdminLayout;