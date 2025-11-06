import React, { useState, useEffect } from "react";
import { createPayment, verifyPayment } from "../api/payment";
import "./PaymentSection.css";

const RAZORPAY_KEY_ID = "rzp_test_SOrH1ik5jv6hY0";
const PAYMENT_TIMEOUT = 15 * 60; // 15 minutes in seconds

export default function PaymentSection({ bookingId, user, onPaymentSuccess }) {
  const [loading, setLoading] = useState(false);
  const [payment, setPayment] = useState(null);
  const [timer, setTimer] = useState(PAYMENT_TIMEOUT);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("pending"); // pending, processing, success, failed

  // Timer logic
  useEffect(() => {
    if (status !== "pending" || timer <= 0) return;
    const interval = setInterval(() => setTimer(t => t - 1), 1000);
    return () => clearInterval(interval);
  }, [status, timer]);

  // Auto-fail on timeout
  useEffect(() => {
    if (timer === 0 && status === "pending") {
      setStatus("failed");
      setError("Payment time expired. Please try again.");
    }
  }, [timer, status]);

  // Start payment process
  const handleProceedToPay = async () => {
    setLoading(true);
    setError("");
    try {
      // 1. Create payment order
      const res = await createPayment(bookingId, user.token);
      setPayment(res.data);
      setStatus("processing");
      // 2. Open Razorpay
      openRazorpay(res.data);
    } catch (e) {
      setError("Failed to create payment. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Razorpay integration
  const openRazorpay = (paymentData) => {
    const options = {
      key: RAZORPAY_KEY_ID,
      amount: paymentData.amount * 100, // paise
      currency: "INR",
      name: "VeRent",
      description: `Booking #${paymentData.bookingId}`,
      order_id: paymentData.razorpayOrderId,
      handler: function (response) {
        verify(response, paymentData.id);
      },
      prefill: {
        name: user.name || "",
        email: user.email || ""
      },
      notes: {
        bookingId: paymentData.bookingId
      },
      theme: { color: "#3477eb" }
    };
    const rzp = new window.Razorpay(options);
    rzp.on("payment.failed", function (response) {
      setStatus("failed");
      setError("Payment failed or was cancelled.");
    });
    rzp.open();
  };

  // Verify payment with backend
  const verify = async (razorpayRes, paymentId) => {
    setStatus("processing");
    try {
      await verifyPayment(
        paymentId,
        razorpayRes.razorpay_payment_id,
        razorpayRes.razorpay_signature,
        user.token
      );
      setStatus("success");
      if (onPaymentSuccess) onPaymentSuccess();
    } catch (e) {
      setStatus("failed");
      setError("Payment verification failed. Please contact support.");
    }
  };

  // Timer display
  const mm = String(Math.floor(timer / 60)).padStart(2, "0");
  const ss = String(timer % 60).padStart(2, "0");

  return (
    <div className="payment-section">
      <h2>Complete Your Payment</h2>
      {status === "success" ? (
        <div className="payment-success">
          <span role="img" aria-label="success">✅</span>
          Payment Successful! Your booking is confirmed.
        </div>
      ) : status === "failed" ? (
        <div className="payment-failed">
          <span role="img" aria-label="failed">❌</span>
          {error || "Payment failed or was cancelled."}
        </div>
      ) : (
        <>
          <div className="payment-summary">
            <div>Booking ID: <b>{bookingId}</b></div>
            <div>Amount to pay: <b>₹{payment?.amount || "--"}</b></div>
            <div>Time left: <b>{mm}:{ss}</b></div>
          </div>
          <button
            className="payment-btn"
            onClick={handleProceedToPay}
            disabled={loading || status === "processing" || timer === 0}
          >
            {loading || status === "processing" ? "Processing..." : "Proceed to Pay"}
          </button>
          {error && <div className="payment-error">{error}</div>}
        </>
      )}
    </div>
  );
}