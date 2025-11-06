import axios from "axios";

const API_BASE = "http://localhost:8080/api/vehicles";

export const getAllVehicles = () => axios.get(`${API_BASE}/all`);
export const getVehicleById = (id) => axios.get(`${API_BASE}/${id}`);

// Updated to use /addWithImage and correct Content-Type for FormData
export const addVehicle = (data, token) =>
  axios.post(`${API_BASE}/addWithImage`, data, {
    headers: {
      Authorization: `Bearer ${token}`,
      // Do NOT set 'Content-Type'; axios/FormData sets it automatically!
    },
  });

// export const updateVehicle = (id, data, token) =>
//   axios.put(`${API_BASE}/update/${id}`, data, {
//     headers: { Authorization: `Bearer ${token}` },
//   });
  export const updateVehicleWithImage = (id, formData, token) =>
    axios.put(`${API_BASE}/updateWithImage/${id}`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        // Do NOT set Content-Type; axios/FormData sets it automatically
      },
    });
export const deleteVehicle = (id, token) =>
  axios.delete(`${API_BASE}/delete/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });