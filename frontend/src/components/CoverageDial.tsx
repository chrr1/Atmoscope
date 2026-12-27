"use client";

import { Leaf } from "lucide-react";

interface CoverageDialProps {
  activeStations: number;
  totalAreas: number;
  highPriorityCount: number;
}

export default function CoverageDial({
  activeStations,
  totalAreas,
  highPriorityCount,
}: CoverageDialProps) {
  const coveredAreas = Math.max(totalAreas - highPriorityCount, 0);
  const coveragePct =
    totalAreas > 0 ? Math.round((coveredAreas / totalAreas) * 100) : 60;

  return (
    <div className="flex flex-col justify-between h-full">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-sm font-bold text-slate-900">
            Monitoring Coverage
          </h2>
          <div className="mt-3 flex items-baseline gap-1">
            <span className="text-3xl font-extrabold tracking-tight text-slate-900">
              {coveragePct}%
            </span>
            <span className="text-xs font-medium text-slate-500">
              terwakili
            </span>
          </div>
          <p className="mt-1 text-[11px] text-slate-500">
            {activeStations} stasiun aktif • {totalAreas} kecamatan
          </p>
        </div>

        {/* Circular Radar / Compass Dial inspired by reference */}
        <div className="relative flex h-28 w-28 shrink-0 items-center justify-center rounded-full border border-slate-200/80 bg-gradient-to-b from-slate-50 to-white shadow-inner">
          <div className="absolute inset-2.5 rounded-full border border-dashed border-slate-200" />
          <span className="absolute top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-800 text-[9px] font-bold text-white">
            U
          </span>
          <span className="absolute bottom-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-800 text-[9px] font-bold text-white">
            S
          </span>
          <span className="absolute left-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-800 text-[9px] font-bold text-white">
            B
          </span>
          <span className="absolute right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-800 text-[9px] font-bold text-white">
            T
          </span>
          <div className="flex h-12 w-12 flex-col items-center justify-center rounded-full bg-white shadow-md">
            <span className="text-xs font-extrabold text-slate-900">
              {coveredAreas}/{totalAreas}
            </span>
            <span className="text-[8px] font-semibold uppercase text-slate-400">
              Area
            </span>
          </div>
        </div>
      </div>

      {/* Soft Green Status Banner */}
      <div className="mt-3 flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-emerald-50 via-emerald-50/60 to-transparent px-3 py-2.5">
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <Leaf className="h-3.5 w-3.5" />
        </div>
        <div className="leading-tight">
          <p className="text-[11px] font-bold text-slate-800">
            Pemantauan Berjalan Baik
          </p>
          <p className="text-[10px] text-slate-500">
            {highPriorityCount} kecamatan butuh evaluasi stasiun tambahan.
          </p>
        </div>
      </div>
    </div>
  );
}
