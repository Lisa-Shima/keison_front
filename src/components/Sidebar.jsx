import { useAuth } from "../auth/AuthContext";
import { Link } from "react-router-dom";

const Sidebar = ({ role }) => {
    const { user, logout } = useAuth();
    const userRole = role || user?.role;

    const menuItems = {
        PASSENGER: [
            { label: "Dashboard", path: "/passenger" },
            { label: "Search Flights", path: "/passenger/flights" },
            { label: "My Bookings", path: "/passenger/bookings" },
            { label: "My Tickets", path: "/passenger/tickets" },
        ],
        STAFF: [
            { label: "Dashboard", path: "/staff" },
            { label: "Manage Flights", path: "/staff/flights" },
            { label: "Manage Bookings", path: "/staff/bookings" },
        ],
        ADMIN: [
            { label: "Dashboard", path: "/admin" },
            { label: "Users", path: "/admin/users" },
            { label: "Flights", path: "/admin/flights" },
            { label: "Bookings", path: "/admin/bookings" },
            { label: "Audit Logs", path: "/admin/audit" },
        ],
    };

    const items = menuItems[userRole] || [];

    return (
        <div style={{
            width: "200px",
            height: "100vh",
            backgroundColor: "#343a40",
            color: "white",
            padding: "20px",
            position: "fixed",
            left: 0,
            top: 0,
            zIndex: 999,
            paddingTop: "80px",
        }}>
            <h3>{userRole} Panel</h3>
            <ul style={{ listStyle: "none", padding: 0 }}>
                {items.map((item, index) => (
                    <li key={index} style={{ marginBottom: "10px" }}>
                        <Link to={item.path} style={{ color: "white", textDecoration: "none" }}>
                            {item.label}
                        </Link>
                    </li>
                ))}
                <li style={{ marginTop: "20px" }}>
                    <button onClick={logout} style={{
                        background: "none",
                        border: "none",
                        color: "white",
                        cursor: "pointer",
                        textDecoration: "underline"
                    }}>
                        Logout
                    </button>
                </li>
            </ul>
        </div>
    );
};

export default Sidebar;