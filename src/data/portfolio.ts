export type ProjectCategory = "fullstack-data" | "photo-video";

export type ProjectKind =
  | "fullstack"
  | "datascience"
  | "photography"
  | "videography";

export interface ExifData {
  camera: string;
  lens: string;
  focalLength: string;
  aperture: string;
  shutter: string;
  iso: string;
  location: string;
}

export interface GalleryFrame {
  id: string;
  src: string;
  title: string;
  caption: string;
  exif: ExifData;
}

export interface ChartPoint {
  label: string;
  actual: number;
  predicted: number;
  residual: number;
}

export interface DataChartConfig {
  title: string;
  unit: string;
  metrics: {
    label: string;
    value: string;
  }[];
  series: ChartPoint[];
}

export interface VideoDetails {
  aspectRatio: "16:9";
  duration: string;
  codec: string;
  colorPipeline: string;
  roles: string[];
  stillSrc: string;
  reelUrl: string;
  chapters: {
    timecode: string;
    label: string;
    note: string;
  }[];
}

export interface PortfolioProject {
  id: string;
  index: string;
  category: ProjectCategory;
  kind: ProjectKind;
  year: string;
  title: string;
  subtitle: string;
  description: string;
  role: string;
  tags: string[];
  gridSpan: "wide" | "narrow";
  links?: {
    demo?: string;
    repo?: string;
  };
  chart?: DataChartConfig;
  gallery?: GalleryFrame[];
  video?: VideoDetails;
}

export interface SkillItem {
  name: string;
  focus: string;
  context: string;
}

export interface SkillPillar {
  index: string;
  title: string;
  subtitle: string;
  summary: string;
  ecosystemTags: string[];
  items: SkillItem[];
}

export interface EcosystemStackItem {
  name: string;
  versionOrScope: string;
  role: string;
}

export interface EcosystemGroup {
  category: string;
  items: EcosystemStackItem[];
}

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
  isPlaceholder?: boolean;
}

/**
 * PUSAT DATA PORTOFOLIO — BAYU NURHADIYANTO
 * Edit seluruh teks, tautan sosial, daftar proyek, metadata EXIF,
 * dan keahlian di file ini tanpa perlu mengubah komponen UI.
 */
export const PORTFOLIO_DATA = {
  profile: {
    name: "Bayu Nurhadiyanto",
    monogram: "BN.",
    role: "Hybrid Creative Technologist",
    location: "Jakarta, ID · Remote Worldwide",
    availability: {
      active: true,
      label: "Tersedia untuk kolaborasi teknis & produksi visual",
    },
    // Ganti dengan alamat email aktif Anda
    email: "hello@bayunurhadiyanto.id",
    copyrightYear: "2026",
    headline:
      "Membangun sistem perangkat lunak, membaca pola dari data, dan merangkai cerita lewat cahaya.",
    tagline:
      "Hybrid Creative Technologist — menjembatani rekayasa perangkat lunak (Full-Stack), analitik data (Data Science), dan penceritaan visual (Foto & Videografi).",
    introNote:
      "Saya bekerja di persimpangan antara arsitektur kode yang terukur dan sensitivitas visual sinematik—dari pipeline data dan antarmuka web modern hingga editorial photography dan color grading.",
    stats: [
      { label: "Disiplin Utama", value: "Software · Data · Visual" },
      { label: "Pendekatan", value: "System-First & Editorial" },
      { label: "Basis Operasional", value: "Jakarta / UTC+7" },
    ],
  },

  socials: [
    {
      label: "LinkedIn",
      handle: "/in/bayunurhadiyanto",
      href: "https://www.linkedin.com/in/bayunurhadiyanto/",
      isPlaceholder: false,
    },
    {
      label: "GitHub",
      handle: "@bayunurhadiyanto",
      // Placeholder — ganti dengan URL GitHub Anda
      href: "https://github.com/bayunurhadiyanto",
      isPlaceholder: true,
    },
    {
      label: "Instagram",
      handle: "@bayunurhadiyanto",
      // Placeholder — ganti dengan URL Instagram fotografi/videografi Anda
      href: "https://instagram.com/bayunurhadiyanto",
      isPlaceholder: true,
    },
    {
      label: "Behance",
      handle: "behance.net/bayunurhadiyanto",
      // Placeholder — ganti dengan URL Behance Anda
      href: "https://behance.net/bayunurhadiyanto",
      isPlaceholder: true,
    },
  ] satisfies SocialLink[],

  projects: [
    {
      id: "karya-studio-ops",
      index: "01",
      category: "fullstack-data",
      kind: "fullstack",
      year: "2026",
      title: "Karya Studio Ops",
      subtitle: "Platform Manajemen Produksi & Review Aset Real-Time",
      description:
        "Aplikasi web full-stack untuk rumah produksi independen: mengelola jadwal syuting, peninjauan frame berbasis timecode, serta pelacakan versi delivery klien dalam satu workspace ringan.",
      role: "Lead Full-Stack Architect",
      gridSpan: "wide",
      tags: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "Tailwind CSS"],
      links: {
        // Placeholder — ganti dengan tautan demo & repositori proyek Anda
        demo: "https://example.com/karya-studio-ops",
        repo: "https://github.com/bayunurhadiyanto/karya-studio-ops",
      },
    },
    {
      id: "urban-demand-forecaster",
      index: "02",
      category: "fullstack-data",
      kind: "datascience",
      year: "2026",
      title: "KomuterPulse Forecast",
      subtitle: "Model Prediksi Okupansi Transportasi & Telemetry Interaktif",
      description:
        "Pipeline peramalan deret waktu menggunakan Python & gradient boosting untuk memprediksi lonjakan penumpang harian lintas koridor kota, lengkap dengan dasbor kalibrasi residual.",
      role: "Data Scientist & Visualization Engineer",
      gridSpan: "narrow",
      tags: ["Python", "Pandas", "Scikit-Learn", "FastAPI", "SQL"],
      links: {
        demo: "https://example.com/komuterpulse",
        repo: "https://github.com/bayunurhadiyanto/komuter-pulse",
      },
      chart: {
        title: "Validasi Model Mingguan (Ribu Penumpang)",
        unit: "k pax",
        metrics: [
          { label: "R² Score", value: "0.94" },
          { label: "MAPE", value: "3.8%" },
          { label: "Horizon", value: "7 Hari" },
        ],
        series: [
          { label: "Sen", actual: 64, predicted: 62, residual: 2.0 },
          { label: "Sel", actual: 71, predicted: 73, residual: -2.0 },
          { label: "Rab", actual: 78, predicted: 76, residual: 2.0 },
          { label: "Kam", actual: 74, predicted: 75, residual: -1.0 },
          { label: "Jum", actual: 86, predicted: 84, residual: 2.0 },
          { label: "Sab", actual: 58, predicted: 60, residual: -2.0 },
          { label: "Min", actual: 49, predicted: 51, residual: -2.0 },
        ],
      },
    },
    {
      id: "monolith-travertine-series",
      index: "03",
      category: "photo-video",
      kind: "photography",
      year: "2025",
      title: "Monolith & Warm Stone",
      subtitle: "Seri Fotografi Arsitektur & Jalanan Editorial",
      description:
        "Eksplorasi cahaya sore pada material beton ekspose, batu travertine, dan koridor gang kota di Asia Tenggara. Dirancang dengan pendekatan komposisi geometris dan tonalitas film natural.",
      role: "Editorial Photographer & Retoucher",
      gridSpan: "narrow",
      tags: ["Architectural", "Documentary", "Lightroom", "Medium Format"],
      gallery: [
        {
          id: "frame-arch-01",
          src: "/images/photo-architecture.jpg",
          title: "Travertine Courtyard, 16:40 WIB",
          caption:
            "Bayangan diagonal matahari sore membelah fasad beton dan travertine hangat tanpa pencahayaan tambahan.",
          exif: {
            camera: "Fujifilm GFX 50S II",
            lens: "GF 32-64mm f/4 R LM WR",
            focalLength: "42mm",
            aperture: "f/8.0",
            shutter: "1/250s",
            iso: "ISO 100",
            location: "Jakarta Selatan, ID",
          },
        },
        {
          id: "frame-street-02",
          src: "/images/photo-street.jpg",
          title: "Morning Haze Alleyway",
          caption:
            "Cahaya pagi menembus kabut tipis dan kabel kota—menangkap ritme harian sebelum jam sibuk dimulai.",
          exif: {
            camera: "Leica M11",
            lens: "Summilux-M 50mm f/1.4 ASPH",
            focalLength: "50mm",
            aperture: "f/2.8",
            shutter: "1/500s",
            iso: "ISO 200",
            location: "Kota Tua, Jakarta",
          },
        },
      ],
    },
    {
      id: "craft-and-terracotta",
      index: "04",
      category: "photo-video",
      kind: "photography",
      year: "2025",
      title: "Form & Terracotta",
      subtitle: "Fotografi Still-Life Komersial untuk Pengrajin Keramik",
      description:
        "Kampanye visual untuk studio tembikar lokal yang memadukan tekstur linen mentah, gerabah terakota matte, dan objek analog dengan pencahayaan jendela utara yang lembut.",
      role: "Creative Director & Still Photographer",
      gridSpan: "wide",
      tags: ["Commercial Still", "Natural Light", "Capture One", "Art Direction"],
      gallery: [
        {
          id: "frame-studio-01",
          src: "/images/photo-studio.jpg",
          title: "Unbleached Linen & Clay Studies",
          caption:
            "Komposisi natural-light di atas kain linen mentah untuk menonjolkan tekstur pori tanah liat bakar.",
          exif: {
            camera: "Sony A7R V",
            lens: "FE 85mm f/1.4 GM",
            focalLength: "85mm",
            aperture: "f/4.0",
            shutter: "1/160s",
            iso: "ISO 125",
            location: "Kemang Studio, Jakarta",
          },
        },
        {
          id: "frame-arch-02",
          src: "/images/photo-architecture.jpg",
          title: "Spatial Context Study",
          caption:
            "Studi ruang pamer berbahan batu alam yang menjadi inspirasi palet warna koleksi musiman.",
          exif: {
            camera: "Sony A7R V",
            lens: "FE 35mm f/1.4 GM",
            focalLength: "35mm",
            aperture: "f/5.6",
            shutter: "1/320s",
            iso: "ISO 100",
            location: "Jakarta Selatan, ID",
          },
        },
      ],
    },
    {
      id: "coastal-blue-hour-reel",
      index: "05",
      category: "photo-video",
      kind: "videography",
      year: "2026",
      title: "Coastal Blue Hour — Showreel",
      subtitle: "Film Pendek Dokumenter & Breakdown Color Grading 16:9",
      description:
        "Cuplikan produksi film pendek perjalanan pesisir: dari pengambilan gambar S-Log3 saat blue hour hingga penyuntingan ritme dan grading look filmik (slate shadow & amber highlight).",
      role: "Director of Photography, Editor & Colorist",
      gridSpan: "wide",
      tags: ["16:9 Cinema", "DaVinci Resolve", "Color Grading", "S-Log3"],
      video: {
        aspectRatio: "16:9",
        duration: "02:14",
        codec: "4K ProRes 422 HQ · 24fps",
        colorPipeline: "S-Gamut3.Cine → DaVinci Wide Gamut → Rec.709 Kodak 2383 LUT",
        roles: [
          "Director of Photography",
          "Offline & Online Editor",
          "Senior Colorist (DaVinci Resolve)",
        ],
        stillSrc: "/images/video-showreel.jpg",
        // Placeholder — ganti dengan tautan Vimeo/YouTube showreel Anda
        reelUrl: "https://vimeo.com",
        chapters: [
          {
            timecode: "00:00",
            label: "Blue Hour Approach",
            note: "Wide tracking shot di tebing pesisir dengan cahaya lampu amber menembus kabut laut.",
          },
          {
            timecode: "00:48",
            label: "Rhythm & Sound Design",
            note: "Pacing cut mengikuti tempo deru ombak dan putaran mesin analog sebelum fajar.",
          },
          {
            timecode: "01:32",
            label: "Look Development",
            note: "Pemisahan warna slate dingin pada bayangan aspal basah dan aksen hangat terakota.",
          },
        ],
      },
    },
    {
      id: "cine-archive-indexer",
      index: "06",
      category: "fullstack-data",
      kind: "fullstack",
      year: "2025",
      title: "CineArchive EXIF Engine",
      subtitle: "Pengindeks Metadata Kamera & Analisis Palet Warna Otomatis",
      description:
        "Alat internal yang menjembatani dunia IT dan visual: mengekstrak ribuan data EXIF RAW, mengelompokkan pola focal length favorit, dan memetakan palet warna dominan ke indeks SQL.",
      role: "Creator & Full-Stack Data Engineer",
      gridSpan: "narrow",
      tags: ["Python", "FastAPI", "SQL", "Next.js", "TypeScript"],
      links: {
        demo: "https://example.com/cinearchive",
        repo: "https://github.com/bayunurhadiyanto/cine-archive",
      },
    },
  ] satisfies PortfolioProject[],

  skillPillars: [
    {
      index: "PILLAR 01",
      title: "Engineering & Data",
      subtitle: "Rekayasa Aplikasi Web & Analitik Terukur",
      summary:
        "Membangun fondasi perangkat lunak yang type-safe, API berlatensi rendah, hingga pemodelan data yang dapat diterjemahkan menjadi keputusan produk.",
      ecosystemTags: [
        "Next.js App Router",
        "FastAPI",
        "PostgreSQL",
        "Scikit-Learn",
        "Turbopack",
      ],
      items: [
        {
          name: "TypeScript",
          focus: "Type-Safe Architecture",
          context: "Skema end-to-end, kontrak API ketat, dan maintainability jangka panjang.",
        },
        {
          name: "React / Next.js",
          focus: "App Router & UI Systems",
          context: "Server Components, antarmuka responsif, dan optimasi performa web modern.",
        },
        {
          name: "Python",
          focus: "Automation & Data Pipelines",
          context: "Skrip pemrosesan data, ETL ringan, dan integrasi machine learning.",
        },
        {
          name: "FastAPI",
          focus: "High-Speed Backend Services",
          context: "REST API asinkron dengan validasi Pydantic dan dokumentasi OpenAPI.",
        },
        {
          name: "SQL",
          focus: "Relational Modeling & Queries",
          context: "Desain skema PostgreSQL, query analitik CTE/window functions, dan indexing.",
        },
        {
          name: "Pandas",
          focus: "Data Wrangling & EDA",
          context: "Pembersihan dataset, agregasi deret waktu, dan validasi fitur prediksi.",
        },
      ],
    },
    {
      index: "PILLAR 02",
      title: "Visual & Production",
      subtitle: "Fotografi Editorial & Sinematografi Terstruktur",
      summary:
        "Mengubah konsep abstrak menjadi narasi visual yang presisi—mulai dari pengarahan artistik di lapangan hingga penyelesaian warna di ruang editing.",
      ecosystemTags: [
        "DaVinci Resolve",
        "Capture One",
        "Lightroom",
        "Sony S-Log3",
        "ProRes 422",
      ],
      items: [
        {
          name: "Photography",
          focus: "Editorial, Architecture & Commercial",
          context: "Penguasaan cahaya natural & studio, komposisi bersih, serta tethering workflow.",
        },
        {
          name: "Videography",
          focus: "Documentary & Brand Storytelling",
          context: "Operasional kamera sinema, profil Log, framing 16:9/anamorphic, dan audio lapangan.",
        },
        {
          name: "Video Editing",
          focus: "Narrative Pacing & Assembly",
          context: "Penyuntingan ritme visual, sound design dasar, dan manajemen media multi-kamera.",
        },
        {
          name: "Color Grading",
          focus: "DaVinci Resolve & Color Pipeline",
          context: "Color management ACES/DWG, film emulation, skin-tone consistency, dan matching.",
        },
      ],
    },
  ] satisfies SkillPillar[],

  projectEcosystem: {
    index: "ARCHITECTURE & STACK",
    title: "Ekosistem & Tech Stack Proyek Ini",
    summary:
      "Portofolio ini dibangun dengan pendekatan ringan tanpa dependensi UI/chart eksternal yang membebani bundle—memisahkan seluruh konten di src/data/portfolio.ts dan merender visualisasi data secara native.",
    groups: [
      {
        category: "Core Framework & Type System",
        items: [
          {
            name: "Next.js 16.5",
            versionOrScope: "App Router · Turbopack",
            role: "Static prerendering, Cache Components, dan optimasi Partial Prefetching.",
          },
          {
            name: "React 19.3",
            versionOrScope: "Client / Server Boundaries",
            role: "Komposisi modular interaktif untuk filter karya, chart, dan lightbox.",
          },
          {
            name: "TypeScript 5",
            versionOrScope: "Strict Schema",
            role: "Kontrak data terpusat untuk profil, proyek, EXIF, dan telemetry.",
          },
        ],
      },
      {
        category: "Design System, Tipografi & Ikon",
        items: [
          {
            name: "Tailwind CSS 4.3",
            versionOrScope: "@tailwindcss/turbopack",
            role: "Editorial Bento Grid, palet Warm Alabaster, dan border hairline 1px.",
          },
          {
            name: "next/font/google",
            versionOrScope: "3 Font Families",
            role: "Space Grotesk (display), Plus Jakarta Sans (body), dan JetBrains Mono (EXIF/tag).",
          },
          {
            name: "Lucide React 1.92",
            versionOrScope: "Iconography",
            role: "Ikon antarmuka minimalis untuk navigasi, repositori, dan kontrol modal.",
          },
        ],
      },
      {
        category: "Visualisasi, Media & Konten",
        items: [
          {
            name: "Native SVG Chart",
            versionOrScope: "MiniDataChart.tsx",
            role: "Grafik interaktif forecast vs residual tanpa pustaka chart eksternal.",
          },
          {
            name: "Editorial Lightbox",
            versionOrScope: "LightboxModal.tsx",
            role: "Penampil galeri multi-frame EXIF dan komparasi Log vs Rec.709.",
          },
          {
            name: "Local Asset Pipeline",
            versionOrScope: "portfolio.ts + /public/images",
            role: "Seluruh teks, tautan, dan gambar tersentralisasi agar mudah diperbarui.",
          },
        ],
      },
    ] satisfies EcosystemGroup[],
  },
};
