"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { TrendItem } from "@/lib/api";

interface TrendChartProps {
  data: TrendItem[];
  unit?: string;
}

export default function TrendChart({ data, unit }: TrendChartProps) {
  const displayUnit = unit || data[0]?.unit || "IAQI";
  const formatted = data.map((d) => ({
    date: new Date(d.measured_at).toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
    }),
    value: d.value,
    station: d.station_name || "Stasiun",
  }));

  if (formatted.length === 0) {
    return (
      <div className="flex h-44 items-center justify-center rounded-xl bg-slate-50 text-xs text-slate-400">
        Belum ada data tren untuk parameter ini.
      </div>
    );
  }

  return (
    <div className="h-44 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={formatted}
          margin={{ top: 10, right: 10, left: -24, bottom: 0 }}
        >
          <defs>
            <linearGradient id="atmoAreaFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.28} />
              <stop offset="95%" stopColor="#10b981" stopOpacity={0.03} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 10, fill: "#94a3b8" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 10, fill: "#94a3b8" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              borderRadius: "10px",
              border: "none",
              backgroundColor: "#1e293b",
              color: "#ffffff",
              boxShadow: "0 10px 25px rgba(15,23,42,0.2)",
              fontSize: "11px",
              padding: "8px 12px",
            }}
            itemStyle={{ color: "#34d399", fontWeight: 700 }}
            labelStyle={{ color: "#cbd5e1", marginBottom: "2px" }}
            formatter={(val) => [`${val} ${displayUnit}`, "Nilai"]}
          />
          <Area
            type="stepAfter"
            dataKey="value"
            stroke="#16a34a"
            strokeWidth={2}
            fill="url(#atmoAreaFill)"
            activeDot={{
              r: 4,
              fill: "#16a34a",
              stroke: "#ffffff",
              strokeWidth: 2,
            }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
