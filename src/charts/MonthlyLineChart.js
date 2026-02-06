import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

function MonthlyHistogramChart({ data }) {

  const formatMonth = (key) => {
    const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    return months[Number(key.split("-")[1]) - 1];
  };

  const chartData = {
    labels: Object.keys(data).map(formatMonth),
    datasets: [
      {
        label: "Monthly Expenses",
        data: Object.values(data),
        backgroundColor: "#38bdf8",
        borderRadius: 6,
        barThickness: 42,
        hidden: false, // ✅ FORCE VISIBLE
      },
    ],
  };

  return (
    <div style={{ height: "260px" }}>
      <Bar
        data={chartData}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: true,
              onClick: () => {}, // ✅ DISABLE TOGGLE (KEY FIX)
              labels: {
                color: "#e5e7eb",
                font: { weight: "600" },
              },
            },
            tooltip: {
              callbacks: {
                label: (ctx) => `₹ ${ctx.raw.toLocaleString()}`,
              },
            },
          },
          scales: {
            x: {
              ticks: {
                color: "#9ca3af",
                font: { size: 13, weight: "600" },
              },
              grid: { display: false },
            },
            y: {
              beginAtZero: true,
              ticks: {
                color: "#9ca3af",
                callback: (value) => `₹${value / 1000}k`,
              },
              grid: { color: "#334155" },
            },
          },
        }}
      />
    </div>
  );
}

export default MonthlyHistogramChart;
