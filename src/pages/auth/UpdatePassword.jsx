import { useState } from "react";
import api from "../../api/axios";
import toast from "react-hot-toast";
import { validators } from "../../utils/validators";
import { KeyRound } from "lucide-react";

const UpdatePassword = () => {
    const [form, setForm] = useState({ currentPassword: "", newPassword: "", confirmPassword: "" });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setErrors({ ...errors, [e.target.name]: "" });
    };

    const validate = () => {
        const errs = {};
        if (!form.currentPassword) errs.currentPassword = "Current password is required";
        const newPassErr = validators.password(form.newPassword);
        if (newPassErr) errs.newPassword = newPassErr;
        if (!form.confirmPassword) errs.confirmPassword = "Please confirm your new password";
        else if (form.newPassword !== form.confirmPassword)
            errs.confirmPassword = "Passwords do not match";
        return errs;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const errs = validate();
        if (Object.keys(errs).length) return setErrors(errs);

        setLoading(true);
        try {
            await api.put("/auth/update-password", {
                currentPassword: form.currentPassword,
                newPassword: form.newPassword,
            });
            toast.success("Password updated successfully!");
            setForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to update password");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="page-container">
            <div className="page-header">
                <h2 className="page-title"><KeyRound size={22} /> Update Password</h2>
                <p className="page-sub">Change your account password securely.</p>
            </div>

            <div className="card card-narrow">
                <form onSubmit={handleSubmit} noValidate>
                    <div className="form-group">
                        <label>Current Password</label>
                        <input
                            type="password"
                            name="currentPassword"
                            placeholder="Enter current password"
                            value={form.currentPassword}
                            onChange={handleChange}
                            className={errors.currentPassword ? "input-error" : ""}
                        />
                        {errors.currentPassword && <span className="error-msg">{errors.currentPassword}</span>}
                    </div>

                    <div className="form-group">
                        <label>New Password</label>
                        <input
                            type="password"
                            name="newPassword"
                            placeholder="8-16 chars, 1 uppercase, 1 special char"
                            value={form.newPassword}
                            onChange={handleChange}
                            className={errors.newPassword ? "input-error" : ""}
                        />
                        {errors.newPassword && <span className="error-msg">{errors.newPassword}</span>}
                    </div>

                    <div className="form-group">
                        <label>Confirm New Password</label>
                        <input
                            type="password"
                            name="confirmPassword"
                            placeholder="Repeat new password"
                            value={form.confirmPassword}
                            onChange={handleChange}
                            className={errors.confirmPassword ? "input-error" : ""}
                        />
                        {errors.confirmPassword && <span className="error-msg">{errors.confirmPassword}</span>}
                    </div>

                    <button type="submit" className="btn-primary" disabled={loading}>
                        {loading ? <span className="btn-spinner" /> : "Update Password"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default UpdatePassword;
