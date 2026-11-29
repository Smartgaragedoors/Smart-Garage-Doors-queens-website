/**
 * Google review counts — single source of truth.
 * ------------------------------------------------
 * Two real inputs, both dated:
 *   1. googleReviews.generated.json — the live sync of the Queens (Flushing)
 *      profile (`reviewCount`, `ratingValue`, `fetchedAt`).
 *   2. googleReviewsCounts.json — one dated entry per Google Business Profile
 *      (Queens, Suffern). Hand-read from the profile, or rewritten by
 *      `npm run fetch:reviews`.
 *
 * Rule: for the Queens profile the NEWER of the two wins, so a fresh live sync
 * takes over by itself and a stale one can never drag the number backwards.
 * The sitewide figure (BUSINESS_INFO.aggregateRating) is the Queens profile —
 * the same profile the sitewide Google links and place id point at.
 *
 * Never type a review count into page copy (brain 08, rule 2). Import from here
 * or read BUSINESS_INFO.aggregateRating.
 */
import generated from './googleReviews.generated.json';
import counts from './googleReviewsCounts.json';

export type ReviewCountSource = 'live-sync' | 'hand-read' | 'api';

export interface ProfileReviewCount {
  /** Total Google reviews on that profile. */
  reviewCount: number;
  /** One decimal ("5.0"), or null when it was not recorded with the count. */
  ratingValue: string | null;
  /** ISO date (YYYY-MM-DD) the count was true on. */
  asOf: string;
  source: ReviewCountSource;
}

interface CountsEntry {
  reviewCount: number;
  ratingValue: string | null;
  asOf: string;
  source: string;
}

interface GeneratedStats {
  reviewCount?: string | null;
  ratingValue?: string | null;
  fetchedAt?: string | null;
}

const oneDecimal = (v: string | number | null | undefined): string | null => {
  if (v === null || v === undefined || v === '') return null;
  const n = Number(v);
  return Number.isFinite(n) ? n.toFixed(1) : null;
};

const fromEntry = (e: CountsEntry): ProfileReviewCount => ({
  reviewCount: Number(e.reviewCount),
  ratingValue: oneDecimal(e.ratingValue),
  asOf: e.asOf,
  source: e.source === 'api' ? 'api' : 'hand-read',
});

const live = generated as GeneratedStats;
const liveCount = live.reviewCount ? Number(live.reviewCount) : NaN;
const liveQueens: ProfileReviewCount | null =
  Number.isFinite(liveCount) && liveCount > 0 && live.fetchedAt
    ? { reviewCount: liveCount, ratingValue: oneDecimal(live.ratingValue), asOf: live.fetchedAt, source: 'live-sync' }
    : null;

const recordedQueens = fromEntry((counts as { queens: CountsEntry }).queens);
const recordedSuffern = fromEntry((counts as { suffern: CountsEntry }).suffern);

// ISO dates compare correctly as strings. A tie goes to the live sync.
const queens: ProfileReviewCount =
  liveQueens && liveQueens.asOf >= recordedQueens.asOf
    ? { ...liveQueens, ratingValue: liveQueens.ratingValue ?? recordedQueens.ratingValue }
    : { ...recordedQueens, ratingValue: recordedQueens.ratingValue ?? liveQueens?.ratingValue ?? null };

/** Per-profile counts for the two Google Business Profiles. */
export const PROFILE_REVIEW_COUNTS: { queens: ProfileReviewCount; suffern: ProfileReviewCount } = {
  queens,
  suffern: recordedSuffern,
};

/**
 * Sitewide rating — feeds BUSINESS_INFO.aggregateRating (strings, schema-ready).
 * The "5.0" only applies if neither source ever recorded a rating.
 */
export const SITEWIDE_GOOGLE_RATING: { reviewCount: string; ratingValue: string; asOf: string; source: ReviewCountSource } = {
  reviewCount: String(queens.reviewCount),
  ratingValue: queens.ratingValue ?? '5.0',
  asOf: queens.asOf,
  source: queens.source,
};
