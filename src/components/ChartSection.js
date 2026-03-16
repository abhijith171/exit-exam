import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const data = [
  { name: "Jan", users: 400 },
  { name: "Feb", users: 700 },
  { name: "Mar", users: 500 },
  { name: "Apr", users: 900 },
  { name: "May", users: 1200 }
];

function ChartSection() {
  return (
    <div className="chart">
      <h3>User Growth</h3>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="users" stroke="#4f46e5" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ChartSection;