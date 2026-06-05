import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider, useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";

import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import UpdatePassword from "./pages/auth/UpdatePassword";

import AdminDashboard from "./pages/admin/Dashboard";
import ManageUsers from "./pages/admin/ManageUsers";
import ManageStores from "./pages/admin/ManageStores";
import UserDetail from "./pages/admin/UserDetail";

import StoreList from "./pages/user/StoreList";
import OwnerDashboard from "./pages/owner/Dashboard";

const AppLayout = ({ children }) => {
    const { user } = useAuth();
    return (
        <div className="app-layout">
            {user && <Navbar />}
            <main className="main-content">{children}</main>
        </div>
    );
};

const RootRedirect = () => {
    const { user } = useAuth();
    if (!user) return <Navigate to="/login" replace />;
    if (user.role === "admin") return <Navigate to="/admin/dashboard" replace />;
    if (user.role === "store_owner") return <Navigate to="/owner/dashboard" replace />;
    return <Navigate to="/stores" replace />;
};

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Toaster position="top-right" toastOptions={{ duration: 3000, style: { fontFamily: "inherit", fontSize: "0.875rem" } }} />
                <AppLayout>
                    <Routes>
                        <Route path="/" element={<RootRedirect />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/signup" element={<Signup />} />
                        <Route path="/update-password" element={<ProtectedRoute roles={["admin","user","store_owner"]}><UpdatePassword /></ProtectedRoute>} />
                        <Route path="/admin/dashboard" element={<ProtectedRoute roles={["admin"]}><AdminDashboard /></ProtectedRoute>} />
                        <Route path="/admin/users" element={<ProtectedRoute roles={["admin"]}><ManageUsers /></ProtectedRoute>} />
                        <Route path="/admin/users/:id" element={<ProtectedRoute roles={["admin"]}><UserDetail /></ProtectedRoute>} />
                        <Route path="/admin/stores" element={<ProtectedRoute roles={["admin"]}><ManageStores /></ProtectedRoute>} />
                        <Route path="/stores" element={<ProtectedRoute roles={["user"]}><StoreList /></ProtectedRoute>} />
                        <Route path="/owner/dashboard" element={<ProtectedRoute roles={["store_owner"]}><OwnerDashboard /></ProtectedRoute>} />
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </AppLayout>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
