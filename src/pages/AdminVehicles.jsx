import React, { useContext, useEffect, useState } from "react";
import AdminLayout from "../layouts/AdminLayout";
import { AuthContext } from "../contexts/AuthContext";
import { getAllVehicles, addVehicle, updateVehicleWithImage, deleteVehicle } from "../api/vehicle";
import { getAllBookings } from "../api/booking";
import AddVehicleModal from "../components/AddVehicleModal";
import EditVehicleModal from "../components/EditVehicleModal";
import "./AdminVehicles.css";

const FILTERS = [
  { label: "All Vehicles", value: "all" },
  { label: "Booked Vehicles", value: "booked" },
  { label: "Cancelled Vehicles", value: "cancelled" },
];

const PAGE_SIZE = 8;

const AdminVehicles = () => {
  const { user } = useContext(AuthContext);
  const [filter, setFilter] = useState("all");
  const [vehicles, setVehicles] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editVehicle, setEditVehicle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");
  const [page, setPage] = useState(1);

  // Fetch vehicles & bookings for admin
  useEffect(() => {
    setLoading(true);
    Promise.all([
      getAllVehicles(),
      getAllBookings(user.token)
    ]).then(([vehRes, bookRes]) => {
      setVehicles(vehRes.data || []);
      setBookings(bookRes.data || []);
    }).catch(e => setMsg("Failed to load data"))
      .finally(() => setLoading(false));
  }, [user.token]);

  // Filtering logic
  const filtered = (() => {
    if (filter === "booked" || filter === "cancelled") {
      const matchStatus = filter === "booked" ? "CONFIRMED" : "CANCELLED";
      return bookings
        .filter(b => b.status === matchStatus)
        .map(b => {
          const vehicle = vehicles.find(v => v.id === b.vehicleId);
          const bookUser = b.user || b.renter || { name: "N/A", email: "N/A" };
          return { booking: b, vehicle, user: bookUser };
        }).filter(row => row.vehicle);
    } else {
      return vehicles.map(v => ({ vehicle: v }));
    }
  })();

  const pageCount = Math.ceil(filtered.length / PAGE_SIZE);
  const paged = filtered.slice((page-1)*PAGE_SIZE, page*PAGE_SIZE);

  // Add vehicle
  const handleAddVehicle = async (data) => {
    setMsg("");
    try {
      await addVehicle(data, user.token);
      setShowAddModal(false);
      setLoading(true);
      const vehRes = await getAllVehicles();
      setVehicles(vehRes.data || []);
    } catch (err) {
      setMsg("Failed to add vehicle.");
    } finally {
      setLoading(false);
    }
  };

  // Edit vehicle
  const handleEditVehicle = async (id, data) => {
    setMsg("");
    try {
      await updateVehicleWithImage(id, data, user.token);
      setEditVehicle(null);
      setLoading(true);
      const vehRes = await getAllVehicles();
      setVehicles(vehRes.data || []);
    } catch (err) {
      setMsg("Failed to update vehicle.");
    } finally {
      setLoading(false);
    }
  };

  // Delete vehicle
  const handleDeleteVehicle = async (id, model) => {
    if (!window.confirm(`Delete vehicle "${model}"?`)) return;
    setMsg("");
    try {
      await deleteVehicle(id, user.token);
      setLoading(true);
      const vehRes = await getAllVehicles();
      setVehicles(vehRes.data || []);
      setMsg("Vehicle deleted.");
    } catch (err) {
      setMsg("Failed to delete vehicle.");
    } finally {
      setLoading(false);
    }
  };

  const tableHeaders = filter === "all"
    ? ["#", "Image", "Brand", "Model", "Type", "Available", "Location", "Price/Day", "Actions"]
    : ["#", "Image", "Brand", "Model", "Type", "Booking User", "Booking Dates", "Status", "Payment", "Actions"];

  // The wrapper div is KEY for the margin offset!
  return (
    <AdminLayout>
      <div className="admin-vehicles-content">
        <div className="admin-vehicles-header">
          <h2>Vehicles</h2>
          <div className="admin-vehicles-tabs">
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
          <button className="admin-vehicles-add-btn" onClick={() => setShowAddModal(true)}>
            + Add Vehicle
          </button>
        </div>
        {msg && <div className="admin-vehicles-msg">{msg}</div>}
        <div className="admin-vehicles-table-wrap">
          <table className="admin-vehicles-table">
            <thead>
              <tr>
                {tableHeaders.map(h => <th key={h}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={tableHeaders.length} style={{ textAlign: "center" }}>Loading...</td></tr>
              ) : paged.length === 0 ? (
                <tr><td colSpan={tableHeaders.length} style={{ textAlign: "center" }}>No data found.</td></tr>
              ) : paged.map((row, idx) => filter === "all" ? (
                <tr key={row.vehicle.id}>
                  <td>{(page-1)*PAGE_SIZE + idx + 1}</td>
                  <td>
                    <img src={`http://localhost:8080${row.vehicle.imageUrl}`} alt="img" style={{width: 55, height: 40, objectFit: "cover"}} />
                  </td>
                  <td>{row.vehicle.brand}</td>
                  <td>{row.vehicle.model}</td>
                  <td>{row.vehicle.type}</td>
                  <td>{row.vehicle.available ? "Yes" : "No"}</td>
                  <td>{row.vehicle.location}</td>
                  <td>₹{row.vehicle.pricePerDay}</td>
                  <td>
                    <button onClick={() => setEditVehicle(row.vehicle)} className="admin-vehicles-edit-btn">Edit</button>
                    <button onClick={() => handleDeleteVehicle(row.vehicle.id, row.vehicle.model)} className="admin-vehicles-del-btn">Delete</button>
                  </td>
                </tr>
              ) : (
                <tr key={row.booking.id}>
                  <td>{(page-1)*PAGE_SIZE + idx + 1}</td>
                  <td>
                    <img src={`http://localhost:8080${row.vehicle.imageUrl}`} alt="img" style={{width: 55, height: 40, objectFit: "cover"}} />
                  </td>
                  <td>{row.vehicle.brand}</td>
                  <td>{row.vehicle.model}</td>
                  <td>{row.vehicle.type}</td>
                  <td>{(row.booking.userName || row.user.name) ?? "N/A"}<br/>{(row.booking.userEmail || row.user.email) ?? ""}</td>
                  <td>{row.booking.startDate} to {row.booking.endDate}</td>
                  <td>{row.booking.status}</td>
                  <td>--</td>
                  <td>
                    {/* Only vehicle admin can edit/delete vehicle, not bookings from here */}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {pageCount > 1 && (
            <div className="admin-vehicles-pagination">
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
        <AddVehicleModal
          show={showAddModal}
          onHide={() => setShowAddModal(false)}
          onAdd={handleAddVehicle}
        />
        <EditVehicleModal
          show={!!editVehicle}
          onHide={() => setEditVehicle(null)}
          vehicle={editVehicle}
          onUpdate={(data) => handleEditVehicle(editVehicle.id, data)}
        />
      </div>
    </AdminLayout>
  );
};

export default AdminVehicles;