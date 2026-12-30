export const WHATSAPP_NUMBER = "6282322789429";
export const WHATSAPP_PREFILL =
  "Halo kak, saya mau tanya soal website/aplikasi untuk usaha saya.";
export const EMAIL = "decozzfx@gmail.com";
export const WORK_HOURS = "Senin–Sabtu, 09.00–17.00 WIB";
export const LINKEDIN_URL = "https://linkedin.com/in/decozzfx";

/** Registered facts of the legal entity behind Decoz. */
export const COMPANY = {
  brand: "Decoz",
  legalName: "PT Decoz Korpo Digital",
  legalForm: "Perseroan perorangan",
  registrationNumber: "AHU-000418.AH.01.30.Tahun 2026",
  registeredDate: "2 Januari 2026",
  registrar: "Kementerian Hukum RI",
  kbli: {
    code: "63122",
    title: "Portal Web dan/atau Platform Digital dengan Tujuan Komersial",
  },
  phoneDisplay: "089524831319",
  phoneE164: "+6289524831319",
  email: "decozkorpodigital@gmail.com",
  address: {
    street:
      "Jl. Taman Sri Rejeki Selatan No 1, RT 005 RW 003, Kalibanteng Kidul, Semarang Barat",
    locality: "Kota Semarang",
    region: "Jawa Tengah",
    postalCode: "50149",
  },
} as const;

export const COMPANY_ADDRESS = `${COMPANY.address.street}, ${COMPANY.address.locality}, ${COMPANY.address.region} ${COMPANY.address.postalCode}`;

// Production links go through /wa/<location> (Cloudflare Pages Function) so each
// click is counted per button location; dev has no Functions, so link directly.
export function whatsappUrl(
  message: string = WHATSAPP_PREFILL,
  location: string,
): string {
  const text = encodeURIComponent(message);
  return import.meta.env.DEV
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`
    : `/wa/${location}?text=${text}`;
}
