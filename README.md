# Dashboard Analisis Dakwah Islam Kejawen – Gus Baha

**Peneliti:** Islana Jati Waluya  
**Jurusan:** S3 Komunikasi Penyiaran Islam  
**Periode:** Oktober 2024 – Mei 2026  
**Sumber Data:** YouTube Comments (3 video Gus Baha)

---

## Cara Menjalankan Lokal

```bash
# 1. Install dependensi
npm install

# 2. Pastikan file data ada
ls data/comments_labeled.csv   # harus ada

# 3. Jalankan dev server
npm run dev

# 4. Buka browser
# http://localhost:3000
```

## Deploy ke Vercel

```bash
# Push ke GitHub dulu
git init
git add .
git commit -m "init: dashboard gus baha"
git remote add origin https://github.com/USERNAME/dashboard-gus-baha.git
git push -u origin main

# Lalu connect repo di vercel.com → New Project → Import
```

## Struktur

```
dashboard-gus-baha/
├── data/
│   └── comments_labeled.csv     ← 1.334 baris, sudah dilabel
├── src/app/
│   ├── page.js                  ← halaman utama
│   ├── layout.js
│   ├── globals.css
│   ├── api/data/route.js        ← server: parse CSV + agregasi
│   └── components/
│       ├── DashboardHeader.js
│       ├── SentimenCharts.js
│       ├── TopikChart.js
│       ├── TimelineBahasaCharts.js
│       ├── TopKomentar.js
│       ├── DataTable.js
│       └── Metodologi.js
├── package.json
├── next.config.js
└── vercel.json
```

## Komponen Wajib

| No | Komponen | Status |
|----|----------|--------|
| 1  | Header dashboard | ✅ |
| 2  | Statistik ringkasan | ✅ |
| 3  | Visualisasi utama (4 chart) | ✅ |
| 4  | Analisis sentimen + contoh | ✅ |
| 6  | Tabel interaktif + filter | ✅ |
| 7  | Catatan metodologis | ✅ |
