import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { getProfile, updateUser } from "../api/user";
import SideNav from "../components/SideNav";
import ProfileAvatar from "../components/ProfileAvatar";
import "./RenterProfilePage.css";

const UpdateProfileForm = ({ profile, onUpdate, loading, onCancel }) => {
  const [name, setName] = useState(profile.name || "");
  const [password, setPassword] = useState("");
  return (
    <form className="profile-edit-form" onSubmit={e => { e.preventDefault(); onUpdate({ name, password }); }}>
      <div className="profile-edit-field">
        <label>Name</label>
        <input value={name} onChange={e => setName(e.target.value)} required />
      </div>
      <div className="profile-edit-field">
        <label>Email</label>
        <input value={profile.email} disabled />
      </div>
      <div className="profile-edit-field">
        <label>New Password</label>
        <input
          type="password"
          placeholder="Leave blank to keep unchanged"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
      </div>
      <div className="profile-edit-actions">
        <button type="submit" disabled={loading}>{loading ? "Updating..." : "Update"}</button>
        <button type="button" className="cancel-btn" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
};

const RenterProfile = () => {
  const { user, setUser, logout } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);

  const sideNavLinks = [
    { label: "Profile", to: "/renter/profile" },
    { label: "Dashboard", to: "/renter/dashboard" },
    { label: "Contact", to: "/contact" }
  ];

  useEffect(() => {
    if (!user || !user.token || !user.email) {
      setLoading(false);
      setProfile(null);
      setError("You are not logged in.");
      return;
    }
    const fetchProfile = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await getProfile(user.email, user.token);
        setProfile(res.data);
        // Keep user context in sync:
        setUser({
          ...user,
          name: res.data.name,
          email: res.data.email,
        });
      } catch (err) {
        setError("Failed to load profile. Please try again. " + (err.message || ""));
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
    // eslint-disable-next-line
  }, [user?.email]);

  const handleUpdate = async (data) => {
    setUpdateLoading(true);
    setError("");
    try {
      await updateUser(
        user.userId,
        {
          name: data.name,
          email: profile.email,
          password: data.password || profile.password || "",
        },
        user.token
      );
      setEditing(false);
      const res = await getProfile(user.email, user.token);
      setProfile(res.data);
      // Update AuthContext for global sync
      setUser({
        ...user,
        name: res.data.name,
        email: res.data.email,
      });
    } catch (err) {
      setError("Failed to update profile. Please try again. " + (err.message || ""));
    } finally {
      setUpdateLoading(false);
    }
  };

  return (
    <div className="dashboard-layout">
      <SideNav
        userName={profile ? profile.name : user?.name || "User"}
        links={sideNavLinks}
        onLogout={logout}
      />
      <div className="profile-split-bg">
        <div className="profile-center-content">
          <div className="profile-card-modern">
            <div className="profile-avatar-row-modern">
              <ProfileAvatar name={profile?.name} large showPlus={true} />
            </div>
            {loading && <div className="profile-loading">Loading...</div>}
            {error && <div className="profile-error">{error}</div>}
            {!loading && !error && profile && !editing && (
              <>
                <div className="profile-main-name-modern">{profile.name}</div>
                <div className="profile-main-email-modern">{profile.email}</div>
                <button className="profile-update-btn-modern" onClick={() => setEditing(true)}>
                  Update Details
                </button>
              </>
            )}
            {editing && profile && (
              <UpdateProfileForm
                profile={profile}
                onUpdate={handleUpdate}
                loading={updateLoading}
                onCancel={() => setEditing(false)}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RenterProfile;