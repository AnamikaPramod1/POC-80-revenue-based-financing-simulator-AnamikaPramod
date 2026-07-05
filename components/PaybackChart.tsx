"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export default function PaybackChart({ data }: any) {
  return (
    <div className="h-[320px] w-full" style={{ minWidth: 0, minHeight: 0 }}>
      <ResponsiveContainer width="100%" height={320}>
        <LineChart data={data}>

          <CartesianGrid strokeDasharray="3 3" opacity={0.12} />

          <XAxis dataKey="month" stroke="#334155" />

          <YAxis stroke="#64748b" />

          <Tooltip
  contentStyle={{
    backgroundColor: "#111827",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "10px",
    color: "#fff",
  }}
  labelStyle={{
    color: "#67e8f9",
  }}
/>

          <Line
            type="monotone"
            dataKey="revenue"
            stroke="#1e40af"
            strokeWidth={3}
            dot={false}
            activeDot={{ r: 5 }}
          />

        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}