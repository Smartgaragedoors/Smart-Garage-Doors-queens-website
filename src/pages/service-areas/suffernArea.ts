/**
 * Shared bits for the Suffern-branch town pages (Rockland, Orange, northern
 * Bergen). Owner brief 2026-12-01, Part 2 — DRAFT pages, not published until
 * the owner approves (branch feat/rockland-town-pages-2026-12).
 *
 * Rules for these pages:
 *  - Local facts come from the sources noted in each page file (US Census ACS
 *    2020–2024 / 2020 Census, Wikipedia, state codes). No invented house styles.
 *  - "Our job records show N jobs" counts come from the company CRM
 *    (all_jobs, completed, last 24 months, read 2026-12-01). Counts only — no
 *    names, addresses or prices.
 *  - No distances or drive times from Suffern (owner local-feel rule).
 *    TODO(Dan): the brief asked for "distance from Suffern base"; the standing
 *    rule bans it. Tell us which wins.
 *  - Reviews: none of the Google reviews name these towns, so the template shows
 *    company reviews labelled plain "Google review".
 *  - Photos: TODO(Dan) — real job photos from each town, if you have them.
 */
import { LOCATIONS } from '../../config/branchContacts';
import { BUSINESS_INFO } from '../../config/business-info';
import { PRICING, fromPrice, serviceCallLine } from '../../config/pricing';

export const SUFFERN_AREA_PHONE = LOCATIONS.suffern.phone;
export const SUFFERN_AREA_PHONE_TEL = LOCATIONS.suffern.phoneTel;

// Same generic hero as /suffern-ny/ until real local photos arrive.
export const SUFFERN_AREA_HERO =
  'https://imagedelivery.net/qHBP5gILWOpC78ZgZPcRpg/251bb224-5425-49d4-7ab9-6fceaf7a3b00/hero';

/** Starting prices — figures only from pricing.ts. */
export function priceAnswer(town: string): string {
  return `Repairs start ${fromPrice(PRICING.repairFrom).toLowerCase()}, spring replacement ${fromPrice(PRICING.springFrom).toLowerCase()}, opener repair ${fromPrice(PRICING.openerRepairFrom).toLowerCase()} and a new opener installed ${fromPrice(PRICING.openerInstallFrom).toLowerCase()}. In ${town}, as everywhere, you get one total price, fees and taxes included, before any work starts (${serviceCallLine()}).`;
}

/** Hours (owner facts 2026-12-01). */
export function hoursAnswer(): string {
  return `Phones are answered 24/7, so you can always reach a person at ${SUFFERN_AREA_PHONE}. Appointments run Sunday through Friday, 8am to 5pm; we are closed Saturday.`;
}

/** NJ towns: the state rule on garage-door permits (N.J.A.C. 5:23-2.7(c)1.v). */
export function njPermitAnswer(town: string): string {
  return `Under New Jersey's Uniform Construction Code (N.J.A.C. 5:23-2.7), replacing a garage door in the same opening, without changing its size or framing, counts as ordinary maintenance and does not need a construction permit. Widening or reframing the opening is different — check with the ${town} construction office first. Repairs don't change the opening.`;
}

export const LICENSES_LINE = BUSINESS_INFO.licenses.map((l) => l.shortLabel).join(' · ');
