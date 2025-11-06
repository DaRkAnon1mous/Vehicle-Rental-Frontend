import React, { useState, useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { addAdmin } from "../api/AdminUserApi";
import "./AddAdminModal.css";

const AddAdminModal = ({ show, onHide }) => {
  const { user } = useContext(AuthContext);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  if (!show) return null;

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setMsg("");
    try {
      await addAdmin(form, user.token);
      setMsg("Admin created successfully! Redirecting to login...");
      setTimeout(() => window.location.assign("/login"), 1200);
    } catch (err) {
      setMsg("Failed: " + (err.response?.data || err.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-admin-modal-backdrop">
      <div className="add-admin-modal-content">
        <h3>Add Admin</h3>
        <form onSubmit={handleSubmit}>
          <input name="name" value={form.name} onChange={handleChange} placeholder="Name" required />
          <input name="email" value={form.email} onChange={handleChange} placeholder="Email" type="email" required />
          <input name="password" value={form.password} onChange={handleChange} placeholder="Password" type="password" required />
          <button type="submit" disabled={loading}>{loading ? "Adding..." : "Add"}</button>
          <button type="button" onClick={onHide} className="cancel-btn">Cancel</button>
        </form>
        {msg && <div className="add-admin-msg">{msg}</div>}
      </div>
    </div>
  );
};

export default AddAdminModal;