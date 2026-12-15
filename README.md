# Bayu Nurhadiyanto — Hybrid Creative Technologist Portfolio

Website portofolio pribadi modern bergaya **Clean Editorial & Studio Grid** untuk profil hybrid: **Full-Stack Developer**, **Data Science enthusiast**, sekaligus **Fotografer & Videografer**.

---

## Built With / Tech Stack

Seluruh arsitektur website ini dibangun dengan stack ringan dan terukur tanpa dependensi UI atau pustaka chart eksternal yang berat:

| Lapisan | Teknologi | Versi / Konfigurasi | Peran dalam Proyek |
| --- | --- | --- | --- |
| **Framework** | [Next.js](https://nextjs.org) | `16.5.2` (App Router + Turbopack) | Static prerendering (`/`), `cacheComponents`, dan `partialPrefetching` di `next.config.ts` |
| **UI Runtime** | [React](https://react.dev) | `19.3.1` | Server & Client Components modular untuk filter, chart, dan lightbox |
| **Language** | [TypeScript](https://www.typescriptlang.org) | `^5` | Strict typing untuk seluruh struktur data dan props komponen |
| **Styling** | [Tailwind CSS](https://tailwindcss.com) | `4.3.3` (`@tailwindcss/turbopack`) | Sistem grid Bento asimetris, palet `#FAF9F6` / `#141413` / `#F1EFEA` / `#D95D39`, dan border hairline `1px` |
| **Typography** | `next/font/google` | `Space Grotesk`, `Plus Jakarta Sans`, `JetBrains Mono` | Kontras editorial antara display heading, teks body, dan metadata teknis/EXIF |
| **Icons** | [Lucide React](https://lucide.dev) | `^1.92.0` | Ikon antarmuka minimalis untuk navigasi, link eksternal, salin email, dan modal |
| **Data Viz & Media** | Custom SVG + Local Assets | `MiniDataChart.tsx`, `LightboxModal.tsx` | Mini-chart interaktif (Forecast vs Residual) serta galeri EXIF & simulasi Log/Rec.709 |
| **Quality Tooling** | ESLint & `eslint-config-next` | `10` / `16.5.2` | Validasi aturan React, aksesibilitas, dan konvensi Next.js |

---

## Struktur Proyek

```text
├── public/
│   └── images/                 # Aset fotografi editorial & frame sinematik lokal
├── src/
│   ├── app/
│   │   ├── globals.css         # Design tokens warna editorial, grid background, dan transisi halus
│   │   ├── layout.tsx          # Registrasi font (Space Grotesk, Plus Jakarta Sans, JetBrains Mono) & metadata
│   │   └── page.tsx            # Halaman utama yang menggabungkan seluruh seksi
│   ├── components/
│   │   ├── Navbar.tsx          # Top bar editorial & navigasi seksi
│   │   ├── HeroSection.tsx     # Headline, badge ketersediaan, Studio Dossier, dan quick-jump filter
│   │   ├── SelectedWorks.tsx   # Tab filter ("All", "Full-Stack & Data", "Foto & Videografi") & Bento Grid
│   │   ├── ProjectCard.tsx     # Kartu adaptif untuk proyek Full-Stack, Data Science, Foto, dan Video
│   │   ├── MiniDataChart.tsx   # Grafik SVG interaktif dengan hover point & toggle Forecast/Residual
│   │   ├── LightboxModal.tsx   # Lightbox galeri multi-frame EXIF & breakdown color grading 16:9
│   │   ├── SkillMatrix.tsx     # Matriks keahlian 2 pilar + kartu Ekosistem & Tech Stack proyek
│   │   └── ContactFooter.tsx   # CTA kolaborasi, tautan LinkedIn, dan tombol salin email cepat
│   └── data/
│       └── portfolio.ts        # Pusat data terpisah (profil, tautan sosial, proyek, EXIF, chart, dan skill)
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## Menjalankan di Lokal

1. **Instal dependensi:**
   ```bash
   npm install
   ```

2. **Jalankan development server:**
   ```bash
   npm run dev
   ```
   Buka [http://localhost:3000](http://localhost:3000) di browser.

3. **Verifikasi tipe, lint, dan production build:**
   ```bash
   npx tsc --noEmit
   npm run lint
   npm run build
   ```

---

## Kustomisasi Konten

Seluruh teks profil, tautan sosial (LinkedIn, GitHub, Instagram, Behance), daftar proyek, data chart, dan metadata kamera/EXIF berada di [`src/data/portfolio.ts`](src/data/portfolio.ts). Ganti aset gambar di `public/images/` dan sesuaikan entri di `PORTFOLIO_DATA` tanpa perlu mengubah kode komponen UI.
