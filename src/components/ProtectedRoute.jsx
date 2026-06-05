import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children, roles }) => {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="loader-screen">
                <div className="spinner" />
            </div>
        );
    }

    if (!user) return <Navigate to="/login" replace />;

    if (roles && !roles.includes(user.role)) {
        if (user.role === "admin") return <Navigate to="/admin/dashboard" replace />;
        if (user.role === "store_owner") return <Navigate to="/owner/dashboard" replace />;
        return <Navigate to="/stores" replace />;
    }

    return children;
};

export default ProtectedRoute;
