/**
 * CENTRAL WHATSAPP CONFIGURATION
 * ------------------------------
 * Single source of truth for the store's WhatsApp line and every wa.me link.
 *
 * The store has no owner-confirmed WhatsApp number yet, so there is deliberately
 * NO fallback number in this file. A placeholder number that silently receives
 * real customer orders is worse than an honest "not configured" state: customers
 * would send order details to a stranger.
 *
 * Behaviour:
 * - `VITE_WHATSAPP_NUMBER` (digits, international format, no `+`) configures the
 *   line. Set it in `.env`; it is a public build-time value, never a secret.
 * - While unconfigured, `buildWhatsAppUrl()` returns `WHATSAPP_PENDING_HREF`
 *   instead of a `wa.me` link, and `WhatsAppPendingGuard` intercepts those clicks
 *   and explains the state. No customer is ever routed to an invented number.
 */

const RAW_NUMBER = (import.meta.env?.VITE_WHATSAPP_NUMBER as string | undefined)?.trim() ?? '';
const DIGITS_ONLY = RAW_NUMBER.replace(/[^\d]/g, '');

/** Owner-supplied number with 8–15 digits (E.164 range). */
export const WHATSAPP_CONFIGURED = DIGITS_ONLY.length >= 8 && DIGITS_ONLY.length <= 15;

/** Normalized number for wa.me, or an empty string while unconfigured. */
export const WHATSAPP_NUMBER = WHATSAPP_CONFIGURED ? DIGITS_ONLY : '';

/** In-page stand-in href used while the line is unconfigured (never opens WhatsApp). */
export const WHATSAPP_PENDING_HREF = '#whatsapp-pending';

export const WHATSAPP_PENDING_MESSAGE = {
  en: 'WhatsApp is not connected yet — the number awaits owner confirmation.',
  ar: 'واتساب غير مُفعّل بعد — الرقم بانتظار تأكيد المالك.',
} as const;

export function buildWhatsAppUrl(message: string): string {
  if (!WHATSAPP_CONFIGURED) return WHATSAPP_PENDING_HREF;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function isPendingWhatsAppHref(href: string | null | undefined): boolean {
  if (!href) return false;
  return href === WHATSAPP_PENDING_HREF || href.endsWith(WHATSAPP_PENDING_HREF);
}
