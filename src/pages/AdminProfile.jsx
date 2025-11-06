import React, { useContext, useState } from "react";
import AdminLayout from "../layouts/AdminLayout";
import { AuthContext } from "../contexts/AuthContext";
import { updateAdminProfile } from "../api/AdminUserApi";
import "./AdminProfile.css";

const AdminProfile = () => {
  const { user, setUser } = useContext(AuthContext);
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    password: "",
  });
  const [editing, setEditing] = useState(false);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setMsg("");
    try {
      const dataToSend = { name: form.name, email: form.email };
      if (form.password) dataToSend.password = form.password;
      const res = await updateAdminProfile(dataToSend, user.token);
      setUser({ ...user, ...res.data });
      setEditing(false);
      setMsg("Profile updated.");
    } catch (e) {
      setMsg("Failed to update profile.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div className="admin-profile-root">
        <h2>Admin Profile</h2>
        <div className="admin-profile-card">
          {!editing ? (
            <>
              <div className="admin-profile-info-row">
                <span>Name:</span>
                <span>{user?.name}</span>
              </div>
              <div className="admin-profile-info-row">
                <span>Email:</span>
                <span>{user?.email}</span>
              </div>
              <div className="admin-profile-info-row">
                <span>Role:</span>
                <span>{user?.role}</span>
              </div>
              <button className="admin-profile-edit-btn" onClick={() => setEditing(true)}>Edit</button>
            </>
          ) : (
            <form onSubmit={handleSubmit} className="admin-profile-form">
              <div className="admin-profile-form-row">
                <label>Name:</label>
                <input name="name" value={form.name} onChange={handleChange} required />
              </div>
              <div className="admin-profile-form-row">
                <label>Email:</label>
                <input name="email" value={form.email} onChange={handleChange} required type="email" />
              </div>
              <div className="admin-profile-form-row">
                <label>Password (leave blank to keep same):</label>
                <input name="password" value={form.password} onChange={handleChange} type="password" />
              </div>
              <div className="admin-profile-btn-row">
                <button type="submit" disabled={loading}>
                  {loading ? "Saving..." : "Save"}
                </button>
                <button type="button" onClick={() => setEditing(false)} disabled={loading}>
                  Cancel
                </button>
              </div>
            </form>
          )}
          {msg && <div className="admin-profile-msg">{msg}</div>}
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminProfile;