import { useState } from "react";
import api from "../api/axiosConfig";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await api.post("/auth/register", { name, email, password });
      navigate("/");
    } catch {
      setError("Registration failed. Try again. Email Already Use");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Create Account</h2>
        <p style={styles.subtitle}>Smart Expense & Fraud Analyzer</p>

        {error && <p style={styles.error}>{error}</p>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={styles.input}
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={styles.input}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={styles.input}
          />

          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? "Creating Account..." : "Register"}
          </button>
        </form>

        <p style={styles.footer}>
          Already have an account?{" "}
          <Link to="/" style={styles.link}>
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background:
      "linear-gradient(135deg, #020617 0%, #020617 100%)",
    fontFamily: "Inter, system-ui, sans-serif",
  },

  card: {
    width: "380px",
    background: "#020617",
    border: "1px solid #1e293b",
    borderRadius: "18px",
    padding: "34px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.6)",
    textAlign: "center",
  },

  title: {
    color: "#f8fafc",
    marginBottom: "6px",
  },

  subtitle: {
    color: "#94a3b8",
    fontSize: "14px",
    marginBottom: "24px",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },

  input: {
    padding: "12px 14px",
    borderRadius: "12px",
    border: "1px solid #1e293b",
    background: "#020617",
    color: "#e5e7eb",
    fontSize: "14px",
    outline: "none",
  },

  button: {
    marginTop: "10px",
    padding: "12px",
    borderRadius: "12px",
    background: "linear-gradient(135deg,#38bdf8,#2563eb)",
    border: "none",
    fontWeight: "600",
    color: "#020617",
    cursor: "pointer",
  },

  error: {
    color: "#f87171",
    marginBottom: "12px",
    fontSize: "14px",
  },

  footer: {
    marginTop: "18px",
    color: "#94a3b8",
    fontSize: "14px",
  },

  link: {
    color: "#38bdf8",
    textDecoration: "none",
    fontWeight: "500",
  },
};

export default Register;
