export const WHATSAPP_NUMBER = "6282322789429";
export const WHATSAPP_PREFILL =
  "Halo kak, saya mau tanya soal website/aplikasi untuk usaha saya.";
export const EMAIL = "decozzfx@gmail.com";
export const WORK_HOURS = "Senin–Sabtu, 09.00–17.00 WIB";
export const LINKEDIN_URL = "https://linkedin.com/in/decozzfx";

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
