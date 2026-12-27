"use client";

import Link from "next/link";
import { Leaf } from "lucide-react";
import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts";
import { PriorityResultItem } from "@/lib/api";

interface PriorityCompareChartProps {
  results: PriorityResultItem[];
}

export default function PriorityCompareChart({
  results,
}: PriorityCompareChartProps) {
  const chartData = results.map((r) => ({
    name: r.area_name?.slice(0, 6) || "Area",
    skor: Math.round(r.total_score * 100),
    ambang: 70,
  }));

  const top = results[0];

  return (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900">
            Priority Monitoring
          </h2>
          <div className="flex items-center gap-3 text-[10px] font-semibold">
            <span className="flex items-center gap-1 text-emerald-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500" /> Skor
            </span>
            <span className="flex items-center gap-1 text-amber-600">
              <span className="h-2 w-2 rounded-full bg-amber-400" /> Ambang
            </span>
          </div>
        </div>

        <div className="mt-2 h-24 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={chartData}
              margin={{ top: 6, right: 6, left: 6, bottom: 0 }}
            >
              <XAxis
                dataKey="name"
                tick={{ fontSize: 9, fill: "#94a3b8" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: "12px",
                  border: "none",
                  boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
                  fontSize: "11px",
                }}
              />
              <Line
                type="monotone"
                dataKey="skor"
                stroke="#10b981"
                strokeWidth={2.5}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="ambang"
                stroke="#eab308"
                strokeWidth={2}
                strokeDasharray="4 4"
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Dark Highlight Pill inspired by reference */}
      <Link
        href="/prioritas"
        className="mt-2 flex items-center justify-between rounded-2xl bg-[#111827] px-4 py-3 text-white transition hover:bg-slate-800"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400">
            <Leaf className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[10px] font-medium text-slate-400">
              Prioritas Evaluasi #1
            </p>
            <p className="text-sm font-bold text-emerald-400">
              {top
                ? `Kec. ${top.area_name} • ${top.total_score.toFixed(2)}`
                : "Memuat..."}
            </p>
          </div>
        </div>
        <span className="rounded-lg bg-white/10 px-2.5 py-1 text-[10px] font-semibold text-white">
          Detail
        </span>
      </Link>
    </div>
  );
}
