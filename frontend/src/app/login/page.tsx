"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { KeyRound, LogIn, ShieldCheck } from "lucide-react";
import TopNav from "@/components/TopNav";
import { apiFetch, saveAuth, UserProfile } from "@/lib/api";

interface LoginResponse {
  access_token: string;
  token_type: string;
  user: UserProfile;
}

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submitLogin = async (targetEmail: string, targetPassword: string) => {
    try {
      setLoading(true);
      setError(null);
      const res = await apiFetch<LoginResponse>("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email: targetEmail, password: targetPassword }),
      });
      saveAuth(res.access_token, res.user);
      router.push(res.user.role === "administrator" ? "/admin" : "/prioritas");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login gagal");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    submitLogin(email, password);
  };

  return (
    <div className="min-h-screen bg-[#f4f7f5] pb-12">
      <TopNav />

      <main className="mx-auto mt-10 max-w-md px-4">
        <div className="rounded-3xl border border-white bg-white p-6 shadow-lg sm:p-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
              <KeyRound className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">
                Masuk ke Atmoscope
              </h1>
              <p className="text-xs text-slate-500">
                Akses Analyst, Administrator, & Pengujian Juri
              </p>
            </div>
          </div>

          {error && (
            <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="analyst@atmoscope.id"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50"
            >
              <LogIn className="h-4 w-4" />
              {loading ? "Memverifikasi..." : "Masuk"}
            </button>
          </form>

          {/* Jury Demo Accounts */}
          <div className="mt-6 rounded-2xl border border-emerald-100 bg-emerald-50/70 p-4">
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-900">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              Akun Demo Khusus Juri (1-Klik)
            </div>
            <p className="mt-1 text-[11px] text-emerald-800">
              Gunakan akun di bawah untuk langsung mencoba fitur analisis bobot,
              ekspor PDF/CSV, dan Admin Panel.
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => submitLogin("analyst@atmoscope.id", "Analyst123!")}
                className="rounded-xl bg-white px-3 py-2 text-xs font-semibold text-slate-800 shadow-sm hover:bg-emerald-100"
              >
                Demo Analyst
              </button>
              <button
                type="button"
                onClick={() => submitLogin("admin@atmoscope.id", "Admin123!")}
                className="rounded-xl bg-white px-3 py-2 text-xs font-semibold text-slate-800 shadow-sm hover:bg-emerald-100"
              >
                Demo Admin
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
