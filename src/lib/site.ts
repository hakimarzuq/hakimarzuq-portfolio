export const SITE_DOMAIN = "hakimarzuq.my.id";
export const SITE_URL = `https://${SITE_DOMAIN}`;

/** Zero-pads 1-based counters cleanly (e.g. 1 -> "01", 12 -> "12") */
export function formatIndex(value: number): string {
  return String(value).padStart(2, "0");
}
