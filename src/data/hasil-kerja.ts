import { getWorkBySlug } from "./works";

/** [left %, top %, width %] of the 5:4 stage. */
type Place = [number, number, number];

export interface HasilShot {
  file: string;
  place: Place;
  alt: string;
  /** Entrance / stacking order, 1-based. */
  n: number;
  /** Intrinsic size of the exported webp. */
  w: number;
  h: number;
  phone?: boolean;
}

export interface HasilWork {
  slug: string;
  title: string;
  type: string;
  tint: string;
  result: string;
  shots: HasilShot[];
  /** Offers the extra "Lihat semua layar" prototype link. */
  prototypeHref?: string;
}

const A: Place[] = [[4, 7, 70], [36, 33, 62], [2, 50, 38]];
const B: Place[] = [[26, 7, 70], [2, 33, 62], [60, 50, 38]];
const PHONES: Place[] = [[7, 9, 30], [35, 3, 30], [63, 7, 30]];
const DASBO: Place[] = [[3, 6, 62], [30, 38, 52], [78, 10, 19]];

export const hasilWorks: HasilWork[] = [
  {
    slug: "laundry-pos",
    title: "Laundry POS",
    type: "Aplikasi kasir laundry",
    tint: "#DCE5FA",
    result:
      "Kasir input cucian per kilo atau satuan dan cetak struk, pemilik pantau omzet semua cabang dari satu dashboard.",
    prototypeHref: "/prototype/laundry-pos",
    shots: [
      { file: "laundry-pos-b", place: PHONES[0], alt: "Beranda aplikasi kasir laundry: ringkasan outlet dan order hari ini", n: 1, w: 420, h: 909, phone: true },
      { file: "laundry-pos-c", place: PHONES[2], alt: "Laporan penjualan outlet laundry di aplikasi", n: 3, w: 420, h: 909, phone: true },
      { file: "laundry-pos-a", place: PHONES[1], alt: "Daftar order laundry lengkap dengan status dan tenggat", n: 2, w: 420, h: 909, phone: true },
    ],
  },
  {
    slug: "dasboraiku",
    title: "Dasboraiku",
    type: "ERP + admin AI",
    tint: "#DAEBDD",
    result:
      "Stok, nota, dan invoice tinggal diketik, direkam suara, atau difoto. AI menyusun drafnya dan baru tersimpan setelah kamu konfirmasi.",
    shots: [
      { file: "dasboraiku-a", place: DASBO[0], alt: "Dasbor ERP Dasboraiku: grafik dan ringkasan stok antar lokasi", n: 1, w: 1040, h: 740 },
      { file: "dasboraiku-b", place: DASBO[1], alt: "Obrolan dengan admin AI Dasboraiku yang menyusun draf nota", n: 2, w: 920, h: 655 },
      { file: "dasboraiku-c", place: DASBO[2], alt: "Asisten gudang AI di HP: draf barang masuk menunggu konfirmasi", n: 3, w: 390, h: 844, phone: true },
    ],
  },
  {
    slug: "kurir-vocer",
    title: "Kurir Voucher",
    type: "Toko voucher game",
    tint: "#EBDAD4",
    result:
      "Voucher Shell Garena dikirim otomatis ke email dan WhatsApp dalam hitungan detik, tanpa chat admin.",
    shots: [
      { file: "kurir-vocer-a", place: B[0], alt: "Halaman toko Kurir Voucher dengan pilihan game dan nominal voucher", n: 1, w: 1040, h: 538 },
      { file: "kurir-vocer-b", place: B[1], alt: "Layar belanja Kurir Voucher", n: 2, w: 920, h: 476 },
      { file: "kurir-vocer-c", place: B[2], alt: "Beranda Kurir Voucher dengan daftar game", n: 3, w: 580, h: 363 },
    ],
  },
  {
    slug: "pusatexcell",
    title: "Pusat Excell",
    type: "Marketplace template Excel",
    tint: "#DAEBE0",
    result:
      "Template Excel siap pakai yang bisa diunduh gratis tanpa daftar, plus layanan Excel custom dan kalkulator HPP.",
    shots: [
      { file: "pusatexcell-a", place: A[0], alt: "Beranda Pusat Excell: Excel-nya sudah jadi, kamu tinggal mengisi", n: 1, w: 1040, h: 657 },
      { file: "pusatexcell-b", place: A[1], alt: "Daftar template Excel siap pakai di Pusat Excell", n: 2, w: 920, h: 582 },
      { file: "pusatexcell-c", place: A[2], alt: "Detail template Excel di Pusat Excell", n: 3, w: 580, h: 367 },
    ],
  },
  {
    slug: "veritask-ai",
    title: "Veritask AI",
    type: "Platform riset hukum AI",
    tint: "#D8EAEE",
    result:
      "Riset hukum, penyusunan dan review dokumen, sampai pelacakan kepatuhan dalam satu workspace, di atas 300.000+ peraturan.",
    shots: [
      { file: "veritask-ai-a", place: B[0], alt: "Beranda Veritask AI: AI legal yang terverifikasi untuk hukum Indonesia", n: 1, w: 1040, h: 650 },
      { file: "veritask-ai-b", place: B[1], alt: "Fitur riset dan penyusunan dokumen hukum di Veritask AI", n: 2, w: 920, h: 575 },
      { file: "veritask-ai-c", place: B[2], alt: "Halaman keamanan data di Veritask AI", n: 3, w: 580, h: 363 },
    ],
  },
  {
    slug: "maha-job",
    title: "Maha-Job",
    type: "Portal kerja Indonesia–Jepang",
    tint: "#E4DCF2",
    result:
      "Portal untuk perusahaan yang merekrut tenaga kerja Indonesia ke Jepang: daftar lowongan dengan filter dan halaman paket harga. Kami bangun frontend-nya.",
    shots: [
      { file: "maha-job-a", place: A[0], alt: "Portal Maha-Job untuk perusahaan yang merekrut tenaga kerja", n: 1, w: 1040, h: 650 },
      { file: "maha-job-b", place: A[1], alt: "Daftar lowongan di Maha-Job", n: 2, w: 920, h: 575 },
      { file: "maha-job-c", place: A[2], alt: "Halaman paket harga Maha-Job untuk perusahaan", n: 3, w: 580, h: 363 },
    ],
  },
  {
    slug: "maha-event",
    title: "MahaEvent",
    type: "Platform tiket event",
    tint: "#F3E0DC",
    result:
      "Platform tiket event dari ekosistem Maha-Job: daftar event musik, olahraga, seminar, dan budaya, lengkap dengan tanggal, lokasi, dan status tiket, plus galeri event. Kami bangun frontend-nya.",
    shots: [
      { file: "maha-event-a", place: B[0], alt: "Beranda MahaEvent: event Indonesia Festival 2026 di Jepang", n: 1, w: 1040, h: 650 },
      { file: "maha-event-b", place: B[1], alt: "Daftar semua event di MahaEvent dengan status tiket", n: 2, w: 920, h: 575 },
      { file: "maha-event-c", place: B[2], alt: "Halaman detail turnamen futsal di MahaEvent", n: 3, w: 580, h: 363 },
    ],
  },
  {
    slug: "maha-gakkou",
    title: "Maha Gakkou",
    type: "Sekolah bahasa Jepang online",
    tint: "#DDEFE3",
    result:
      "Sekolah bahasa Jepang online: kursus JFT Basic, percakapan, dan persiapan SSW, latihan soal per bidang kerja, sampai flashcard kosakata Maha Kotoba. Kami bangun frontend-nya.",
    shots: [
      { file: "maha-gakkou-a", place: A[0], alt: "Beranda Maha Gakkou: belajar bahasa Jepang online", n: 1, w: 1040, h: 650 },
      { file: "maha-gakkou-b", place: A[1], alt: "Daftar kursus bahasa Jepang di Maha Gakkou dengan harga", n: 2, w: 920, h: 575 },
      { file: "maha-gakkou-c", place: A[2], alt: "Maha Kotoba: hafalan kosakata Jepang dengan flashcard", n: 3, w: 580, h: 363 },
    ],
  },
];

export const hasilOthers: { slug: string; title: string }[] = [
  { slug: "solidarirun-2025", title: "Solidarirun 2025" },
  { slug: "pendekarun-2025", title: "PendekaRun 2025" },
  { slug: "kurir-pulsa", title: "Kurir Pulsa" },
  { slug: "iconvert-web", title: "IConvert Web" },
  { slug: "ushopid", title: "USHOP ID" },
  { slug: "supree", title: "Supree" },
  { slug: "iconvert", title: "IConvert Mobile" },
  { slug: "grip-os", title: "Grip OS" },
  { slug: "grip-force", title: "Grip Force" },
  { slug: "maha-job-app", title: "Maha-Job App" },
];

// Fail the build rather than ship a dead /works/<slug> link.
for (const { slug } of [...hasilWorks, ...hasilOthers]) {
  if (!getWorkBySlug(slug)) throw new Error(`hasil-kerja: unknown work slug "${slug}"`);
}
