/**
 * Review-data freshness check — WARNING ONLY. Never fails the build, never
 * touches the network. Wired into `npm run build`; run alone with
 * `npm run check:reviews`.
 *
 * Reads the two committed files and shouts when either is more than
 * MAX_AGE_DAYS old:
 *   src/data/googleReviews.generated.json  (fetchedAt — the live sync)
 *   src/data/googleReviewsCounts.json      (asOf per profile)
 *
 * Why it exists: the sync stopped on 2026-07-03 and nobody noticed for months
 * while the site kept showing an old review count and old review cards.
 * To refresh: `npm run fetch:reviews` (see docs/reviews-setup.md).
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const MAX_AGE_DAYS = 30;
const DATA = join(process.cwd(), 'src', 'data');

function readJson(name) {
  try {
    return JSON.parse(readFileSync(join(DATA, name), 'utf8'));
  } catch (e) {
    return { __error: e.message };
  }
}

function ageDays(isoDate) {
  const ms = Date.parse(`${isoDate}T00:00:00Z`);
  if (!isoDate || Number.isNaN(ms)) return null;
  return Math.floor((Date.now() - ms) / 86_400_000);
}

try {
  const problems = [];
  const notes = [];

  const check = (label, date) => {
    const age = ageDays(date);
    if (age === null) problems.push(`${label}: no readable date`);
    else if (age > MAX_AGE_DAYS) problems.push(`${label}: last updated ${date} — ${age} days ago`);
    else notes.push(`${label}: ${date} (${age} days ago)`);
    return age;
  };

  const generated = readJson('googleReviews.generated.json');
  if (generated.__error) {
    problems.push(`googleReviews.generated.json unreadable (${generated.__error})`);
  } else {
    check('Live review sync (googleReviews.generated.json)', generated.fetchedAt);
    const newest = Math.max(0, ...(generated.reviews || []).map((r) => Number(r.time) || 0));
    if (newest > 0) {
      const newestDate = new Date(newest * 1000).toISOString().slice(0, 10);
      notes.push(`Newest synced review: ${newestDate}`);
    }
  }

  const counts = readJson('googleReviewsCounts.json');
  if (counts.__error) {
    problems.push(`googleReviewsCounts.json unreadable (${counts.__error})`);
  } else {
    for (const profile of ['queens', 'suffern']) {
      const entry = counts[profile];
      if (!entry) problems.push(`googleReviewsCounts.json has no "${profile}" entry`);
      else check(`${profile[0].toUpperCase()}${profile.slice(1)} review count (${entry.reviewCount}, ${entry.source})`, entry.asOf);
    }
  }

  if (problems.length) {
    const bar = '!'.repeat(78);
    console.warn(`\n${bar}`);
    console.warn(`!!  WARNING: GOOGLE REVIEW DATA IS STALE (older than ${MAX_AGE_DAYS} days)`);
    for (const p of problems) console.warn(`!!   - ${p}`);
    console.warn('!!  The site is showing old review counts and/or old review cards.');
    console.warn('!!  Fix: npm run fetch:reviews   (setup: docs/reviews-setup.md)');
    console.warn('!!  This is a warning only — the build continues.');
    console.warn(`${bar}\n`);
  }
  for (const n of notes) console.log(`[check-review-freshness] ok — ${n}`);
} catch (e) {
  console.warn(`[check-review-freshness] could not run (${e?.message ?? e}) — skipped, build continues.`);
}
process.exitCode = 0;
