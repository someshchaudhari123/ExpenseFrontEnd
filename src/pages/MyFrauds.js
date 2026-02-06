// import { useEffect, useState } from "react";
// import api from "../api/axiosConfig";

// function MyFrauds() {
//   const [frauds, setFrauds] = useState([]);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     loadFrauds();
//   }, []);

//   const loadFrauds = async () => {
//     try {
//       const res = await api.get("/api/frauds/my"); // ✅ FIXED URL
//       setFrauds(Array.isArray(res.data) ? res.data : []);
//     } catch (err) {
//       console.error(err);
//       setError("Failed to load fraud alerts");
//     }
//   };

//   return (
//     <div style={styles.page}>
//       <h2 style={styles.title}>🚨 My Fraud Alerts</h2>

//       {error && <p style={styles.error}>{error}</p>}

//       <table style={styles.table}>
//         <thead>
//           <tr>
//             <th>Expense ID</th>
//             <th>Reason</th>
//             <th>Risk</th>
//             <th>Detected At</th>
//           </tr>
//         </thead>

//         <tbody>
//           {frauds.length === 0 ? (
//             <tr>
//               <td colSpan="4" style={styles.empty}>
//                 No fraud alerts detected 🎉
//               </td>
//             </tr>
//           ) : (
//             frauds.map((f) => (
//               <tr key={f.id}>
//                 <td>{f.expense?.id ?? "-"}</td>
//                 <td>{f.reason}</td>
//                 <td>{f.riskLevel}</td>
//                 <td>
//                   {f.timestamp
//                     ? f.timestamp.replace("T", " ").substring(0, 19)
//                     : "-"}
//                 </td>
//               </tr>
//             ))
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// /* ================= STYLES ================= */

// const styles = {
//   page: {
//     background: "#020617",
//     minHeight: "100vh",
//     padding: "40px",
//     color: "#e5e7eb",
//     fontFamily: "Inter, system-ui, sans-serif",
//   },
//   title: {
//     marginBottom: "20px",
//   },
//   table: {
//     width: "100%",
//     borderCollapse: "collapse",
//   },
//   error: {
//     color: "#ef4444",
//     marginBottom: "10px",
//   },
//   empty: {
//     textAlign: "center",
//     padding: "20px",
//     color: "#9ca3af",
//   },
// };

// export default MyFrauds;

import { useEffect, useState } from "react";
import api from "../api/axiosConfig";

function AdminFrauds() {
  const [frauds, setFrauds] = useState([]);
  const [error, setError] = useState("");

  const role = localStorage.getItem("role"); // ✅ IMPORTANT

  useEffect(() => {
    if (role === "ADMIN") {
      fetchFrauds();
    } else {
      setError("Access denied");
    }
  }, [role]);

  const fetchFrauds = async () => {
    try {
      const res = await api.get("/admin/frauds");
      setFrauds(res.data || []);
    } catch {
      setError("Failed to load admin fraud data");
    }
  };

  if (error) return <p>{error}</p>;

  return (
    <div>
      <h2>Admin Fraud Alerts</h2>

      {frauds.length === 0 ? (
        <p>No fraud alerts 🎉</p>
      ) : (
        <table border="1">
          <thead>
            <tr>
              <th>User</th>
              <th>Expense</th>
              <th>Reason</th>
              <th>Risk</th>
            </tr>
          </thead>
          <tbody>
            {frauds.map((f) => (
              <tr key={f.id}>
                <td>{f.userId}</td>
                <td>{f.expenseId}</td>
                <td>{f.reason}</td>
                <td>{f.riskLevel}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AdminFrauds;
