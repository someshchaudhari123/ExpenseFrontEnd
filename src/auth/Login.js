import { useState } from "react";
import api from "../api/axiosConfig";
import { setToken } from "../utils/tokenService";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await api.post("/auth/login", { email, password });
      setToken(response.data.token);
      navigate("/dashboard");
    } catch {
      setError("Invalid email or password");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Welcome Back </h2>
        <p style={styles.subtitle}>
          Login to your Smart Expense Dashboard
        </p>

        {error && <p style={styles.error}>{error}</p>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="email"
            placeholder="Email address"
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

          <button type="submit" style={styles.button}>
            Login
          </button>
        </form>

        <p style={styles.footer}>
          New user?{" "}
          <Link to="/register" style={styles.link}>
            Create account
          </Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background:
      "radial-gradient(circle at top, #1e293b, #020617)",
    fontFamily: "Inter, system-ui, sans-serif",
  },

  card: {
    width: "360px",
    padding: "34px",
    borderRadius: "18px",
    background: "#0f172a",
    border: "1px solid #334155",
    boxShadow: "0 20px 40px rgba(0,0,0,0.5)",
    textAlign: "center",
  },

  title: {
    color: "#e5e7eb",
    marginBottom: "6px",
  },

  subtitle: {
    color: "#9ca3af",
    fontSize: "14px",
    marginBottom: "20px",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },

  input: {
    padding: "12px 14px",
    fontSize: "14px",
    borderRadius: "10px",
    border: "1px solid #334155",
    background: "#020617",
    color: "#e5e7eb",
    outline: "none",
  },

  button: {
    padding: "12px",
    marginTop: "6px",
    borderRadius: "12px",
    border: "none",
    cursor: "pointer",
    fontWeight: "600",
    background: "linear-gradient(90deg, #38bdf8, #2563eb)",
    color: "#020617",
  },

  error: {
    color: "#f87171",
    fontSize: "13px",
    marginBottom: "10px",
  },

  footer: {
    marginTop: "18px",
    fontSize: "14px",
    color: "#9ca3af",
  },

  link: {
    color: "#38bdf8",
    textDecoration: "none",
    fontWeight: "500",
  },
};

export default Login;
