import React, { useEffect, useState } from "react";
import VehicleCardPublic from "../components/VehicleCardPublic";
import VehicleDetailsModal from "../components/VehicleDetailsModal";
import VehicleSearchFilterBar from "../components/VehicleSearchFilterBar";
import NavBar from "../components/NavBar";
import { getAllVehicles } from "../api/vehicle";
import "./VehiclesPage.css";

// Import your icons from src/assets
import carIcon from '../assets/car_icon.png';
import bikeIcon from '../assets/bike_icon.png';
import busIcon from '../assets/bus_icon.png';
import boatIcon from '../assets/boat_icon.png';
import jetIcon from '../assets/jet_icon.png';
// Update these icon paths to your actual icon files in public/icons/
const VEHICLE_TYPES = [
  { label: "Car", icon: carIcon, value: "Car" },
  { label: "Bike", icon: bikeIcon, value: "Bike" },
  { label: "Bus", icon: busIcon, value: "Bus" },
  { label: "Boat", icon: boatIcon, value: "Boat" },
  { label: "Jet", icon: jetIcon, value: "Jet" },
];

const TABS = {
  VEHICLES: "Vehicles",
  BY_RENTER: "Vehicles by Renter",
};

const VehiclesPage = () => {
  const [activeTab, setActiveTab] = useState(TABS.VEHICLES);
  const [vehicles, setVehicles] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({ brand: "", price: "", model: "", available: "" });
  const [vehicleType, setVehicleType] = useState("Car"); // NEW: default Car
  const [loading, setLoading] = useState(true);
  const [selectedVehicle, setSelectedVehicle] = useState(null);

  // Fetch all vehicles from backend
  useEffect(() => {
    setLoading(true);
    getAllVehicles()
      .then((res) => {
        setVehicles(res.data || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // Filter/search logic
  useEffect(() => {
    let list = vehicles;
    // Tab logic -- USE ownerRole field (not addedBy)
    if (activeTab === TABS.VEHICLES) {
      list = list.filter((v) => v.ownerRole === "ADMIN");
    } else {
      list = list.filter((v) => v.ownerRole === "RENTER");
    }
    // Vehicle Type Filter (NEW)
    if (vehicleType) list = list.filter((v) => v.type?.toLowerCase() === vehicleType.toLowerCase());
    // Search (brand, model, type, etc)
    if (search) {
      const s = search.toLowerCase();
      list = list.filter((v) =>
        (v.brand && v.brand.toLowerCase().includes(s)) ||
        (v.model && v.model.toLowerCase().includes(s)) ||
        (v.type && v.type.toLowerCase().includes(s))
      );
    }
    // Filters
    if (filters.brand) list = list.filter((v) => v.brand === filters.brand);
    if (filters.model) list = list.filter((v) => v.model === filters.model);
    if (filters.price) list = list.filter((v) => Number(v.pricePerDay) <= Number(filters.price));
    if (filters.available) list = list.filter((v) => v.available === (filters.available === "yes"));
    setFiltered(list);
  }, [vehicles, activeTab, search, filters, vehicleType]);

  return (
    <>
      <NavBar />
      <div className="vehicles-page-root">
        <div className="vehicles-bar">
          <button
            className={activeTab === TABS.VEHICLES ? "active" : ""}
            onClick={() => setActiveTab(TABS.VEHICLES)}
          >
            Vehicles
          </button>
          <button
            className={activeTab === TABS.BY_RENTER ? "active" : ""}
            onClick={() => setActiveTab(TABS.BY_RENTER)}
          >
            Vehicles by Renter
          </button>
        </div>
        {/* VEHICLE TYPE FILTER BAR */}
        <div style={{ padding: "2vw 2vw 0 2vw" }}>
          <div className="vehicle-type-filter-bar">
            {VEHICLE_TYPES.map((type) => (
              <button
                key={type.value}
                className={`vehicle-type-filter-btn${vehicleType === type.value ? " active" : ""}`}
                onClick={() => setVehicleType(type.value)}
                title={type.label}
              >
                <img src={type.icon} alt={type.label} />
                <span>{type.label}</span>
              </button>
            ))}
          </div>
          {/* SEARCH/FILTER BAR */}
          <VehicleSearchFilterBar
            search={search}
            setSearch={setSearch}
            filters={filters}
            setFilters={setFilters}
            vehicles={vehicles.filter((v) =>
              activeTab === TABS.VEHICLES ? v.ownerRole === "ADMIN" : v.ownerRole === "RENTER"
            )}
          />
        </div>
        <div className="vehicles-list">
          {loading ? (
            <div className="vehicles-loading">Loading...</div>
          ) : filtered.length === 0 ? (
            <div className="vehicles-empty">No vehicles found.</div>
          ) : (
            filtered.map((vehicle) => (
              <VehicleCardPublic
                key={vehicle.id}
                vehicle={vehicle}
                onSelect={setSelectedVehicle}
              />
            ))
          )}
        </div>
        <VehicleDetailsModal
          vehicle={selectedVehicle}
          onClose={() => setSelectedVehicle(null)}
        />
      </div>
    </>
  );
};

export default VehiclesPage;