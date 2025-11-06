import React, { useEffect, useState, useContext } from "react";
import AdminLayout from "../layouts/AdminLayout";
import { AuthContext } from "../contexts/AuthContext";
import { getAllUsers } from "../api/AdminUserApi";
import { getAllVehicles } from "../api/vehicle";
import { getAllBookings } from "../api/booking";
import { ResponsiveContainer, PieChart, Pie, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from "recharts";
import AddAdminModal from "../components/AddAdminModal";
import "./AdminDashboard.css";

const COLORS = {
  orange: "#f57c22",
  blue: "#4f5eff",
  green: "#4fd18b",
  red: "#e74c3c"
};

const DashboardGraphs = ({ stats }) => {
  const pieData = [
    { name: "Renters", value: stats.renters, color: COLORS.orange },
    { name: "Users", value: stats.users - stats.renters, color: COLORS.blue },
  ];
  const barData = [
    { name: "Booked", value: stats.booked, color: COLORS.red },
    { name: "Available", value: stats.available, color: COLORS.green },
  ];
  const bookBarData = [
    { name: "Pending", value: stats.bookingsPending, color: COLORS.orange },
    { name: "Confirmed", value: stats.bookingsConfirmed, color: COLORS.green },
    { name: "Cancelled", value: stats.bookingsCancelled, color: COLORS.red },
    { name: "Failed", value: stats.bookingsFailed, color: "#aaa" },
  ];
  const paymentPie = [
    { name: "Paid", value: stats.payments, color: COLORS.green },
    { name: "Unpaid", value: stats.bookings - stats.payments, color: COLORS.red },
  ];
  return (
    <div className="dash-graphs-root">
      <div className="dash-graphs-row">
        <div className="dash-graph-card">
          <div className="dash-graph-title">Users vs Renters</div>
          <ResponsiveContainer width="100%" height={170}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={60}
                label={({ name, percent }) => `${name} (${(percent*100).toFixed(0)}%)`}
                isAnimationActive={true}
              >
                {pieData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="dash-graph-card">
          <div className="dash-graph-title">Vehicles: Booked vs Available</div>
          <ResponsiveContainer width="100%" height={170}>
            <BarChart data={barData}>
              <XAxis dataKey="name" stroke="#888" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="value" isAnimationActive={true}>
                {barData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="dash-graph-card">
          <div className="dash-graph-title">Bookings by Status</div>
          <ResponsiveContainer width="100%" height={170}>
            <BarChart data={bookBarData}>
              <XAxis dataKey="name" stroke="#888" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="value" isAnimationActive={true}>
                {bookBarData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="dash-graph-card">
          <div className="dash-graph-title">Payments</div>
          <ResponsiveContainer width="100%" height={170}>
            <PieChart>
              <Pie
                data={paymentPie}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={60}
                label={({ name, percent }) => `${name} (${(percent*100).toFixed(0)}%)`}
                isAnimationActive={true}
              >
                {paymentPie.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);

  const [stats, setStats] = useState({
    users: 0,
    renters: 0,
    vehicles: 0,
    available: 0,
    booked: 0,
    bookings: 0,
    bookingsPending: 0,
    bookingsConfirmed: 0,
    bookingsCancelled: 0,
    bookingsFailed: 0,
    payments: 0,
  });
  const [loading, setLoading] = useState(true);
  const [showAddAdminModal, setShowAddAdminModal] = useState(false);

  useEffect(() => {
    setLoading(true);
    Promise.all([
      getAllUsers(user.token),
      getAllVehicles(),
      getAllBookings(user.token),
    ]).then(([userRes, vehicleRes, bookingRes]) => {
      const users = userRes.data || [];
      const renters = users.filter(u => u.role === "RENTER").length;
      const allVehicles = vehicleRes.data || [];
      const available = allVehicles.filter(v => v.available).length;
      const booked = allVehicles.length - available;
      const bookings = bookingRes.data || [];
      const bookingsPending = bookings.filter(b => b.status === "PENDING").length;
      const bookingsConfirmed = bookings.filter(b => b.status === "CONFIRMED").length;
      const bookingsCancelled = bookings.filter(b => b.status === "CANCELLED").length;
      const bookingsFailed = bookings.filter(b => b.status === "FAILED").length;
      const payments = bookings.filter(b => b.paymentDone).length;
      setStats({
        users: users.length,
        renters,
        vehicles: allVehicles.length,
        available,
        booked,
        bookings: bookings.length,
        bookingsPending,
        bookingsConfirmed,
        bookingsCancelled,
        bookingsFailed,
        payments,
      });
    }).finally(() => setLoading(false));
  }, [user.token]);

  return (
    <AdminLayout>
      <div className="admin-dashboard-content">
        <div className="admin-main-card">
          <div className="dashboard-header-row">
            <h2 className="dashboard-title">Admin Dashboard</h2>
            <button
              className="dashboard-add-admin-btn"
              onClick={() => setShowAddAdminModal(true)}
            >
              + Add Admin
            </button>
          </div>
          <div className="dashboard-root">
            {loading ? (
              <div className="dashboard-loading">Loading statistics...</div>
            ) : (
              <>
                <div className="dashboard-stats-row">
                  <div className="dashboard-stat-card orange">
                    <div className="dashboard-stat-label">Total Users</div>
                    <div className="dashboard-stat-value">{stats.users}</div>
                  </div>
                  <div className="dashboard-stat-card blue">
                    <div className="dashboard-stat-label">Total Renters</div>
                    <div className="dashboard-stat-value">{stats.renters}</div>
                  </div>
                  <div className="dashboard-stat-card green">
                    <div className="dashboard-stat-label">Available Vehicles</div>
                    <div className="dashboard-stat-value">{stats.available}</div>
                  </div>
                  <div className="dashboard-stat-card red">
                    <div className="dashboard-stat-label">Booked Vehicles</div>
                    <div className="dashboard-stat-value">{stats.booked}</div>
                  </div>
                  <div className="dashboard-stat-card orange">
                    <div className="dashboard-stat-label">Bookings</div>
                    <div className="dashboard-stat-value">{stats.bookings}</div>
                  </div>
                  <div className="dashboard-stat-card green">
                    <div className="dashboard-stat-label">Payments Done</div>
                    <div className="dashboard-stat-value">{stats.payments}</div>
                  </div>
                </div>
                <DashboardGraphs stats={stats} />
              </>
            )}
          </div>
          <AddAdminModal
            show={showAddAdminModal}
            onHide={() => setShowAddAdminModal(false)}
          />
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;