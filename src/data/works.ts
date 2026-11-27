import type { Work } from "./types";

export const allWorks: Work[] = [
  {
    slug: "dasboraiku",
    title: "Dasboraiku",
    year: "2026",
    description:
      "ERP berbantuan AI untuk usaha distribusi yang menyalurkan barang lewat gudang dan bengkel mitra. Pemilik dan staf gudang bisa ngobrol dengan admin AI lewat teks, suara, atau foto nota supplier. AI mengecek stok di semua lokasi, lalu menyusun surat jalan, invoice, dan mutasi stok sebagai usulan yang baru tersimpan setelah dikonfirmasi orang. Mencakup PO dengan laba per PO, stok multi-lokasi, piutang, dan laporan laba bulanan dalam format Excel milik pemilik. Nama produk, tampilan, dan ilustrasi memakai data samaran.",
    platform: "Website & Mobile",
    stack: [
      "React Router",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "SQLite",
      "Drizzle ORM",
      "Vercel AI SDK",
      "Claude Haiku",
      "Groq Whisper",
    ],
    images: [
      "/images/works/dasboraiku/1.webp",
      "/images/works/dasboraiku/2.webp",
      "/images/works/dasboraiku/3.webp",
      "/images/works/dasboraiku/4.webp",
      "/images/works/dasboraiku/5.webp",
      "/images/works/dasboraiku/6.webp",
      "/images/works/dasboraiku/7.webp",
      "/images/works/dasboraiku/8.webp",
      "/images/works/dasboraiku/9.webp",
      "/images/works/dasboraiku/10.webp",
      "/images/works/dasboraiku/11.webp",
      "/images/works/dasboraiku/12.webp",
    ],
    video: "/images/works/dasboraiku/film.mp4",
    category: "freelance",
    featured: true,
  },
  {
    slug: "pusatexcell",
    title: "Pusat Excell",
    year: "2026",
    description:
      "Marketplace template Excel siap pakai yang bisa diunduh gratis tanpa daftar. Ada juga layanan pesan Excel custom dan kalkulator HPP gratis.",
    platform: "Website",
    stack: ["SvelteKit", "Tailwind CSS"],
    website: "https://pusatexcell.id/",
    images: [
      "/images/works/pusatexcell/1.webp",
      "/images/works/pusatexcell/2.webp",
      "/images/works/pusatexcell/3.webp",
      "/images/works/pusatexcell/4.webp",
    ],
    category: "freelance",
    featured: true,
  },
  {
    slug: "laundry-pos",
    title: "Laundry POS & Management",
    year: "2026",
    description:
      "Aplikasi kasir dan manajemen untuk usaha laundry multi-outlet. Kasir mencatat order per kilo atau per potong, mencetak struk, dan mencari order dengan scan QR tag. Pemilik memantau omzet dan tenggat semua outlet dari satu dashboard, mengatur harga (termasuk harga khusus pelanggan mitra), cabang, dan akun kasir, serta menyambungkan satu nomor WhatsApp per outlet untuk notifikasi order otomatis. Pelanggan cek status pesanan lewat halaman publik. Tampilan yang ditunjukkan adalah desain ulang 2026, yang juga menambah alur antar-jemput dengan penyelesaian COD.",
    platform: "Mobile App",
    stack: ["SvelteKit", "TypeScript", "PostgreSQL", "Drizzle ORM", "Docker"],
    images: [
      "/images/works/laundry-pos/1.webp",
      "/images/works/laundry-pos/2.webp",
      "/images/works/laundry-pos/3.webp",
      "/images/works/laundry-pos/4.webp",
      "/images/works/laundry-pos/5.webp",
      "/images/works/laundry-pos/6.webp",
      "/images/works/laundry-pos/7.webp",
      "/images/works/laundry-pos/8.webp",
      "/images/works/laundry-pos/9.webp",
      "/images/works/laundry-pos/10.webp",
    ],
    category: "freelance",
    featured: false,
  },
  {
    slug: "kurir-vocer",
    title: "Kurir Voucher",
    year: "2026",
    description:
      "Platform top-up Shell Garena resmi: beli voucher Shell, kodenya langsung terkirim ke email dan WhatsApp dalam hitungan detik, tanpa chat admin. Mencakup Free Fire, COD Mobile, Garena AOV, Undawn, Delta Force, dan lainnya, dengan pembayaran QRIS, e-wallet, VA bank, dan gerai retail. Kami bangun tampilan toko, panel checkout instan, dan dashboard admin untuk mengelola produk, voucher, order, layanan, log pembayaran, dan tiket bantuan.",
    platform: "Website",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    website: "https://kurirvocer.id/",
    images: [
      "/images/works/kurir-vocer/1.webp",
      "/images/works/kurir-vocer/2.webp",
      "/images/works/kurir-vocer/3.webp",
    ],
    category: "freelance",
    featured: true,
  },
  {
    slug: "veritask-ai",
    hidden: true,
    title: "Veritask AI",
    year: "2025",
    description:
      "Platform AI hukum untuk perusahaan Indonesia yang fokus pada kepatuhan. Menggabungkan database 300.000+ peraturan, 3.000.000+ pasal, dan 1.000.000+ putusan pengadilan dengan riset hukum berbantuan AI, penyusunan dan peninjauan dokumen, pemantauan kepatuhan, dan penilaian risiko dalam satu tempat kerja.",
    platform: "Website",
    stack: [
      "Remix",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "React Query",
      "i18next",
    ],
    website: "https://veritask.ai/id",
    images: [
      "/images/works/veritask-ai/1.webp",
      "/images/works/veritask-ai/2.webp",
      "/images/works/veritask-ai/3.webp",
      "/images/works/veritask-ai/4.webp",
    ],
    category: "freelance",
    featured: true,
  },
  {
    slug: "maha-job",
    title: "Maha-Job",
    year: "2025",
    description:
      "Portal pencocokan kerja yang mempertemukan tenaga kerja Indonesia dengan perusahaan di Jepang. Sisi perusahaan punya halaman lowongan yang bisa dicari dan difilter menurut industri dan kategori visa (SSW dan lainnya), plus halaman harga dengan paket bulanan dan multi-bulan untuk perusahaan yang merekrut. Kami bangun tampilannya.",
    platform: "Website",
    stack: ["React.js", "Next.js", "TypeScript", "Tailwind CSS"],
    website: "https://maha-job.com/employer",
    images: [
      "/images/works/maha-job/1.webp",
      "/images/works/maha-job/2.webp",
      "/images/works/maha-job/3.webp",
      "/images/works/maha-job/4.webp",
    ],
    category: "freelance",
    featured: true,
  },
  {
    slug: "maha-job-app",
    title: "Maha-Job App",
    year: "2025",
    description:
      "Aplikasi mobile untuk pencari kerja yang ingin bekerja di Jepang. Cari dan telusuri lowongan, buka detail dan lamar, pantau lamaranmu, dan chat dengan admin dari kotak masuk, dengan pintasan ke Maha Gakkou untuk belajar bahasa Jepang dan Maha Event. Kami bangun tampilan aplikasinya.",
    platform: "Mobile App",
    stack: ["React Native", "TypeScript"],
    images: [
      "/images/works/maha-job-app/1.webp",
      "/images/works/maha-job-app/2.webp",
      "/images/works/maha-job-app/3.webp",
      "/images/works/maha-job-app/4.webp",
    ],
    category: "freelance",
    featured: true,
  },
  {
    slug: "maha-event",
    title: "MahaEvent",
    year: "2025",
    description:
      "Platform tiket acara dari ekosistem Maha-Job untuk acara musik, olahraga, seminar, budaya, dan komunitas. Pengunjung bisa melihat acara yang akan datang dan yang sudah selesai, membuka detail acara berisi tanggal, lokasi, dan status tiket, serta melihat galeri acara sebelumnya. Kami bangun tampilannya.",
    platform: "Website",
    stack: ["React.js", "Next.js", "TypeScript", "Tailwind CSS"],
    website: "https://events.maha-job.com/",
    images: [
      "/images/works/maha-event/1.webp",
      "/images/works/maha-event/2.webp",
      "/images/works/maha-event/3.webp",
      "/images/works/maha-event/4.webp",
      "/images/works/maha-event/5.webp",
    ],
    category: "freelance",
    featured: true,
  },
  {
    slug: "maha-gakkou",
    title: "Maha Gakkou",
    year: "2025",
    description:
      "Sekolah bahasa Jepang dan platform pelatihan online. Peserta memilih kursus (JFT Basic, percakapan, persiapan SSW), berlatih soal per industri, dan belajar kosakata dengan flashcard Maha Kotoba, dalam bahasa Indonesia, Inggris, dan Jepang. Kami bangun tampilannya.",
    platform: "Website",
    stack: ["React.js", "Next.js", "TypeScript", "Tailwind CSS"],
    website: "https://gakkou.maha-job.com/id",
    images: [
      "/images/works/maha-gakkou/1.webp",
      "/images/works/maha-gakkou/2.webp",
      "/images/works/maha-gakkou/3.webp",
      "/images/works/maha-gakkou/4.webp",
    ],
    category: "freelance",
    featured: true,
  },
  {
    slug: "solidarirun-2025",
    title: "Solidarirun 2025",
    year: "2025",
    description:
      "Situs lomba lari di Ponorogo untuk pendaftaran, informasi, dan pengelolaan acara lari solidaritas tahunan. Dengan 500+ pelari terdaftar, acara komunitas ini berjalan lancar dari pendaftaran sampai pengelolaan peserta.",
    platform: "Website",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Express",
      "PostgreSQL",
      "Midtrans",
    ],
    website: "https://solidarirun.site/",
    images: [
      "/images/works/solidarirun-2025/1.webp",
      "/images/works/solidarirun-2025/2.webp",
      "/images/works/solidarirun-2025/3.webp",
      "/images/works/solidarirun-2025/4.webp",
      "/images/works/solidarirun-2025/5.webp",
    ],
    category: "freelance",
    featured: true,
  },
  {
    slug: "pendekarun-2025",
    title: "PendekaRun 2025",
    year: "2025",
    description:
      "Situs lomba lari nasional di Kota Madiun yang memadukan solidaritas dan kebugaran. Mencakup pendaftaran, informasi acara, dan pengelolaan untuk kategori 10K dan 5K yang diselenggarakan HIPMI (Himpunan Pengusaha Muda Indonesia).",
    platform: "Website",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Express",
      "PostgreSQL",
      "Midtrans",
    ],
    website: "https://madiun10k.com/",
    images: [
      "/images/works/pendekarun-2025/1.webp",
      "/images/works/pendekarun-2025/2.webp",
      "/images/works/pendekarun-2025/3.webp",
    ],
    category: "freelance",
    featured: true,
  },
  {
    slug: "ushopid",
    title: "USHOP ID",
    year: "2024",
    description:
      "USHOP ID adalah situs top-up game untuk semua game online di Indonesia.",
    platform: "Website",
    stack: ["Next.js 15", "NextUI", "Express", "MongoDB", "Midtrans"],
    website: "https://ushop.id/",
    images: [
      "/images/works/ushop/youshop-web-01.webp",
      "/images/works/ushop/youshop-web-02.webp",
      "/images/works/ushop/youshop-web-03.webp",
      "/images/works/ushop/youshop-web-04.webp",
      "/images/works/ushop/youshop-web-05.webp",
      "/images/works/ushop/youshop-web-06.webp",
    ],
    category: "freelance",
    featured: true,
  },
  {
    slug: "supree",
    title: "Supree",
    year: "2024",
    description:
      "Supree adalah aplikasi absensi untuk perangkat desa di pemerintah Desa Sukolilo, dipakai untuk mencatat kehadiran para perangkat.",
    platform: "Android",
    stack: ["React Native", "Supabase"],
    images: [
      "/images/works/supree01.webp",
      "/images/works/supree02.webp",
      "/images/works/supree03.webp",
      "/images/works/supree04.webp",
      "/images/works/supree05.webp",
    ],
    category: "freelance",
    featured: false,
  },
  {
    slug: "iconvert-web",
    title: "IConvert Web",
    year: "2024",
    description:
      "Layanan konversi dan transfer pulsa untuk semua operator di Indonesia, versi web.",
    platform: "Website",
    stack: ["React.js"],
    images: [
      "/images/works/iconvert-web/iconvert-web-01.webp",
      "/images/works/iconvert-web/iconvert-web-02.webp",
      "/images/works/iconvert-web/iconvert-web-03.webp",
      "/images/works/iconvert-web/iconvert-web-04.webp",
      "/images/works/iconvert-web/iconvert-web-05.webp",
    ],
    category: "freelance",
    featured: true,
  },
  {
    slug: "iconvert",
    title: "IConvert Mobile",
    year: "2024",
    description:
      "Layanan konversi dan transfer pulsa untuk semua operator di Indonesia, versi aplikasi mobile.",
    platform: "Android",
    stack: ["React Native", "Supabase"],
    images: [
      "/images/works/iconvert01.webp",
      "/images/works/iconvert02.webp",
      "/images/works/iconvert03.webp",
      "/images/works/iconvert04.webp",
      "/images/works/iconvert05.webp",
      "/images/works/iconvert06.webp",
      "/images/works/iconvert07.webp",
    ],
    category: "freelance",
    featured: true,
  },
  {
    slug: "kurir-pulsa",
    title: "Kurir Pulsa",
    year: "2025",
    description:
      "Platform konversi pulsa dan pembayaran digital dari PT Kurir Pulsa Digitech: layanan tepercaya untuk menukar dan mencairkan pulsa jadi uang atau e-wallet dengan cepat dan aman, tersedia di web dan Android. Kami bangun situs dan alur transaksinya.",
    platform: "Website & Mobile",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    website: "https://www.kurirpulsa.com/",
    images: [
      "/images/works/kurir-pulsa/1.webp",
      "/images/works/kurir-pulsa/2.webp",
      "/images/works/kurir-pulsa/3.webp",
      "/images/works/kurir-pulsa/4.webp",
    ],
    category: "freelance",
    featured: true,
  },
  {
    slug: "grip-os",
    title: "Grip OS",
    year: "2023",
    description:
      "Sistem pelaporan operasional dan rantai pasok untuk Ismaya Group, mendukung pengelolaan inventori, transfer stok, perkiraan permintaan, deteksi anomali, dan pemantauan tugas. Kami bangun tampilan dashboard dan visualisasi data untuk operasional restoran.",
    platform: "Website",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "TanStack React Query",
      "Material UI",
    ],
    images: ["/images/works/grip-os/1.webp"],
    category: "freelance",
    featured: false,
  },
  {
    slug: "grip-force",
    title: "Grip Force",
    year: "2023",
    description:
      "Aplikasi mobile untuk checklist operasional dan pelacakan inventori real-time di Ismaya Group, memastikan SOP dijalankan dan terhubung mulus dengan Grip OS. Kami bangun fitur inventorinya, termasuk penerimaan barang, pelacakan produksi, dan rekomendasi pengambilan barang berdasarkan lokasi.",
    platform: "Mobile App",
    stack: [
      "React Native",
      "TypeScript",
      "TanStack React Query",
      "React Redux",
    ],
    images: ["/images/works/grip-force/1.webp"],
    category: "freelance",
    featured: false,
  },
];

// hidden works stay in allWorks so they can be restored by removing the flag
export const works = allWorks.filter((w) => !w.hidden);

export function getWorkBySlug(slug: string): Work | undefined {
  return works.find((work) => work.slug === slug);
}

export function getAnyWorkBySlug(slug: string): Work | undefined {
  return allWorks.find((work) => work.slug === slug);
}

export function getFeaturedWorks(): Work[] {
  return works.filter((work) => work.featured);
}

export function getWorksByCategory(category: Work["category"]): Work[] {
  return works.filter((work) => work.category === category);
}
