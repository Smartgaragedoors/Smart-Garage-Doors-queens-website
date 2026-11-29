/**
 * Customer reviews for the native (prerendered) reviews sections.
 *
 * Every review here is a REAL Google review, word for word. Two sources:
 *   1. src/data/googleReviews.generated.json — the live sync of the Queens
 *      Google Business Profile (12 newest, exact dates).
 *   2. src/data/googleReviewsExport.ts — the dated hand export from the same
 *      profile's review manager (month precision only).
 *
 * There is no composed or "curated" fallback any more: if the synced file is
 * ever empty, the export is used. Never add a review that is not on the Google
 * profile (brain 08, rule 1).
 */
import generated from './googleReviews.generated.json';
import { ALL_EXPORTED_REVIEWS } from './googleReviewsExport';

export interface StaticReview {
  id: string;
  author_name: string;
  author_url?: string;
  profile_photo_url?: string;
  rating: number;
  text: string;
  /**
   * Unix seconds. Exact for synced reviews; for exported reviews it is the
   * FIRST of the month Google showed — sort with it, but display `date_label`.
   */
  time: number;
  /** 'day' = exact date known; 'month' = only month + year known. */
  date_precision: 'day' | 'month';
  /** "October 2026" — the honest date to show for either precision. */
  date_label: string;
  relative_time_description?: string;
}

interface GeneratedReview {
  id: string;
  author_name: string;
  rating: number;
  text: string;
  time: number;
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const monthYear = (unixSeconds: number): string => {
  const d = new Date(unixSeconds * 1000);
  return `${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
};

/** "Oct 2026" -> first second of that month (UTC), or null if unreadable. */
const parsePosted = (posted: string): number | null => {
  const m = posted.trim().match(/^([A-Za-z]{3})[a-z]*\s+(\d{4})$/);
  const abbr = m?.[1]?.toLowerCase();
  const year = Number(m?.[2]);
  if (!abbr || !Number.isFinite(year)) return null;
  const month = MONTHS.findIndex((name) => name.slice(0, 3).toLowerCase() === abbr);
  if (month < 0) return null;
  return Math.floor(Date.UTC(year, month, 1) / 1000);
};

const syncedReviews: StaticReview[] = ((generated as { reviews?: GeneratedReview[] }).reviews ?? []).map((r) => ({
  ...r,
  date_precision: 'day' as const,
  date_label: monthYear(r.time),
}));

// The export header records the profile as all 5-star on the day it was read.
const exportedReviews: StaticReview[] = ALL_EXPORTED_REVIEWS.flatMap((r) => {
  const time = parsePosted(r.posted);
  if (time === null) return [];
  return [{
    id: r.id,
    author_name: r.author,
    rating: 5,
    text: r.text,
    time,
    date_precision: 'month' as const,
    date_label: monthYear(time),
  }];
});

const byNewest = (a: StaticReview, b: StaticReview) => b.time - a.time || a.id.localeCompare(b.id);

/**
 * Synced reviews (exact dates) — used by /reviews/ and the WhatsApp landing
 * page, which print a full date. Falls back to the export if the sync is empty.
 */
export const STATIC_REVIEWS: StaticReview[] =
  syncedReviews.length > 0 ? syncedReviews : [...exportedReviews].sort(byNewest);

const textKey = (text: string) => text.replace(/\s+/g, ' ').trim().toLowerCase();

/**
 * Both sources merged, de-duplicated by review text (the same review can be in
 * both; the synced copy wins because its date is exact), newest first. Show
 * `date_label` with these — never a "N months ago" age, and never a day for a
 * month-precision review.
 */
export const FRESHEST_REVIEWS: StaticReview[] = (() => {
  const seen = new Set<string>();
  const merged: StaticReview[] = [];
  for (const r of [...syncedReviews, ...exportedReviews]) {
    const key = textKey(r.text);
    if (seen.has(key)) continue;
    seen.add(key);
    merged.push(r);
  }
  return merged.sort(byNewest);
})();

/** Live aggregate from the last sync, when available (else null). */
export const GENERATED_REVIEW_STATS: { reviewCount: string | null; ratingValue: string | null } = {
  reviewCount: (generated as { reviewCount?: string | null }).reviewCount ?? null,
  ratingValue: (generated as { ratingValue?: string | null }).ratingValue ?? null,
};
