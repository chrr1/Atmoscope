"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Download,
  MapPin,
  Radio,
  Sparkles,
  Wind,
} from "lucide-react";
import PriorityBarChart from "@/components/PriorityBarChart";
import SurakartaMap from "@/components/SurakartaMap";
import TopNav from "@/components/TopNav";
import TrendChart from "@/components/TrendChart";
import {
  apiFetch,
  AreaItem,
  DashboardSummary,
  LatestAnalysisResponse,
  StationItem,
  TrendItem,
} from "@/lib/api";

export default function DashboardPage() {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [stations, setStations] = useState<StationItem[]>([]);
  const [areas, setAreas] = useState<AreaItem[]>([]);
  const [analysis, setAnalysis] = useState<LatestAnalysisResponse | null>(null);
  const [trends, setTrends] = useState<TrendItem[]>([]);
  const [pollutant, setPollutant] = useState<"PM25" | "PM10">("PM25");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadDashboard() {
      try {
        setLoading(true);
        const [sumRes, stRes, areaRes, anRes] = await Promise.all([
          apiFetch<DashboardSummary>("/dashboard/summary"),
          apiFetch<{ items: StationItem[] }>("/stations"),
          apiFetch<{ items: AreaItem[] }>("/areas"),
          apiFetch<LatestAnalysisResponse>("/analysis/latest"),
        ]);
        setSummary(sumRes);
        setStations(stRes.items);
        setAreas(areaRes.items);
        setAnalysis(anRes);
        setError(null);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Gagal memuat data dari backend API"
        );
      } finally {
        setLoading(false);
      }
    }
    loadDashboard();
  }, []);

  useEffect(() => {
    apiFetch<{ items: TrendItem[] }>(
      `/measurements/trends?pollutant_code=${pollutant}&days=30`
    )
      .then((res) => setTrends(res.items))
      .catch(() => setTrends([]));
  }, [pollutant]);

  const filteredStations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return stations;
    return stations.filter(
      (s) =>
        s.station_name.toLowerCase().includes(q) ||
        (s.location || "").toLowerCase().includes(q)
    );
  }, [stations, searchQuery]);

  const filteredAreas = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return areas;
    return areas.filter((a) => a.area_name.toLowerCase().includes(q));
  }, [areas, searchQuery]);

  // Last 7 daily readings for the 7-Day Trend Strip
  const sevenDayStrip = useMemo(() => {
    return trends.slice(-7).map((t) => ({
      label: new Date(t.measured_at).toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "short",
      }),
      value: t.value,
    }));
  }, [trends]);

  const topPriority = analysis?.results?.[0];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#dceefb] via-[#eef6fc] to-[#d6ebf9] pb-10">
      <TopNav searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <main className="mx-auto mt-4 max-w-[1400px] px-3 sm:px-6">
        <div className="rounded-3xl border border-white/80 bg-white/75 p-4 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl sm:p-5">
        {/* Sub-Header Strip */}
        <div className="mb-4 flex flex-col justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white px-4 py-2.5 shadow-xs sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-md bg-sky-50 px-2 py-0.5 font-bold uppercase tracking-wide text-sky-700">
              Live Update
            </span>
            <span className="text-slate-600">
              {summary?.active_stations ?? 3} stasiun aktif memantau kualitas
              udara Kota Surakarta.
            </span>
            <Link
              href="/gap-analysis"
              className="inline-flex items-center gap-1 font-semibold text-sky-600 hover:underline"
            >
              Lihat Gap Analysis <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700">
              <MapPin className="h-3.5 w-3.5 text-emerald-600" />
              <span>Surakarta, ID</span>
            </div>
            <Link
              href="/prioritas"
              className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs transition hover:bg-sky-700"
            >
              <Download className="h-3.5 w-3.5" />
              Export
            </Link>
          </div>
        </div>

        {error && (
          <div className="mb-4 flex items-center gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-900">
            <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600" />
            <span>Backend belum terhubung ({error}).</span>
          </div>
        )}

        {/* Main 2-Column Asymmetric Grid */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* LEFT COLUMN (8/12): Map + Bottom 2 Cards */}
          <div className="flex flex-col gap-5 lg:col-span-8">
            {/* Map Card */}
            <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-2 shadow-xs">
              <SurakartaMap
                stations={filteredStations}
                areas={filteredAreas}
                priorities={analysis?.results || []}
                heightClass="h-[360px] sm:h-[420px] rounded-xl"
                contourMode={true}
              />

              {/* Single Clean Alert Badge Top-Left */}
              <div className="pointer-events-auto absolute left-5 top-5 z-10 inline-flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/95 px-3 py-1.5 text-xs font-semibold text-slate-800 shadow-sm backdrop-blur-md">
                <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
                <span>
                  {summary?.high_priority_areas ?? 2} Wilayah Prioritas Tinggi
                </span>
              </div>
            </div>

            {/* Bottom Row (2 Cards) */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
              {/* Monitoring Gap Alert Card */}
              <div className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs md:col-span-5">
                <div>
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-bold text-slate-900">
                      Monitoring Gap Alert
                    </h2>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                      Surakarta
                    </span>
                  </div>

                  <div className="mt-3 rounded-xl border border-amber-200/70 bg-amber-50/70 p-3 text-xs leading-relaxed text-amber-900">
                    {topPriority
                      ? `Kec. ${topPriority.area_name} memiliki skor prioritas tertinggi (${topPriority.total_score.toFixed(2)}) karena kepadatan penduduk tinggi dan belum memiliki stasiun lokal.`
                      : "Memuat evaluasi kesenjangan pemantauan..."}
                  </div>

                  <div className="mt-4 space-y-2.5 text-xs">
                    <div className="flex items-center justify-between text-slate-600">
                      <span className="flex items-center gap-2 uppercase tracking-wide text-[10px] font-semibold text-slate-400">
                        <Radio className="h-3.5 w-3.5 text-sky-500" /> Stasiun
                        Aktif
                      </span>
                      <span className="font-bold text-slate-900">
                        {summary?.active_stations ?? 3} Titik
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-slate-600">
                      <span className="flex items-center gap-2 uppercase tracking-wide text-[10px] font-semibold text-slate-400">
                        <Wind className="h-3.5 w-3.5 text-emerald-500" /> Sumber
                        Data
                      </span>
                      <span className="font-bold text-slate-900">
                        {summary?.active_sources ?? 5} Terintegrasi
                      </span>
                    </div>
                  </div>
                </div>

                <Link
                  href="/prioritas"
                  className="mt-4 block w-full rounded-xl border border-slate-200 bg-slate-50 py-2 text-center text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
                >
                  Generate Environmental Report
                </Link>
              </div>

              {/* Air Quality Trends Card */}
              <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs md:col-span-7">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <h2 className="text-sm font-bold text-slate-900">
                      Air Quality Trends
                    </h2>
                    <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                      Tervalidasi
                    </span>
                  </div>
                  <div className="flex rounded-lg bg-slate-100 p-0.5 text-[10px] font-bold">
                    <button
                      onClick={() => setPollutant("PM25")}
                      className={`rounded-md px-2.5 py-1 transition ${
                        pollutant === "PM25"
                          ? "bg-white text-slate-900 shadow-xs"
                          : "text-slate-500"
                      }`}
                    >
                      PM2.5
                    </button>
                    <button
                      onClick={() => setPollutant("PM10")}
                      className={`rounded-md px-2.5 py-1 transition ${
                        pollutant === "PM10"
                          ? "bg-white text-slate-900 shadow-xs"
                          : "text-slate-500"
                      }`}
                    >
                      PM10
                    </button>
                  </div>
                </div>

                <TrendChart data={trends} />
              </div>
            </div>
          </div>

          {/* RIGHT SIDEBAR COLUMN (4/12): Detail Overview */}
          <div className="flex flex-col gap-4 lg:col-span-4">
            <div className="flex items-center justify-between px-1">
              <h2 className="text-sm font-bold text-slate-900">
                Detail Overview
              </h2>
              <span className="text-xs text-slate-500">
                Kota Surakarta, ID
              </span>
            </div>

            {/* Card 1: Current Air Quality */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-sky-600">
                  <Wind className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Konsentrasi PM2.5 Terbaru
                  </p>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl font-extrabold text-slate-900">
                      {loading
                        ? "..."
                        : summary?.latest_pm25
                          ? summary.latest_pm25.value
                          : "-"}
                    </span>
                    <span className="text-xs font-medium text-slate-500">
                      {summary?.latest_pm25?.unit || "µg/m³"}
                    </span>
                  </div>
                </div>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-slate-500">
                Pengukuran tervalidasi dari stasiun aktif Surakarta. Data
                observasi dipisahkan secara tegas dari hasil model analisis.
              </p>

              <div className="mt-4 grid grid-cols-3 gap-2 border-t border-slate-100 pt-3 text-xs">
                <div>
                  <p className="text-[10px] font-semibold uppercase text-slate-400">
                    PM10
                  </p>
                  <p className="mt-0.5 font-bold text-slate-900">
                    {summary?.latest_pm10
                      ? `${summary.latest_pm10.value} ${summary.latest_pm10.unit}`
                      : "-"}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase text-slate-400">
                    Metode
                  </p>
                  <p className="mt-0.5 font-bold text-slate-900">
                    {summary?.latest_pm25?.method || "AQMS"}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase text-slate-400">
                    Status
                  </p>
                  <p className="mt-0.5 font-bold text-emerald-600">
                    {summary?.data_status === "stale" ? "Stale" : "Valid"}
                  </p>
                </div>
              </div>

              <Link
                href="/gap-analysis"
                className="mt-4 flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                <span>View Details</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Card 2: 7-Day Trend Strip */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900">
                  Tren 7 Hari Terakhir
                </h3>
                <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                  {pollutant}
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                Ringkasan nilai harian dari stasiun pemantauan Surakarta.
              </p>

              <div className="mt-3 grid grid-cols-7 gap-1 text-center">
                {sevenDayStrip.length > 0 ? (
                  sevenDayStrip.map((d, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl bg-slate-50 px-1 py-2"
                    >
                      <p className="text-[9px] font-medium text-slate-400">
                        {d.label}
                      </p>
                      <p className="mt-1 text-xs font-bold text-slate-800">
                        {d.value}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="col-span-7 py-3 text-xs text-slate-400">
                    Memuat data 7 hari...
                  </p>
                )}
              </div>

              <Link
                href="/prioritas"
                className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                <Sparkles className="h-3.5 w-3.5 text-sky-600" />
                Simulasi Bobot & Analisis
              </Link>
            </div>

            {/* Card 3: Priority Score Overview (Bar Chart) */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
              <h3 className="text-sm font-bold text-slate-900">
                Skor Prioritas Kecamatan
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                Skor gabungan kepadatan penduduk, jarak stasiun, dan gap.
              </p>

              <div className="mt-3">
                <PriorityBarChart results={analysis?.results || []} />
              </div>

              <Link
                href="/prioritas"
                className="mt-3 flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                <span>View Details</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
        </div>
      </main>
    </div>
  );
}
