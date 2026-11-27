export const WHATSAPP_NUMBER = "6282322789429";
export const WHATSAPP_PREFILL =
  "Halo kak, saya mau tanya soal website/aplikasi untuk usaha saya.";
export const EMAIL = "decozzfx@gmail.com";
export const LINKEDIN_URL = "https://linkedin.com/in/decozzfx";

export function whatsappUrl(message: string = WHATSAPP_PREFILL): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
