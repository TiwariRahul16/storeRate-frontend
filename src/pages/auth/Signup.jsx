import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import api from "../../api/axios";
import toast from "react-hot-toast";
import { validateForm } from "../../utils/validators";
import { UserPlus, Store } from "lucide-react";

const Signup = () => {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [form, setForm] = useState({ name: "", email: "", password: "", address: "" });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setErrors({ ...errors, [e.target.name]: "" });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const errs = validateForm(["name", "email", "password", "address"], form);
        if (Object.keys(errs).length) return setErrors(errs);

        setLoading(true);
        try {
            const res = await api.post("/auth/signup", form);
            const { token, ...userData } = res.data.data;
            login(userData, token);
            toast.success("Account created successfully!");
            navigate("/stores");
        } catch (err) {
            toast.error(err.response?.data?.message || "Signup failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card auth-card-wide">
                <div className="auth-logo">
                    <Store size={32} />
                    <h1>RateStore</h1>
                </div>
                <h2 className="auth-title">Create your account</h2>
                <p className="auth-sub">Join us to start rating stores.</p>

                <form onSubmit={handleSubmit} noValidate>
                    <div className="form-grid-2">
                        <div className="form-group">
                            <label>Full Name</label>
                            <input
                                type="text"
                                name="name"
                                placeholder="Min 20 characters"
                                value={form.name}
                                onChange={handleChange}
                                className={errors.name ? "input-error" : ""}
                            />
                            {errors.name && <span className="error-msg">{errors.name}</span>}
                        </div>

                        <div className="form-group">
                            <label>Email address</label>
                            <input
                                type="email"
                                name="email"
                                placeholder="you@example.com"
                                value={form.email}
                                onChange={handleChange}
                                className={errors.email ? "input-error" : ""}
                            />
                            {errors.email && <span className="error-msg">{errors.email}</span>}
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            name="password"
                            placeholder="8-16 chars, 1 uppercase, 1 special char"
                            value={form.password}
                            onChange={handleChange}
                            className={errors.password ? "input-error" : ""}
                        />
                        {errors.password && <span className="error-msg">{errors.password}</span>}
                    </div>

                    <div className="form-group">
                        <label>Address</label>
                        <textarea
                            name="address"
                            rows={3}
                            placeholder="Your full address (max 400 characters)"
                            value={form.address}
                            onChange={handleChange}
                            className={errors.address ? "input-error" : ""}
                        />
                        {errors.address && <span className="error-msg">{errors.address}</span>}
                    </div>

                    <button type="submit" className="btn-primary btn-full" disabled={loading}>
                        {loading ? <span className="btn-spinner" /> : <><UserPlus size={16} /> Create Account</>}
                    </button>
                </form>

                <p className="auth-footer">
                    Already have an account? <Link to="/login">Sign in</Link>
                </p>
            </div>
        </div>
    );
};

export default Signup;
