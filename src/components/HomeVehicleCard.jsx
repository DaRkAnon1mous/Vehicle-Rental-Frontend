import React from "react";
import "./HomeVehicleCard.css";

const getImgUrl = v =>
  v?.imageUrl ? `http://localhost:8080${v.imageUrl}` : "/no-image.png";

export default function HomeVehicleCard({ vehicle, className = "" }) {
  if (!vehicle) return null;

  return (
    <div className={`home-vehicle-card ${className}`}>
      <div className="home-vehicle-img-wrap">
        <img src={getImgUrl(vehicle)} alt={vehicle.brand + " " + vehicle.model} />
      </div>
      <div className="home-vehicle-card-info">
        <div className="home-vehicle-title">
          {vehicle.brand} <span className="home-vehicle-model">{vehicle.model}</span>
        </div>
        <div className="home-vehicle-meta">
          <span className="home-vehicle-type">{vehicle.type}</span>
          <span className={`home-vehicle-availability ${vehicle.available ? "available" : "unavailable"}`}>
            {vehicle.available ? "Available" : "Unavailable"}
          </span>
        </div>
        <div className="home-vehicle-price-row">
          <span className="home-vehicle-price">₹{vehicle.pricePerDay}</span>
          <span className="home-vehicle-perday">/day</span>
        </div>
      </div>
    </div>
  );
}