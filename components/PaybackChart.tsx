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
    <div className="h-[320px] w-full">
      <ResponsiveContainer width="99%" height={320}>
        <LineChart data={data}>

          <CartesianGrid strokeDasharray="3 3" opacity={0.15} />

          <XAxis dataKey="month" stroke="#08162a" />

          <YAxis stroke="#94a3b8" />

          <Tooltip
            contentStyle={{
              backgroundColor: "#06132d",
              border: "1px solid rgba(255, 255, 255, 0.05)",
              borderRadius: "10px",
              color: "#fff",
            }}
          />

          <Line
            type="monotone"
            dataKey="revenue"
            stroke="#1e40af"
            strokeWidth={3}
            dot={false}
            isAnimationActive={true}
          />

        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}