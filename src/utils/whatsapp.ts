/**
 * WhatsApp URL helper for prefilled messages with optional tracking params.
 * Preserves UTM, platform, campaign, and custom params for attribution.
 */

import { getLocationContact } from '../config/branchContacts';

// Location-aware: Suffern-area pages open the Suffern line, everything else
// the Queens line (see LOCATIONS[*].whatsapp). Callers can still pass `number`.
function defaultWhatsAppNumber(): string {
  if (typeof window === 'undefined') return '19145576816';
  return getLocationContact(window.location.pathname, window.location.search).whatsapp;
}
const DEFAULT_MESSAGE = 'Hi! I found you on your website and need help with my garage door. Can you help?';
const MESSAGE_WITH_SOURCE = 'Hi! I found you on your website and need help with my garage door. Can you help?';

export interface WhatsAppOptions {
  /** Base message. Default varies by hasTrackingParams. */
  message?: string;
  /** If true, append source/campaign info when available. */
  appendSource?: boolean;
  /** Override: campaign/source slug (e.g. from /go/:slug). */
  campaign?: string;
  /** Override: platform (e.g. instagram, facebook). */
  platform?: string;
  /** Override the wa.me number (digits only). Defaults to the page's branch line. */
  number?: string;
}

/**
 * Build WhatsApp wa.me URL with prefilled message and preserved tracking params.
 * Reads utm_*, platform, campaign from current URL search params.
 */
export function buildWhatsAppUrl(options: WhatsAppOptions = {}): string {
  const { message, appendSource = true, campaign, platform, number } = options;

  const params = new URLSearchParams(window.location.search);
  const hasUtm = params.has('utm_source') || params.has('utm_campaign') || params.has('utm_medium');
  const hasTracking = hasUtm || params.has('platform') || params.has('campaign');

  let text = message ?? (hasTracking && appendSource ? MESSAGE_WITH_SOURCE : DEFAULT_MESSAGE);

  if (campaign) {
    text += ` | Referral: ${campaign.toUpperCase()}`;
  }
  if (platform) {
    text += ` | Platform: ${platform}`;
  }
  if (!campaign && !platform && hasTracking) {
    const p = params.get('platform');
    const c = params.get('campaign');
    if (p) text += ` | Platform: ${p}`;
    if (c) text += ` | Campaign: ${c}`;
  }

  const url = new URL(`https://wa.me/${number || defaultWhatsAppNumber()}`);
  url.searchParams.set('text', text);
  return url.toString();
}

/**
 * Get WhatsApp href for use in <a href={...}>.
 * Call from component with optional overrides.
 */
export function getWhatsAppHref(overrides?: Partial<WhatsAppOptions>): string {
  return buildWhatsAppUrl(overrides ?? {});
}
