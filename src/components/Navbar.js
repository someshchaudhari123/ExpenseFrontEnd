import { Link, useLocation, useNavigate } from "react-router-dom";
import { removeToken } from "../utils/tokenService";
import { isAdmin } from "../utils/auth";
function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    removeToken();
    navigate("/login");
  };

  const isActive = (path) =>
    location.pathname === path
      ? styles.activeLink
      : styles.link;

  return (
    <div style={styles.navbar}>
      {/* LEFT SECTION */}
      <div style={styles.left}>
        {/* <span style={styles.brand}>🛡 SecurePay</span> */}
    <Link to="/profile" style={isActive("/profile")}>
         Profile
        </Link>

        <Link to="/dashboard" style={isActive("/dashboard")}>
          Dashboard
        </Link>

        <Link to="/add-expense" style={isActive("/add-expense")}>
          Add Expense
        </Link>

        <Link to="/expenses" style={isActive("/expenses")}>
          Expenses
        </Link>

        <Link to="/admin/frauds" style={isActive("/admin/frauds")}>
          Fraud Monitor
        </Link>
         {/* ✅ ADMIN ONLY */}
        {isAdmin() && (
          <Link to="/admin/frauds" style={isActive("/admin/frauds")}>
            Fraud Monitor
          </Link>
        )}
      </div>

      {/* RIGHT SECTION */}
      <button onClick={handleLogout} style={styles.logout}>
        Logout
      </button>
    </div>
  );
}

/* ================== STYLES ================== */

const styles = {
  navbar: {
    position: "sticky",
    top: 0,
    zIndex: 1000,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "14px 28px",
    background:
      "linear-gradient(135deg, #020617 0%, #020617 100%)",
    borderBottom: "1px solid #1e293b",
    fontFamily: "Inter, system-ui, sans-serif",
  },

  left: {
    display: "flex",
    alignItems: "center",
    gap: "22px",
  },

  brand: {
    color: "#e5e7eb",
    fontWeight: "700",
    fontSize: "15px",
    marginRight: "16px",
    letterSpacing: "0.5px",
  },

  link: {
    color: "#94a3b8",
    textDecoration: "none",
    fontSize: "14px",
    fontWeight: "500",
    padding: "6px 10px",
    borderRadius: "8px",
    transition: "all 0.2s ease",
  },

  activeLink: {
    color: "#f8fafc",
    textDecoration: "none",
    fontSize: "14px",
    fontWeight: "600",
    padding: "6px 10px",
    borderRadius: "8px",
    background: "#020617",
    border: "1px solid #1e293b",
  },

  logout: {
    background: "#3f1d1d",
    color: "#f87171",
    border: "1px solid #7f1d1d",
    padding: "7px 16px",
    borderRadius: "10px",
    fontSize: "13px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
};

export default Navbar;
