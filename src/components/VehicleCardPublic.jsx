import React from "react";
import "./VehicleCardPublic.css";

// SVG ICONS
const Icons = {
  seats: (
    <svg width="22" height="22" viewBox="0 0 20 20" style={{verticalAlign:'middle'}}><ellipse fill="#6b7280" cx="10" cy="8" rx="6" ry="5"/><rect x="3" y="12" width="14" height="5" rx="2" fill="#6b7280"/></svg>
  ),
  door: (
    <svg width="22" height="22" viewBox="0 0 20 20" style={{verticalAlign:'middle'}}><rect x="6" y="4" width="8" height="12" rx="2" fill="#6b7280"/><rect x="7" y="9" width="6" height="1.5" fill="#fff"/></svg>
  ),
  baggage: (
    <svg width="22" height="22" viewBox="0 0 20 20" style={{verticalAlign:'middle'}}><rect x="5" y="8" width="10" height="7" rx="2" fill="#6b7280"/><rect x="8" y="5" width="4" height="3" rx="1" fill="#6b7280"/></svg>
  ),
  ac: (
    <svg width="22" height="22" viewBox="0 0 20 20" style={{verticalAlign:'middle'}}><circle cx="10" cy="10" r="4" fill="#6b7280"/><path d="M10 2v2m0 12v2M2 10h2m12 0h2M4.2 4.2l1.4 1.4M14.4 14.4l1.4 1.4M4.2 15.8l1.4-1.4M14.4 5.6l1.4-1.4" stroke="#6b7280" strokeWidth="1.1"/></svg>
  ),
  fuel: (
    <svg width="22" height="22" viewBox="0 0 20 20" style={{verticalAlign:'middle'}}><rect x="5" y="3" width="7" height="14" rx="2" fill="#6b7280"/><rect x="8" y="7" width="2" height="6" rx="1" fill="#fff"/><path d="M12 6h2l2 3v6.5a1.5 1.5 0 0 1-3 0V8" stroke="#6b7280" strokeWidth="1" fill="none"/></svg>
  ),
  automatic: (
    <svg width="22" height="22" viewBox="0 0 20 20" style={{verticalAlign:'middle'}}><circle cx="10" cy="10" r="6" fill="#6b7280"/><rect x="9" y="5" width="2" height="10" rx="1" fill="#fff"/></svg>
  ),
};

const VehicleCardPublic = ({ vehicle, onSelect }) => {
  const vehicleImage =
    vehicle.imageUrl
      ? `http://localhost:8080${vehicle.imageUrl}`
      : "/no-image.png";

  // Features row (replace with your actual field names if different)
  const features = [
    { icon: Icons.seats, label: "Easy Cancellation" },
    { icon: Icons.door, label: "Free Checking" },
    { icon: Icons.baggage, label: "Safety Precautions" },
    { icon: Icons.ac, label: "Insurance" },
    { icon: Icons.fuel, label: vehicle.fuelType || "Petrol/Diesel" },
    { icon: Icons.automatic, label: vehicle.transmission || "Automatic" }
  ];

  // Availability
  const available = vehicle.available !== undefined ? vehicle.available : true;

  return (
    <div className="vehicle-card-public-wide">
      <div className="vehicle-card-public-img-col">
        <img src={vehicleImage} alt={vehicle.brand + " " + vehicle.model} />
      </div>
      <div className="vehicle-card-public-details-col">
        <div className="vehicle-card-public-header-row">
          <div>
            <div className="vehicle-card-public-title">
              {vehicle.brand} {vehicle.model}
            </div>
            <div className="vehicle-card-public-class-row">
              <span className="vehicle-card-public-class-label">CLASS:</span>
              <span className="vehicle-card-public-class-type">{vehicle.type || "Economy"}</span>
              <span className={`vehicle-card-public-status ${available ? "available" : "not-available"}`}>
                {available ? "Available" : "Not Available"}
              </span>
            </div>
          </div>
          <div className="vehicle-card-public-pricebox">
            <span className="vehicle-card-public-price-label">INR</span>
            <span className="vehicle-card-public-price">{vehicle.pricePerDay}</span>
            <button
              className="vehicle-card-public-select-btn"
              onClick={() => onSelect(vehicle)}
            >
              SELECT VEHICLE
            </button>
          </div>
        </div>
        <div className="vehicle-card-public-feature-row">
          {features.map((f, i) => (
            <div className="vehicle-card-public-feature" key={f.label + i}>
              {f.icon}
              <span>{f.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VehicleCardPublic;