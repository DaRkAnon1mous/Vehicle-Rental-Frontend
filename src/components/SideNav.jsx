import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import ProfileAvatar from "./ProfileAvatar";
import "./SideNav.css";

const SideNav = ({ userName, links, onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();

  // Logout handler: first logout, then navigate to login
  const handleLogout = () => {
    onLogout();
    navigate("/login");
  };

  return (
    <nav className="side-nav">
      <div className="side-nav-profile">
        <ProfileAvatar name={userName} showPlus={false} />
        <div className="profile-name">{userName}</div>
      </div>
      <ul>
        {links.map((link) => (
          <li
            key={link.label}
            className={location.pathname === link.to ? "active" : ""}
            onClick={() => navigate(link.to)}
          >
            {link.label}
          </li>
        ))}
        <li className="side-nav-logout" onClick={handleLogout}>
          Logout
        </li>
      </ul>
    </nav>
  );
};

export default SideNav;