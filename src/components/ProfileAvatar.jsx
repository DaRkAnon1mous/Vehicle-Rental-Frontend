import React from "react";
import "./ProfileAvatar.css";

const getInitials = (name) => {
  if (!name) return "U";
  const parts = name.trim().split(" ");
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
};

const ProfileAvatar = ({ name, large, showPlus }) => (
  <div className={`profile-pic-circle${large ? " profile-pic-large" : ""}`}>
    <span>{getInitials(name)}</span>
    {showPlus && (
      <div className="profile-plus-btn">+</div>
    )}
  </div>
);

export default ProfileAvatar;