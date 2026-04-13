"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", revenue: 4000, users: 240 },
  { month: "Feb", revenue: 5200, users: 310 },
  { month: "Mar", revenue: 4800, users: 280 },
  { month: "Apr", revenue: 6100, users: 390 },
  { month: "May", revenue: 7200, users: 480 },
  { month: "Jun", revenue: 6800, users: 520 },
  { month: "Jul", revenue: 8100, users: 610 },
  { month: "Aug", revenue: 9200, users: 720 },
  { month: "Sep", revenue: 8600, users: 680 },
  { month: "Oct", revenue: 10200, users: 810 },
  { month: "Nov", revenue: 11400, users: 920 },
  { month: "Dec", revenue: 12800, users: 1050 },
];

export default function RevenueChart() {
  return (
    <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
      <h3 className="text-lg font-semibold mb-4">Revenue Overview</h3>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
          <YAxis stroke="#64748b" fontSize={12} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#1e293b",
              border: "none",
              borderRadius: "8px",
              color: "#f1f5f9",
            }}
            formatter={(value) => [`$${Number(value).toLocaleString()}`, "Revenue"]}
          />
          <Area
            type="monotone"
            dataKey="revenue"
            stroke="#3b82f6"
            fillOpacity={1}
            fill="url(#colorRevenue)"
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
