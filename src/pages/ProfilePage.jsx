import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { getProfile } from "../api/user";
import { getUserBookings } from "../api/booking";
import { getVehicleById } from "../api/vehicle";
import { useNavigate } from "react-router-dom";
import ProfileAvatar from "../components/ProfileAvatar";
import NavBar from "../components/NavBar";
import "./ProfilePage.css";

// Helper: Get vehicle image URL
const getVehicleImgUrl = (vehicle) =>
  vehicle?.imageUrl
    ? `http://localhost:8080${vehicle.imageUrl}`
    : "/no-image.png";

// Booking card component
const BookingCard = ({ booking }) => {
  const vehicle = booking.vehicle || {};
  const vehicleName =
    vehicle.brand && vehicle.model
      ? `${vehicle.brand} ${vehicle.model}`
      : vehicle.name ||
        vehicle.vehicleName ||
        vehicle.model ||
        "Unknown Vehicle";
  const vehicleImg = getVehicleImgUrl(vehicle);

  const statusClass =
    booking.status === "PAID" || booking.status === "CONFIRMED"
      ? "booking-paid"
      : booking.status === "PENDING"
      ? "booking-pending"
      : booking.status === "CANCELLED"
      ? "booking-cancelled"
      : booking.status === "FAILED"
      ? "booking-failed"
      : "booking-other";

  // Prettify status
  const prettyStatus =
    booking.status === "PAID" || booking.status === "CONFIRMED"
      ? "Confirmed"
      : booking.status === "PENDING"
      ? "Pending"
      : booking.status === "CANCELLED"
      ? "Cancelled"
      : booking.status === "FAILED"
      ? "Failed"
      : booking.status || "Unknown";

  return (
    <div className="profile-booking-card">
      <div className="profile-booking-imgwrap">
        <img
          src={vehicleImg}
          alt={vehicleName}
          className="profile-booking-img"
          onError={e => (e.target.src = "/no-image.png")}
        />
      </div>
      <div className="profile-booking-info">
        <div className="profile-booking-vehiclename">{vehicleName}</div>
        <div className="profile-booking-row">
          <span className="profile-booking-label">From:</span>
          <span>{booking.startDate || "--"}</span>
        </div>
        <div className="profile-booking-row">
          <span className="profile-booking-label">To:</span>
          <span>{booking.endDate || "--"}</span>
        </div>
        <div className="profile-booking-row">
          <span className="profile-booking-label">Amount:</span>
          <span>₹{booking.amount}</span>
        </div>
        <div className={`profile-booking-status ${statusClass}`}>
          {prettyStatus}
        </div>
      </div>
    </div>
  );
};

const BOOKING_STATUS_OPTIONS = [
  { label: "All", value: "ALL" },
  { label: "Confirmed", value: "CONFIRMED" },
  { label: "Pending", value: "PENDING" },
  { label: "Cancelled", value: "CANCELLED" },
  { label: "Failed", value: "FAILED" }
];

const getStatusValue = status =>
  status === "PAID" ? "CONFIRMED" : status;

const ProfilePage = () => {
  const { user, logout } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [bookings, setBookings] = useState([]);
  const [bookingsLoading, setBookingsLoading] = useState(false);
  const [bookingsError, setBookingsError] = useState("");
  const [filterStatus, setFilterStatus] = useState("ALL");
  const navigate = useNavigate();

  // Fetch profile
  useEffect(() => {
    if (!user || !user.token || !user.email) {
      setLoading(false);
      setProfile(null);
      setError("You are not logged in.");
      return;
    }
    const fetchProfile = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await getProfile(user.email, user.token);
        setProfile(res.data);
      } catch (err) {
        setError("Failed to load profile. Please try again. " + (err.message || ""));
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [user]);

  // Fetch bookings and their vehicles
  useEffect(() => {
    fetchBookingsWithVehicles();
    // eslint-disable-next-line
  }, [user]);

  const fetchBookingsWithVehicles = async () => {
    setBookingsLoading(true);
    setBookingsError("");
    try {
      const res = await getUserBookings(user.token);
      const bookingsList = res.data || [];
      // Fetch all vehicles for these bookings in parallel
      const bookingsWithVehicles = await Promise.all(
        bookingsList.map(async (b) => {
          if (b.vehicleId) {
            try {
              const vRes = await getVehicleById(b.vehicleId);
              return { ...b, vehicle: vRes.data };
            } catch {
              return { ...b, vehicle: null };
            }
          }
          return { ...b, vehicle: null };
        })
      );
      setBookings(bookingsWithVehicles);
    } catch (err) {
      setBookingsError("Failed to load bookings.");
    } finally {
      setBookingsLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // Get latest booking status (if any)
  const getLatestBookingStatus = () => {
    if (!bookings || bookings.length === 0) return "No current vehicle bookings.";
    // Find the most recent booking (by start date or booking date)
    const sorted = [...bookings].sort(
      (a, b) => new Date(b.startDate || b.bookingDate || 0) - new Date(a.startDate || a.bookingDate || 0)
    );
    const latest = sorted[0];
    if (!latest) return "No current vehicle bookings.";
    if (latest.status === "PAID" || latest.status === "CONFIRMED") return "Confirmed";
    if (latest.status === "PENDING") return "Pending";
    if (latest.status === "CANCELLED") return "Cancelled";
    if (latest.status === "FAILED") return "Failed";
    return latest.status || "Unknown";
  };

  // Filter bookings based on filterStatus
  const filteredBookings = bookings.filter(b => {
    const v = getStatusValue(b.status);
    return filterStatus === "ALL" || v === filterStatus;
  });

  return (
    <>
      <NavBar />
      <div className="profile-dashboard-layout">
        {/* Sidebar: Profile */}
        <div className="profile-sidebar">
          <div className="profile-avatar-sidebar">
            <ProfileAvatar name={profile?.name || user?.name} large />
          </div>
          <div className="profile-sidebar-content">
            <div className="profile-main-name-modern">Profile</div>
            {loading ? (
              <div className="profile-loading">Loading...</div>
            ) : error ? (
              <div className="profile-error">{error}</div>
            ) : profile ? (
              <>
                <div className="profile-field"><b>Name:</b> <span>{profile.name}</span></div>
                <div className="profile-field"><b>Email:</b> <span>{profile.email}</span></div>
                <div className="profile-field">
                  <b>Booking Status:</b>
                  <span>{getLatestBookingStatus()}</span>
                </div>
                <button className="profile-logout-btn" onClick={handleLogout}>
                  Log Out
                </button>
              </>
            ) : null}
          </div>
        </div>

        {/* Bookings Main Content */}
        <div className="profile-bookings-main">
          <div className="profile-bookings-header-bar">
            <span>My Bookings</span>
          </div>
          <div className="booking-status-filter-bar">
            {BOOKING_STATUS_OPTIONS.map(opt => (
              <button
                key={opt.value}
                className={`profile-status-filter-btn${filterStatus === opt.value ? " active" : ""}`}
                onClick={() => setFilterStatus(opt.value)}
              >
                {opt.label}
              </button>
            ))}
          </div>
          {bookingsLoading ? (
            <div className="profile-loading">Loading bookings...</div>
          ) : bookingsError ? (
            <div className="profile-error">{bookingsError}</div>
          ) : filteredBookings.length === 0 ? (
            <div className="profile-loading">No bookings{filterStatus !== "ALL" ? ` with status ${BOOKING_STATUS_OPTIONS.find(o => o.value === filterStatus)?.label}` : ""}.</div>
          ) : (
            <div className="profile-bookings-list-grid">
              {filteredBookings.map((b, i) => (
                <BookingCard booking={b} key={b.id || i} />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default ProfilePage;