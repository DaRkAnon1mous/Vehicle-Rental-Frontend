import React, { useEffect, useState, useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { getAllRentals } from "../api/rental";
import "./RentalList.css";

const RentalList = ({ vehicleId }) => {
  const { user } = useContext(AuthContext);
  const [rentals, setRentals] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch rentals for this vehicle
  useEffect(() => {
    setLoading(true);
    getAllRentals(user.token)
      .then((res) => {
        // Only rentals for this vehicle and by this renter
        const filtered = res.data.filter(
          (r) => r.vehicleId === vehicleId && r.renterId === user.userId
        );
        setRentals(filtered);
      })
      .finally(() => setLoading(false));
  }, [vehicleId, user.token, user.userId]);

  return (
    <div className="rental-list-root">
      <div className="rental-list-header">
        <h4>My Rentals for this Vehicle</h4>
      </div>
      {loading ? (
        <div className="rental-list-loading">Loading...</div>
      ) : rentals.length === 0 ? (
        <div className="rental-list-empty">
          No rentals for this vehicle yet.
        </div>
      ) : (
        <div className="rental-list-table">
          <div className="rental-table-header">
            <div>Start</div>
            <div>End</div>
            <div>Cost</div>
            <div>Status</div>
          </div>
          {rentals.map((rental) => (
            <div key={rental.id} className="rental-table-row">
              <div>{rental.rentalStart}</div>
              <div>{rental.rentalEnd}</div>
              <div>₹{rental.totalCost}</div>
              <div
                className={
                  rental.status === "PENDING"
                    ? "rental-status-pending"
                    : rental.status === "CONFIRMED"
                    ? "rental-status-confirmed"
                    : rental.status === "CANCELLED"
                    ? "rental-status-cancelled"
                    : "rental-status-completed"
                }
              >
                {rental.status}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RentalList;