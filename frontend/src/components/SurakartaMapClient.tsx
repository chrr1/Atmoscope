"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect, useRef } from "react";
import { AreaItem, PriorityResultItem, StationItem } from "@/lib/api";

interface SurakartaMapClientProps {
  stations: StationItem[];
  areas?: AreaItem[];
  priorities?: PriorityResultItem[];
  heightClass?: string;
  showPolygons?: boolean;
  contourMode?: boolean;
}

const PRIORITY_COLORS: Record<string, string> = {
  tinggi: "#ef4444",
  sedang: "#f59e0b",
  rendah: "#10b981",
};

const STATION_BADGE_COLORS: Record<string, string> = {
  AQMS: "#059669",
  open_station: "#10b981",
  passive_sampler: "#f59e0b",
};

// Approximate kecamatan centers in Surakarta for soft organic contour zones
const KECAMATAN_CENTERS: Record<string, [number, number]> = {
  "337201": [-7.565, 110.793], // Laweyan
  "337202": [-7.583, 110.818], // Serengan
  "337203": [-7.578, 110.837], // Pasar Kliwon
  "337204": [-7.554, 110.847], // Jebres
  "337205": [-7.542, 110.814], // Banjarsari
};

export default function SurakartaMapClient({
  stations,
  areas = [],
  priorities = [],
  heightClass = "h-[460px]",
  showPolygons = true,
  contourMode = false,
}: SurakartaMapClientProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [-7.5615, 110.818],
      zoom: 13,
      zoomControl: false,
    });

    L.control.zoom({ position: "bottomright" }).addTo(map);

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 19,
    }).addTo(map);

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const layerGroup = L.layerGroup().addTo(map);

    const priorityMap = new Map<number, PriorityResultItem>();
    for (const p of priorities) {
      priorityMap.set(p.area_id, p);
    }

    if (contourMode && areas.length > 0) {
      // Soft organic concentric gradient zones (no sharp rectangular boxes)
      for (const area of areas) {
        const center = KECAMATAN_CENTERS[area.area_code];
        if (!center) continue;
        const prio = priorityMap.get(area.id);
        const color = prio
          ? PRIORITY_COLORS[prio.priority_level] || "#10b981"
          : "#10b981";

        const outer = L.circle(center, {
          radius: 1750,
          stroke: false,
          fillColor: color,
          fillOpacity: 0.12,
        });
        const inner = L.circle(center, {
          radius: 1050,
          stroke: true,
          color,
          weight: 1,
          opacity: 0.25,
          fillColor: color,
          fillOpacity: 0.18,
        });

        const popText = area.population
          ? area.population.toLocaleString("id-ID")
          : "-";
        const popupHtml = `<div style="min-width:190px;font-family:sans-serif;">
          <div style="font-weight:700;font-size:14px;color:#0f172a;">Kecamatan ${area.area_name}</div>
          <div style="font-size:12px;color:#475569;margin-top:2px;">Penduduk: ${popText} jiwa (${area.population_year || 2024})</div>
          ${
            prio
              ? `<div style="margin-top:4px;font-size:12px;">
                   <strong>Prioritas:</strong> <span style="text-transform:uppercase;color:${color};font-weight:700;">${prio.priority_level}</span> (${prio.total_score.toFixed(2)})
                 </div>`
              : ""
          }
        </div>`;

        inner.bindPopup(popupHtml);
        outer.addTo(layerGroup);
        inner.addTo(layerGroup);
      }
    } else if (showPolygons && areas.length > 0) {
      for (const area of areas) {
        if (!area.geometry) continue;
        const prio = priorityMap.get(area.id);
        const color = prio
          ? PRIORITY_COLORS[prio.priority_level] || "#10b981"
          : "#10b981";

        const geoLayer = L.geoJSON(area.geometry, {
          style: {
            color,
            weight: 1.5,
            opacity: 0.55,
            dashArray: "4 4",
            fillColor: color,
            fillOpacity: 0.16,
          },
        });

        const popText = area.population
          ? area.population.toLocaleString("id-ID")
          : "-";
        const scoreHtml = prio
          ? `<div style="margin-top:4px;font-size:12px;">
               <strong>Prioritas:</strong> <span style="text-transform:uppercase;color:${color};font-weight:700;">${prio.priority_level}</span> (${prio.total_score.toFixed(2)})<br/>
               <span style="color:#475569;">${prio.explanation}</span>
             </div>`
          : "";

        geoLayer.bindPopup(
          `<div style="min-width:190px;font-family:sans-serif;">
            <div style="font-weight:700;font-size:14px;color:#0f172a;">Kecamatan ${area.area_name}</div>
            <div style="font-size:12px;color:#475569;margin-top:2px;">Penduduk: ${popText} jiwa (${area.population_year || 2024})</div>
            ${scoreHtml}
          </div>`
        );

        geoLayer.addTo(layerGroup);
      }
    }

    for (const st of stations) {
      const pinColor = STATION_BADGE_COLORS[st.station_type] || "#059669";
      const icon = L.divIcon({
        className: "atmoscope-station-pin",
        html: `<div style="width:32px;height:32px;border-radius:9999px;background:#ffffff;box-shadow:0 6px 18px rgba(0,0,0,0.18);display:flex;align-items:center;justify-content:center;">
          <div style="width:20px;height:20px;border-radius:9999px;background:${pinColor};display:flex;align-items:center;justify-content:center;">
            <div style="width:6px;height:6px;border-radius:9999px;background:#ffffff;"></div>
          </div>
        </div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      });

      const marker = L.marker([st.latitude, st.longitude], { icon });
      const latestHtml = st.latest_measurement
        ? `<div style="margin-top:6px;padding:6px 8px;background:#f8fafc;border-radius:8px;font-size:12px;">
             <strong>${st.latest_measurement.pollutant}:</strong> ${st.latest_measurement.value} ${st.latest_measurement.unit}<br/>
             <span style="color:#64748b;font-size:11px;">Metode: ${st.latest_measurement.method}</span>
           </div>`
        : `<div style="margin-top:4px;font-size:11px;color:#64748b;">Belum ada pengukuran terbaru</div>`;

      marker.bindPopup(
        `<div style="min-width:210px;font-family:sans-serif;">
          <div style="font-weight:700;font-size:13px;color:#0f172a;">${st.station_name}</div>
          <div style="font-size:11px;color:#64748b;">${st.station_type} • ${st.source?.name || "Sumber Resmi"}</div>
          ${latestHtml}
        </div>`
      );
      marker.addTo(layerGroup);
    }

    return () => {
      layerGroup.remove();
    };
  }, [stations, areas, priorities, showPolygons, contourMode]);

  return <div ref={containerRef} className={`w-full ${heightClass}`} />;
}
