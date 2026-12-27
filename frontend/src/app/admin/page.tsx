"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Activity, ShieldAlert } from "lucide-react";
import TopNav from "@/components/TopNav";
import { apiFetch, getStoredUser, UserProfile } from "@/lib/api";

interface SyncLogItem {
  id: number;
  source_name: string | null;
  started_at: string;
  completed_at: string | null;
  records_fetched: number;
  records_inserted: number;
  records_rejected: number;
  status: string;
  error_message: string | null;
}

export default function AdminPage() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [logs, setLogs] = useState<SyncLogItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const u = getStoredUser();
    setUser(u);
    if (u?.role === "administrator") {
      apiFetch<{ items: SyncLogItem[] }>("/admin/sync-logs")
        .then((res) => setLogs(res.items))
        .catch((err) =>
          setError(err instanceof Error ? err.message : "Gagal memuat log")
        );
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#f4f7f5] pb-12">
      <TopNav />

      <main className="mx-auto mt-6 max-w-7xl px-3 sm:px-6">
        <h1 className="text-2xl font-bold text-slate-900">
          Admin Panel & Data Sync Logs
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Pemantauan sinkronisasi sumber data dan status integrasi backend.
        </p>

        {user?.role !== "administrator" ? (
          <div className="mt-6 flex items-center justify-between rounded-3xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-900">
            <div className="flex items-center gap-2">
              <ShieldAlert className="h-5 w-5" />
              <span>Halaman ini khusus role Administrator.</span>
            </div>
            <Link
              href="/login"
              className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white"
            >
              Login Admin
            </Link>
          </div>
        ) : (
          <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
            {error && (
              <div className="bg-rose-50 px-6 py-3 text-xs text-rose-700">
                {error}
              </div>
            )}
            <div className="flex items-center gap-2 border-b border-slate-100 px-6 py-4">
              <Activity className="h-4 w-4 text-emerald-600" />
              <h2 className="text-base font-bold text-slate-900">
                Riwayat Sinkronisasi Data
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="px-6 py-3">Sumber</th>
                    <th className="px-6 py-3">Waktu</th>
                    <th className="px-6 py-3">Fetched</th>
                    <th className="px-6 py-3">Inserted</th>
                    <th className="px-6 py-3">Rejected</th>
                    <th className="px-6 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {logs.map((log) => (
                    <tr key={log.id}>
                      <td className="px-6 py-4 font-semibold text-slate-900">
                        {log.source_name || "-"}
                      </td>
                      <td className="px-6 py-4 text-xs text-slate-500">
                        {new Date(log.started_at).toLocaleString("id-ID")}
                      </td>
                      <td className="px-6 py-4 font-mono">
                        {log.records_fetched}
                      </td>
                      <td className="px-6 py-4 font-mono text-emerald-700">
                        {log.records_inserted}
                      </td>
                      <td className="px-6 py-4 font-mono text-rose-600">
                        {log.records_rejected}
                      </td>
                      <td className="px-6 py-4">
                        <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-bold uppercase text-emerald-700">
                          {log.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
