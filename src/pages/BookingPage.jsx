import React, { useState, useContext, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";
import { getVehicleById } from "../api/vehicle";
import { createBooking } from "../api/booking";
import BookingPriceSummary from "../components/BookingPriceSummary";
import ImageUpload from "../components/ImageUpload";
import PaymentSection from "../components/PaymentSection";
import NavBar from "../components/NavBar";
import "./BookingPage.css";

const DUMMY_LOCATION = "Ahmedabad Airport, Ahmedabad (Service only available in this area)";

function addDays(date, days) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
}

const getVehicleImgUrl = (vehicle) =>
  vehicle?.imageUrl
    ? `http://localhost:8080${vehicle.imageUrl}`
    : "/no-image.png";

export default function BookingPage() {
  const { vehicleId } = useParams();
  const { user, profile } = useContext(AuthContext);
  const navigate = useNavigate();

  const [vehicle, setVehicle] = useState(null);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [govtIdImage, setGovtIdImage] = useState(null);
  const [licenseImage, setLicenseImage] = useState(null);
  const [phoneNo, setPhoneNo] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Payment
  const [bookingId, setBookingId] = useState(null);
  const [bookingCompleted, setBookingCompleted] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  useEffect(() => {
    getVehicleById(vehicleId)
      .then((res) => setVehicle(res.data))
      .catch(() => setError("Failed to load vehicle details."));
  }, [vehicleId]);

  useEffect(() => {
    if (paymentSuccess) {
      // After payment success, wait 2 seconds and redirect to profile
      const timer = setTimeout(() => {
        navigate("/profile");
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [paymentSuccess, navigate]);

  const getDays = () => {
    if (!startDate || !endDate) return 0;
    const sd = new Date(startDate), ed = new Date(endDate);
    return Math.max(1, Math.ceil((ed - sd) / (1000 * 60 * 60 * 24)));
  };
  const getAmount = () => {
    if (!vehicle || !startDate || !endDate) return 0;
    return getDays() * vehicle.pricePerDay;
  };

  const today = new Date().toISOString().split("T")[0];
  const maxEnd = startDate ? addDays(startDate, 30) : addDays(today, 30);

  const handleBookNow = async (e) => {
    e.preventDefault();
    setError("");
    if (!vehicle?.id) {
      setError("Vehicle not found.");
      return;
    }
    if (!startDate || !endDate) {
      setError("Please select both start and end dates.");
      return;
    }
    if (new Date(endDate) <= new Date(startDate)) {
      setError("End date must be after start date.");
      return;
    }
    if (getDays() > 30) {
      setError("Maximum booking duration is 30 days.");
      return;
    }
    if (!licenseImage || !govtIdImage) {
      setError("Please upload both Government ID and Driving License images.");
      return;
    }
    if (!/^\d{10}$/.test(phoneNo)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    setSubmitting(true);
    try {
      const bookingData = {
        vehicleId: vehicle.id,
        startDate,
        endDate,
        amount: getAmount(),
        phoneNo,
        govtIdImage,
        drivingLicenseImage: licenseImage,
      };
      const res = await createBooking(bookingData, user.token);
      setBookingId(res.data.id || res.data.bookingId);
      setBookingCompleted(true);
      setError("");
    } catch (err) {
      let errMsg = "Booking failed. Please try again.";
      if (
        err.response &&
        (err.response.data?.message || err.response.data?.error)
      ) {
        errMsg =
          err.response.data.message ||
          err.response.data.error ||
          errMsg;
      }
      setError(errMsg);
    } finally {
      setSubmitting(false);
    }
  };

  if (!user) return <div className="booking-error">You must be logged in to book a vehicle.</div>;

  const userEmail = profile?.email || user?.email || "";

  return (
    <>
      <NavBar />
      <div className="booking-root">
        <div className="booking-wrapper">
          <div className="booking-left">
            {vehicle && (
              <div className="booking-vehicle-detail-card">
                <img
                  src={getVehicleImgUrl(vehicle)}
                  alt={vehicle.brand + " " + vehicle.model}
                  className="booking-vehicle-img"
                  onError={e => { e.target.onerror = null; e.target.src = "/no-image.png"; }}
                />
                <div>
                  <h2 style={{ marginBottom: 6 }}>
                    <span className="booking-brand">{vehicle.brand}</span>{" "}
                    <span className="booking-model">{vehicle.model}</span>
                    <span className="booking-type-tag">{vehicle.type}</span>
                  </h2>
                  <div className="booking-included">
                    <span>Included in the price:</span>
                    <ul>
                      <li>Free Cancellation</li>
                      <li>Price Guarantee</li>
                      <li>Theft Protection</li>
                      <li>Instantly Confirmed</li>
                      <li>Third Party Liability</li>
                      <li>Damage Waiver</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            <div className="booking-confirmation-note">
              <strong>Instant Confirmation:</strong> This vehicle is available now. You will get your confirmation immediately.
            </div>

            <div className="booking-driver-details-card better-details-card">
              <div className="driver-details-header">
                <span className="driver-details-icon" role="img" aria-label="Driver">&#128663;</span>
                <h3>Driver Details</h3>
              </div>
              <div className="booking-user-info only-two-fields">
                <label>
                  Email:
                  <input type="email" value={userEmail} readOnly />
                </label>
              </div>
              <div className="booking-user-info">
                <label>
                  Mobile Number:
                  <input
                    type="text"
                    value={phoneNo}
                    onChange={e => {
                      const v = e.target.value.replace(/\D/g, "").slice(0, 10);
                      setPhoneNo(v);
                    }}
                    placeholder="Enter 10-digit mobile number"
                    required
                    maxLength={10}
                    disabled={bookingCompleted}
                  />
                </label>
              </div>
              <div className="booking-dates">
                <label>
                  Start Date:
                  <input
                    type="date"
                    value={startDate}
                    min={today}
                    onChange={e => setStartDate(e.target.value)}
                    required
                    disabled={bookingCompleted}
                  />
                </label>
                <label>
                  End Date:
                  <input
                    type="date"
                    value={endDate}
                    min={startDate ? addDays(startDate, 1) : addDays(today, 1)}
                    max={maxEnd}
                    onChange={e => setEndDate(e.target.value)}
                    required
                    disabled={bookingCompleted}
                  />
                </label>
              </div>
              <ImageUpload
                value={govtIdImage}
                onChange={setGovtIdImage}
                label="Upload Government ID (image)"
                required
                disabled={bookingCompleted}
              />
              <ImageUpload
                value={licenseImage}
                onChange={setLicenseImage}
                label="Upload Driving License (image)"
                required
                disabled={bookingCompleted}
              />
              <div className="booking-location">
                <label>
                  Pickup Location:
                  <input type="text" value={vehicle?.location || DUMMY_LOCATION} readOnly />
                </label>
                <label>
                  Drop-off Location:
                  <input type="text" value={vehicle?.location || DUMMY_LOCATION} readOnly />
                </label>
                <div className="booking-note">* Service only available in this area</div>
              </div>
            </div>
          </div>
          <div className="booking-right">
            {!bookingCompleted ? (
              <>
                <BookingPriceSummary
                  amount={getAmount()}
                  days={getDays()}
                  pricePerDay={vehicle?.pricePerDay || 0}
                  vehicleType={vehicle?.type}
                />
                {error && <div className="booking-error" style={{ marginBottom: 8 }}>{error}</div>}
                <button
                  type="button"
                  className="booking-submit"
                  style={{ width: "100%", marginTop: "24px" }}
                  disabled={submitting}
                  onClick={handleBookNow}
                >
                  {submitting ? "Booking..." : "Book Now"}
                </button>
              </>
            ) : (
              <PaymentSection
                bookingId={bookingId}
                user={user}
                onPaymentSuccess={() => {
                  setPaymentSuccess(true);
                }}
              />
            )}
          </div>
        </div>
      </div>
    </>
  );
}