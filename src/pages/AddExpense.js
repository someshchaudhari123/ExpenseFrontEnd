import { useState } from "react";
import api from "../api/axiosConfig";

function AddExpense() {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [type, setType] = useState("EXPENSE");
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      await api.post("/expenses", {
        amount,
        category,
        type,
        date,
      });

      setMessage("Expense added successfully ✅");

      setAmount("");
      setCategory("");
      setType("EXPENSE");
      setDate("");
    } catch {
      setMessage("Failed to add expense ❌");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Add New Transaction</h2>
        <p style={styles.subtitle}>
          Record your income or expenses securely
        </p>

        {message && (
          <div
            style={{
              ...styles.message,
              color: message.includes("success")
                ? "#22c55e"
                : "#ef4444",
            }}
          >
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.field}>
            <label>Amount</label>
            <input
              type="number"
              placeholder="₹ Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>

          <div style={styles.field}>
            <label>Category</label>
            <input
              type="text"
              placeholder="Food, Rent, Travel"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            />
          </div>

          <div style={styles.row}>
            <div style={styles.field}>
              <label>Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                <option value="EXPENSE">Expense</option>
                <option value="INCOME">Income</option>
              </select>
            </div>

            <div style={styles.field}>
              <label>Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>
          </div>

          <button type="submit" style={styles.button}>
            Save Transaction
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#0f172a", // same as dashboard
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "Inter, system-ui, sans-serif",
  },

  card: {
    width: "420px",
    background: "#1f2937",
    padding: "32px",
    borderRadius: "20px",
    border: "1px solid #334155",
  },

  title: {
    color: "#e5e7eb",
    marginBottom: "6px",
  },

  subtitle: {
    color: "#9ca3af",
    fontSize: "14px",
    marginBottom: "24px",
  },

  message: {
    marginBottom: "16px",
    fontSize: "14px",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },

  field: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    color: "#cbd5f5",
    fontSize: "13px",
  },

  row: {
    display: "flex",
    gap: "16px",
  },

  button: {
    marginTop: "10px",
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    background: "#38bdf8",
    color: "#020617",
    fontWeight: "600",
    cursor: "pointer",
  },
};

/* INPUT STYLING */
const inputStyle = {
  background: "#020617",
  border: "1px solid #334155",
  borderRadius: "8px",
  padding: "10px",
  color: "#e5e7eb",
  outline: "none",
};

styles.field.input = inputStyle;

export default AddExpense;
