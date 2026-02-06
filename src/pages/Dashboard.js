// import { useEffect, useState } from "react";
// import api from "../api/axiosConfig";
// import CategoryPieChart from "../charts/CategoryPieChart";
// import MonthlyLineChart from "../charts/MonthlyLineChart";

// function Dashboard() {
//   const [categoryData, setCategoryData] = useState({});
//   const [monthlyData, setMonthlyData] = useState({});
//   const [totalExpense, setTotalExpense] = useState(0);
//   const [topCategory, setTopCategory] = useState("");

//   useEffect(() => {
//     fetchDashboardData();
//   }, []);

//   const fetchDashboardData = async () => {
//     try {
//       const res = await api.get("/expenses");
//       const expenses = res.data;

//       const categoryMap = {};
//       const monthMap = {};
//       let total = 0;

//       expenses.forEach((e) => {
//         total += e.amount;

//         categoryMap[e.category] =
//           (categoryMap[e.category] || 0) + e.amount;

//         const month = e.date.substring(0, 7);
//         monthMap[month] = (monthMap[month] || 0) + e.amount;
//       });

//       const maxCategory = Object.keys(categoryMap).reduce(
//         (a, b) => (categoryMap[a] > categoryMap[b] ? a : b),
//         ""
//       );

//       setCategoryData(categoryMap);
//       setMonthlyData(monthMap);
//       setTotalExpense(total);
//       setTopCategory(maxCategory);
//     } catch {
//       console.log("Dashboard load failed");
//     }
//   };

//   return (
//     <div style={styles.page}>
//       {/* HEADER */}
//       <div style={styles.header}>
//         <h2>Welcome Back 👋</h2>
//         <p style={styles.subText}>
//           Track and understand your spending behavior
//         </p>
//       </div>

//       {/* HIGHLIGHTS */}
//       <div style={styles.highlight}>
//         <div style={styles.highlightCard}>
//           <span style={styles.highlightLabel}>Total Spent</span>
//           <div style={styles.highlightValue}>₹ {totalExpense}</div>
//         </div>

//         <div style={styles.highlightCard}>
//           <span style={styles.highlightLabel}>Most Spent On</span>
//           <div style={styles.highlightValue}>
//             {topCategory || "N/A"}
//           </div>
//         </div>

//         <div style={styles.highlightCard}>
//           <span style={styles.highlightLabel}>Categories Used</span>
//           <div style={styles.highlightValue}>
//             {Object.keys(categoryData).length}
//           </div>
//         </div>
//       </div>

//       {/* CHARTS */}
//       <div style={styles.visuals}>
//         <div style={styles.panel}>
//           <h4 style={styles.panelTitle}>Spending by Category</h4>
//           <CategoryPieChart data={categoryData} />
//         </div>

//         <div style={styles.panel}>
//           <h4 style={styles.panelTitle}>Monthly Spending Trend</h4>
//           <MonthlyLineChart data={monthlyData} />
//         </div>
//       </div>
//     </div>
//   );
// }

// const styles = {
//   page: {
//     minHeight: "100vh",
//     backgroundColor: "#0f172a", // dark slate
//     padding: "30px 0",
//     fontFamily: "Inter, system-ui, sans-serif",
//     color: "#e5e7eb",
//   },

//   header: {
//     width: "90%",
//     margin: "0 auto 30px",
//   },

//   subText: {
//     color: "#9ca3af",
//     marginTop: "6px",
//   },

//   highlight: {
//     width: "90%",
//     margin: "0 auto 40px",
//     display: "grid",
//     gridTemplateColumns: "repeat(3, 1fr)",
//     gap: "20px",
//   },

//   highlightCard: {
//     background: "#1f2937",
//     padding: "22px",
//     borderRadius: "16px",
//     border: "1px solid #334155",
//   },

//   highlightLabel: {
//     fontSize: "13px",
//     color: "#9ca3af",
//   },

//   highlightValue: {
//     fontSize: "26px",
//     fontWeight: "600",
//     color: "#38bdf8", // accent
//     marginTop: "8px",
//   },

//   visuals: {
//   width: "90%",
//   margin: "0 auto",
//   display: "grid",
//   gridTemplateColumns: "1fr 1fr",
//   gap: "24px",
//   alignItems: "start",
// },

// panel: {
//   background: "#1f2937",
//   padding: "20px",
//   borderRadius: "16px",
//   border: "1px solid #334155",
//   height: "360px",           // 🔥 FIX HEIGHT
//   display: "flex",
//   flexDirection: "column",
// },


//   panelTitle: {
//     marginBottom: "14px",
//     color: "#e5e7eb",
//   },
// };

// export default Dashboard;

import { useEffect, useState } from "react";
import api from "../api/axiosConfig";
import CategoryPieChart from "../charts/CategoryPieChart";
import MonthlyLineChart from "../charts/MonthlyLineChart";

function Dashboard() {
  const [categoryData, setCategoryData] = useState({});
  const [monthlyData, setMonthlyData] = useState({});
  const [totalExpense, setTotalExpense] = useState(0);
  const [topCategory, setTopCategory] = useState("");

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const res = await api.get("/expenses");
      const expenses = res.data;

      const categoryMap = {};
      const monthMap = {};
      let total = 0;

      expenses.forEach((e) => {
        total += e.amount;

        categoryMap[e.category] =
          (categoryMap[e.category] || 0) + e.amount;

        if (e.date) {
          const month = e.date.substring(0, 7);
          monthMap[month] = (monthMap[month] || 0) + e.amount;
        }
      });

      const maxCategory =
        Object.keys(categoryMap).length > 0
          ? Object.keys(categoryMap).reduce((a, b) =>
              categoryMap[a] > categoryMap[b] ? a : b
            )
          : "";

      setCategoryData(categoryMap);
      setMonthlyData(monthMap);
      setTotalExpense(total);
      setTopCategory(maxCategory);
    } catch (err) {
      console.log("Dashboard load failed", err);
    }
  };

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <div style={styles.header}>
        <h2>Welcome Back </h2>
        <p style={styles.subText}>
          Track and analyze your spending quickly
        </p>
      </div>

      {/* SUMMARY CARDS */}
      <div style={styles.cards}>
        <div style={styles.card}>
          <span>Total Spent</span>
          <h3>₹ {totalExpense}</h3>
        </div>

        <div style={styles.card}>
          <span>Top Category</span>
          <h3>{topCategory || "N/A"}</h3>
        </div>

        <div style={styles.card}>
          <span>Categories</span>
          <h3>{Object.keys(categoryData).length}</h3>
        </div>
      </div>

      {/* CHARTS */}
      <div style={styles.charts}>
        <div style={styles.chartBox}>
          <h4>By Category</h4>
          <CategoryPieChart data={categoryData} />
        </div>

        <div style={styles.chartBox}>
          <h4>Monthly Trend</h4>
          <MonthlyLineChart data={monthlyData} />
        </div>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const styles = {
  page: {
    minHeight: "100vh",
    background: "#0f172a",
    padding: "20px 0",
    color: "#e5e7eb",
    fontFamily: "Inter, system-ui, sans-serif",
  },

  header: {
    width: "90%",
    margin: "0 auto 20px",
  },

  subText: {
    color: "#9ca3af",
    marginTop: "4px",
    fontSize: "14px",
  },

  cards: {
    width: "90%",
    margin: "0 auto 28px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "16px",
  },

  card: {
    background: "#1f2937",
    border: "1px solid #334155",
    borderRadius: "14px",
    padding: "16px",
  },

  charts: {
    width: "90%",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
    gap: "20px",
  },

  chartBox: {
    background: "#1f2937",
    border: "1px solid #334155",
    borderRadius: "14px",
    padding: "16px",
    height: "300px",
    display: "flex",
    flexDirection: "column",
  },
};

export default Dashboard;
