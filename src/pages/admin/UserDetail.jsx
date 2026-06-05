import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../api/axios";
import toast from "react-hot-toast";
import { ArrowLeft, User } from "lucide-react";

const UserDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetch = async () => {
            try {
                const res = await api.get(`/admin/users/${id}`);
                setUser(res.data.data);
            } catch {
                toast.error("Failed to load user details");
            } finally {
                setLoading(false);
            }
        };
        fetch();
    }, [id]);

    if (loading) return <div className="loading-state">Loading user...</div>;
    if (!user) return <div className="loading-state">User not found.</div>;

    return (
        <div className="page-container">
            <button className="btn-back" onClick={() => navigate("/admin/users")}>
                <ArrowLeft size={16} /> Back to Users
            </button>

            <div className="page-header">
                <h2 className="page-title"><User size={22} /> User Details</h2>
            </div>

            <div className="card card-narrow">
                <div className="detail-grid">
                    <div className="detail-item">
                        <span className="detail-label">Name</span>
                        <span className="detail-value">{user.name}</span>
                    </div>
                    <div className="detail-item">
                        <span className="detail-label">Email</span>
                        <span className="detail-value">{user.email}</span>
                    </div>
                    <div className="detail-item">
                        <span className="detail-label">Address</span>
                        <span className="detail-value">{user.address}</span>
                    </div>
                    <div className="detail-item">
                        <span className="detail-label">Role</span>
                        <span className={`role-badge role-${user.role}`}>{user.role.replace("_", " ")}</span>
                    </div>
                </div>

                {user.role === "store_owner" && user.store && (
                    <div className="detail-section">
                        <h4 className="detail-section-title">Store Information</h4>
                        <div className="detail-grid">
                            <div className="detail-item">
                                <span className="detail-label">Store Name</span>
                                <span className="detail-value">{user.store.name}</span>
                            </div>
                            <div className="detail-item">
                                <span className="detail-label">Average Rating</span>
                                <span className="detail-value rating-display">
                                    ⭐ {user.store.averageRating ?? "No ratings yet"}
                                </span>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default UserDetail;
