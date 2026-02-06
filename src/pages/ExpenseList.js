import { useEffect, useState } from "react";
import api from "../api/axiosConfig";

function ExpenseList() {
  const [expenses, setExpenses] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const response = await api.get("/expenses");
      setExpenses(response.data);
    } catch {
      setError("Failed to load expenses");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {/* HEADER */}
        <div style={styles.header}>
          <h2 style={styles.title}>Transaction History</h2>
          <p style={styles.subtitle}>
            View and track all your expenses & income
          </p>
        </div>

        {error && <p style={styles.error}>{error}</p>}

        {/* TABLE */}
        <div style={styles.tableCard}>
          <table style={styles.table}>
            <thead>
              <tr style={styles.theadRow}>
                <th style={styles.th}>Date</th>
                <th style={styles.th}>Category</th>
                <th style={styles.th}>Type</th>
                <th style={{ ...styles.th, textAlign: "right" }}>
                  Amount (₹)
                </th>
              </tr>
            </thead>

            <tbody>
              {expenses.length === 0 ? (
                <tr>
                  <td colSpan="4" style={styles.empty}>
                    No transactions found
                  </td>
                </tr>
              ) : (
                expenses.map((exp) => (
                  <tr key={exp.id} style={styles.row}>
                    <td style={styles.td}>{exp.date}</td>
                    <td style={styles.td}>{exp.category}</td>

                    <td style={styles.td}>
                      <span
                        style={{
                          ...styles.badge,
                          background:
                            exp.type === "INCOME"
                              ? "#064e3b"
                              : "#3f1d1d",
                          color:
                            exp.type === "INCOME"
                              ? "#22c55e"
                              : "#ef4444",
                        }}
                      >
                        {exp.type}
                      </span>
                    </td>

                    <td
                      style={{
                        ...styles.td,
                        textAlign: "right",
                        fontWeight: "600",
                        color:
                          exp.type === "INCOME"
                            ? "#22c55e"
                            : "#f87171",
                      }}
                    >
                      ₹ {exp.amount}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ================== STYLES ================== */

const styles = {
  page: {
    minHeight: "100vh",
    background:
      "linear-gradient(135deg, #0f172a 0%, #020617 100%)",
    padding: "40px 0",
    fontFamily: "Inter, system-ui, sans-serif",
  },

  container: {
    width: "90%",
    margin: "0 auto",
  },

  header: {
    marginBottom: "22px",
  },

  title: {
    color: "#f8fafc",
    marginBottom: "6px",
  },

  subtitle: {
    color: "#94a3b8",
    fontSize: "14px",
  },

  error: {
    color: "#ef4444",
    marginBottom: "12px",
  },

  tableCard: {
    background: "#020617",
    borderRadius: "16px",
    border: "1px solid #1e293b",
    overflow: "hidden",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
  },

  theadRow: {
    background: "#020617",
  },

  th: {
    padding: "14px 16px",
    textAlign: "left",
    color: "#e5e7eb",
    fontWeight: "600",
    borderBottom: "1px solid #1e293b",
    fontSize: "14px",
  },

  row: {
    borderBottom: "1px solid #1e293b",
    transition: "background 0.2s ease",
  },

  td: {
    padding: "14px 16px",
    color: "#cbd5f5",
    fontSize: "14px",
  },

  badge: {
    padding: "4px 12px",
    borderRadius: "999px",
    fontSize: "12px",
    fontWeight: "600",
    letterSpacing: "0.3px",
  },

  empty: {
    padding: "30px",
    textAlign: "center",
    color: "#94a3b8",
  },
};

export default ExpenseList;
