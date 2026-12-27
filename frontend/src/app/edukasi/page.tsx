"use client";

import { useEffect, useState } from "react";
import {
  Bike,
  BookOpen,
  Database,
  Info,
  Leaf,
  Recycle,
  ShieldAlert,
} from "lucide-react";
import TopNav from "@/components/TopNav";
import { apiFetch, DataSourceItem } from "@/lib/api";

export default function EdukasiPage() {
  const [sources, setSources] = useState<DataSourceItem[]>([]);

  useEffect(() => {
    apiFetch<{ items: DataSourceItem[] }>("/sources")
      .then((res) => setSources(res.items))
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-[#f4f7f5] pb-12">
      <TopNav />

      <main className="mx-auto mt-6 max-w-7xl px-3 sm:px-6">
        <div className="mb-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
            <Leaf className="h-3.5 w-3.5" /> Eco-Tech & Transparansi Data
          </span>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Edukasi Kualitas Udara & Gaya Hidup Hijau
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Memahami parameter polusi udara, keterbatasan pemantauan kota, serta
            aksi nyata masyarakat untuk menjaga lingkungan Kota Surakarta.
          </p>
        </div>

        {/* Pollutant Education */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                <BookOpen className="h-5 w-5" />
              </div>
              <h2 className="text-lg font-bold text-slate-900">
                Apa itu PM2.5 dan PM10?
              </h2>
            </div>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <p>
                <strong className="text-slate-900">PM2.5</strong> adalah
                partikel halus di udara berukuran ≤ 2,5 mikrometer (sekitar 30x
                lebih kecil dari diameter rambut manusia). Sumber utamanya
                berasal dari emisi kendaraan bermotor, pembakaran sampah
                terbuka, dan aktivitas industri.
              </p>
              <p>
                <strong className="text-slate-900">PM10</strong> adalah partikel
                kasar berukuran ≤ 10 mikrometer, seperti debu jalanan dan
                aktivitas konstruksi.
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
                <ShieldAlert className="h-5 w-5" />
              </div>
              <h2 className="text-lg font-bold text-slate-900">
                Keterbatasan Pemantauan
              </h2>
            </div>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate-600">
              <li>
                Tidak semua kecamatan di Kota Surakarta memiliki stasiun
                pengukuran kontinu (AQMS).
              </li>
              <li>
                Wilayah tanpa stasiun pemantauan bukan berarti udaranya buruk
                atau bersih—melainkan belum terwakili pengukuran langsung.
              </li>
              <li>
                Atmoscope memisahkan data observasi stasiun dari hasil model
                analisis agar tidak terjadi kesalahpahaman publik.
              </li>
            </ul>
          </div>
        </div>

        {/* Green Lifestyle Actions */}
        <section className="mt-6 rounded-3xl border border-emerald-200/70 bg-gradient-to-r from-emerald-900 to-slate-900 p-6 text-white shadow-md">
          <h2 className="text-lg font-bold">
            Aksi Gaya Hidup Hijau untuk Udara Surakarta Lebih Bersih
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-white/10 p-4 backdrop-blur-sm">
              <Bike className="h-6 w-6 text-emerald-400" />
              <h3 className="mt-2 text-sm font-bold">
                Transportasi Rendah Emisi
              </h3>
              <p className="mt-1 text-xs text-slate-200">
                Pilih berjalan kaki, bersepeda, atau transportasi umum (Batik
                Solo Trans) untuk perjalanan jarak dekat.
              </p>
            </div>
            <div className="rounded-2xl bg-white/10 p-4 backdrop-blur-sm">
              <Recycle className="h-6 w-6 text-emerald-400" />
              <h3 className="mt-2 text-sm font-bold">
                Stop Pembakaran Sampah Terbuka
              </h3>
              <p className="mt-1 text-xs text-slate-200">
                Membakar sampah rumah tangga melepaskan PM2.5 dan gas beracun
                langsung ke lingkungan sekitar.
              </p>
            </div>
            <div className="rounded-2xl bg-white/10 p-4 backdrop-blur-sm">
              <Leaf className="h-6 w-6 text-emerald-400" />
              <h3 className="mt-2 text-sm font-bold">
                Pantau & Edukasi Sekitar
              </h3>
              <p className="mt-1 text-xs text-slate-200">
                Cek tren kualitas udara secara berkala sebelum beraktivitas di
                luar ruangan dan bagikan informasi yang tervalidasi.
              </p>
            </div>
          </div>
        </section>

        {/* Data Sources Transparency */}
        <section className="mt-6 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2">
            <Database className="h-5 w-5 text-emerald-600" />
            <h2 className="text-lg font-bold text-slate-900">
              Transparansi Sumber Data Resmi & Terbuka
            </h2>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {sources.map((src) => (
              <div
                key={src.id}
                className="rounded-2xl border border-slate-100 bg-slate-50 p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-900">
                    {src.name}
                  </span>
                  <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold uppercase text-emerald-700">
                    {src.source_type}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-600">{src.provider}</p>
                <p className="mt-2 flex items-center gap-1 text-[11px] text-slate-500">
                  <Info className="h-3 w-3" /> Update: {src.update_frequency || "-"} •{" "}
                  {src.license || "Open Data"}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
