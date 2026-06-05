import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import toast from "react-hot-toast";
import SortableTable from "../../components/SortableTable";
import { validateForm } from "../../utils/validators";
import { Users, Plus, X, Search } from "lucide-react";

const ROLES = ["user", "admin", "store_owner"];

const ManageUsers = () => {
    const navigate = useNavigate();
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({ name: "", email: "", address: "", role: "" });
    const [showModal, setShowModal] = useState(false);
    const [form, setForm] = useState({ name: "", email: "", password: "", address: "", role: "user" });
    const [formErrors, setFormErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);

    const fetchUsers = async (f = filters) => {
        setLoading(true);
        try {
            const params = Object.fromEntries(Object.entries(f).filter(([, v]) => v));
            const res = await api.get("/admin/users", { params });
            setUsers(res.data.data);
        } catch {
            toast.error("Failed to fetch users");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchUsers(); }, []);

    const handleFilter = (e) => setFilters({ ...filters, [e.target.name]: e.target.value });

    const handleSearch = (e) => {
        e.preventDefault();
        fetchUsers(filters);
    };

    const handleFormChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setFormErrors({ ...formErrors, [e.target.name]: "" });
    };

    const handleAddUser = async (e) => {
        e.preventDefault();
        const errs = validateForm(["name", "email", "password", "address"], form);
        if (!form.role) errs.role = "Role is required";
        if (Object.keys(errs).length) return setFormErrors(errs);

        setSubmitting(true);
        try {
            await api.post("/admin/users", form);
            toast.success("User added successfully!");
            setShowModal(false);
            setForm({ name: "", email: "", password: "", address: "", role: "user" });
            fetchUsers();
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to add user");
        } finally {
            setSubmitting(false);
        }
    };

    const columns = [
        { key: "name", label: "Name" },
        { key: "email", label: "Email" },
        { key: "address", label: "Address" },
        {
            key: "role", label: "Role",
            render: (row) => (
                <span className={`role-badge role-${row.role}`}>{row.role.replace("_", " ")}</span>
            ),
        },
        {
            key: "actions", label: "Actions", sortable: false,
            render: (row) => (
                <button className="btn-link" onClick={() => navigate(`/admin/users/${row.id}`)}>
                    View Details
                </button>
            ),
        },
    ];

    return (
        <div className="page-container">
            <div className="page-header">
                <div>
                    <h2 className="page-title"><Users size={22} /> Manage Users</h2>
                    <p className="page-sub">View and manage all platform users.</p>
                </div>
                <button className="btn-primary" onClick={() => setShowModal(true)}>
                    <Plus size={16} /> Add User
                </button>
            </div>

            {/* Filters */}
            <form className="filter-bar" onSubmit={handleSearch}>
                <input name="name" placeholder="Filter by name" value={filters.name} onChange={handleFilter} />
                <input name="email" placeholder="Filter by email" value={filters.email} onChange={handleFilter} />
                <input name="address" placeholder="Filter by address" value={filters.address} onChange={handleFilter} />
                <select name="role" value={filters.role} onChange={handleFilter}>
                    <option value="">All Roles</option>
                    {ROLES.map((r) => <option key={r} value={r}>{r.replace("_", " ")}</option>)}
                </select>
                <button type="submit" className="btn-secondary"><Search size={16} /> Search</button>
            </form>

            {loading ? (
                <div className="loading-state">Loading users...</div>
            ) : (
                <div className="card">
                    <p className="result-count">{users.length} user(s) found</p>
                    <SortableTable columns={columns} data={users} emptyMessage="No users found" />
                </div>
            )}

            {/* Add User Modal */}
            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>Add New User</h3>
                            <button className="modal-close" onClick={() => setShowModal(false)}><X size={20} /></button>
                        </div>
                        <form onSubmit={handleAddUser} noValidate>
                            <div className="form-grid-2">
                                <div className="form-group">
                                    <label>Full Name</label>
                                    <input name="name" placeholder="Min 20 characters" value={form.name} onChange={handleFormChange} className={formErrors.name ? "input-error" : ""} />
                                    {formErrors.name && <span className="error-msg">{formErrors.name}</span>}
                                </div>
                                <div className="form-group">
                                    <label>Email</label>
                                    <input name="email" type="email" placeholder="email@example.com" value={form.email} onChange={handleFormChange} className={formErrors.email ? "input-error" : ""} />
                                    {formErrors.email && <span className="error-msg">{formErrors.email}</span>}
                                </div>
                            </div>
                            <div className="form-grid-2">
                                <div className="form-group">
                                    <label>Password</label>
                                    <input name="password" type="password" placeholder="8-16 chars" value={form.password} onChange={handleFormChange} className={formErrors.password ? "input-error" : ""} />
                                    {formErrors.password && <span className="error-msg">{formErrors.password}</span>}
                                </div>
                                <div className="form-group">
                                    <label>Role</label>
                                    <select name="role" value={form.role} onChange={handleFormChange} className={formErrors.role ? "input-error" : ""}>
                                        {ROLES.map((r) => <option key={r} value={r}>{r.replace("_", " ")}</option>)}
                                    </select>
                                    {formErrors.role && <span className="error-msg">{formErrors.role}</span>}
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Address</label>
                                <textarea name="address" rows={2} placeholder="Max 400 characters" value={form.address} onChange={handleFormChange} className={formErrors.address ? "input-error" : ""} />
                                {formErrors.address && <span className="error-msg">{formErrors.address}</span>}
                            </div>
                            <div className="modal-actions">
                                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                                <button type="submit" className="btn-primary" disabled={submitting}>
                                    {submitting ? <span className="btn-spinner" /> : "Add User"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManageUsers;
