import axios from "axios";

const API_BASE = "http://localhost:8080/api/users/admin";

export const getAllUsers = (token) =>
  axios.get(`${API_BASE}/all`, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const deleteUserById = (userId, token) =>
  axios.delete(`${API_BASE}/${userId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const addAdmin = (data, token) =>
  axios.post(`${API_BASE}/create`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const updateAdminProfile = (data, token) =>
  axios.put(`${API_BASE}/profile`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });