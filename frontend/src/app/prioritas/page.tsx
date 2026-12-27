"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Download,
  FileSpreadsheet,
  Play,
  Sliders,
  Sparkles,
} from "lucide-react";
import TopNav from "@/components/TopNav";
import {
  API_BASE_URL,
  apiFetch,
  getStoredToken,
  getStoredUser,
  LatestAnalysisResponse,
  UserProfile,
} from "@/lib/api";

export default function PriorityPage() {
  const [analysis, setAnalysis] = useState<LatestAnalysisResponse | null>(null);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [w1, setW1] = useState(0.4);
  const [w2, setW2] = useState(0.35);
  const [w3, setW3] = useState(0.25);
  const [running, setRunning] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    setUser(getStoredUser());
    apiFetch<LatestAnalysisResponse>("/analysis/latest")
      .then(setAnalysis)
      .catch(() => {});
  }, []);

  const weightSum = Number((w1 + w2 + w3).toFixed(2));

  const handleRunAnalysis = async () => {
    if (Math.abs(weightSum - 1.0) > 0.01) {
      setMessage("Total bobot (w1 + w2 + w3) harus sama dengan 1.00");
      return;
    }
    try {
      setRunning(true);
      setMessage(null);
      const res = await apiFetch<LatestAnalysisResponse>("/analysis/run", {
        method: "POST",
        body: JSON.stringify({
          w1_density: w1,
          w2_distance: w2,
          w3_gap: w3,
          radius_km: 2.0,
        }),
      });
      setAnalysis(res);
      setMessage(
        "Analisis PostGIS & Weighted Scoring berhasil dijalankan ulang!"
      );
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Gagal menjalankan model");
    } finally {
      setRunning(false);
    }
  };

  const handleDownload = async (type: "pdf" | "csv") => {
    const token = getStoredToken();
    if (!token) {
      setMessage("Silakan login sebagai Analyst/Admin untuk mengunduh laporan.");
      return;
    }
    const res = await fetch(`${API_BASE_URL}/reports/export/${type}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) {
      setMessage("Gagal mengunduh laporan.");
      return;
    }
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download =
      type === "pdf"
        ? "atmoscope_environmental_report.pdf"
        : "atmoscope_priority_report.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#f4f7f5] pb-12">
      <TopNav />

      <main className="mx-auto mt-6 max-w-7xl px-3 sm:px-6">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">
              <Sparkles className="h-3.5 w-3.5 text-emerald-400" /> Weighted
              Scoring Model
            </span>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Rekomendasi Lokasi Prioritas Pemantauan
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Skor dihitung dari kepadatan penduduk (w₁), jarak stasiun terdekat
              (w₂), dan kesenjangan cakupan (w₃).
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => handleDownload("csv")}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-sm hover:bg-slate-50"
            >
              <FileSpreadsheet className="h-4 w-4 text-emerald-600" />
              Ekspor CSV
            </button>
            <button
              onClick={() => handleDownload("pdf")}
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-slate-800"
            >
              <Download className="h-4 w-4 text-emerald-400" />
              Unduh Laporan PDF
            </button>
          </div>
        </div>

        {message && (
          <div className="mb-4 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
            {message}
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Sensitivity Analysis / Weight Sliders */}
          <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2">
              <Sliders className="h-4 w-4 text-emerald-600" />
              <h2 className="text-base font-bold text-slate-900">
                Uji Sensitivitas Bobot
              </h2>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Formula: Sᵢ = w₁Dᵢ + w₂Rᵢ + w₃Gᵢ
            </p>

            <div className="mt-5 space-y-4 text-xs">
              <div>
                <div className="mb-1 flex justify-between font-semibold">
                  <span>w₁ Kepadatan Penduduk</span>
                  <span>{w1.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={w1}
                  onChange={(e) => setW1(Number(e.target.value))}
                  className="w-full accent-emerald-600"
                />
              </div>

              <div>
                <div className="mb-1 flex justify-between font-semibold">
                  <span>w₂ Jarak Stasiun Terdekat</span>
                  <span>{w2.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={w2}
                  onChange={(e) => setW2(Number(e.target.value))}
                  className="w-full accent-emerald-600"
                />
              </div>

              <div>
                <div className="mb-1 flex justify-between font-semibold">
                  <span>w₃ Kesenjangan Cakupan</span>
                  <span>{w3.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={w3}
                  onChange={(e) => setW3(Number(e.target.value))}
                  className="w-full accent-emerald-600"
                />
              </div>

              <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 font-semibold">
                <span>Total Bobot</span>
                <span
                  className={
                    Math.abs(weightSum - 1.0) <= 0.01
                      ? "text-emerald-700"
                      : "text-rose-600"
                  }
                >
                  {weightSum.toFixed(2)} / 1.00
                </span>
              </div>
            </div>

            {user && (user.role === "analyst" || user.role === "administrator") ? (
              <button
                onClick={handleRunAnalysis}
                disabled={running}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-50"
              >
                <Play className="h-4 w-4" />
                {running ? "Menghitung PostGIS..." : "Jalankan Model Ulang"}
              </button>
            ) : (
              <div className="mt-5 rounded-2xl bg-slate-50 p-3 text-xs text-slate-600">
                Ingin menguji ulang model secara langsung?{" "}
                <Link
                  href="/login"
                  className="font-semibold text-emerald-700 underline"
                >
                  Login dengan akun Demo Juri
                </Link>
                .
              </div>
            )}
          </div>

          {/* Ranking Cards */}
          <div className="space-y-3 lg:col-span-2">
            {(analysis?.results || []).map((item, idx) => (
              <div
                key={item.area_id}
                className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                      #{idx + 1}
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-slate-900">
                        Kecamatan {item.area_name}
                      </h3>
                      <p className="text-xs text-slate-500">
                        Populasi:{" "}
                        {item.population
                          ? `${item.population.toLocaleString("id-ID")} jiwa`
                          : "-"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className="text-[11px] uppercase text-slate-400">
                        Skor Total
                      </p>
                      <p className="font-mono text-lg font-extrabold text-slate-900">
                        {item.total_score.toFixed(2)}
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold uppercase ${
                        item.priority_level === "tinggi"
                          ? "bg-rose-100 text-rose-700"
                          : item.priority_level === "sedang"
                            ? "bg-amber-100 text-amber-700"
                            : "bg-emerald-100 text-emerald-700"
                      }`}
                    >
                      {item.priority_level}
                    </span>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-2 rounded-2xl bg-slate-50 p-3 text-center text-xs">
                  <div>
                    <p className="text-slate-500">Kepadatan (Dᵢ)</p>
                    <p className="font-mono font-bold text-slate-800">
                      {item.density_score.toFixed(2)}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-500">Jarak (Rᵢ)</p>
                    <p className="font-mono font-bold text-slate-800">
                      {item.distance_score.toFixed(2)}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-500">Kesenjangan (Gᵢ)</p>
                    <p className="font-mono font-bold text-slate-800">
                      {item.coverage_gap_score.toFixed(2)}
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-xs text-slate-600">
                  {item.explanation}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
