import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

function ChartCard() {
  const data = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Detected Threats",
        data: [12, 18, 9, 24, 15, 28, 20],
        borderColor: "#3B82F6",
        backgroundColor: "rgba(59,130,246,0.2)",
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: "#ffffff",
        },
      },
    },
    scales: {
      x: {
        ticks: { color: "#9CA3AF" },
        grid: { color: "#374151" },
      },
      y: {
        ticks: { color: "#9CA3AF" },
        grid: { color: "#374151" },
      },
    },
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 shadow-xl shadow-slate-950/20">
      <div className="mb-5 flex items-center justify-between"><h2 className="text-lg font-semibold">
        Live Threat Trend
      </h2><span className="rounded-full bg-blue-500/10 px-2.5 py-1 text-xs font-medium text-blue-300">7 days</span></div>
      <div className="h-64 sm:h-72"><Line data={data} options={{...options, maintainAspectRatio: false}} /></div>
    </div>
  );
}

export default ChartCard;
