"use client";

import { LineChart, Line, ResponsiveContainer, XAxis, Tooltip } from "recharts";

export default function ClientLineChart({ data, primaryColor }: { data: any[], primaryColor: string }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data}>
        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#464555" }} />
        <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 8px 16px rgba(0,0,0,0.1)' }} />
        <Line type="monotone" dataKey="traffic" stroke={primaryColor} strokeWidth={4} dot={{ r: 6, fill: primaryColor, strokeWidth: 2, stroke: "#fff" }} activeDot={{ r: 8 }} />
      </LineChart>
    </ResponsiveContainer>
  );
}
