import { WHATSAPP_NUMBER, WHATSAPP_PREFILL } from "../data/contact.ts";

const LOC_PATTERN = /^[a-z0-9-]{1,40}$/;
const MAX_TEXT = 600;

export function parseLocation(raw: unknown): string {
  return typeof raw === "string" && LOC_PATTERN.test(raw) ? raw : "unknown";
}

// Host and number are constants, so the redirect can never point elsewhere.
export function buildWaUrl(text: string | null): string {
  const message = text ? text.slice(0, MAX_TEXT).toWellFormed() : WHATSAPP_PREFILL;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// Path only: query strings on the referer may carry private data.
export function refererPath(referer: string | null): string {
  if (!referer) return "";
  try {
    return new URL(referer).pathname;
  } catch {
    return "";
  }
}
