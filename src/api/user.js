import axios from 'axios';

// All requests go through gateway on port 8080
const API_BASE = 'http://localhost:8080/api/users';

export const registerUser = (userData) => axios.post(`${API_BASE}/register`, userData);

export const loginUser = (loginData) => axios.post(`${API_BASE}/login`, loginData);

export const getProfile = (email, token) =>
  axios.get(`${API_BASE}/profile?email=${encodeURIComponent(email)}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const updateUser = (id, userData, token) =>
  axios.put(`${API_BASE}/update/${id}`, userData, {
    headers: { Authorization: `Bearer ${token}` },
  }); 
export const getGuest = () => axios.get(`${API_BASE}/guest`);