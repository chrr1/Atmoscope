# Atmoscope — Urban Air Quality & Monitoring Intelligence Platform

**Atmoscope** adalah platform web full-stack berbasis analisis geospasial untuk memantau kondisi kualitas udara perkotaan, menganalisis keterwakilan stasiun pemantauan terhadap distribusi penduduk (*Monitoring Gap Analysis*), dan menghasilkan rekomendasi prioritas penambahan titik pemantauan (*Monitoring Priority Recommendation*) di **Kota Surakarta**.

> Proyek ini dikembangkan untuk kompetisi **ITC 9.0 (IT Competition 2027) — Kategori Mahasiswa (Full-Stack Web Application)** pada subtema **Keberlanjutan Lingkungan (Eco-Tech)**.

---

## Fitur Utama

1. **Air Quality Intelligence Dashboard** — Ringkasan kondisi kualitas udara (PM2.5, PM10, dll.), tren polutan, status data, serta informasi sumber dan waktu pembaruan.
2. **Air Quality Monitoring Map** — Peta interaktif lokasi stasiun pemantauan (AQMS, passive sampler, stasiun terbuka) dengan filter parameter, sumber, dan periode.
3. **Population Distribution Analysis** — Visualisasi kepadatan dan distribusi penduduk per kecamatan di Kota Surakarta.
4. **Monitoring Gap Analysis** — Analisis kesenjangan keterwakilan pemantauan berdasarkan jarak stasiun dan kepadatan penduduk.
5. **Monitoring Priority Recommendation** — Model *weighted scoring* ($S_i = w_1 D_i + w_2 R_i + w_3 G_i$) untuk menentukan wilayah prioritas evaluasi pemantauan beserta faktor pembentuk skornya.
6. **Public Air Quality Information** — Halaman edukasi publik mengenai kualitas udara dan panduan gaya hidup hijau.
7. **Environmental Report Generator & Admin Panel** — Ekspor laporan analisis (PDF/CSV) serta manajemen sumber data dan log sinkronisasi.

---

## Teknologi yang Digunakan

- **Frontend:** Next.js (App Router), TypeScript, Tailwind CSS, Leaflet, Recharts
- **Backend:** FastAPI (Python), SQLAlchemy, GeoAlchemy2, Pandas, GeoPandas, Shapely
- **Database:** PostgreSQL + PostGIS
- **Deployment:** Vercel (Frontend), Python Cloud Hosting + Managed PostgreSQL/PostGIS (Backend & Database)

---

## Struktur Proyek

```text
Atmoscope/
├── frontend/          # Aplikasi web Next.js (TypeScript + Tailwind CSS)
├── backend/           # REST API & mesin analisis geospasial (FastAPI)
├── panduan/           # Guidebook lomba dan Product Requirements Document (PRD)
├── docker-compose.yml # PostgreSQL + PostGIS untuk pengembangan lokal
└── README.md
```

---

## Cara Menjalankan Proyek (Lokal)

### Prasyarat
- **Node.js** >= 20
- **Python** >= 3.11
- **PostgreSQL + PostGIS** (dapat dijalankan via Docker atau instalasi lokal/cloud)

### 1. Jalankan Database (PostgreSQL + PostGIS)
Jika menggunakan Docker:
```bash
docker compose up -d
```

### 2. Jalankan Backend (FastAPI)
```bash
cd backend
python -m venv .venv
# Windows PowerShell:
.\.venv\Scripts\Activate.ps1
# Linux/macOS:
# source .venv/bin/activate

pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --port 8000
```
API docs tersedia di `http://localhost:8000/docs`.

### 3. Jalankan Frontend (Next.js)
```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```
Aplikasi web tersedia di `http://localhost:3000`.
