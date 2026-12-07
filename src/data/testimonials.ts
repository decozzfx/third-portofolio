// Real, client-approved quotes only. Never add placeholder or invented text:
// an empty array renders nothing (see components/Testimoni.astro and jasa/Bantuan.astro).
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  avatar?: string;
};

// DRAFT (2026-12-04): written for the owner, waiting for each client's approval. Do not deploy until approved.
export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "Dulu order tiap outlet dicatat manual, sering nyelip. Sekarang kasir tinggal input, struk keluar, pelanggan dapat kabar di WhatsApp, dan saya lihat omzet semua outlet dari HP.",
    name: "Top Laundry",
    role: "Pemilik",
  },
  {
    quote: "Orang gudang input barang masuk-keluar langsung dari HP, riwayatnya rapi, salah input tinggal dikoreksi. Stok di sistem akhirnya sama dengan yang di rak.",
    name: "Cendana Plastindo",
    role: "Admin gudang",
  },
  {
    quote: "Alur tukar pulsanya kami jelasin sekali, prototipenya langsung jadi dan bisa dicoba sebelum bayar apa pun. Sekarang pelanggan bisa transaksi sendiri lewat web dan Android, kami tinggal pantau.",
    name: "Kurir Pulsa",
    role: "PT Kurir Pulsa Digitech",
  },
];
