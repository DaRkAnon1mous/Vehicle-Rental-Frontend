import React, { useState } from "react";
import "./AddVehicleModal.css";

const initialForm = {
  type: "",
  brand: "",
  model: "",
  description: "",
  pricePerDay: "",
  available: true,
  location: "",
  file: null, // NEW: File object
};

const AddVehicleModal = ({ show, onHide, onAdd }) => {
  const [form, setForm] = useState(initialForm);
  const [preview, setPreview] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setForm((prev) => ({
      ...prev,
      file,
    }));
    setPreview(file ? URL.createObjectURL(file) : null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.file) {
      alert("Please upload a vehicle image.");
      return;
    }
    if (!form.location) {
      alert("Please enter the vehicle location.");
      return;
    }
    const data = new FormData();
    data.append("type", form.type);
    data.append("brand", form.brand);
    data.append("model", form.model);
    data.append("description", form.description);
    data.append("pricePerDay", form.pricePerDay);
    data.append("available", form.available);
    data.append("location", form.location);
    data.append("file", form.file);

    onAdd(data); // Pass FormData object!
    setForm(initialForm);
    setPreview(null);
  };

  if (!show) return null;
  return (
    <div className="modal-backdrop">
      <div className="modal-content">
        <h3>Add Vehicle</h3>
        <form onSubmit={handleSubmit}>
          <label>
            Vehicle Image
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              required
            />
          </label>
          {preview && (
            <img
              src={preview}
              alt="Preview"
              style={{ width: 100, height: 80, objectFit: "cover", marginBottom: 10 }}
            />
          )}
          <input
            name="type"
            value={form.type}
            onChange={handleChange}
            placeholder="Type (Car, Bike, Jet, Ship)"
            required
          />
          <input
            name="brand"
            value={form.brand}
            onChange={handleChange}
            placeholder="Brand"
            required
          />
          <input
            name="model"
            value={form.model}
            onChange={handleChange}
            placeholder="Model"
            required
          />
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Description"
            required
          />
          <input
            name="pricePerDay"
            value={form.pricePerDay}
            onChange={handleChange}
            type="number"
            min="0"
            placeholder="Price Per Day"
            required
          />
          <input
            name="location"
            value={form.location}
            onChange={handleChange}
            placeholder="Location"
            required
          />
          <div className="modal-field">
            <label className="modal-checkbox-label">
              <input
                type="checkbox"
                name="available"
                checked={form.available}
                onChange={handleChange}
                className="modal-checkbox"
              />
              Available
            </label>
          </div>
          <div className="modal-actions">
            <button type="submit" className="modal-save-btn">
              Add
            </button>
            <button type="button" onClick={onHide} className="modal-cancel-btn">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddVehicleModal;