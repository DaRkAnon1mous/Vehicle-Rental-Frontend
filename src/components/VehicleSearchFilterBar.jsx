import React from "react";
import "./VehicleSearchFilterBar.css";

// For demo, dynamically gets unique brands/models from vehicles prop
const unique = (arr, key) => [...new Set(arr.map(item => item[key]).filter(Boolean))];

const VehicleSearchFilterBar = ({ search, setSearch, filters, setFilters, vehicles }) => {
  const brands = unique(vehicles, "brand");
  const models = unique(vehicles, "model");
  return (
    <div className="vehicle-search-bar">
      <input
        type="text"
        placeholder="Search by brand, model, or type..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <button className="filter-btn" tabIndex={-1}>Filter</button>
      <div className="filters-dropdown">
        <select
          value={filters.brand}
          onChange={e => setFilters(f => ({ ...f, brand: e.target.value }))}
        >
          <option value="">Brand</option>
          {brands.map(b => <option key={b} value={b}>{b}</option>)}
        </select>
        <select
          value={filters.model}
          onChange={e => setFilters(f => ({ ...f, model: e.target.value }))}
        >
          <option value="">Model</option>
          {models.map(m => <option key={m} value={m}>{m}</option>)}
        </select>
        <input
          type="number"
          min="0"
          placeholder="Max Price"
          value={filters.price}
          onChange={e => setFilters(f => ({ ...f, price: e.target.value }))}
        />
        <select
          value={filters.available}
          onChange={e => setFilters(f => ({ ...f, available: e.target.value }))}
        >
          <option value="">Availability</option>
          <option value="yes">Available</option>
          <option value="no">Not Available</option>
        </select>
      </div>
    </div>
  );
};

export default VehicleSearchFilterBar;