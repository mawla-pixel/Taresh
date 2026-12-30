export const COMPANY_PHONE_DISPLAY = '0501601068';
export const COMPANY_PHONE_E164 = '971501601068';
export const COMPANY_TEL_URL = `tel:+${COMPANY_PHONE_E164}`;
export const WHATSAPP_BASE_URL = `https://wa.me/${COMPANY_PHONE_E164}`;
export const MAPS_LOCATION_URL = 'https://maps.app.goo.gl/5H5GHypggxJCP9rx8?g_st=awb';
export const INSTAGRAM_URL =
  'https://www.instagram.com/tarish.delivery?utm_source=qr&fqnt=MW8wYmh4cWc2ZTkwbw==';

export function buildWhatsAppUrl(message?: string): string {
  if (!message || !message.trim()) {
    return WHATSAPP_BASE_URL;
  }
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message.trim())}`;
}
