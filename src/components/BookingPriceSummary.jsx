import React from "react";
import "./BookingPriceSummary.css";

const BookingPriceSummary = ({ amount, days, pricePerDay, vehicleType }) => (
  <div className="booking-summary">
    <h4>Price Summary</h4>
    <div className="booking-summary-row">
      <span>
        {vehicleType ? `${vehicleType} rental` : "Rental"} ({days} {days === 1 ? "day" : "days"})
      </span>
      <span>
        ₹{pricePerDay} x {days} = ₹{amount}
      </span>
    </div>
    <div className="booking-summary-total">
      <span>Total Amount</span>
      <span>₹{amount}</span>
    </div>
  </div>
);

export default BookingPriceSummary;