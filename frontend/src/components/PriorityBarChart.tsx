"use client";

import {
  Bar,
  BarChart,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts";
import { PriorityResultItem } from "@/lib/api";

interface PriorityBarChartProps {
  results: PriorityResultItem[];
}

export default function PriorityBarChart({ results }: PriorityBarChartProps) {
  const data = results.map((r) => ({
    name: r.area_name || "-",
    short: (r.area_name || "-").slice(0, 6),
    score: Math.round(r.total_score * 100),
    level: r.priority_level,
  }));

  if (data.length === 0) {
    return (
      <div className="flex h-28 items-center justify-center rounded-xl bg-slate-50 text-xs text-slate-400">
        Memuat skor prioritas...
      </div>
    );
  }

  return (
    <div className="h-28 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 6, right: 4, left: 4, bottom: 0 }}>
          <XAxis
            dataKey="short"
            tick={{ fontSize: 10, fill: "#64748b" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              borderRadius: "10px",
              border: "none",
              backgroundColor: "#1e293b",
              color: "#ffffff",
              fontSize: "11px",
              padding: "6px 10px",
            }}
            formatter={(val) => [`${val} / 100`, "Skor Prioritas"]}
            labelFormatter={(_, payload) =>
              payload?.[0]?.payload?.name
                ? `Kec. ${payload[0].payload.name}`
                : ""
            }
          />
          <Bar dataKey="score" radius={[6, 6, 0, 0]} maxBarSize={28}>
            {data.map((entry, idx) => (
              <Cell
                key={idx}
                fill={
                  entry.level === "tinggi"
                    ? "#0ea5e9"
                    : entry.level === "sedang"
                      ? "#38bdf8"
                      : "#bae6fd"
                }
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
