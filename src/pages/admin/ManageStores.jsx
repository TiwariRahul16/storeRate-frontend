import { useEffect, useState } from "react";
import api from "../../api/axios";
import toast from "react-hot-toast";
import SortableTable from "../../components/SortableTable";
import { validateForm } from "../../utils/validators";
import { Store, Plus, X, Search, Star } from "lucide-react";

const ManageStores = () => {
    const [stores, setStores] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({ name: "", email: "", address: "" });
    const [showModal, setShowModal] = useState(false);
    const [form, setForm] = useState({ name: "", email: "", address: "", owner_id: "" });
    const [formErrors, setFormErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);

    const fetchStores = async (f = filters) => {
        setLoading(true);
        try {
            const params = Object.fromEntries(Object.entries(f).filter(([, v]) => v));
            const res = await api.get("/admin/stores", { params });
            setStores(res.data.data);
        } catch {
            toast.error("Failed to fetch stores");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchStores(); }, []);

    const handleFilter = (e) => setFilters({ ...filters, [e.target.name]: e.target.value });
    const handleSearch = (e) => { e.preventDefault(); fetchStores(filters); };

    const handleFormChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setFormErrors({ ...formErrors, [e.target.name]: "" });
    };

    const handleAddStore = async (e) => {
        e.preventDefault();
        const errs = validateForm(["name", "email", "address"], form);
        if (Object.keys(errs).length) return setFormErrors(errs);

        setSubmitting(true);
        try {
            await api.post("/admin/stores", form);
            toast.success("Store added successfully!");
            setShowModal(false);
            setForm({ name: "", email: "", address: "", owner_id: "" });
            fetchStores();
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to add store");
        } finally {
            setSubmitting(false);
        }
    };

    const columns = [
        { key: "name", label: "Store Name" },
        { key: "email", label: "Email" },
        { key: "address", label: "Address" },
        {
            key: "averageRating", label: "Rating",
            render: (row) => (
                <span className="rating-display">
                    <Star size={14} fill="currentColor" />
                    {row.averageRating ?? "No ratings"}
                    <span className="rating-count">({row.totalRatings})</span>
                </span>
            ),
        },
    ];

    return (
        <div className="page-container">
            <div className="page-header">
                <div>
                    <h2 className="page-title"><Store size={22} /> Manage Stores</h2>
                    <p className="page-sub">View and manage all registered stores.</p>
                </div>
                <button className="btn-primary" onClick={() => setShowModal(true)}>
                    <Plus size={16} /> Add Store
                </button>
            </div>

            {/* Filters */}
            <form className="filter-bar" onSubmit={handleSearch}>
                <input name="name" placeholder="Filter by name" value={filters.name} onChange={handleFilter} />
                <input name="email" placeholder="Filter by email" value={filters.email} onChange={handleFilter} />
                <input name="address" placeholder="Filter by address" value={filters.address} onChange={handleFilter} />
                <button type="submit" className="btn-secondary"><Search size={16} /> Search</button>
            </form>

            {loading ? (
                <div className="loading-state">Loading stores...</div>
            ) : (
                <div className="card">
                    <p className="result-count">{stores.length} store(s) found</p>
                    <SortableTable columns={columns} data={stores} emptyMessage="No stores found" />
                </div>
            )}

            {/* Add Store Modal */}
            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>Add New Store</h3>
                            <button className="modal-close" onClick={() => setShowModal(false)}><X size={20} /></button>
                        </div>
                        <form onSubmit={handleAddStore} noValidate>
                            <div className="form-grid-2">
                                <div className="form-group">
                                    <label>Store Name</label>
                                    <input name="name" placeholder="Min 20 characters" value={form.name} onChange={handleFormChange} className={formErrors.name ? "input-error" : ""} />
                                    {formErrors.name && <span className="error-msg">{formErrors.name}</span>}
                                </div>
                                <div className="form-group">
                                    <label>Email</label>
                                    <input name="email" type="email" placeholder="store@example.com" value={form.email} onChange={handleFormChange} className={formErrors.email ? "input-error" : ""} />
                                    {formErrors.email && <span className="error-msg">{formErrors.email}</span>}
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Address</label>
                                <textarea name="address" rows={2} placeholder="Max 400 characters" value={form.address} onChange={handleFormChange} className={formErrors.address ? "input-error" : ""} />
                                {formErrors.address && <span className="error-msg">{formErrors.address}</span>}
                            </div>
                            <div className="form-group">
                                <label>Owner ID <span className="optional">(optional)</span></label>
                                <input name="owner_id" type="number" placeholder="User ID of store owner" value={form.owner_id} onChange={handleFormChange} />
                            </div>
                            <div className="modal-actions">
                                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                                <button type="submit" className="btn-primary" disabled={submitting}>
                                    {submitting ? <span className="btn-spinner" /> : "Add Store"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManageStores;
