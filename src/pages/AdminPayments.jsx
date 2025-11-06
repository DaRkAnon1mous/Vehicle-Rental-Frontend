import React, { useContext, useEffect, useState } from "react";
import AdminLayout from "../layouts/AdminLayout";
import { AuthContext } from "../contexts/AuthContext";
import { getAllBookings } from "../api/booking";
import "./AdminPayments.css";

const PAGE_SIZE = 8;

const AdminPayments = () => {
  const { user } = useContext(AuthContext);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    setLoading(true);
    getAllBookings(user.token)
      .then(res => {
        // For now, treat all bookings with paymentDone as "payments"
        const list = (res.data || []).filter(b => b.paymentDone);
        setPayments(list);
      })
      .catch(e => setMsg("Failed to load payments"))
      .finally(() => setLoading(false));
  }, [user.token]);

  const pageCount = Math.ceil(payments.length / PAGE_SIZE);
  const paged = payments.slice((page-1)*PAGE_SIZE, page*PAGE_SIZE);

  return (
    <AdminLayout>
      <div className="admin-payments-content">
        <div className="admin-main-card">
          <div className="admin-payments-header">
            <h2>Payments</h2>
          </div>
          {msg && <div className="admin-payments-msg">{msg}</div>}
          <div className="admin-payments-table-wrap">
            <table className="admin-payments-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Booking ID</th>
                  <th>User ID</th>
                  <th>Vehicle ID</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan={7} style={{ textAlign: "center" }}>Loading...</td></tr>
                ) : paged.length === 0 ? (
                  <tr><td colSpan={7} style={{ textAlign: "center" }}>No payments found.</td></tr>
                ) : paged.map((p, idx) => (
                  <tr key={p.id}>
                    <td>{(page-1)*PAGE_SIZE + idx + 1}</td>
                    <td>{p.id}</td>
                    <td>{p.userId}</td>
                    <td>{p.vehicleId}</td>
                    <td>₹{p.amount}</td>
                    <td>
                      <span style={{
                        color: p.paymentDone ? "#4fd18b" : "#e74c3c",
                        fontWeight: 600
                      }}>
                        {p.paymentDone ? "Paid" : "Unpaid"}
                      </span>
                    </td>
                    <td>{p.bookingDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {pageCount > 1 && (
              <div className="admin-payments-pagination">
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

export default AdminPayments;