import axios from "axios";

const API_BASE = "http://localhost:8080/api/payments";

// Create a payment order for a booking
export const createPayment = (bookingId, token) =>
  axios.post(`${API_BASE}/create`, { bookingId }, {
    headers: { Authorization: `Bearer ${token}` }
  });

// Verify payment (after successful Razorpay checkout)
export const verifyPayment = (paymentId, razorpayPaymentId, razorpaySignature, token) =>
  axios.put(
    `${API_BASE}/verifypayment/${paymentId}?payment_id=${razorpayPaymentId}&signature=${razorpaySignature}`,
    null,
    { headers: { Authorization: `Bearer ${token}` } }
  );

// Get payment by ID (optional, for status refresh)
export const getPaymentById = (paymentId, token) =>
  axios.get(`${API_BASE}/${paymentId}`, {
    headers: { Authorization: `Bearer ${token}` }
  });