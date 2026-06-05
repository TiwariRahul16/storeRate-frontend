import { useEffect, useState } from "react";
import api from "../../api/axios";
import toast from "react-hot-toast";
import { Search, Star, Store } from "lucide-react";

const StarRating = ({ value, onChange }) => (
    <div className="star-picker">
        {[1, 2, 3, 4, 5].map((n) => (
            <button
                key={n}
                type="button"
                className={`star-btn ${n <= value ? "star-active" : ""}`}
                onClick={() => onChange(n)}
            >
                <Star size={20} fill={n <= value ? "currentColor" : "none"} />
            </button>
        ))}
    </div>
);

const StoreCard = ({ store, onRatingDone }) => {
    const [rating, setRating] = useState(store.myRating || 0);
    const [hovered, setHovered] = useState(0);
    const [loading, setLoading] = useState(false);
    const [editing, setEditing] = useState(false);

    const handleRate = async () => {
        if (!rating) return toast.error("Please select a rating first");
        setLoading(true);
        try {
            if (store.myRating) {
                await api.put(`/stores/${store.id}/rate`, { rating });
                toast.success("Rating updated!");
            } else {
                await api.post(`/stores/${store.id}/rate`, { rating });
                toast.success("Rating submitted!");
            }
            setEditing(false);
            onRatingDone();
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to submit rating");
        } finally {
            setLoading(false);
        }
    };

    const displayRating = hovered || rating;

    return (
        <div className="store-card">
            <div className="store-card-header">
                <div className="store-icon"><Store size={20} /></div>
                <div className="store-info">
                    <h3 className="store-name">{store.name}</h3>
                    <p className="store-address">{store.address}</p>
                </div>
            </div>

            <div className="store-rating-row">
                <div className="store-avg-rating">
                    <Star size={16} fill="currentColor" className="star-gold" />
                    <span>{store.averageRating ?? "No ratings"}</span>
                    <span className="rating-count">({store.totalRatings} ratings)</span>
                </div>
                {store.myRating && !editing && (
                    <span className="my-rating-badge">Your rating: {store.myRating} ⭐</span>
                )}
            </div>

            <div className="store-card-footer">
                {(!store.myRating || editing) ? (
                    <div className="rating-section">
                        <StarRating
                            value={displayRating}
                            onChange={setRating}
                        />
                        <button
                            className="btn-primary btn-sm"
                            onClick={handleRate}
                            disabled={loading || !rating}
                        >
                            {loading ? <span className="btn-spinner" /> : store.myRating ? "Update" : "Submit"}
                        </button>
                        {editing && (
                            <button className="btn-secondary btn-sm" onClick={() => { setEditing(false); setRating(store.myRating); }}>
                                Cancel
                            </button>
                        )}
                    </div>
                ) : (
                    <button className="btn-secondary btn-sm" onClick={() => setEditing(true)}>
                        Modify Rating
                    </button>
                )}
            </div>
        </div>
    );
};

const StoreList = () => {
    const [stores, setStores] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState({ name: "", address: "" });

    const fetchStores = async (s = search) => {
        setLoading(true);
        try {
            const params = Object.fromEntries(Object.entries(s).filter(([, v]) => v));
            const res = await api.get("/stores", { params });
            setStores(res.data.data);
        } catch {
            toast.error("Failed to fetch stores");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchStores(); }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        fetchStores(search);
    };

    return (
        <div className="page-container">
            <div className="page-header">
                <div>
                    <h2 className="page-title"><Store size={22} /> All Stores</h2>
                    <p className="page-sub">Browse stores and submit your ratings.</p>
                </div>
            </div>

            <form className="filter-bar" onSubmit={handleSearch}>
                <input
                    placeholder="Search by store name"
                    value={search.name}
                    onChange={(e) => setSearch({ ...search, name: e.target.value })}
                />
                <input
                    placeholder="Search by address"
                    value={search.address}
                    onChange={(e) => setSearch({ ...search, address: e.target.value })}
                />
                <button type="submit" className="btn-secondary"><Search size={16} /> Search</button>
            </form>

            {loading ? (
                <div className="loading-state">Loading stores...</div>
            ) : stores.length === 0 ? (
                <div className="empty-state">No stores found.</div>
            ) : (
                <>
                    <p className="result-count">{stores.length} store(s) found</p>
                    <div className="store-grid">
                        {stores.map((store) => (
                            <StoreCard key={store.id} store={store} onRatingDone={fetchStores} />
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

export default StoreList;
