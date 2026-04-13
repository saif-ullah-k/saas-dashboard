"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
} from "recharts";

const monthlyData = [
  { month: "Jan", revenue: 4000, expenses: 2400 },
  { month: "Feb", revenue: 5200, expenses: 2800 },
  { month: "Mar", revenue: 4800, expenses: 2600 },
  { month: "Apr", revenue: 6100, expenses: 3200 },
  { month: "May", revenue: 7200, expenses: 3600 },
  { month: "Jun", revenue: 6800, expenses: 3100 },
  { month: "Jul", revenue: 8100, expenses: 3800 },
  { month: "Aug", revenue: 9200, expenses: 4200 },
  { month: "Sep", revenue: 8600, expenses: 3900 },
  { month: "Oct", revenue: 10200, expenses: 4600 },
  { month: "Nov", revenue: 11400, expenses: 5100 },
  { month: "Dec", revenue: 12800, expenses: 5800 },
];

const planData = [
  { name: "Free", value: 420, color: "#94a3b8" },
  { name: "Starter", value: 380, color: "#3b82f6" },
  { name: "Pro", value: 290, color: "#8b5cf6" },
  { name: "Enterprise", value: 80, color: "#f97316" },
];

const userGrowth = [
  { month: "Jan", users: 1200, active: 980 },
  { month: "Feb", users: 1450, active: 1200 },
  { month: "Mar", users: 1680, active: 1350 },
  { month: "Apr", users: 1920, active: 1580 },
  { month: "May", users: 2200, active: 1820 },
  { month: "Jun", users: 2480, active: 2050 },
  { month: "Jul", users: 2800, active: 2320 },
  { month: "Aug", users: 3150, active: 2650 },
  { month: "Sep", users: 3400, active: 2890 },
  { month: "Oct", users: 3780, active: 3210 },
  { month: "Nov", users: 4100, active: 3520 },
  { month: "Dec", users: 4500, active: 3900 },
];

const tooltipStyle = {
  backgroundColor: "#1e293b",
  border: "none",
  borderRadius: "8px",
  color: "#f1f5f9",
};

export default function AnalyticsPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Analytics</h1>
        <p className="text-muted-foreground mt-1">
          Detailed insights about your business performance.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Revenue vs Expenses */}
        <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Revenue vs Expenses</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend />
              <Bar dataKey="revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="expenses" fill="#f97316" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Subscription Distribution */}
        <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">
            Subscription Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={planData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {planData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* User Growth */}
        <div className="bg-card rounded-xl border border-border p-6 shadow-sm xl:col-span-2">
          <h3 className="text-lg font-semibold mb-4">User Growth</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={userGrowth}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend />
              <Line
                type="monotone"
                dataKey="users"
                stroke="#3b82f6"
                strokeWidth={2}
                dot={{ r: 4 }}
              />
              <Line
                type="monotone"
                dataKey="active"
                stroke="#22c55e"
                strokeWidth={2}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
