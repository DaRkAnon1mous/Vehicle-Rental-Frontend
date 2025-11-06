import React, { useState, useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { updateVehicleWithImage, deleteVehicle } from "../api/vehicle";
import RentalList from "./RentalList";
import EditVehicleModal from "./EditVehicleModal";
import "./VehicleCard.css";

import loginImage from "../assets/fail_to_load.png";

const statusMap = {
  available: { label: "Available", className: "status-badge available" },
  booked: { label: "Booked", className: "status-badge booked" },
  pending: { label: "Pending", className: "status-badge pending" },
  cancelled: { label: "Cancelled", className: "status-badge cancelled" },
  unavailable: { label: "Not Available", className: "status-badge unavailable" },
};

function getStatus(vehicle) {
  // Customize logic if you have a status field, else fallback to available
  if (vehicle.status && statusMap[vehicle.status.toLowerCase()])
    return statusMap[vehicle.status.toLowerCase()];
  return vehicle.available ? statusMap.available : statusMap.unavailable;
}

const VehicleCard = ({ vehicle, refreshVehicles }) => {
  const { user } = useContext(AuthContext);
  const [showEdit, setShowEdit] = useState(false);

  const handleDelete = async () => {
    if (
      window.confirm(
        `Are you sure you want to delete vehicle "${vehicle.brand} ${vehicle.model}"?`
      )
    ) {
      await deleteVehicle(vehicle.id, user.token);
      refreshVehicles();
    }
  };

  // Use the correct backend URL for image
  const vehicleImage =
    vehicle.imageUrl
      ? `http://localhost:8080${vehicle.imageUrl}`
      : viteReact.svg;

  const status = getStatus(vehicle);

  return (
    <div className="vehicle-card-wide">
      <div className="vehicle-card-img-col">
        <img
          className="vehicle-card-img-main"
          src={vehicleImage}
          alt={vehicle.brand + " " + vehicle.model}
        />
      </div>
      <div className="vehicle-card-details-col">
        <div className="vehicle-card-header-row">
          <div className="vehicle-card-title">
            <b>{vehicle.brand} {vehicle.model}</b> <span className="vehicle-card-type">({vehicle.type})</span>
          </div>
          <span className={status.className}>{status.label}</span>
        </div>
        <div className="vehicle-card-desc">{vehicle.description}</div>
        <div className="vehicle-card-info-row">
          <div>Price/Day: <b>₹{vehicle.pricePerDay}</b></div>
          <div>Location: <b>{vehicle.location}</b></div>
        </div>
        <div className="vehicle-card-actions-row">
          <button className="vehicle-edit-btn" onClick={() => setShowEdit(true)}>
            Edit
          </button>
          <button className="vehicle-delete-btn" onClick={handleDelete}>
            Delete
          </button>
        </div>
        <RentalList vehicleId={vehicle.id} />
        <EditVehicleModal
          show={showEdit}
          onHide={() => setShowEdit(false)}
          vehicle={vehicle}
          onUpdate={async (data) => {
            await updateVehicleWithImage(vehicle.id, data, user.token);
            setShowEdit(false);
            refreshVehicles();
          }}
        />
      </div>
    </div>
  );
};

export default VehicleCard;