import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { day: "Mon", attacks: 18 },
  { day: "Tue", attacks: 26 },
  { day: "Wed", attacks: 15 },
  { day: "Thu", attacks: 34 },
  { day: "Fri", attacks: 29 },
  { day: "Sat", attacks: 41 },
  { day: "Sun", attacks: 22 },
];

function AttackChart() {
  return (
    <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6 shadow-lg h-[420px]">
      <h2 className="text-2xl font-bold text-white mb-6">
        Weekly Attack Trend
      </h2>

      <ResponsiveContainer width="100%" height="85%">
        <LineChart data={data}>
          <CartesianGrid stroke="#374151" />

          <XAxis
            dataKey="day"
            stroke="#9CA3AF"
          />

          <YAxis stroke="#9CA3AF" />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="attacks"
            stroke="#3B82F6"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default AttackChart;