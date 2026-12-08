export interface Service {
  title: string;
  tag: string;
  who: string;
  items: string[];
  image: { src: string; width: number; height: number; alt: string };
  phone?: boolean;
  example: { href: string; label: string };
  price: { from: string; detail?: string; extra?: string };
}

export const SERVICES: Service[] = [
  {
    title: "Website usaha & toko online",
    tag: "si etalase",
    who: "Buat warung, toko, atau usaha jasa yang mau tampil rapi dan bisa dipesan online.",
    items: [
      "Etalase produk dengan pembayaran QRIS, e‑wallet, dan transfer bank",
      "Pesanan masuk otomatis ke email dan WhatsApp kamu",
      "Halaman admin buat ngatur produk dan pesanan sendiri",
    ],
    image: {
      src: "/images/landing/jasa/toko.webp",
      width: 1160,
      height: 820,
      alt: "Tampilan toko top-up Kurir Voucher: banner, daftar game, dan cara top up",
    },
    example: { href: "/works/kurir-vocer", label: "Contoh nyata: Kurir Voucher" },
    price: { from: "mulai Rp190rb", detail: "landing page 1 halaman + tombol WhatsApp", extra: "Toko online + bayar QRIS: mulai Rp1,5jt" },
  },
  {
    title: "Aplikasi kasir & sistem internal",
    tag: "si tukang catat",
    who: "Buat laundry, toko, atau distributor yang masih nyatat di buku atau Excel.",
    items: [
      "Kasir di HP: catat order per kilo atau per satuan, cetak struk",
      "Omzet dan tenggat semua cabang kelihatan dalam satu layar",
      "Pelanggan dikabari otomatis lewat WhatsApp",
    ],
    image: {
      src: "/images/landing/jasa/kasir.webp",
      width: 728,
      height: 1000,
      alt: "Beranda aplikasi Laundry POS: jumlah order diterima, diproses, siap ambil, dan daftar order yang perlu tindakan",
    },
    phone: true,
    example: { href: "/works/laundry-pos", label: "Contoh nyata: Laundry POS" },
    price: { from: "mulai Rp1,5jt", detail: "1 outlet, kasir + cetak struk" },
  },
  {
    title: "Dashboard & otomatisasi AI",
    tag: "si asisten",
    who: "Buat usaha yang notanya banyak dan stoknya capek dirangkum tiap hari.",
    items: [
      "Tanya atau kasih perintah ke asisten AI lewat teks, suara, atau foto nota",
      "AI nyusun draf nota dan surat jalan, kamu tinggal konfirmasi",
      "Laporan bulanan keluar sesuai format Excel yang udah kamu pakai",
    ],
    image: {
      src: "/images/landing/jasa/ai.webp",
      width: 1160,
      height: 773,
      alt: "Dashboard Dasboraiku: ringkasan piutang, PO aktif, stok, dan grafik pengiriman per bulan",
    },
    example: { href: "/works/dasboraiku", label: "Contoh nyata: Dasboraiku" },
    price: { from: "mulai Rp2,9jt" },
  },
];

export const HOSTING_NOTE: { text: string; bold?: boolean }[] = [
  { text: "Gratis biaya server " },
  { text: "6 bulan pertama", bold: true },
  { text: ", gratis " },
  { text: "domain selamanya", bold: true },
  { text: "." },
];

export const STEPS: { title: string; desc: string }[] = [
  { title: "Chat WhatsApp", desc: "Kamu kirim pesan singkat soal usahamu. Nggak perlu bahasa teknis." },
  { title: "Ngobrol kebutuhan", desc: "Kami tanya dulu apa yang bikin repot sekarang, terus kami catat yang beneran kamu butuhin." },
  { title: "Prototype gratis", desc: "Kamu lihat dan coba tampilannya dulu — gratis, sebelum ada deal dan DP." },
  { title: "Deal & DP", desc: "Udah cocok? Baru kita sepakati proposal dan DP-nya." },
  { title: "Dibangun", desc: "Kami kabarin perkembangannya tiap 3–7 hari kerja, jadi nggak ada kejutan di akhir." },
  { title: "Uji coba bareng", desc: "Kamu pakai dulu bareng kami: dites sampai stabil, data dari sistem lama kami pindahin, dan yang kurang pas kami sesuaikan. Serah terima setelah kamu nyaman." },
  { title: "Serah terima", desc: "Aplikasi kami pasang dan serahkan ke kamu, lengkap sama akun admin dan panduan pakai." },
  { title: "Garansi", desc: "Garansi 3 bulan setelah serah terima. Error kami benerin gratis, aplikasinya kami jaga tetap online, dan kamu bebas tanya cara pakainya." },
];

/** Answer paragraph pieces: plain text, or a no-wrap run. */
export type Seg = string | { chip: string } | { nb: string };

export const FAQS: { q: string; open?: boolean; answer: Seg[][] }[] = [
  {
    q: "Berapa biayanya?",
    open: true,
    answer: [
      [
        "Website mulai Rp190rb, aplikasi kasir mulai Rp1,5jt, dashboard AI mulai Rp2,9jt — tergantung besar kecilnya kebutuhan. Gratis biaya server 6 bulan pertama dan gratis domain selamanya. ",
        { nb: "Prototype-nya" },
        " gratis, jadi angka finalnya kamu tahu setelah lihat prototype, sebelum deal dan DP.",
      ],
    ],
  },
  {
    q: "Berapa lama pengerjaan?",
    answer: [
      ["Tergantung besar project. Perkiraannya kita bahas setelah ngobrol kebutuhan."],
      ["Selama dibangun, kami kasih update tiap 3–7 hari kerja."],
    ],
  },
  {
    q: "Bayarnya gimana?",
    answer: [
      [
        { nb: "Prototype-nya" },
        " gratis. Kalau cocok, pembayarannya 3 tahap: DP 30% waktu deal, 40% di tengah pengerjaan, dan 30% waktu serah terima.",
      ],
    ],
  },
  {
    q: "Ada revisi?",
    answer: [
      [
        "Ada, 3x revisi di tiap tahap pengerjaan. Kamu lihat prototype dulu dan dapat update tiap 3–7 hari kerja, jadi arahnya bisa dicek sebelum kejauhan.",
      ],
    ],
  },
  {
    q: "Kodenya jadi milik siapa?",
    answer: [
      [
        "Kamu dapat aplikasi yang udah jalan, akun admin, dan panduan pakai. Source code nggak termasuk harga; kalau butuh, bisa dibeli terpisah.",
      ],
    ],
  },
  {
    q: "Ada garansi?",
    answer: [
      ["Ada, 3 bulan setelah serah terima. Selama itu, error atau fitur yang nggak jalan kami benerin gratis, aplikasinya kami jaga tetap online, kamu bebas tanya cara pakai lewat WhatsApp, dan penyesuaian kecil (misalnya teks, tampilan struk, atau kolom laporan) juga gratis."],
      ["Fitur baru di luar kesepakatan dihitung terpisah."],
    ],
  },
];
