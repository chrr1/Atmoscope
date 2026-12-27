"use client";

import dynamic from "next/dynamic";
import { AreaItem, PriorityResultItem, StationItem } from "@/lib/api";

const SurakartaMapClient = dynamic(() => import("./SurakartaMapClient"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full min-h-[420px] w-full items-center justify-center bg-slate-100 text-sm text-slate-500">
      Memuat peta interaktif Kota Surakarta...
    </div>
  ),
});

interface SurakartaMapProps {
  stations: StationItem[];
  areas?: AreaItem[];
  priorities?: PriorityResultItem[];
  heightClass?: string;
  showPolygons?: boolean;
  contourMode?: boolean;
}

export default function SurakartaMap(props: SurakartaMapProps) {
  return <SurakartaMapClient {...props} />;
}
