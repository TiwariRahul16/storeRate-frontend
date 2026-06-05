import { useEffect, useState } from "react";
import api from "../../api/axios";
import toast from "react-hot-toast";
import { Users, Store, Star, TrendingUp } from "lucide-react";

const StatCard = ({ icon, label, value, color }) => (
    <div className={`stat-card stat-${color}`}>
        <div className="stat-icon">{icon}</div>
        <div className="stat-info">
            <span className="stat-value">{value ?? "—"}</span>
            <span className="stat-label">{label}</span>
        </div>
    </div>
);

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetch = async () => {
            try {
                const res = await api.get("/admin/dashboard");
                setStats(res.data.data);
            } catch {
                toast.error("Failed to load dashboard");
            } finally {
                setLoading(false);
            }
        };
        fetch();
    }, []);

    return (
        <div className="page-container">
            <div className="page-header">
                <h2 className="page-title"><TrendingUp size={22} /> Admin Dashboard</h2>
                <p className="page-sub">Overview of platform activity.</p>
            </div>

            {loading ? (
                <div className="loading-state">Loading stats...</div>
            ) : (
                <div className="stats-grid">
                    <StatCard icon={<Users size={28} />} label="Total Users" value={stats?.totalUsers} color="blue" />
                    <StatCard icon={<Store size={28} />} label="Total Stores" value={stats?.totalStores} color="green" />
                    <StatCard icon={<Star size={28} />} label="Total Ratings" value={stats?.totalRatings} color="yellow" />
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
