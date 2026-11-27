// Real, client-approved quotes only. Never add placeholder or invented text:
// an empty array renders nothing (see components/Testimoni.astro and jasa/Bantuan.astro).
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  avatar?: string;
};

export const TESTIMONIALS: Testimonial[] = [];
