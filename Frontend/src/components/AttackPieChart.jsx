import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const data = [
  {
    name: "Normal",
    value: 74,
  },
  {
    name: "Known Attack",
    value: 22,
  },
  {
    name: "Zero-Day",
    value: 4,
  },
];

const COLORS = [
  "#22C55E",
  "#EF4444",
  "#FACC15",
];

function AttackPieChart() {
  return (
    <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6 shadow-lg h-[420px]">

      <h2 className="text-2xl font-bold text-white mb-6">
        Attack Distribution
      </h2>

      <ResponsiveContainer width="100%" height="85%">

        <PieChart>

          <Pie
            data={data}
            cx="50%"
            cy="50%"
            outerRadius={120}
            dataKey="value"
            label
          >
            {data.map((entry, index) => (
              <Cell
                key={index}
                fill={COLORS[index]}
              />
            ))}
          </Pie>

          <Tooltip />

          <Legend />

        </PieChart>

      </ResponsiveContainer>

    </div>
  );
}

export default AttackPieChart;