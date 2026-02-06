import { useEffect, useState } from "react";
import api from "../api/axiosConfig";

function AdminFrauds() {
  const [frauds, setFrauds] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchFrauds();
  }, []);

  const fetchFrauds = async () => {
    try {
      const response = await api.get("/admin/frauds/summary");
      setFrauds(response.data);
    } catch {
      setError("Access denied or failed to load fraud alerts");
    }
  };

  const riskColor = (level) => {
    switch (level) {
      case "HIGH":
        return { bg: "#3f1d1d", text: "#f87171" };
      case "MEDIUM":
        return { bg: "#3b2f1d", text: "#facc15" };
      default:
        return { bg: "#1e3a2f", text: "#34d399" };
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h2 style={styles.title}>🚨 Fraud Monitoring</h2>
        <p style={styles.subtitle}>
          Unique fraud alerts per user
        </p>

        {error && <p style={styles.error}>{error}</p>}

        <div style={styles.card}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>User</th>
                <th style={styles.th}>Expense</th>
                <th style={styles.th}>Reason</th>
                <th style={styles.th}>Risk</th>
                <th style={styles.th}>Detected At</th>
              </tr>
            </thead>

            <tbody>
              {frauds.length === 0 ? (
                <tr>
                  <td colSpan="5" style={styles.empty}>
                    No fraud alerts detected 🎉
                  </td>
                </tr>
              ) : (
                frauds.map((f) => {
                  const risk = riskColor(f.riskLevel);
                  return (
                    <tr key={f.userId}>
                      <td style={styles.td}>{f.userId}</td>
                      <td style={styles.td}>{f.expenseId}</td>
                      <td style={styles.td}>{f.reason}</td>
                      <td style={styles.td}>
                        <span
                          style={{
                            ...styles.riskBadge,
                            background: risk.bg,
                            color: risk.text,
                          }}
                        >
                          {f.riskLevel}
                        </span>
                      </td>
                      <td style={styles.td}>
                        {f.detectedAt
                          ?.substring(0, 19)
                          .replace("T", " ")}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh", background: "#020617", padding: "40px" },
  container: { width: "92%", margin: "0 auto" },
  title: { color: "#f8fafc" },
  subtitle: { color: "#94a3b8", marginBottom: "20px" },
  error: { color: "#ef4444" },
  card: {
    background: "#020617",
    border: "1px solid #1e293b",
    borderRadius: "16px",
  },
  table: { width: "100%", borderCollapse: "collapse" },
  th: { padding: "14px", color: "#cbd5f5" },
  td: { padding: "14px", color: "#94a3b8" },
  riskBadge: {
    padding: "5px 14px",
    borderRadius: "999px",
    fontSize: "12px",
    fontWeight: "700",
  },
  empty: { padding: "30px", textAlign: "center", color: "#94a3b8" },
};

export default AdminFrauds;
