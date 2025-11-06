import React from "react";
import "./RenterFilterTabs.css";

const FILTERS = [
  { label: "All vehicles", value: "all" },
  { label: "Available", value: "available" },
  { label: "Booked", value: "booked" },
  { label: "Pending", value: "pending" },
  { label: "Cancelled", value: "cancelled" },
];

const RenterFilterTabs = ({ active, onChange }) => (
  <div className="vehicle-filter-tabs">
    {FILTERS.map(f => (
      <button
        key={f.value}
        className={`tab-btn${active === f.value ? " active" : ""}`}
        onClick={() => onChange(f.value)}
        type="button"
      >
        {f.label}
      </button>
    ))}
  </div>
);

export default RenterFilterTabs;