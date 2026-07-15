import "./ChartSection.css";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Line, Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function ChartSection({ darkMode }) {

  const textColor = darkMode ? "#C7CAD6" : "#6B7280";
  const gridColor = darkMode ? "#262B38" : "#E3E6EE";

  const options = {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: textColor,
        },
      },
    },
    scales: {
      x: {
        ticks: {
          color: textColor,
        },
        grid: {
          color: gridColor,
        },
      },
      y: {
        ticks: {
          color: textColor,
        },
        grid: {
          color: gridColor,
        },
      },
    },
  };

  const lineData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Sales",
        data: [120, 190, 300, 250, 420, 500],
        borderColor: "#3049E0",
        backgroundColor: "#3049E0",
        pointBackgroundColor: "#3049E0",
        tension: 0.4,
      },
    ],
  };

  const barData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Visitors",
        data: [40, 70, 50, 90, 80, 110, 150],
        backgroundColor: "#E28328",
        borderRadius: 4,
      },
    ],
  };

  return (
    <div className="charts">

      <div className="chart-card">
        <h3>Monthly Sales</h3>
        <Line data={lineData} options={options} />
      </div>

      <div className="chart-card">
        <h3>Weekly Visitors</h3>
        <Bar data={barData} options={options} />
      </div>

    </div>
  );
}

export default ChartSection;