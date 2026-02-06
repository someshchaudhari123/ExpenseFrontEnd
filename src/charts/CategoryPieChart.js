import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

function CategoryPieChart({ data }) {
  const chartData = {
    labels: Object.keys(data),
    datasets: [
      {
        data: Object.values(data),
        backgroundColor: [
          "#38bdf8",
          "#22c55e",
          "#facc15",
          "#f87171",
          "#a78bfa",
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div style={{ height: "260px" }}>
      <Pie
        data={chartData}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: "bottom",
              labels: {
                color: "#e5e7eb",
                font: { size: 12 },
              },
            },
          },
        }}
      />
    </div>
  );
}

export default CategoryPieChart;
