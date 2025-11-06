import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ProtectedRoute from "./components/ProtectedRoute";
import ProfilePage from "./pages/ProfilePage";
import RenterProfile from "./pages/RenterProfile";
import ContactPage from "./pages/ContactPage";
import { AuthProvider } from "./contexts/AuthContext";
import RenterDashboard from "./pages/RenterDashboard";
import RenterProtectedRoute from "./components/RenterProtectedRoute";
import VehiclesPage from "./pages/VehiclesPage";
import BookingPage from "./pages/BookingPage";
import HomePage from "./pages/HomePage";
import AdminDashboard from "./pages/AdminDashboard";
import AdminUsers from "./pages/AdminUsers";
import AdminVehicles from "./pages/AdminVehicles";
import AdminBookings from "./pages/AdminBookings";
import AdminPayments from "./pages/AdminPayments";
import AdminProfile from "./pages/AdminProfile";
import Unauthorized from "./pages/Unauthorized";
import "./styles/global.css"
import "bootstrap-icons/font/bootstrap-icons.css";
import OAuthSuccessPage from "./pages/OAuthSuccessPage"; 

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Auth */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* General Protected */}
          <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />

          {/* Contact/Home/Vehicles/Booking */}
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/vehicles" element={<VehiclesPage />} />
          <Route path="/booking/create/:vehicleId" element={<BookingPage />} />
          <Route path="/home" element={<HomePage />} />

          {/* Renter Protected */}
          <Route path="/renter/dashboard" element={<RenterProtectedRoute><RenterDashboard /></RenterProtectedRoute>} />
          <Route path="/renter/profile" element={<RenterProtectedRoute><RenterProfile /></RenterProtectedRoute>} />

          {/* Admin Protected */}
          <Route path="/admin/dashboard" element={<ProtectedRoute role="ADMIN"><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/users" element={<ProtectedRoute role="ADMIN"><AdminUsers /></ProtectedRoute>} />
          <Route path="/admin/vehicles" element={<ProtectedRoute role="ADMIN"><AdminVehicles /></ProtectedRoute>} />
          <Route path="/admin/bookings" element={<ProtectedRoute role="ADMIN"><AdminBookings /></ProtectedRoute>} />
          <Route path="/admin/payments" element={<ProtectedRoute role="ADMIN"><AdminPayments /></ProtectedRoute>} />
          <Route path="/admin/profile" element={<ProtectedRoute role="ADMIN"><AdminProfile /></ProtectedRoute>} />

          {/* Unauthorized (fallback for direct route, optional) */}
          <Route path="/unauthorized" element={<Unauthorized />} />
          <Route path="/oauth-success" element={<OAuthSuccessPage />} />
          {/* Default/Fallbacks */}
          <Route path="/" element={<HomePage />} />
          <Route path="*" element={<Unauthorized />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;