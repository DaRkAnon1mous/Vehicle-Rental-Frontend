import React, { useContext, useEffect, useState } from "react";
import AdminLayout from "../layouts/AdminLayout";
import { AuthContext } from "../contexts/AuthContext";
import { getAllBookings, cancelBooking, confirmPayment } from "../api/booking";
import "./AdminBookings.css";

const FILTERS = [
  { label: "Pending", value: "PENDING" },
  { label: "Confirmed", value: "CONFIRMED" },
  { label: "Cancelled", value: "CANCELLED" },
  { label: "Failed", value: "FAILED" },
];
const DATE_FILTERS = [
  { label: "Today", value: "today" },
  { label: "Yesterday", value: "yesterday" },
  { label: "This Month", value: "month" },
];
const PAGE_SIZE = 8;

const AdminBookings = () => {
  const { user } = useContext(AuthContext);
  const [filter, setFilter] = useState("PENDING");
  const [dateFilter, setDateFilter] = useState("today");
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");
  const [page, setPage] = useState(1);
  const [viewImg, setViewImg] = useState({ url: null, label: "" });

  useEffect(() => {
    fetchBookings();
    // eslint-disable-next-line
  }, [user.token]);

  const fetchBookings = () => {
    setLoading(true);
    getAllBookings(user.token)
      .then(res => setBookings(res.data || []))
      .catch(e => setMsg("Failed to load bookings"))
      .finally(() => setLoading(false));
  };

  // Date filter logic (simple, on startDate)
  const today = new Date();
  const isSameDay = (d, t) => d.getFullYear() === t.getFullYear() && d.getMonth() === t.getMonth() && d.getDate() === t.getDate();

  const filtered = bookings.filter(b => {
    if (filter && b.status !== filter) return false;
    if (dateFilter === "today") {
      return isSameDay(new Date(b.startDate), today);
    } else if (dateFilter === "yesterday") {
      const yest = new Date(today); yest.setDate(today.getDate() - 1);
      return isSameDay(new Date(b.startDate), yest);
    } else if (dateFilter === "month") {
      return new Date(b.startDate).getMonth() === today.getMonth();
    }
    return true;
  });

  const pageCount = Math.ceil(filtered.length / PAGE_SIZE);
  const paged = filtered.slice((page-1)*PAGE_SIZE, page*PAGE_SIZE);

  // Admin can cancel booking
  const handleCancel = async (bookingId) => {
    if (!window.confirm("Cancel this booking?")) return;
    setMsg("");
    try {
      await cancelBooking(bookingId, user.token);
      fetchBookings();
      setMsg("Booking cancelled.");
    } catch (e) {
      setMsg("Failed to cancel booking.");
    }
  };

  // Admin can confirm payment
  const handleConfirmPayment = async (bookingId) => {
    if (!window.confirm("Mark payment as confirmed for this booking?")) return;
    setMsg("");
    try {
      await confirmPayment(bookingId, user.token);
      fetchBookings();
      setMsg("Payment confirmed.");
    } catch (e) {
      setMsg("Failed to confirm payment.");
    }
  };

  return (
    <AdminLayout>
      <div className="admin-bookings-content">
        <div className="admin-main-card">
          <div className="admin-bookings-header">
            <h2>Bookings</h2>
            <div className="admin-bookings-tabs">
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
            <select
              className="admin-bookings-datefilter"
              value={dateFilter}
              onChange={e => { setDateFilter(e.target.value); setPage(1); }}
            >
              {DATE_FILTERS.map(f => (
                <option key={f.value} value={f.value}>{f.label}</option>
              ))}
            </select>
          </div>
          {msg && <div className="admin-bookings-msg">{msg}</div>}
          <div className="admin-bookings-table-wrap">
            <table className="admin-bookings-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>User ID</th>
                  <th>Vehicle ID</th>
                  <th>Govt ID</th>
                  <th>Driving License</th>
                  <th>Booking Dates</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Payment</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan={10} style={{ textAlign: "center" }}>Loading...</td></tr>
                ) : paged.length === 0 ? (
                  <tr><td colSpan={10} style={{ textAlign: "center" }}>No bookings found.</td></tr>
                ) : paged.map((b, idx) => (
                  <tr key={b.id}>
                    <td>{(page-1)*PAGE_SIZE + idx + 1}</td>
                    <td>{b.userId}</td>
                    <td>{b.vehicleId}</td>
                    <td>
                      {b.govtIdImage
                        ? <button className="admin-bookings-view-btn" onClick={() => setViewImg({ url: `http://localhost:8080${b.govtIdImage}`, label: "Govt ID" })}>View</button>
                        : "-"}
                    </td>
                    <td>
                      {b.drivingLicenseImage
                        ? <button className="admin-bookings-view-btn" onClick={() => setViewImg({ url: `http://localhost:8080${b.drivingLicenseImage}`, label: "Driving License" })}>View</button>
                        : "-"}
                    </td>
                    <td>{b.startDate} to {b.endDate}</td>
                    <td>₹{b.amount}</td>
                    <td>
                      <span className={`admin-bookings-status ${b.status.toLowerCase()}`}>{b.status}</span>
                    </td>
                    <td>
                      {b.paymentDone
                        ? <span style={{color: "#4fd18b", fontWeight: 600}}>Paid</span>
                        : <span style={{color: "#e74c3c", fontWeight: 600}}>Unpaid</span>
                      }
                    </td>
                    <td>
                      <button className="admin-bookings-cancel-btn" onClick={() => handleCancel(b.id)}>
                        Cancel
                      </button>
                      {!b.paymentDone && (
                        <button className="admin-bookings-confirm-btn" onClick={() => handleConfirmPayment(b.id)}>
                          Confirm Payment
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {pageCount > 1 && (
              <div className="admin-bookings-pagination">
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
          {viewImg.url && (
            <div className="admin-bookings-img-modal-backdrop" onClick={() => setViewImg({ url: null, label: "" })}>
              <div className="admin-bookings-img-modal" onClick={e => e.stopPropagation()}>
                <div className="admin-bookings-img-modal-head">
                  <span>{viewImg.label}</span>
                  <button className="admin-bookings-img-modal-close" onClick={() => setViewImg({ url: null, label: "" })}>×</button>
                </div>
                <img src={viewImg.url} alt={viewImg.label} />
              </div>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminBookings;