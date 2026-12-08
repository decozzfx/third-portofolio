// Real, client-approved quotes only. Never add placeholder or invented text:
// an empty array renders nothing (see components/Testimoni.astro and jasa/Bantuan.astro).
// `**phrase**` marks emphasis; the words themselves stay exactly as approved.
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  avatar?: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "Order yang diantar sama yang diambil sendiri sekarang **gampang diatur**. Tugas ke pekerja tinggal dibagi, barangnya dicek langsung dari HP, kondisi di lapangan kayak gimana pun tetap kecatat. **Dari cucian diterima sampai balik ke tangan pelanggan, nggak ribet lagi.**",
    name: "Top Laundry",
    role: "Pemilik",
  },
  {
    quote: "Dari bikin PO, nota digital, pantau stok di gudang, sampai barang ke tangan pelanggan, **semuanya on track, nggak bingung lagi**. **Udah di-handle admin AI, kami tinggal kasih perintah.**",
    name: "Cendana Plastindo",
    role: "Pemilik",
  },
  {
    quote: "Alur tukar pulsanya kami jelasin sekali, **prototipenya langsung jadi dan bisa dicoba sebelum bayar apa pun**. Sekarang pelanggan bisa transaksi sendiri lewat web dan Android, **kami tinggal pantau**.",
    name: "Kurir Pulsa",
    role: "PT Kurir Pulsa Digitech",
  },
];
