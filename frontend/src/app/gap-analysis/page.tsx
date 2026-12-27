"use client";

import { useEffect, useState } from "react";
import { Filter, Layers, MapPin, Users } from "lucide-react";
import SurakartaMap from "@/components/SurakartaMap";
import TopNav from "@/components/TopNav";
import {
  apiFetch,
  AreaItem,
  LatestAnalysisResponse,
  StationItem,
} from "@/lib/api";

export default function GapAnalysisPage() {
  const [stations, setStations] = useState<StationItem[]>([]);
  const [areas, setAreas] = useState<AreaItem[]>([]);
  const [analysis, setAnalysis] = useState<LatestAnalysisResponse | null>(null);
  const [stationType, setStationType] = useState<string>("all");

  useEffect(() => {
    Promise.all([
      apiFetch<{ items: StationItem[] }>("/stations"),
      apiFetch<{ items: AreaItem[] }>("/areas"),
      apiFetch<LatestAnalysisResponse>("/analysis/latest"),
    ])
      .then(([st, ar, an]) => {
        setStations(st.items);
        setAreas(ar.items);
        setAnalysis(an);
      })
      .catch(() => {});
  }, []);

  const filteredStations =
    stationType === "all"
      ? stations
      : stations.filter((s) => s.station_type === stationType);

  const priorityMap = new Map(
    (analysis?.results || []).map((r) => [r.area_id, r])
  );

  return (
    <div className="min-h-screen bg-[#f4f7f5] pb-12">
      <TopNav />

      <main className="mx-auto mt-6 max-w-7xl px-3 sm:px-6">
        <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
              <Layers className="h-3.5 w-3.5" /> Fitur Unggulan — PostGIS Spatial
            </span>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Monitoring Gap & Distribusi Penduduk
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Mengidentifikasi kecamatan padat penduduk yang belum terwakili
              secara memadai oleh stasiun pemantauan kualitas udara.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-sm">
            <Filter className="h-4 w-4 text-slate-500" />
            <select
              value={stationType}
              onChange={(e) => setStationType(e.target.value)}
              className="bg-transparent text-xs font-semibold text-slate-700 outline-none"
            >
              <option value="all">Semua Jenis Stasiun ({stations.length})</option>
              <option value="AQMS">AQMS</option>
              <option value="open_station">Open Station (WAQI)</option>
              <option value="passive_sampler">Passive Sampler</option>
            </select>
          </div>
        </div>

        <div className="rounded-3xl border border-white bg-white p-3 shadow-sm">
          <SurakartaMap
            stations={filteredStations}
            areas={areas}
            priorities={analysis?.results || []}
            heightClass="h-[460px]"
          />
        </div>

        {/* Kecamatan Table */}
        <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-6 py-4">
            <h2 className="text-base font-bold text-slate-900">
              Ringkasan Keterwakilan per Kecamatan
            </h2>
            <p className="text-xs text-slate-500">
              Prioritas tinggi berarti wilayah membutuhkan evaluasi penambahan
              alat pemantauan, bukan berarti kualitas udaranya pasti buruk.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-6 py-3">Kecamatan</th>
                  <th className="px-6 py-3">Penduduk (BPS)</th>
                  <th className="px-6 py-3">Skor Prioritas</th>
                  <th className="px-6 py-3">Status Gap</th>
                  <th className="px-6 py-3">Analisis Indikator</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {areas.map((area) => {
                  const prio = priorityMap.get(area.id);
                  return (
                    <tr key={area.id} className="hover:bg-slate-50/70">
                      <td className="px-6 py-4 font-semibold text-slate-900">
                        <span className="inline-flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-emerald-600" />
                          {area.area_name}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-700">
                        <span className="inline-flex items-center gap-1.5">
                          <Users className="h-3.5 w-3.5 text-slate-400" />
                          {area.population
                            ? `${area.population.toLocaleString("id-ID")} jiwa`
                            : "-"}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-mono font-semibold text-slate-800">
                        {prio ? prio.total_score.toFixed(2) : "-"}
                      </td>
                      <td className="px-6 py-4">
                        {prio && (
                          <span
                            className={`rounded-full px-2.5 py-1 text-xs font-bold uppercase ${
                              prio.priority_level === "tinggi"
                                ? "bg-rose-100 text-rose-700"
                                : prio.priority_level === "sedang"
                                  ? "bg-amber-100 text-amber-700"
                                  : "bg-emerald-100 text-emerald-700"
                            }`}
                          >
                            {prio.priority_level}
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-xs text-slate-600">
                        {prio?.explanation || "-"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
