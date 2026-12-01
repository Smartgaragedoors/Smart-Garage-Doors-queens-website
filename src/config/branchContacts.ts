import { BUSINESS_INFO } from './business-info';

// NAP confirmed in docs/fable-brain/backlinks/local-citations-plan.md (2026-07-06).
// A missing profile URL must never fall back to another branch's profile.
//
// whatsapp = digits for wa.me; sms = the number a "Text us a photo" link opens.
// Owner rule (2026-12-01): Suffern-area pages use the Suffern 845 line for
// WhatsApp and texts, Queens pages the 914 line.
//   TODO(Dan): confirm (845) 262-2034 is on WhatsApp Business and receives texts.
//   TODO(Dan): confirm the Pearl River (551) and Manhattan (929) lines receive texts.
export const LOCATIONS = {
  queens: { id: 'queens', city: 'Queens, NY', path: '/queens-ny/', phone: BUSINESS_INFO.phone, phoneTel: BUSINESS_INFO.phoneFormatted, whatsapp: '19145576816', sms: BUSINESS_INFO.phoneFormatted, address: BUSINESS_INFO.addresses[0], mapsUrl: BUSINESS_INFO.socialMedia.googleMaps },
  suffern: { id: 'suffern', city: 'Suffern, NY', path: '/suffern-ny/', phone: '(845) 262-2034', phoneTel: '+18452622034', whatsapp: '18452622034', sms: '+18452622034', address: BUSINESS_INFO.addresses[2], mapsUrl: 'https://www.google.com/maps?cid=16461212184781849068' },
  // Pearl River keeps its own call line (owner-assigned); WhatsApp goes to the
  // Suffern line because Pearl River is a Suffern-area page.
  pearlRiver: { id: 'pearl-river', city: 'Pearl River, NY', path: '/pearl-river-ny/', phone: '(551) 345-5592', phoneTel: '+15513455592', whatsapp: '18452622034', sms: '+15513455592', address: undefined, mapsUrl: undefined },
  // Manhattan (323 W 96th St) — dedicated GHL line "SGD - Manhattan", owner-assigned
  // 2026-09-22. Passed as a prop so CTAs, tracking label and LocalBusiness schema
  // all match the number the customer dials. Never reuse this number on another
  // branch or profile (NAP rule).
  manhattan: { id: 'manhattan', city: 'Manhattan, NY', path: '/manhattan-ny/', phone: '(929) 456-5610', phoneTel: '+19294565610', whatsapp: '19145576816', sms: '+19294565610', address: BUSINESS_INFO.addresses[3], mapsUrl: undefined },
};

export type BranchContact = (typeof LOCATIONS)[keyof typeof LOCATIONS];

/**
 * Town pages served by the Suffern branch (Rockland, Orange and the NJ towns
 * just across the line). They show the Suffern line and their schema points at
 * the Suffern entity. Pearl River keeps its own line (LOCATIONS.pearlRiver).
 */
export const SUFFERN_AREA_SLUGS = [
  'suffern-ny', 'monsey-ny', 'spring-valley-ny', 'new-city-ny', 'nanuet-ny',
  'chestnut-ridge-ny', 'pomona-ny', 'nyack-ny', 'monroe-ny', 'mahwah-nj', 'ramsey-nj',
];

export function isSuffernAreaPath(pathname: string): boolean {
  const key = pathname.replace(/^\/+|\/+$/g, '').split('/')[0] ?? '';
  return SUFFERN_AREA_SLUGS.includes(key);
}

export function getLocationContact(pathname: string, search = ''): BranchContact {
  const context = pathname + ' ' + (new URLSearchParams(search).get('location') || '').toLowerCase();
  if (context.includes('suffern') || isSuffernAreaPath(pathname)) return LOCATIONS.suffern;
  if (context.includes('pearl-river') || context.includes('pearl river')) return LOCATIONS.pearlRiver;
  if (context.includes('manhattan')) return LOCATIONS.manhattan;
  return LOCATIONS.queens;
}

export function getBookingHref(pathname: string, search = '') {
  const local = getLocationContact(pathname, search);
  const hasLocalContext = pathname.includes(local.id) || new URLSearchParams(search).has('location');
  return hasLocalContext ? `/book-now/?location=${encodeURIComponent(local.city)}` : '/book-now/';
}
