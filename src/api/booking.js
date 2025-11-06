import axios from "axios";

const API_BASE = "http://localhost:8080/api/bookings";

// 1. Create a new booking (user only)
export const createBooking = async (bookingData, token) => {
  const formData = new FormData();

  // Build the DTO (excluding images)
  const bookingRequest = {
    rentalId: bookingData.rentalId || null,
    vehicleId: bookingData.vehicleId,
    startDate: bookingData.startDate, // "yyyy-MM-dd"
    endDate: bookingData.endDate,     // "yyyy-MM-dd"
    amount: bookingData.amount || 0,
    phoneNo: bookingData.phoneNo,
  };

  // Append DTO as 'request' part (JSON blob)
  formData.append(
    "request",
    new Blob([JSON.stringify(bookingRequest)], { type: "application/json" })
  );

  // Append image files as their own parts
  if (bookingData.govtIdImage instanceof File) {
    formData.append("govtIdImage", bookingData.govtIdImage);
  }
  if (bookingData.drivingLicenseImage instanceof File) {
    formData.append("drivingLicenseImage", bookingData.drivingLicenseImage);
  }

  const res = await axios.post(
    `${API_BASE}/user`,
    formData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        // No need to set Content-Type; axios handles it for FormData
      },
    }
  );
  return res;
};
// 2. Get booking details by booking ID (user or admin)
export const getBookingById = (id, token) =>
  axios.get(`${API_BASE}/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

// 3. Get all bookings (admin only)
export const getAllBookings = (token) =>
  axios.get(`${API_BASE}/admin/all`, {
    headers: { Authorization: `Bearer ${token}` },
  });

// 4. Get all bookings for the logged-in user
export const getUserBookings = (token) =>
  axios.get(`${API_BASE}/user/all`, {
    headers: { Authorization: `Bearer ${token}` },
  });

// 5. Cancel a booking by booking ID (for user or admin)
export const cancelBooking = (id, token) =>
  axios.put(`${API_BASE}/cancel/${id}`, null, {
    headers: { Authorization: `Bearer ${token}` },
  });

// 6. Confirm payment for a booking (admin only)
export const confirmPayment = (id, token) =>
  axios.put(`${API_BASE}/confirm-payment/${id}`, null, {
    headers: { Authorization: `Bearer ${token}` },
  });