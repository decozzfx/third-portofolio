import { readPublicImageSize, smallVariant } from "./image-size";
import { getWorkBySlug } from "./works";

export interface PrototypeFrame {
  src: string;
  label: string;
  width: number;
  height: number;
  /** Lighter file used until the canvas is zoomed in. */
  srcSmall?: string;
}

export interface PrototypeGroup {
  name: string;
  frames: PrototypeFrame[];
}

export interface Prototype {
  slug: string;
  title: string;
  prefill: string;
  groups: PrototypeGroup[];
}

const frameOf = (src: string, label: string): PrototypeFrame => {
  const size = readPublicImageSize(src);
  if (!size) throw new Error(`Unreadable image size: ${src}`);
  return { src, label, ...size, srcSmall: smallVariant(src, size.width) };
};

const laundry = (n: number, label: string) =>
  frameOf(`/images/works/laundry-pos/${n}.webp`, label);

export const prototypes: Prototype[] = [
  {
    slug: "laundry-pos",
    title: "Prototype · Laundry POS",
    prefill:
      "Halo kak, saya lihat prototype Laundry POS, mau bikin yang mirip untuk usaha saya.",
    groups: [
      {
        name: "Kasir",
        frames: [
          laundry(1, "Kasir · Beranda"),
          laundry(2, "Kasir · Input berat"),
          laundry(3, "Kasir · Daftar order"),
          laundry(4, "Kasir · Detail order"),
          laundry(5, "Kasir · Struk"),
        ],
      },
      {
        name: "Pengantaran",
        frames: [
          laundry(6, "Antar · Antrian"),
          laundry(7, "Antar · Trip hari ini"),
          laundry(8, "Antar · Tutup trip"),
        ],
      },
      {
        name: "Pemilik",
        frames: [
          laundry(9, "Pemilik · Ringkasan"),
          laundry(10, "Pemilik · Laporan"),
        ],
      },
    ],
  },
];

/** Explicit prototype when one exists, otherwise a one-group canvas built from the work's screenshots. */
export function canvasFor(slug: string): Prototype {
  const explicit = prototypes.find((p) => p.slug === slug);
  if (explicit) return explicit;
  const work = getWorkBySlug(slug);
  if (!work) throw new Error(`No work for canvas "${slug}"`);
  return {
    slug,
    title: work.title,
    prefill: `Halo kak, saya lihat karya ${work.title}, mau bikin yang mirip untuk usaha saya.`,
    groups: [
      {
        name: "Layar",
        frames: work.images.map((src, i) => frameOf(src, `Layar ${i + 1}`)),
      },
    ],
  };
}
