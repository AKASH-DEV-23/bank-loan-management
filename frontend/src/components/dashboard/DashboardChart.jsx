import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const data = [
  {
    month: "Jan",
    loans: 12,
    repayments: 8,
  },

  {
    month: "Feb",
    loans: 18,
    repayments: 12,
  },

  {
    month: "Mar",
    loans: 25,
    repayments: 17,
  },

  {
    month: "Apr",
    loans: 22,
    repayments: 19,
  },

  {
    month: "May",
    loans: 35,
    repayments: 28,
  },

  {
    month: "Jun",
    loans: 30,
    repayments: 24,
  },
];

function DashboardChart() {
  return (
    <div className="rounded-3xl border border-white/10 bg-linear-to-br from-slate-900 to-black p-6 shadow-xl">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white">Loan Analytics</h2>

        <p className="text-slate-400 mt-2">Monthly approvals & repayments</p>
      </div>

      <div className="h-87.5">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />

            <XAxis dataKey="month" stroke="#94a3b8" />

            <YAxis stroke="#94a3b8" />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="loans"
              stroke="#2563eb"
              strokeWidth={4}
            />

            <Line
              type="monotone"
              dataKey="repayments"
              stroke="#22c55e"
              strokeWidth={4}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default DashboardChart;
