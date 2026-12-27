# PRODUCT REQUIREMENTS DOCUMENT (PRD)
# Atmoscope
### Urban Air Quality & Monitoring Intelligence Platform

**Versi:** 1.0  
**Status:** Draft – Siap untuk tahap perancangan dan pengembangan  
**Kategori:** Full-Stack Web Application  
**Subtema:** Keberlanjutan Lingkungan  
**Wilayah Implementasi:** Kota Surakarta, Jawa Tengah  
**Target Kompetisi:** ITC 9.0 – Mahasiswa

---

# 1. Ringkasan Produk

## 1.1 Nama Produk

**Atmoscope**

*Urban Air Quality & Monitoring Intelligence Platform*

## 1.2 Deskripsi

Atmoscope merupakan platform berbasis web yang mengintegrasikan data kualitas udara, distribusi penduduk, dan informasi geografis untuk membantu menganalisis kondisi kualitas udara serta mengidentifikasi wilayah yang membutuhkan perhatian lebih dalam pemantauan lingkungan.

Atmoscope tidak hanya menyajikan informasi kualitas udara, tetapi juga mengolah data menjadi informasi yang dapat digunakan sebagai bahan pendukung pengambilan keputusan.

Platform ini berfokus pada tiga permasalahan utama:

1. Informasi kualitas udara masih tersebar pada berbagai sumber.
2. Keterwakilan lokasi pemantauan kualitas udara belum tentu mencakup seluruh wilayah dan distribusi penduduk.
3. Pemerintah dan masyarakat membutuhkan informasi yang lebih mudah dipahami untuk mengevaluasi kondisi lingkungan.

Atmoscope menggabungkan data dari sumber terbuka, pengolahan statistik, analisis geospasial, dan sistem rekomendasi untuk menghasilkan informasi yang lebih berguna.

## 1.3 Visi Produk

Menjadi platform analisis kualitas udara perkotaan yang membantu pemerintah, peneliti, dan masyarakat memahami kondisi lingkungan melalui informasi berbasis data.

## 1.4 Misi Produk

- Mengintegrasikan data kualitas udara dari berbagai sumber.
- Menyediakan visualisasi kondisi kualitas udara secara informatif.
- Menganalisis keterwakilan lokasi pemantauan terhadap distribusi penduduk.
- Mengidentifikasi wilayah yang membutuhkan peningkatan pemantauan.
- Menghasilkan rekomendasi berbasis data sebagai bahan pertimbangan pengelolaan lingkungan.

---

# 2. Latar Belakang dan Permasalahan

Kualitas udara merupakan salah satu aspek penting dalam keberlanjutan lingkungan perkotaan.

Aktivitas transportasi, industri, kegiatan rumah tangga, dan faktor lingkungan dapat memengaruhi konsentrasi polutan di udara.

Di Kota Surakarta, DLH telah melakukan pemantauan kualitas udara melalui AQMS dan passive sampler. Namun, informasi pengukuran yang tersedia berasal dari metode, lokasi, dan periode yang berbeda.

Permasalahan yang ingin diselesaikan Atmoscope bukan sekadar kurangnya informasi mengenai kualitas udara, melainkan bagaimana informasi tersebut dapat diolah menjadi dasar analisis yang lebih bermanfaat.

### 2.1 Permasalahan Utama

**A. Data kualitas udara tersebar**

Informasi pengukuran berasal dari beberapa sumber dan format, sehingga diperlukan proses integrasi dan normalisasi.

**B. Keterwakilan pemantauan belum tentu merata**

Keberadaan alat pemantauan pada beberapa lokasi tidak otomatis menunjukkan bahwa seluruh wilayah perkotaan sudah terwakili.

**C. Informasi belum cukup mendukung penentuan prioritas**

Data pengukuran perlu dikombinasikan dengan informasi penduduk dan geografis agar dapat membantu mengidentifikasi wilayah yang membutuhkan perhatian.

**D. Informasi teknis sulit dipahami masyarakat**

Data konsentrasi polutan dan parameter kualitas udara perlu disajikan dengan penjelasan yang lebih sederhana.

### 2.2 Solusi yang Ditawarkan

Atmoscope menyediakan satu platform terintegrasi untuk:

- Mengumpulkan dan mengelola data kualitas udara.
- Menampilkan kondisi dan riwayat pengukuran.
- Memetakan lokasi pemantauan.
- Menganalisis distribusi penduduk.
- Mengidentifikasi kesenjangan pemantauan.
- Memberikan rekomendasi prioritas lokasi pemantauan.
- Menghasilkan laporan analisis lingkungan.

---

# 3. Target Pengguna

## 3.1 Dinas Lingkungan Hidup (DLH)

Pengguna utama yang dapat memanfaatkan hasil analisis untuk:

- Mengevaluasi data pemantauan kualitas udara.
- Mengidentifikasi wilayah yang belum terwakili.
- Mempertimbangkan lokasi penambahan alat pemantauan.
- Menyusun laporan kondisi lingkungan.

## 3.2 Pemerintah Kecamatan dan Kelurahan

Memanfaatkan informasi untuk memahami kondisi pemantauan lingkungan di wilayah masing-masing.

## 3.3 Peneliti dan Mahasiswa

Mengakses data historis, visualisasi, serta informasi spasial untuk penelitian dan pembelajaran.

## 3.4 Masyarakat

Memperoleh informasi kualitas udara yang lebih mudah dipahami dan mengetahui keterbatasan pemantauan di wilayahnya.

---

# 4. Tujuan dan Indikator Keberhasilan

## 4.1 Tujuan Produk

1. Mengintegrasikan setidaknya dua sumber data kualitas udara yang dapat digunakan secara sah.
2. Menyediakan visualisasi data pengukuran dan riwayatnya.
3. Menampilkan lokasi pemantauan pada peta interaktif.
4. Menghasilkan analisis kesenjangan pemantauan berdasarkan distribusi penduduk.
5. Menghasilkan rekomendasi lokasi prioritas pemantauan.
6. Menyediakan laporan analisis yang dapat diunduh.

## 4.2 Indikator Keberhasilan

| Indikator | Target MVP |
|---|---|
| Sumber data terintegrasi | Minimal 2 sumber yang tervalidasi |
| Data wilayah | 5 kecamatan Surakarta |
| Visualisasi | Dashboard dan peta interaktif |
| Analisis | Minimal 2 jenis analisis |
| Rekomendasi | Daftar lokasi prioritas dengan alasan |
| Laporan | PDF |
| Responsif | Desktop, tablet, dan mobile |
| Transparansi | Sumber, periode, dan status data ditampilkan |

Target tersebut merupakan target pengembangan, bukan klaim bahwa seluruh sumber sudah berhasil diintegrasikan.

---

# 5. Ruang Lingkup Produk

## 5.1 Wilayah Implementasi

Atmoscope versi pertama berfokus pada Kota Surakarta yang terdiri dari lima kecamatan:

1. Laweyan
2. Serengan
3. Pasar Kliwon
4. Jebres
5. Banjarsari

Analisis dapat diturunkan ke tingkat kelurahan apabila data geografis dan statistik penduduk mendukung.

## 5.2 Prinsip Pengembangan

Atmoscope menggunakan tiga lapisan informasi:

**Lapisan 1 – Observed Data**

Data yang berasal langsung dari pengukuran stasiun atau laporan resmi.

**Lapisan 2 – Public Dataset**

Dataset penduduk, batas wilayah, dan informasi geografis yang berasal dari sumber terbuka.

**Lapisan 3 – Analytical Model**

Hasil pengolahan dan analisis yang dilakukan oleh sistem, termasuk perhitungan kesenjangan pemantauan dan rekomendasi lokasi prioritas.

Setiap lapisan harus dibedakan secara jelas agar pengguna tidak menganggap hasil analisis sebagai pengukuran langsung.

---

# 6. Fitur dan Functional Requirements

## 6.1 Air Quality Intelligence Dashboard

**Prioritas: P0 – Wajib**

Dashboard menjadi halaman utama yang menyajikan ringkasan kondisi kualitas udara Surakarta.

### Informasi yang ditampilkan

- Nilai pengukuran PM2.5.
- Nilai PM10 apabila tersedia.
- Parameter polutan lainnya.
- Waktu pengukuran terakhir.
- Sumber data.
- Tren kualitas udara.
- Status ketersediaan data.

### Komponen dashboard

1. Ringkasan kualitas udara.
2. Grafik tren konsentrasi polutan.
3. Perbandingan parameter.
4. Ringkasan lokasi pemantauan.
5. Informasi pembaruan data.
6. Peringatan ketika data tidak tersedia atau sudah kedaluwarsa.

### Interaksi

Pengguna dapat memilih:
- Parameter polutan.
- Rentang waktu.
- Sumber data.
- Lokasi pemantauan.

**Catatan:** data real-time hanya ditampilkan jika sumber menyediakan data terbaru dan berhasil diambil. Data bulanan atau tahunan harus tetap diberi label periode.

## 6.2 Air Quality Monitoring Map

**Prioritas: P0 – Wajib**

Peta interaktif yang menunjukkan lokasi pemantauan kualitas udara.

### Informasi setiap titik

- Nama stasiun atau lokasi.
- Koordinat.
- Jenis alat atau metode pengukuran.
- Parameter yang diukur.
- Periode pengukuran.
- Nilai konsentrasi jika tersedia.
- Sumber data.

### Fitur

- Menampilkan seluruh lokasi pemantauan.
- Filter berdasarkan parameter.
- Filter berdasarkan sumber.
- Filter berdasarkan periode.
- Detail informasi setiap titik.
- Legenda dan keterangan simbol.

### Jenis titik pemantauan

- AQMS.
- Passive sampler.
- Stasiun lain dari sumber data yang tervalidasi.

Jenis alat dan metode harus dibedakan karena frekuensi serta karakteristik pengukurannya tidak sama.

## 6.3 Pollution Trend Analysis

**Prioritas: P0 – Wajib**

Fitur analisis perubahan konsentrasi polutan berdasarkan data historis.

### Fitur

- Grafik tren harian jika data tersedia.
- Grafik tren bulanan.
- Perbandingan periode.
- Perbandingan parameter.
- Identifikasi periode dengan konsentrasi relatif tinggi.
- Ringkasan perubahan data.

### Output

Pengguna dapat mengetahui:
- Periode dengan konsentrasi tertinggi.
- Periode dengan konsentrasi terendah.
- Rata-rata berdasarkan periode yang dipilih.
- Perubahan konsentrasi antarperiode.

Perbandingan hanya dilakukan pada parameter, satuan, metode, dan periode agregasi yang sebanding.

## 6.4 Population Distribution Analysis

**Prioritas: P0 – Wajib**

Fitur untuk memahami distribusi penduduk Surakarta.

### Data

- Jumlah penduduk per kecamatan.
- Jumlah penduduk per kelurahan jika tersedia.
- Distribusi populasi berbasis grid dari WorldPop.

### Fitur

- Peta kepadatan penduduk.
- Perbandingan penduduk antarwilayah.
- Visualisasi distribusi populasi.
- Filter berdasarkan kecamatan.
- Informasi tahun dataset.

### Output

Pengguna dapat mengetahui wilayah dengan konsentrasi penduduk yang relatif tinggi dan melihat distribusinya secara geografis.

## 6.5 Monitoring Gap Analysis

**Prioritas: P0 – Fitur unggulan utama**

Fitur untuk mengidentifikasi kesenjangan keterwakilan pemantauan kualitas udara berdasarkan lokasi stasiun dan distribusi penduduk.

### Permasalahan yang diselesaikan

Tidak semua wilayah memiliki titik pemantauan yang berdekatan. Padahal, distribusi penduduk di perkotaan tidak selalu merata.

Atmoscope menggabungkan lokasi pengukuran dengan distribusi penduduk untuk menemukan area yang perlu mendapatkan perhatian dalam perencanaan pemantauan.

### Indikator analisis

1. Jarak terhadap titik pemantauan terdekat.
2. Kepadatan penduduk.
3. Distribusi populasi di sekitar titik pemantauan.
4. Ketersediaan data pengukuran.
5. Keterwakilan geografis titik pemantauan.

### Output

- Peta wilayah dengan keterwakilan pemantauan relatif rendah.
- Daftar wilayah dengan kesenjangan pemantauan.
- Estimasi penduduk yang berada di area dengan akses informasi pemantauan terbatas.
- Penjelasan indikator yang menyebabkan wilayah tersebut ditandai.

### Contoh hasil

Wilayah A:
- Kepadatan penduduk tinggi.
- Tidak memiliki titik pengukuran yang dekat.
- Belum memiliki informasi pengukuran lokal yang memadai.

Sistem memberikan status:

**Prioritas evaluasi pemantauan: Tinggi**

Artinya wilayah tersebut perlu dipertimbangkan untuk mendapatkan pemantauan lebih lanjut, bukan berarti kualitas udaranya buruk.

## 6.6 Monitoring Priority Recommendation

**Prioritas: P0 – Fitur pembeda**

Fitur rekomendasi lokasi potensial untuk penambahan titik pemantauan.

### Input

- Kepadatan penduduk.
- Jarak terhadap stasiun yang sudah ada.
- Keterwakilan spasial.
- Ketersediaan data.
- Batas wilayah administratif.

### Model penilaian

Sistem menggunakan weighted scoring model:

S_i = w1D_i + w2R_i + w3G_i

Keterangan:

- S_i: skor prioritas wilayah.
- D_i: skor kepadatan penduduk.
- R_i: skor kebutuhan berdasarkan jarak dari stasiun terdekat.
- G_i: skor kesenjangan keterwakilan pemantauan.
- w: bobot setiap indikator.

Semua indikator dinormalisasi terlebih dahulu agar dapat dibandingkan.

Bobot awal ditentukan melalui metodologi yang dijelaskan dalam dokumentasi sistem, lalu diuji dengan analisis sensitivitas.

### Output rekomendasi

Setiap wilayah memiliki:

- Skor prioritas.
- Kategori prioritas.
- Faktor pembentuk skor.
- Alasan rekomendasi.
- Informasi kualitas data.

### Kategori

- Prioritas tinggi.
- Prioritas sedang.
- Prioritas rendah.

Kategori tersebut merupakan klasifikasi internal model, bukan kategori resmi pemerintah.

### Batasan

Rekomendasi Atmoscope merupakan bahan pertimbangan awal. Penentuan lokasi pemasangan alat tetap membutuhkan survei lapangan, evaluasi teknis, dan keputusan pihak berwenang.

## 6.7 Environmental Report Generator

**Prioritas: P1 – Fitur pendukung**

Pengguna dapat membuat laporan analisis berdasarkan data yang tersedia.

### Isi laporan

1. Ringkasan kondisi kualitas udara.
2. Grafik tren polutan.
3. Peta titik pemantauan.
4. Distribusi penduduk.
5. Hasil monitoring gap analysis.
6. Daftar wilayah prioritas.
7. Sumber data.
8. Metodologi dan keterbatasan analisis.

### Format

- PDF.
- CSV untuk data yang dapat diekspor.

Laporan harus mencantumkan tanggal pembuatan dan waktu terakhir pembaruan data.

## 6.8 Public Air Quality Information

**Prioritas: P1**

Halaman informasi publik yang menyajikan:

- Kondisi kualitas udara.
- Penjelasan PM2.5 dan PM10.
- Sumber data.
- Grafik sederhana.
- Edukasi mengenai pencemaran udara dan dampaknya terhadap pelestarian lingkungan.
- Panduan aksi ramah lingkungan dan gaya hidup hijau bagi masyarakat (seperti pengurangan pembakaran sampah terbuka, pemilihan transportasi rendah emisi saat polusi meningkat, dan partisipasi menjaga kualitas udara sekitar).
- Informasi keterbatasan pemantauan.

---

# 7. Fitur di Luar Ruang Lingkup MVP

Fitur berikut tidak menjadi target versi pertama:

1. Prediksi kualitas udara masa depan.
2. Prediksi penyakit akibat polusi.
3. Estimasi paparan personal.
4. Peringatan kesehatan personal.
5. Integrasi sensor IoT buatan sendiri.
6. Pelaporan polusi oleh masyarakat.
7. Sistem pengaduan masyarakat.
8. Peta konsentrasi polusi seluruh kelurahan tanpa validasi pengukuran.
9. Rekomendasi tindakan penegakan hukum terhadap sumber pencemaran.

Fitur-fitur tersebut dapat dipertimbangkan pada versi selanjutnya apabila kebutuhan dan ketersediaan data mendukung.

---

# 8. Kebijakan dan Sumber Data

Atmoscope menggunakan kombinasi API, dataset publik, dan model analisis.

## 8.1 Data Kualitas Udara

### A. DLH Surakarta

Kegunaan:
- Data AQMS.
- Data passive sampler.
- Data historis hasil pengukuran.
- Informasi lokasi pengukuran.

Status:
- Data pengukuran telah ditemukan dalam laporan resmi.
- Akses otomatis ke data mentah AQMS masih perlu diverifikasi.
- Jangan mengklaim tersedia API publik sebelum endpoint berhasil diuji.

### B. WAQI / AQICN

Kegunaan:
- Data kualitas udara dari stasiun Solo Manahan.
- Data polutan dan informasi stasiun.

Endpoint:

`https://api.waqi.info/feed/A416908/?token=YOUR_TOKEN`

Status:
- Membutuhkan token API.
- Penggunaan harus mengikuti ketentuan layanan.
- Riwayat data dan hak penyimpanan perlu diverifikasi.

### C. OpenAQ

Kegunaan:
- Data pengukuran kualitas udara tambahan jika tersedia untuk Surakarta.

Status:
- Menggunakan API v3.
- Memerlukan API key.
- Cakupan lokasi Surakarta harus diuji sebelum dijadikan sumber utama.

### D. BMKG

Kegunaan:
- Data cuaca sebagai informasi pendukung.
- Data PM2.5 jika terdapat stasiun yang relevan.

Status:
- Endpoint PM2.5 BMKG tersedia.
- Jangan menganggap Semarang mewakili Surakarta.

## 8.2 Data Populasi

### WorldPop

Kegunaan:
- Distribusi penduduk berbasis raster.
- Analisis kepadatan penduduk.
- Analisis distribusi populasi dalam area tertentu.

Dataset yang direncanakan:
- WorldPop Indonesia, tahun 2023 atau versi terbaru yang berhasil diverifikasi.
- Resolusi sekitar 100 meter.

Format:
- GeoTIFF.

Catatan:
- Dataset bukan data penduduk real-time.
- Tahun dan metode estimasi wajib ditampilkan.
- Atribusi mengikuti lisensi dataset.

## 8.3 Data Statistik Penduduk

### BPS Kota Surakarta

Kegunaan:
- Jumlah penduduk per kecamatan.
- Jumlah penduduk per kelurahan.
- Validasi agregat data WorldPop.

Jika menggunakan BPS Web API:
- Memerlukan API key.
- Kredensial harus disimpan di backend.
- Penggunaan mengikuti ketentuan BPS.

## 8.4 Data Geospasial

### BIG

Kegunaan:
- Batas administrasi Kota Surakarta.
- Batas kecamatan.
- Batas kelurahan apabila tersedia.

Format yang diutamakan:
- GeoJSON.
- Shapefile.
- GeoPackage.

Data harus diperiksa sistem koordinat, geometri, dan tanggal pembaruannya.

## 8.5 Kebijakan Penggunaan Data

Atmoscope wajib:

1. Mencantumkan sumber setiap dataset.
2. Menyimpan waktu pengambilan data.
3. Menyimpan waktu pengukuran asli.
4. Menghormati lisensi dan ketentuan API.
5. Tidak mengklaim data pihak ketiga sebagai hasil pengukuran sendiri.
6. Tidak mengubah nilai pengukuran tanpa dokumentasi.
7. Membedakan data pengukuran, dataset estimasi, dan hasil model.
8. Menampilkan status jika sumber data gagal diakses.
9. Tidak menggabungkan dua pengukuran berbeda metode seolah-olah identik.

---

# 9. Model Analisis

## 9.1 Data Processing

Setiap data yang masuk akan melalui proses:

1. Data ingestion.
2. Validasi struktur.
3. Normalisasi satuan.
4. Pemeriksaan koordinat.
5. Pemeriksaan timestamp.
6. Penanganan missing values.
7. Penyimpanan data.
8. Pembuatan agregasi analisis.

Data yang gagal validasi tidak boleh langsung digunakan untuk menghasilkan rekomendasi.

## 9.2 Monitoring Coverage Analysis

Analisis ini menjadi inti sistem.

Metode awal:

- Analisis jarak stasiun menggunakan PostGIS.
- Analisis distribusi penduduk menggunakan raster WorldPop.
- Analisis keterwakilan area berdasarkan batas administrasi.
- Identifikasi area dengan jarak tinggi dari stasiun dan kepadatan penduduk tinggi.

Sistem dapat menghitung jumlah penduduk yang berada di luar radius analisis tertentu dari stasiun pemantauan.

Radius tersebut merupakan parameter analisis, bukan batas resmi jangkauan alat.

## 9.3 Priority Scoring Model

Model weighted scoring digunakan untuk menentukan prioritas evaluasi lokasi pemantauan.

Tahapan:

1. Menentukan indikator.
2. Menormalisasi nilai.
3. Menentukan bobot.
4. Menghitung skor.
5. Mengelompokkan kategori.
6. Menyajikan faktor pembentuk skor.
7. Menguji sensitivitas bobot.

Model harus dapat dijelaskan dan tidak boleh menghasilkan rekomendasi tanpa data pendukung.

## 9.4 Validasi Model

Validasi dilakukan dengan:

- Membandingkan hasil agregasi populasi dengan statistik BPS.
- Memeriksa koordinat stasiun.
- Menguji perubahan skor ketika bobot diubah.
- Memastikan area prioritas sesuai indikator yang digunakan.
- Menguji hasil menggunakan beberapa skenario radius pemantauan.

---

# 10. Arsitektur Sistem

## 10.1 Arsitektur yang Direkomendasikan

Frontend:
- Next.js.
- TypeScript.
- Tailwind CSS.
- Leaflet.

Backend:
- FastAPI.
- Python.
- REST API.

Database:
- PostgreSQL.
- PostGIS.

Data processing:
- Pandas.
- GeoPandas.
- Rasterio.
- Shapely.

Visualization:
- Recharts.
- Leaflet.

Deployment:
- Frontend: Vercel.
- Backend: layanan hosting Python yang mendukung proses backend berjalan.
- Database: PostgreSQL dengan ekstensi PostGIS.

### Alasan Pemilihan Teknologi

- **Next.js + TypeScript + Tailwind CSS:** Mendukung *server-side rendering* dan *routing* terstruktur, menjaga konsistensi tipe data (*type safety*), serta mempercepat pembangunan antarmuka responsif di desktop, tablet, dan mobile.
- **FastAPI (Python):** Ringan, berkinerja tinggi, memiliki validasi skema otomatis (Pydantic), serta terintegrasi langsung dengan ekosistem pengolahan data dan geospasial Python.
- **Pandas, GeoPandas, Rasterio, dan Shapely:** Dibutuhkan untuk mengolah data raster kepadatan penduduk (GeoTIFF WorldPop), poligon batas wilayah (GeoJSON/Shapefile), dan normalisasi data polutan secara akurat.
- **PostgreSQL + PostGIS:** Memungkinkan penyimpanan data relasional dan query spasial (jarak stasiun, interseksi wilayah, dan indeks spasial) secara efisien di tingkat basis data.
- **Leaflet & Recharts:** Ringan dan fleksibel untuk visualisasi peta interaktif berbasis *layer* serta grafik tren polutan yang mudah dipahami pengguna awam maupun analis.

## 10.2 Alur Sistem

External Data Sources:

DLH / WAQI / OpenAQ / BMKG / BPS / WorldPop / BIG

↓

Data Ingestion Service

↓

Validation and Normalization

↓

Geospatial and Statistical Processing

↓

PostgreSQL + PostGIS

↓

FastAPI REST API

↓

Next.js Web Application

↓

Dashboard / Map / Analysis / Recommendation / Report

## 10.3 Strategi Pengambilan Data

- API real-time dipanggil melalui backend.
- Dataset statis diunduh dan diproses melalui pipeline.
- Data historis disimpan agar tidak bergantung pada ketersediaan API setiap kali halaman dibuka.
- Penarikan data dilakukan terjadwal sesuai kebijakan sumber.
- Data yang sama tidak perlu diambil berulang tanpa kebutuhan.
- Kegagalan sumber tidak boleh membuat seluruh dashboard berhenti.

Jangan menjalankan proses geospasial berat di Vercel serverless. Proses raster dan analisis spasial sebaiknya dilakukan pada backend atau worker yang mendukung pekerjaan tersebut.

---

# 11. Rancangan Database

Database menggunakan PostgreSQL + PostGIS.

## 11.1 Tabel `data_sources`

Mencatat sumber data.

Kolom:
- id
- name
- provider
- source_type
- endpoint
- license
- attribution
- update_frequency
- is_active
- created_at

## 11.2 Tabel `monitoring_stations`

Mencatat lokasi pemantauan.

Kolom:
- id
- source_id
- station_code
- station_name
- station_type
- latitude
- longitude
- location
- geom
- is_active
- created_at

## 11.3 Tabel `pollutants`

Mencatat jenis polutan.

Kolom:
- id
- code
- name
- default_unit
- description

Contoh:
- PM25
- PM10
- SO2
- NO2
- CO
- O3
- HC

## 11.4 Tabel `air_measurements`

Menyimpan data pengukuran kualitas udara.

Kolom:
- id
- station_id
- pollutant_id
- measured_value
- unit
- measured_at
- fetched_at
- measurement_method
- data_quality_status
- source_record_id

## 11.5 Tabel `administrative_areas`

Mencatat batas wilayah administratif.

Kolom:
- id
- parent_id
- area_code
- area_name
- area_level
- geom

## 11.6 Tabel `population_statistics`

Menyimpan data penduduk berdasarkan wilayah.

Kolom:
- id
- area_id
- population
- year
- source_id

## 11.7 Tabel `population_grids`

Menyimpan metadata grid populasi.

Kolom:
- id
- dataset_name
- dataset_year
- resolution
- file_reference
- source_id
- license

Data raster besar dapat disimpan sebagai file raster di object storage atau menggunakan strategi penyimpanan raster yang sesuai. Jangan memaksakan seluruh piksel menjadi baris database biasa.

## 11.8 Tabel `analysis_runs`

Mencatat setiap proses analisis.

Kolom:
- id
- analysis_type
- algorithm
- parameters
- started_at
- completed_at
- status
- result_summary

## 11.9 Tabel `priority_results`

Menyimpan hasil rekomendasi.

Kolom:
- id
- analysis_run_id
- area_id
- density_score
- distance_score
- coverage_gap_score
- total_score
- priority_level
- explanation

## 11.10 Tabel `data_sync_logs`

Mencatat proses sinkronisasi.

Kolom:
- id
- source_id
- started_at
- completed_at
- records_fetched
- records_inserted
- records_rejected
- status
- error_message

## 11.11 Tabel `users`

Kolom:
- id
- name
- email
- password_hash
- role
- created_at

## 11.12 Tabel `reports`

Kolom:
- id
- user_id
- report_type
- file_path
- created_at

---

# 12. Hak Akses Pengguna

## 12.1 Public User

Dapat:
- Melihat dashboard publik.
- Melihat peta pemantauan.
- Melihat grafik tren.
- Melihat informasi sumber data.
- Melihat hasil analisis yang dipublikasikan.

## 12.2 Analyst

Dapat:
- Melihat seluruh data yang tersedia.
- Memilih parameter analisis.
- Menjalankan analisis.
- Membandingkan periode.
- Menghasilkan laporan.
- Mengevaluasi rekomendasi.

## 12.3 Administrator

Dapat:
- Mengelola pengguna.
- Mengelola sumber data.
- Mengelola konfigurasi integrasi.
- Melihat log sinkronisasi.
- Mengelola dataset.
- Menjalankan sinkronisasi ulang.
- Mengelola konfigurasi model analisis.

Hak akses harus diterapkan di backend, bukan hanya menyembunyikan menu pada frontend.

## 12.4 Akun Khusus Juri dan Seed Data (Kebutuhan Kompetisi)

Sesuai ketentuan penilaian, sistem wajib menyediakan akun demo siap pakai untuk juri (minimal akun `Analyst` dan `Administrator`) yang kredensialnya dicantumkan pada formulir pengumpulan karya. Database harus sudah diisi (*seeded*) dengan data contoh yang tervalidasi sehingga seluruh fitur dashboard, peta, analisis kesenjangan, dan rekomendasi dapat langsung diuji tanpa konfigurasi ulang.

---

# 13. Rancangan Halaman

## 13.1 Landing Page

Isi:
- Pengenalan Atmoscope.
- Ringkasan kondisi kualitas udara.
- Penjelasan manfaat platform.
- Sumber data.
- Akses dashboard.

## 13.2 Dashboard

Isi:
- Ringkasan data.
- Grafik kualitas udara.
- Ringkasan titik pemantauan.
- Informasi pembaruan data.
- Ringkasan analisis prioritas.

## 13.3 Air Quality Map

Isi:
- Peta interaktif.
- Marker stasiun.
- Detail pengukuran.
- Filter parameter.
- Filter waktu.

## 13.4 Population Map

Isi:
- Peta distribusi penduduk.
- Pilihan wilayah.
- Informasi jumlah penduduk.
- Tahun dataset.

## 13.5 Monitoring Gap Analysis

Isi:
- Peta kesenjangan pemantauan.
- Filter kecamatan.
- Indikator analisis.
- Daftar wilayah.
- Informasi metodologi.

## 13.6 Priority Recommendation

Isi:
- Ranking wilayah.
- Skor prioritas.
- Faktor pembentuk skor.
- Penjelasan rekomendasi.
- Detail lokasi.

## 13.7 Historical Analysis

Isi:
- Grafik historis.
- Perbandingan periode.
- Filter parameter.
- Ringkasan statistik.

## 13.8 Reports

Isi:
- Daftar laporan.
- Pembuatan laporan baru.
- Unduh PDF.
- Ekspor CSV.

## 13.9 Admin Panel

Isi:
- Manajemen data.
- Status sinkronisasi.
- Log error.
- Manajemen pengguna.
- Konfigurasi sumber data.
- Status pipeline.

## 13.10 Public Air Quality Information (Edukasi Publik)

Isi:
- Penjelasan sederhana mengenai PM2.5, PM10, dan parameter udara lainnya.
- Informasi dampak polusi udara dan keterbatasan cakupan pemantauan.
- Panduan gaya hidup hijau dan aksi warga untuk mengurangi emisi harian.

## 13.11 Login Page

Isi:
- Form autentikasi untuk role `Analyst` dan `Administrator`.
- Informasi akses publik tanpa login untuk halaman dashboard publik dan edukasi.
- Akses akun demo khusus juri (kredensial disediakan pada formulir pengumpulan lomba).

---

# 14. Non-Functional Requirements

## 14.1 Performance

- Dashboard menampilkan data yang sudah tersimpan di database.
- Query peta menggunakan indeks spasial.
- Dataset besar diproses melalui backend.
- Proses sinkronisasi tidak menghambat permintaan pengguna.
- Pagination digunakan untuk daftar data yang besar.

## 14.2 Security

- Password disimpan menggunakan hashing yang aman.
- API key disimpan pada environment variable backend.
- Validasi input dilakukan di backend.
- Endpoint admin dilindungi autentikasi dan otorisasi.
- CORS dikonfigurasi sesuai domain.
- Rate limiting diterapkan pada endpoint yang diperlukan.

## 14.3 Reliability

- Sistem mencatat kegagalan sinkronisasi.
- Data lama tetap tersedia ketika API eksternal gagal.
- Pengguna diberi informasi jika data sudah kedaluwarsa.
- Proses sinkronisasi mendukung upsert agar tidak membuat duplikasi.

## 14.4 Responsiveness

Aplikasi harus dapat digunakan pada:
- Desktop.
- Tablet.
- Smartphone.

## 14.5 Data Transparency

Setiap visualisasi wajib memiliki:
- Sumber.
- Waktu pengukuran.
- Waktu pengambilan data.
- Satuan.
- Status data.
- Metode pengukuran atau pengolahan.

---

# 15. User Stories dan Acceptance Criteria

## US-01: Melihat kualitas udara

Sebagai masyarakat, saya ingin melihat informasi kualitas udara agar dapat memahami kondisi lingkungan.

Acceptance criteria:
- Pengguna dapat melihat data kualitas udara.
- Sistem menampilkan parameter dan satuan.
- Sistem menampilkan waktu pengukuran.
- Sistem menampilkan sumber data.
- Sistem memberi peringatan jika data kedaluwarsa.

## US-02: Melihat lokasi pemantauan

Sebagai analis, saya ingin melihat titik pemantauan pada peta agar dapat memahami persebarannya.

Acceptance criteria:
- Marker ditampilkan berdasarkan koordinat valid.
- Pengguna dapat membuka detail marker.
- Filter parameter dan sumber berfungsi.
- Jenis metode pengukuran ditampilkan.

## US-03: Menganalisis tren

Sebagai peneliti, saya ingin membandingkan data historis agar dapat memahami perubahan kualitas udara.

Acceptance criteria:
- Pengguna dapat memilih rentang waktu.
- Grafik hanya menggunakan data yang sesuai.
- Sistem menghitung agregasi dengan benar.
- Data yang tidak lengkap diberi penjelasan.

## US-04: Menganalisis kesenjangan pemantauan

Sebagai DLH, saya ingin mengetahui wilayah yang belum terwakili pemantauan agar dapat mempertimbangkan penambahan stasiun.

Acceptance criteria:
- Sistem menggunakan lokasi stasiun yang valid.
- Sistem menggunakan data populasi yang memiliki tahun dan sumber.
- Sistem menghitung jarak dan indikator wilayah.
- Hasil analisis dapat dijelaskan.
- Sistem tidak menyebut wilayah tanpa pengukuran sebagai wilayah tercemar.

## US-05: Melihat rekomendasi lokasi

Sebagai analis, saya ingin melihat wilayah prioritas agar dapat mengevaluasi kebutuhan pemantauan tambahan.

Acceptance criteria:
- Sistem menampilkan skor.
- Sistem menampilkan kategori.
- Sistem menampilkan faktor pembentuk skor.
- Pengguna dapat memahami alasan rekomendasi.
- Bobot dan parameter analisis terdokumentasi.

## US-06: Membuat laporan

Sebagai analis, saya ingin mengunduh laporan agar dapat menggunakannya sebagai bahan evaluasi.

Acceptance criteria:
- Laporan dapat dibuat berdasarkan periode.
- Laporan memuat sumber data.
- Laporan memuat metodologi.
- Laporan memuat keterbatasan.
- File PDF dapat diunduh.

---

# 16. Roadmap Pengembangan

## Phase 1 – Foundation

- Inisialisasi repository.
- Setup frontend dan backend.
- Setup PostgreSQL + PostGIS.
- Setup autentikasi.
- Desain database.
- Setup environment deployment.

## Phase 2 – Data Integration

- Integrasi WAQI.
- Pengujian OpenAQ.
- Pengolahan dataset DLH.
- Pengolahan WorldPop.
- Pengolahan data BPS.
- Pengolahan batas wilayah.
- Implementasi data sync logs.

Catatan: integrasi DLH secara otomatis hanya dilakukan jika akses dan ketentuan datanya memungkinkan. Jika tidak, gunakan dataset resmi yang tersedia dengan label periode dan metode yang jelas.

## Phase 3 – Core Features

- Dashboard kualitas udara.
- Peta titik pemantauan.
- Grafik historis.
- Population distribution map.
- Monitoring gap analysis.

## Phase 4 – Analytical Features

- Priority scoring model.
- Daftar rekomendasi wilayah.
- Penjelasan hasil analisis.
- Validasi model.
- Pengujian sensitivitas bobot.

## Phase 5 – Reporting and Polish

- PDF report generator.
- CSV export.
- Admin panel.
- Responsiveness.
- Security testing.
- Performance testing.
- Dokumentasi.

## Phase 6 – Deployment and Presentation

- Deploy frontend.
- Deploy backend.
- Deploy database.
- Pengujian end-to-end.
- Penyiapan demo.
- Penyiapan proposal.
- Penyiapan dokumentasi teknis.

## 16.1 Rencana Keberlanjutan Pasca-Lomba

1. **Pemakai:** Dinas Lingkungan Hidup (DLH) tingkat kota/kabupaten, pemerintah kecamatan/kelurahan, akademisi/peneliti lingkungan, dan masyarakat umum.
2. **Pemelihara:** Tim pengembang inti sebagai *maintainer* proyek *open-source* atau melalui skema kolaborasi riset bersama program studi/komunitas peduli lingkungan dan instansi daerah.
3. **Strategi Bertahan:** Menggunakan sumber data terbuka dan API gratis/terjangkau, desain *pipeline* data yang modular sehingga mudah direplikasi ke kota lain selain Surakarta, serta infrastruktur *deployment* hemat biaya yang dapat ditingkatkan sesuai kebutuhan instansi.

---

# 17. Prioritas Pengembangan

Metode prioritas: MoSCoW.

| Prioritas | Fitur |
|---|---|
| Must Have | Dashboard kualitas udara |
| Must Have | Integrasi data |
| Must Have | Peta titik pemantauan |
| Must Have | Grafik tren historis |
| Must Have | Peta distribusi penduduk |
| Must Have | Monitoring gap analysis |
| Must Have | Priority recommendation |
| Should Have | PDF report |
| Should Have | CSV export |
| Should Have | Admin panel |
| Should Have | Edukasi masyarakat (Public Air Quality Information) |
| Could Have | Perbandingan wilayah lanjutan |
| Won't Have for MVP | Prediksi polusi masa depan |
| Won't Have for MVP | Prediksi dampak kesehatan |
| Won't Have for MVP | Estimasi paparan personal |

---

# 18. Risiko dan Mitigasi

## 18.1 Keterbatasan Data Pengukuran

Risiko:
Data pengukuran AQMS hanya tersedia pada titik tertentu dan tidak seluruhnya dapat diakses melalui API publik.

Mitigasi:
- Menggunakan sumber tambahan yang sah.
- Memanfaatkan data historis resmi.
- Menyimpan data sesuai lisensi.
- Mengutamakan analisis keterwakilan pemantauan.

## 18.2 Keterbatasan Data Spasial

Risiko:
Jumlah stasiun belum cukup untuk mengestimasi konsentrasi seluruh wilayah.

Mitigasi:
- Tidak memaksakan interpolasi.
- Menampilkan data titik pengukuran.
- Menggunakan monitoring gap analysis.
- Memberikan label data pengamatan dan hasil analisis.

## 18.3 Perubahan API

Risiko:
API eksternal dapat berubah, mengalami gangguan, atau membatasi permintaan.

Mitigasi:
- Data disimpan secara lokal.
- Sinkronisasi dilakukan terjadwal.
- Error logging diterapkan.
- Sistem menggunakan cache dan fallback.

## 18.4 Perbedaan Metode Pengukuran

Risiko:
AQMS dan passive sampler mempunyai karakteristik pengukuran berbeda.

Mitigasi:
- Menyimpan metode pengukuran.
- Tidak mencampur agregasi yang tidak sebanding.
- Menampilkan sumber dan periode.

## 18.5 Rekomendasi Tidak Sesuai Kondisi Lapangan

Risiko:
Hasil model belum mempertimbangkan seluruh faktor teknis lokasi.

Mitigasi:
- Menampilkan rekomendasi sebagai bahan pertimbangan.
- Menyediakan penjelasan skor.
- Menyatakan perlunya validasi lapangan sebelum pemasangan alat.

---

# 19. Batasan dan Asumsi Produk

1. Wilayah analisis versi pertama hanya Kota Surakarta.
2. Data kualitas udara bergantung pada sumber eksternal.
3. Tidak seluruh parameter tersedia pada setiap stasiun.
4. Tidak semua data memiliki frekuensi pengukuran yang sama.
5. Distribusi penduduk merupakan estimasi berdasarkan dataset tertentu.
6. Rekomendasi lokasi bukan keputusan resmi pemerintah.
7. Atmoscope bukan alat diagnosis kesehatan.
8. Tidak ada klaim prediksi polusi sebelum model dan data tervalidasi.
9. Tidak ada klaim bahwa semua kelurahan telah terwakili pengukuran.

---

# 20. Diferensiasi dan Nilai Inovasi

Atmoscope bukan sekadar dashboard pemantauan kualitas udara.

Diferensiasi utamanya adalah menghubungkan informasi kualitas udara dengan distribusi penduduk dan keterwakilan lokasi pemantauan.

Platform ini memberikan tiga jenis informasi yang saling berkaitan:

**1. What is happening?**

Bagaimana kondisi kualitas udara berdasarkan pengukuran yang tersedia?

**2. Where is the monitoring gap?**

Wilayah mana yang belum cukup terwakili oleh titik pemantauan?

**3. Where should monitoring be improved?**

Wilayah mana yang layak dipertimbangkan sebagai prioritas penambahan pemantauan berdasarkan kepadatan penduduk dan kesenjangan informasi?

Dengan pendekatan tersebut, Atmoscope berusaha mengubah data lingkungan menjadi informasi yang dapat mendukung perencanaan dan evaluasi.

---

# 21. Definisi Produk Selesai (Definition of Done)

Atmoscope versi kompetisi dinyatakan selesai apabila:

- [ ] Aplikasi dapat diakses secara publik.
- [ ] Dashboard menampilkan data yang tervalidasi.
- [ ] Minimal dua sumber kualitas udara berhasil diintegrasikan secara sah.
- [ ] Data historis dapat ditampilkan.
- [ ] Peta lokasi pemantauan berfungsi.
- [ ] Peta distribusi penduduk berfungsi.
- [ ] Monitoring gap analysis berhasil dijalankan.
- [ ] Priority scoring menghasilkan rekomendasi yang dapat dijelaskan.
- [ ] Laporan PDF dapat dibuat.
- [ ] Sumber data dan keterbatasan ditampilkan.
- [ ] Sistem memiliki autentikasi dan hak akses yang sesuai.
- [ ] Aplikasi responsif.
- [ ] Tidak ada error kritis.
- [ ] Dokumentasi teknis tersedia.
- [ ] Repository dan demo siap untuk penilaian.

## 21.1 Kesiapan Administrasi & Penilaian ITC 9.0

- [ ] **Validasi Pengguna:** Minimal 3 calon pengguna telah diwawancarai/disurvei atau diuji coba (mencatat siapa, pertanyaan, dan temuan) untuk dilampirkan di proposal.
- [ ] **Akun Khusus Juri:** Akun demo `Analyst`/`Administrator` dan data contoh (*seed data*) siap digunakan dan dicantumkan di formulir pengumpulan karya.
- [ ] **Repository GitHub:** Bersifat publik/dapat diakses juri, memiliki *commit history* bertahap yang mencerminkan proses pengerjaan, serta `README.md` berisi deskripsi, teknologi, dan cara menjalankan proyek.
- [ ] **Video Demo:** Berdurasi 3–5 menit, memuat perkenalan seluruh anggota tim, navigasi, penjelasan teknologi singkat, serta demonstrasi satu alur utama hingga tuntas (diunggah publik di YouTube/Google Drive).
- [ ] **Proposal & Deklarasi AI:** Format PDF sesuai ketentuan (A4, Times New Roman 12 pt, spasi 1,5, margin 4-3-3-3 cm, EYD), dilengkapi surat pernyataan keaslian karya dan deklarasi penggunaan AI.

---

# 22. Kesimpulan

Atmoscope merupakan platform analisis kualitas udara perkotaan yang berfokus pada Kota Surakarta.

Produk ini mengintegrasikan data kualitas udara, data kependudukan, dan informasi geografis untuk membantu pengguna memahami kondisi lingkungan serta mengidentifikasi kesenjangan pemantauan.

Fitur pembeda utamanya adalah Monitoring Gap Analysis dan Monitoring Priority Recommendation, yang mengolah informasi lokasi pemantauan dan distribusi penduduk menjadi rekomendasi wilayah yang perlu dipertimbangkan untuk peningkatan pemantauan.

Dengan mengutamakan transparansi sumber data, metodologi yang dapat dijelaskan, dan analisis yang sesuai dengan ketersediaan data, Atmoscope diharapkan dapat menjadi alat bantu yang bermanfaat bagi pemerintah, peneliti, dan masyarakat dalam mendukung pengelolaan kualitas udara perkotaan.

**Atmoscope — Turning Air Quality Data into Better Environmental Decisions.**