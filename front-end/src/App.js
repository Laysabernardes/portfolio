import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/shared/ProtectedRoute";
import Home from "./pages/Home.js";
import AdminLogin from "./pages/Admin/AdminLogin.jsx";
import AdminDashboard from "./pages/Admin/AdminDashboard.jsx";
import "./styles/index.css";

const resolveBasename = () => {
    const publicUrl = (process.env.PUBLIC_URL || "").replace(/\/+$/, "");
    if (!publicUrl) return "";

    const { pathname } = window.location;
    if (pathname === publicUrl || pathname.startsWith(`${publicUrl}/`)) {
        return publicUrl;
    }
    return "";
};

function App() {
    const basename = resolveBasename();

    return (
        <ThemeProvider>
            <AuthProvider>
                <Router basename={basename}>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/admin/login" element={<AdminLogin />} />
                        <Route
                            path="/admin"
                            element={
                                <ProtectedRoute>
                                    <AdminDashboard />
                                </ProtectedRoute>
                            }
                        />
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </Router>
            </AuthProvider>
        </ThemeProvider>
    );
}

export default App;
