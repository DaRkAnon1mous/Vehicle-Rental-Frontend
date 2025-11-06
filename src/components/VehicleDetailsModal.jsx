import React from "react";
import { useNavigate } from "react-router-dom";
import "./VehicleDetailsModal.css";

const VehicleDetailsModal = ({ vehicle, onClose }) => {
  const navigate = useNavigate();
  if (!vehicle) return null;

  const vehicleImage =
    vehicle.imageUrl
      ? `http://localhost:8080${vehicle.imageUrl}`
      : "/no-image.png";

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="vehicle-details-modal-content" onClick={e => e.stopPropagation()}>
        <button className="vehicle-details-modal-close" onClick={onClose} title="Close">&times;</button>
        <div className="vehicle-details-modal-flex">
          <div className="vehicle-details-modal-imgcol">
            <img src={vehicleImage} alt={vehicle.brand + " " + vehicle.model} />
          </div>
          <div className="vehicle-details-modal-info">
            <div className="vehicle-details-modal-title-row">
              <span className="vehicle-details-title">
                {vehicle.brand} {vehicle.model}
              </span>
              <span className="vehicle-details-type">({vehicle.type})</span>
            </div>
            <div className="vehicle-details-desc">{vehicle.description}</div>
            <div className="vehicle-details-row vehicle-details-price-row">
              <span className="vehicle-details-price-label">Price per day:</span>
              <span className="vehicle-details-price-value">₹{vehicle.pricePerDay}</span>
            </div>
            <div className="vehicle-details-row">
              <span>Location:</span>
              <b>{vehicle.location}</b>
            </div>
            <div className="vehicle-details-row">
              <span>Availability:</span>
              <b className={vehicle.available ? "text-green" : "text-red"}>
                {vehicle.available ? "Available" : "Not Available"}
              </b>
            </div>
            <div className="vehicle-details-row">
              <span>Owner:</span>
              <b>{vehicle.ownerName || (vehicle.addedBy === "admin" ? "Admin" : "Renter")}</b>
            </div>
          </div>
        </div>
        <div className="vehicle-details-modal-book-row">
          <button
            className="vehicle-details-modal-book"
            onClick={() => navigate(`/booking/create/${vehicle.id}`)}
            disabled={!vehicle.available}
          >
            Book this Vehicle
          </button>
        </div>
      </div>
    </div>
  );
};

export default VehicleDetailsModal;