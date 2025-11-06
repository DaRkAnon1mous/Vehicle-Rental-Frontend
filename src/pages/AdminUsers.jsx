import React, { useContext, useEffect, useState } from "react";
import AdminLayout from "../layouts/AdminLayout";
import { AuthContext } from "../contexts/AuthContext";
import { getAllUsers, deleteUserById } from "../api/AdminUserApi";
import "./AdminUsers.css";

const FILTERS = [
  { label: "All", value: "all" },
  { label: "Users", value: "USER" },
  { label: "Renters", value: "RENTER" }
];
const PAGE_SIZE = 8;

const AdminUsers = () => {
  const { user } = useContext(AuthContext);
  const [filter, setFilter] = useState("all");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    setLoading(true);
    getAllUsers(user.token)
      .then(res => {
        setUsers(res.data || []);
      })
      .catch(e => setMsg("Failed to load users"))
      .finally(() => setLoading(false));
  }, [user.token]);

  const filtered = users.filter(u =>
    filter === "all" ? true : u.role === filter
  );
  const pageCount = Math.ceil(filtered.length / PAGE_SIZE);
  const paged = filtered.slice((page-1)*PAGE_SIZE, page*PAGE_SIZE);

  const handleDelete = async (idx, userId, userName) => {
    if (!window.confirm(`Delete user "${userName}"?`)) return;
    try {
      await deleteUserById(userId, user.token);
      setMsg("User deleted.");
      // Remove from UI
      const newUsers = [...users];
      newUsers.splice(users.findIndex(u => u.id === userId), 1);
      setUsers(newUsers);
    } catch (e) {
      setMsg("Delete failed: " + (e.response?.data || e.message));
    }
  };

  return (
    <AdminLayout>
      <div className="admin-users-content">
        <div className="admin-main-card">
          <div className="admin-users-header">
            <h2>Users</h2>
            <div className="admin-users-tabs">
              {FILTERS.map(tab => (
                <button
                  key={tab.value}
                  className={filter === tab.value ? "active" : ""}
                  onClick={() => { setFilter(tab.value); setPage(1); }}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
          {msg && <div className="admin-users-msg">{msg}</div>}
          <div className="admin-users-table-wrap">
            <table className="admin-users-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={5} style={{ textAlign: "center" }}>Loading...</td>
                  </tr>
                ) : paged.length === 0 ? (
                  <tr>
                    <td colSpan={5} style={{ textAlign: "center" }}>No users found.</td>
                  </tr>
                ) : paged.map((u, idx) => (
                  <tr key={u.id || u.email}>
                    <td>{(page-1)*PAGE_SIZE + idx + 1}</td>
                    <td>{u.name}</td>
                    <td>{u.email}</td>
                    <td>{u.role || "-"}</td>
                    <td>
                      <button
                        className="admin-users-del-btn"
                        onClick={() => handleDelete(idx, u.id, u.name)}
                      >Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {pageCount > 1 && (
              <div className="admin-users-pagination">
                {Array.from({length: pageCount}, (_,i) => i+1).map(p =>
                  <button
                    key={p}
                    className={p === page ? "active" : ""}
                    onClick={() => setPage(p)}
                  >{p}</button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminUsers;