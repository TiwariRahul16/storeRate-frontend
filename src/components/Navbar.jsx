import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { LogOut, Store, LayoutDashboard, Users, ShieldCheck } from "lucide-react";

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    const navLinks = {
        admin: [
            { to: "/admin/dashboard", label: "Dashboard", icon: <LayoutDashboard size={16} /> },
            { to: "/admin/users", label: "Users", icon: <Users size={16} /> },
            { to: "/admin/stores", label: "Stores", icon: <Store size={16} /> },
        ],
        user: [
            { to: "/stores", label: "Stores", icon: <Store size={16} /> },
            { to: "/update-password", label: "Password", icon: <ShieldCheck size={16} /> },
        ],
        store_owner: [
            { to: "/owner/dashboard", label: "Dashboard", icon: <LayoutDashboard size={16} /> },
            { to: "/update-password", label: "Password", icon: <ShieldCheck size={16} /> },
        ],
    };

    const links = navLinks[user?.role] || [];

    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <Store size={22} />
                <span>RateStore</span>
            </div>
            <div className="navbar-links">
                {links.map((link) => (
                    <Link key={link.to} to={link.to} className="nav-link">
                        {link.icon}
                        {link.label}
                    </Link>
                ))}
            </div>
            <div className="navbar-right">
                <span className="nav-user">
                    {user?.name?.split(" ")[0]}
                    <span className={`role-badge role-${user?.role}`}>{user?.role?.replace("_", " ")}</span>
                </span>
                <button className="btn-logout" onClick={handleLogout}>
                    <LogOut size={16} /> Logout
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
