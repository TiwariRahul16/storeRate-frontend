import { useEffect, useState } from "react";
import api from "../../api/axios";
import toast from "react-hot-toast";
import SortableTable from "../../components/SortableTable";
import { Store, Star, Users, TrendingUp } from "lucide-react";

const OwnerDashboard = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetch = async () => {
            try {
                const res = await api.get("/owner/dashboard");
                setData(res.data.data);
            } catch {
                toast.error("Failed to load dashboard");
            } finally {
                setLoading(false);
            }
        };
        fetch();
    }, []);

    const columns = [
        { key: "name", label: "Customer Name" },
        { key: "email", label: "Email" },
        {
            key: "rating", label: "Rating",
            render: (row) => (
                <span className="rating-display">
                    <Star size={14} fill="currentColor" /> {row.rating}
                </span>
            ),
        },
        {
            key: "ratedAt", label: "Date",
            render: (row) => new Date(row.ratedAt).toLocaleDateString(),
        },
    ];

    if (loading) return <div className="loading-state">Loading dashboard...</div>;
    if (!data) return <div className="loading-state">No data available.</div>;

    return (
        <div className="page-container">
            <div className="page-header">
                <h2 className="page-title"><TrendingUp size={22} /> Store Dashboard</h2>
                <p className="page-sub">Overview of your store's performance.</p>
            </div>

            {/* Store Info + Stats */}
            <div className="stats-grid">
                <div className="stat-card stat-blue">
                    <div className="stat-icon"><Store size={28} /></div>
                    <div className="stat-info">
                        <span className="stat-value">{data.store.name}</span>
                        <span className="stat-label">Your Store</span>
                    </div>
                </div>
                <div className="stat-card stat-yellow">
                    <div className="stat-icon"><Star size={28} /></div>
                    <div className="stat-info">
                        <span className="stat-value">{data.averageRating ?? "—"}</span>
                        <span className="stat-label">Average Rating</span>
                    </div>
                </div>
                <div className="stat-card stat-green">
                    <div className="stat-icon"><Users size={28} /></div>
                    <div className="stat-info">
                        <span className="stat-value">{data.totalRatings}</span>
                        <span className="stat-label">Total Ratings</span>
                    </div>
                </div>
            </div>

            {/* Raters Table */}
            <div className="card" style={{ marginTop: "1.5rem" }}>
                <h3 className="card-title"><Users size={18} /> Customers Who Rated Your Store</h3>
                <SortableTable
                    columns={columns}
                    data={data.raters}
                    emptyMessage="No ratings yet"
                />
            </div>
        </div>
    );
};

export default OwnerDashboard;
