"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Activity, RefreshCw, ShieldAlert } from "lucide-react";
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
  const [syncing, setSyncing] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const loadLogs = useCallback(() => {
    apiFetch<{ items: SyncLogItem[] }>("/admin/sync-logs")
      .then((res) => setLogs(res.items))
      .catch((err) =>
        setFeedback({
          type: "error",
          text: err instanceof Error ? err.message : "Gagal memuat log",
        })
      );
  }, []);

  useEffect(() => {
    const u = getStoredUser();
    setUser(u);
    if (u?.role === "administrator") {
      loadLogs();
    }
  }, [loadLogs]);

  const handleSyncWaqi = async () => {
    try {
      setSyncing(true);
      setFeedback(null);
      const res = await apiFetch<{ status: string; message: string }>(
        "/admin/sync/waqi",
        { method: "POST" }
      );
      setFeedback({ type: "success", text: res.message });
    } catch (err) {
      setFeedback({
        type: "error",
        text: err instanceof Error ? err.message : "Gagal melakukan sinkronisasi",
      });
    } finally {
      setSyncing(false);
      loadLogs();
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f8fb] pb-12">
      <TopNav />

      <main className="mx-auto mt-6 max-w-[1400px] px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Admin Panel & Data Sync Logs
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Pemantauan sinkronisasi sumber data dan pemicu pengambilan data
              live WAQI.
            </p>
          </div>

          {user?.role === "administrator" && (
            <button
              onClick={handleSyncWaqi}
              disabled={syncing}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-emerald-700 disabled:opacity-50"
            >
              <RefreshCw
                className={`h-4 w-4 ${syncing ? "animate-spin" : ""}`}
              />
              {syncing
                ? "Menyinkronkan WAQI..."
                : "Sync Live WAQI (Solo Manahan)"}
            </button>
          )}
        </div>

        {feedback && (
          <div
            className={`mt-4 rounded-2xl border px-4 py-3 text-xs font-medium ${
              feedback.type === "success"
                ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                : "border-rose-200 bg-rose-50 text-rose-800"
            }`}
          >
            {feedback.text}
          </div>
        )}

        {user?.role !== "administrator" ? (
          <div className="mt-6 flex items-center justify-between rounded-2xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-900">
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
          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs">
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
                    <th className="px-6 py-3">Catatan</th>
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
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-bold uppercase ${
                            log.status === "success"
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-rose-100 text-rose-700"
                          }`}
                        >
                          {log.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-xs text-slate-500">
                        {log.error_message || "Berhasil"}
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
