const H = "/images/landing/hero";

export interface HeroPic {
  src: string;
  w: number;
  h: number;
  phone?: boolean;
  l: string;
  t: string;
  /** phone: height in %, wide: width in % */
  size: string;
  r: string;
}

export interface HeroWork {
  slug: string;
  title: string;
  type: string;
  tint?: string;
  /** single full-bleed screenshot */
  img?: { src: string; w: number; h: number };
  /** collage of overlapping pictures */
  pics?: HeroPic[];
}

export const ROTATING_WORDS = ["kasir", "stok gudang", "laporan", "toko online"];

export const HERO_THUMBS = [1, 2, 3, 4, 5].map((n) => `${H}/t-${n}.webp`);

export const TRUSTED = [
  "Ismaya Group",
  "CIMB Junior",
  "Proyek Kominfo",
  "Veritask",
  "Solum Clinic",
  "Maha-Job",
  "Kurir Pulsa",
];

const phones = (
  w: number,
  h: number,
  srcs: string[],
): HeroPic[] =>
  [
    { l: "12%", t: "9%", size: "82%", r: "-2.5deg" },
    { l: "37%", t: "4%", size: "84%", r: "0deg" },
    { l: "62%", t: "10%", size: "82%", r: "2.5deg" },
  ].map((p, i) => ({ ...p, src: srcs[i], w, h, phone: true }));

const webAndPhones = (web: string, m1: string, m2: string): HeroPic[] => [
  { src: web, w: 1116, h: 553, l: "5%", t: "12%", size: "66%", r: "-1deg" },
  { src: m1, w: 362, h: 656, phone: true, l: "60%", t: "16%", size: "66%", r: "-3deg" },
  { src: m2, w: 362, h: 656, phone: true, l: "76%", t: "26%", size: "66%", r: "3deg" },
];

export const HERO_WORKS: HeroWork[] = [
  { slug: "dasboraiku", title: "Dasboraiku", type: "ERP + AI", img: { src: `${H}/dasboraiku.webp`, w: 1280, h: 800 } },
  { slug: "laundry-pos", title: "Laundry POS", type: "Aplikasi kasir", tint: "#E3EAFB", pics: phones(300, 649, [1, 2, 4].map((n) => `${H}/laundry-s-${n}.webp`)) },
  { slug: "kurir-vocer", title: "Kurir Voucher", type: "Toko voucher online", img: { src: `${H}/kurir-voucher.webp`, w: 1280, h: 800 } },
  { slug: "pusatexcell", title: "Pusat Excell", type: "Website marketplace", img: { src: `${H}/pusatexcell.webp`, w: 1280, h: 800 } },
  { slug: "veritask-ai", title: "Veritask AI", type: "Platform riset hukum", img: { src: `${H}/veritask.webp`, w: 1280, h: 800 } },
  { slug: "maha-job", title: "Maha-Job", type: "Portal kerja Indonesia–Jepang", img: { src: `${H}/maha-job.webp`, w: 1280, h: 800 } },
  { slug: "maha-event", title: "MahaEvent", type: "Platform tiket event", img: { src: `${H}/maha-event.webp`, w: 1280, h: 800 } },
  { slug: "maha-gakkou", title: "Maha Gakkou", type: "Sekolah bahasa Jepang online", img: { src: `${H}/maha-gakkou.webp`, w: 1280, h: 800 } },
  { slug: "supree", title: "Supree", type: "Aplikasi absensi", tint: "#E1EFE9", pics: phones(384, 881, [1, 2, 3].map((n) => `${H}/supree-${n}.webp`)) },
  { slug: "solidarirun-2025", title: "Solidarirun 2025", type: "Website event lari", img: { src: `${H}/solidarirun.webp`, w: 1280, h: 800 } },
  { slug: "pendekarun-2025", title: "PendekaRun 2025", type: "Website event lari", img: { src: `${H}/pendekarun.webp`, w: 1280, h: 800 } },
  { slug: "ushopid", title: "USHOP ID", type: "Toko top up game", tint: "#EBE5F3", pics: webAndPhones(`${H}/ushop-web.webp`, `${H}/ushop-m1.webp`, `${H}/ushop-m2.webp`) },
];
