import axios from "axios";

const API_BASE = "http://localhost:8080/api/rentals";

export const getAllRentals = (token) =>
  axios.get(`${API_BASE}/all`, {
    headers: { Authorization: `Bearer ${token}` },
  });
export const getRentalById = (id, token) =>
  axios.get(`${API_BASE}/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
export const addRental = (data, token) =>
  axios.post(`${API_BASE}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
export const updateRental = (id, data, token) =>
  axios.put(`${API_BASE}/update/${id}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
export const deleteRental = (id, token) =>
  axios.delete(`${API_BASE}/delete/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });