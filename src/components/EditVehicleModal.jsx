import React, { useState, useEffect } from "react";
import "./AddVehicleModal.css";

const EditVehicleModal = ({ show, onHide, vehicle, onUpdate }) => {
  const [form, setForm] = useState(vehicle || {});
  const [preview, setPreview] = useState(
    vehicle && vehicle.imageUrl ? `http://localhost:8080${vehicle.imageUrl}` : null
  );
  const [newFile, setNewFile] = useState(null);

  useEffect(() => {
    setForm(vehicle || {});
    setPreview(vehicle && vehicle.imageUrl ? `http://localhost:8080${vehicle.imageUrl}` : null);
    setNewFile(null);
  }, [vehicle]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setNewFile(file);
    setPreview(file ? URL.createObjectURL(file) : null);
  };

  // [IMPORTANT] Always use FormData for submitting!
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.location) {
      alert("Please enter the vehicle location.");
      return;
    }

    const token = localStorage.getItem("token");
    const data = new FormData();
    data.append("type", form.type);
    data.append("brand", form.brand);
    data.append("model", form.model);
    data.append("description", form.description);
    data.append("pricePerDay", form.pricePerDay);
    data.append("available", form.available ? "true" : "false"); // [IMPORTANT]
    data.append("location", form.location);
    if (newFile) {
      data.append("file", newFile);
    }
    // If no new file is selected, do NOT append 'file' field, backend will keep old image.

    try {
      const res = await fetch(`http://localhost:8080/api/vehicles/updateWithImage/${form.id}`, {
        method: "PUT",
        body: data,
        headers: {
          Authorization: token ? `Bearer ${token}` : "",
          // DO NOT set Content-Type for FormData!
        },
      });
      if (!res.ok) throw new Error("Failed to update vehicle");
      const updatedData = await res.json();
      onUpdate(updatedData);
      onHide();
    } catch (err) {
      alert(err.message);
    }
  };

  if (!show) return null;
  return (
    <div className="modal-backdrop">
      <div className="modal-content">
        <h3>Edit Vehicle</h3>
        <form onSubmit={handleSubmit}>
          <label>
            Vehicle Image
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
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
            value={form.type || ""}
            onChange={handleChange}
            placeholder="Type"
            required
          />
          <input
            name="brand"
            value={form.brand || ""}
            onChange={handleChange}
            placeholder="Brand"
            required
          />
          <input
            name="model"
            value={form.model || ""}
            onChange={handleChange}
            placeholder="Model"
            required
          />
          <textarea
            name="description"
            value={form.description || ""}
            onChange={handleChange}
            placeholder="Description"
            required
          />
          <input
            name="pricePerDay"
            value={form.pricePerDay || ""}
            onChange={handleChange}
            type="number"
            min="0"
            placeholder="Price Per Day"
            required
          />
          <input
            name="location"
            value={form.location || ""}
            onChange={handleChange}
            placeholder="Location"
            required
          />
          <div className="modal-field">
            <label className="modal-checkbox-label">
              <input
                type="checkbox"
                name="available"
                checked={!!form.available}
                onChange={handleChange}
                className="modal-checkbox"
              />
              Available
            </label>
          </div>
          <div className="modal-actions">
            <button type="submit" className="modal-save-btn">
              Save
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

export default EditVehicleModal;