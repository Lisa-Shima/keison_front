import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import PassengerDashboard from "./pages/passenger/PassengerDashboard";
import StaffDashboard from "./pages/staff/StaffDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ProtectedRoute from "./auth/ProtectedRoute";
import { AuthProvider } from "./auth/AuthContext";

// Passenger Pages
import PassengerFlights from "./pages/passenger/PassengerFlights";
import PassengerBookings from "./pages/passenger/PassengerBookings";
import PassengerTickets from "./pages/passenger/PassengerTickets";

// Staff Pages
import StaffFlights from "./pages/staff/StaffFlights";
import StaffBookings from "./pages/staff/StaffBookings";

// Admin Pages
import AdminUsers from "./pages/admin/AdminUsers";
import AdminFlights from "./pages/admin/AdminFlights";
import AdminBookings from "./pages/admin/AdminBookings";
import AdminAudit from "./pages/admin/AdminAudit";

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Login />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/forgot-password" element={<ForgotPassword />} />
                    <Route path="/reset-password" element={<ResetPassword />} />

                    {/* Passenger Routes */}
                    <Route path="/passenger" element={
                        <ProtectedRoute role="PASSENGER">
                            <PassengerDashboard />
                        </ProtectedRoute>
                    } />
                    <Route path="/passenger/flights" element={
                        <ProtectedRoute role="PASSENGER">
                            <PassengerFlights />
                        </ProtectedRoute>
                    } />
                    <Route path="/passenger/bookings" element={
                        <ProtectedRoute role="PASSENGER">
                            <PassengerBookings />
                        </ProtectedRoute>
                    } />
                    <Route path="/passenger/tickets" element={
                        <ProtectedRoute role="PASSENGER">
                            <PassengerTickets />
                        </ProtectedRoute>
                    } />

                    {/* Staff Routes */}
                    <Route path="/staff" element={
                        <ProtectedRoute role="STAFF">
                            <StaffDashboard />
                        </ProtectedRoute>
                    } />
                    <Route path="/staff/flights" element={
                        <ProtectedRoute role="STAFF">
                            <StaffFlights />
                        </ProtectedRoute>
                    } />
                    <Route path="/staff/bookings" element={
                        <ProtectedRoute role="STAFF">
                            <StaffBookings />
                        </ProtectedRoute>
                    } />

                    {/* Admin Routes */}
                    <Route path="/admin" element={
                        <ProtectedRoute role="ADMIN">
                            <AdminDashboard />
                        </ProtectedRoute>
                    } />
                    <Route path="/admin/users" element={
                        <ProtectedRoute role="ADMIN">
                            <AdminUsers />
                        </ProtectedRoute>
                    } />
                    <Route path="/admin/flights" element={
                        <ProtectedRoute role="ADMIN">
                            <AdminFlights />
                        </ProtectedRoute>
                    } />
                    <Route path="/admin/bookings" element={
                        <ProtectedRoute role="ADMIN">
                            <AdminBookings />
                        </ProtectedRoute>
                    } />
                    <Route path="/admin/audit" element={
                        <ProtectedRoute role="ADMIN">
                            <AdminAudit />
                        </ProtectedRoute>
                    } />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
