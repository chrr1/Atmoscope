export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

export interface UserProfile {
  id: number;
  name: string;
  email: string;
  role: "public" | "analyst" | "administrator";
}

export interface DashboardSummary {
  city: string;
  active_stations: number;
  active_sources: number;
  high_priority_areas: number;
  latest_pm25: {
    value: number;
    unit: string;
    measured_at: string;
    method: string;
  } | null;
  latest_pm10: {
    value: number;
    unit: string;
    measured_at: string;
    method: string;
  } | null;
  data_status: string;
  last_updated: string | null;
}

export interface StationItem {
  id: number;
  station_code: string;
  station_name: string;
  station_type: string;
  latitude: number;
  longitude: number;
  location: string | null;
  is_active: boolean;
  source: {
    id: number;
    name: string;
    provider: string;
  } | null;
  latest_measurement: {
    pollutant: string | null;
    value: number;
    unit: string;
    measured_at: string;
    method: string;
  } | null;
}

export interface TrendItem {
  id: number;
  station_id: number;
  station_name: string | null;
  value: number;
  unit: string;
  measured_at: string;
  method: string;
  quality_status: string;
}

export interface AreaItem {
  id: number;
  area_code: string;
  area_name: string;
  area_level: string;
  population: number | null;
  population_year: number | null;
  geometry: GeoJSON.GeoJsonObject | null;
}

export interface PriorityResultItem {
  area_id: number;
  area_code: string | null;
  area_name: string | null;
  population: number | null;
  density_score: number;
  distance_score: number;
  coverage_gap_score: number;
  total_score: number;
  priority_level: "tinggi" | "sedang" | "rendah";
  explanation: string;
}

export interface LatestAnalysisResponse {
  run: {
    id: number;
    analysis_type: string;
    algorithm: string;
    parameters: Record<string, number> | null;
    started_at: string;
    completed_at: string | null;
    status: string;
    result_summary: Record<string, unknown> | null;
  } | null;
  results: PriorityResultItem[];
}

export interface DataSourceItem {
  id: number;
  name: string;
  provider: string;
  source_type: string;
  license: string | null;
  attribution: string | null;
  update_frequency: string | null;
  is_active: boolean;
}

export function getStoredToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("atmoscope_token");
}

export function getStoredUser(): UserProfile | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem("atmoscope_user");
  if (!raw) return null;
  try {
    return JSON.parse(raw) as UserProfile;
  } catch {
    return null;
  }
}

export function saveAuth(token: string, user: UserProfile): void {
  localStorage.setItem("atmoscope_token", token);
  localStorage.setItem("atmoscope_user", JSON.stringify(user));
}

export function clearAuth(): void {
  localStorage.removeItem("atmoscope_token");
  localStorage.removeItem("atmoscope_user");
}

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getStoredToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string> | undefined),
  };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
    cache: "no-store",
  });

  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}));
    throw new Error(errBody.detail || `Request failed (${res.status})`);
  }
  return res.json() as Promise<T>;
}
