"use client";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from "recharts";
import type { KpiResult } from "@/kpis/types";

export function TimeseriesDualWidget({ result }: { result: KpiResult }) {
  const data = (result.series ?? []).map((s) => ({
    label: s.label,
    ca: s.value,
    depenses: s.secondaryValue ?? 0,
  }));
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top: 12, right: 12, bottom: 8, left: 0 }}>
        <CartesianGrid stroke="var(--border)" strokeDasharray="2 4" />
        <XAxis
          dataKey="label"
          tick={{ fontSize: 11, fill: "var(--gray-400)" }}
          axisLine={{ stroke: "var(--border)" }}
          tickLine={{ stroke: "var(--border)" }}
        />
        <YAxis
          tick={{ fontSize: 11, fill: "var(--gray-400)" }}
          axisLine={{ stroke: "var(--border)" }}
          tickLine={{ stroke: "var(--border)" }}
        />
        <Tooltip
          contentStyle={{
            background: "white",
            border: "1px solid var(--border)",
            borderRadius: "10px",
            fontSize: "13px",
            boxShadow: "0 8px 24px rgba(16,24,40,0.08)",
          }}
        />
        <Legend
          wrapperStyle={{ fontSize: "13px", color: "var(--gray-700)" }}
        />
        <Line
          type="monotone"
          name="CA"
          dataKey="ca"
          stroke="#3B82F6"
          strokeWidth={2}
          dot={false}
        />
        <Line
          type="monotone"
          name="Dépenses"
          dataKey="depenses"
          stroke="#F59E0B"
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
