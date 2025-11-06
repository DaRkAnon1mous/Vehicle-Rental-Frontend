import React, { useEffect, useState, useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { getAllVehicles, addVehicle } from "../api/vehicle";
import VehicleCard from "../components/VehicleCard";
import AddVehicleModal from "../components/AddVehicleModal";
import SideNav from "../components/SideNav";
import RenterFilterTabs from "../components/RenterFilterTabs";
import "./RenterDashboard.css";

const filterVehicles = (vehicles, filter) => {
  switch (filter) {
    case "available":
      return vehicles.filter(v => v.available);
    case "booked":
      return vehicles.filter(v => v.status && v.status.toLowerCase() === "booked");
    case "pending":
      return vehicles.filter(v => v.status && v.status.toLowerCase() === "pending");
    case "cancelled":
      return vehicles.filter(v => v.status && v.status.toLowerCase() === "cancelled");
    case "all":
    default:
      return vehicles;
  }
};

const RenterDashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const [vehicles, setVehicles] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");

  const sideNavLinks = [
    { label: "Profile", to: "/renter/profile" },
    { label: "Dashboard", to: "/renter/dashboard" },
    { label: "Contact", to: "/contact" },
  ];

  useEffect(() => {
    if (!user || !user.userId) {
      setError("You must be logged in to view your vehicles.");
      setLoading(false);
      return;
    }
    setLoading(true);
    setError("");
    getAllVehicles()
      .then((res) => {
        const mine = res.data.filter((v) => v.ownerId === user.userId);
        setVehicles(mine);
      })
      .catch((err) => setError("Failed to load vehicles. " + (err.message || "")))
      .finally(() => setLoading(false));
  }, [user]);

  const handleAddVehicle = async (data) => {
    if (!user || !user.token) {
      setError("You must be logged in to add a vehicle.");
      return;
    }
    try {
      await addVehicle(data, user.token);
      setShowAddModal(false);
      setLoading(true);
      const res = await getAllVehicles();
      const mine = res.data.filter((v) => v.ownerId === user.userId);
      setVehicles(mine);
    } catch (err) {
      setError("Failed to add vehicle. " + (err.message || ""));
    } finally {
      setLoading(false);
    }
  };

  const refreshVehicles = async () => {
    if (!user || !user.userId) return;
    setLoading(true);
    setError("");
    try {
      const res = await getAllVehicles();
      const mine = res.data.filter((v) => v.ownerId === user.userId);
      setVehicles(mine);
    } catch (err) {
      setError("Failed to refresh vehicles. " + (err.message || ""));
    } finally {
      setLoading(false);
    }
  };

  const filteredVehicles = filterVehicles(vehicles, filter);

  return (
    <div className="dashboard-layout">
      <SideNav
        userName={user?.name || "User"}
        links={sideNavLinks}
        onLogout={logout}
      />
      <div className="renter-dashboard-root">
        <div className="renter-dashboard-header">
          <h2>My Vehicles</h2>
          <button className="renter-add-btn" onClick={() => setShowAddModal(true)}>
            + Add Vehicle
          </button>
        </div>
        {/* FILTER TABS */}
        <RenterFilterTabs active={filter} onChange={setFilter} />
        {loading ? (
          <div className="renter-dashboard-loading">Loading...</div>
        ) : error ? (
          <div className="renter-dashboard-error">{error}</div>
        ) : filteredVehicles.length === 0 ? (
          <div className="renter-dashboard-empty">
            No vehicles found for this filter.
          </div>
        ) : (
          <div className="renter-vehicle-list">
            {filteredVehicles.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                refreshVehicles={refreshVehicles}
              />
            ))}
          </div>
        )}
        <AddVehicleModal
          show={showAddModal}
          onHide={() => setShowAddModal(false)}
          onAdd={handleAddVehicle}
        />
      </div>
    </div>
  );
};

export default RenterDashboard;