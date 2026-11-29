/**
 * Google reviews fetcher — via the Google Business Profile API.
 *
 * RUN:  npm run fetch:reviews      (= node scripts/fetch-google-reviews.mjs)
 * It is run BY HAND (or by a scheduler you set up) and the two JSON files it
 * writes are committed. `npm run build` never calls it and never touches the
 * network; the build only warns when the data is old
 * (scripts/check-review-freshness.mjs).
 *
 * WHY: We show REAL Google reviews natively (prerendered HTML), not an iframe
 * widget. Unlike the public Places API (5 reviews max), the Business Profile
 * API returns ALL reviews plus the true total count + average.
 *
 * WRITES:
 *   src/data/googleReviews.generated.json  12 newest 5-star Queens reviews +
 *                                          Queens total, average, fetchedAt
 *   src/data/googleReviewsCounts.json      per-profile counts (Queens, and
 *                                          Suffern when its id is set)
 *
 * AUTH: OAuth refresh token (one-time setup via scripts/google-oauth-setup.mjs).
 *
 * SAFETY: If anything is missing or fails, this is a NO-OP — both files are
 * left untouched and the exit code is 0.
 *
 * REQUIRED in .env.local (or the environment):
 *   GOOGLE_OAUTH_CLIENT_ID
 *   GOOGLE_OAUTH_CLIENT_SECRET
 *   GOOGLE_OAUTH_REFRESH_TOKEN
 *   GOOGLE_BUSINESS_LOCATION_ID          the QUEENS (Flushing) profile,
 *                                        e.g. locations/9876543210
 * OPTIONAL:
 *   GOOGLE_BUSINESS_LOCATION_ID_SUFFERN  the Suffern profile — count + average
 *                                        only; its review text is never pulled
 *   GOOGLE_BUSINESS_ACCOUNT_ID           e.g. accounts/1234567890. Only needed
 *                                        when the login sees more than one account
 *   REVIEWS_ALLOW_COUNT_DROP=1           override the wrong-profile guard below
 *
 * There is deliberately NO "first location" default: the account holds two
 * profiles, and picking one silently could write Suffern's reviews into the
 * Queens data. With no location id the script lists what it can see and stops.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = process.cwd();
const OUT_FILE = join(ROOT, 'src', 'data', 'googleReviews.generated.json');
const COUNTS_FILE = join(ROOT, 'src', 'data', 'googleReviewsCounts.json');

const MAX_REVIEWS = 12;     // how many cards to bake into the page (newest, best)
const MIN_TEXT_LEN = 40;    // skip rating-only / one-word reviews
const MIN_RATING = 5;       // only show 5-star on the homepage

function log(m) { console.log(`[fetch-google-reviews] ${m}`); }

// ---- tiny .env loader ----------------------------------------------------
function loadEnv(name) {
  const p = join(ROOT, name);
  if (!existsSync(p)) return;
  for (const line of readFileSync(p, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/i);
    if (!m) continue;
    const key = m[1];
    const val = m[2].replace(/^["']|["']$/g, '');
    if (!(key in process.env)) process.env[key] = val;
  }
}
loadEnv('.env.local');
loadEnv('.env');

const CLIENT_ID = process.env.GOOGLE_OAUTH_CLIENT_ID;
const CLIENT_SECRET = process.env.GOOGLE_OAUTH_CLIENT_SECRET;
const REFRESH_TOKEN = process.env.GOOGLE_OAUTH_REFRESH_TOKEN;
let ACCOUNT_ID = process.env.GOOGLE_BUSINESS_ACCOUNT_ID;   // accounts/123
const LOCATION_ID = process.env.GOOGLE_BUSINESS_LOCATION_ID;                 // Queens: locations/456
const SUFFERN_LOCATION_ID = process.env.GOOGLE_BUSINESS_LOCATION_ID_SUFFERN; // Suffern: locations/789 (counts only)
const ALLOW_COUNT_DROP = process.env.REVIEWS_ALLOW_COUNT_DROP === '1';

const STAR_WORD = { ONE: 1, TWO: 2, THREE: 3, FOUR: 4, FIVE: 5 };

function maskLastName(name) {
  const n = String(name || '').trim();
  if (!n) return 'Google Customer';
  const parts = n.split(/\s+/);
  if (parts.length === 1) return parts[0];
  return `${parts[0]} ${parts[parts.length - 1][0].toUpperCase()}.`;
}

function toTimestamp(v) {
  const ms = v ? Date.parse(v) : NaN;
  return Number.isNaN(ms) ? Math.floor(Date.now() / 1000) : Math.floor(ms / 1000);
}

async function getAccessToken() {
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: CLIENT_ID,
      client_secret: CLIENT_SECRET,
      refresh_token: REFRESH_TOKEN,
      grant_type: 'refresh_token',
    }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(`token refresh ${res.status}: ${JSON.stringify(json)}`);
  return json.access_token;
}

async function gget(url, accessToken) {
  const res = await fetch(url, { headers: { Authorization: `Bearer ${accessToken}` } });
  const text = await res.text();
  if (!res.ok) {
    const hint = res.status === 429 || /quota|rate/i.test(text)
      ? ' — looks like a QUOTA limit. The Business Profile APIs default to 0 req/min; request a quota increase in Google Cloud (APIs & Services → Business Profile API → Quotas).'
      : '';
    throw new Error(`GET ${url} -> ${res.status}: ${text.slice(0, 300)}${hint}`);
  }
  return text ? JSON.parse(text) : {};
}

async function discover(accessToken) {
  if (ACCOUNT_ID && LOCATION_ID) return;
  const accts = await gget('https://mybusinessaccountmanagement.googleapis.com/v1/accounts', accessToken);
  const accounts = accts.accounts || [];
  if (!accounts.length) throw new Error('No Business Profile accounts visible to this token.');
  if (!ACCOUNT_ID) {
    if (accounts.length > 1) {
      for (const a of accounts) log(`  account: ${a.name}  ${a.accountName || ''}`);
      throw new Error('More than one account is visible — set GOOGLE_BUSINESS_ACCOUNT_ID to the right one from the list above.');
    }
    ACCOUNT_ID = accounts[0].name; // accounts/123
  }
  if (!LOCATION_ID) {
    // Never guess: list what this login can see so the right id can be copied.
    const locs = await gget(
      `https://mybusinessbusinessinformation.googleapis.com/v1/${ACCOUNT_ID}/locations?readMask=name,title,storefrontAddress&pageSize=100`,
      accessToken
    );
    for (const l of locs.locations || []) {
      const addr = l.storefrontAddress;
      const where = addr ? [...(addr.addressLines || []), addr.locality].filter(Boolean).join(', ') : 'no storefront address';
      log(`  location: ${l.name}  "${l.title || ''}"  (${where})`);
    }
    throw new Error('GOOGLE_BUSINESS_LOCATION_ID is not set. Set it to the QUEENS (Flushing) profile from the list above; put the Suffern one in GOOGLE_BUSINESS_LOCATION_ID_SUFFERN.');
  }
  log(`Using ${ACCOUNT_ID} / ${LOCATION_ID} (Queens)`);
}

async function fetchAllReviews(accessToken, locationId, maxReviews = 500) {
  // Reviews still live on the legacy v4 endpoint (not migrated to v1).
  const base = `https://mybusiness.googleapis.com/v4/${ACCOUNT_ID}/${locationId}/reviews`;
  let pageToken = null;
  let totalReviewCount = null;
  let averageRating = null;
  const all = [];
  do {
    const url = new URL(base);
    url.searchParams.set('pageSize', '50');
    url.searchParams.set('orderBy', 'updateTime desc');
    if (pageToken) url.searchParams.set('pageToken', pageToken);
    const data = await gget(url.toString(), accessToken);
    if (totalReviewCount == null && data.totalReviewCount != null) totalReviewCount = data.totalReviewCount;
    if (averageRating == null && data.averageRating != null) averageRating = data.averageRating;
    for (const r of data.reviews || []) all.push(r);
    pageToken = data.nextPageToken || null;
  } while (pageToken && all.length < maxReviews); // safety cap
  return { all, totalReviewCount, averageRating };
}

function normalize(r, i) {
  const rating = STAR_WORD[r.starRating] ?? 0;
  return {
    id: r.reviewId || `g-${i}`,
    author_name: maskLastName(r.reviewer?.displayName),
    rating,
    text: String(r.comment || '').trim(),
    time: toTimestamp(r.updateTime || r.createTime),
  };
}

async function readJson(file) {
  try {
    return JSON.parse(await readFile(file, 'utf8'));
  } catch {
    return null;
  }
}

/** Write a JSON file only when its content changed. Returns true if written. */
async function writeIfChanged(file, value) {
  const prev = existsSync(file) ? await readFile(file, 'utf8') : '';
  const next = JSON.stringify(value, null, 2) + '\n';
  if (prev.trim() === next.trim()) return false;
  await writeFile(file, next, 'utf8');
  return true;
}

const oneDecimal = (v) => (v != null ? String(Number(v).toFixed(1)) : null);

async function main() {
  if (!CLIENT_ID || !CLIENT_SECRET || !REFRESH_TOKEN) {
    log('OAuth creds not set — skipping (build keeps existing reviews).');
    return;
  }

  let accessToken;
  try {
    accessToken = await getAccessToken();
    await discover(accessToken);
  } catch (e) {
    log(`Setup failed — keeping existing reviews. (${e.message})`);
    process.exitCode = 0;
    return;
  }

  let result;
  try {
    result = await fetchAllReviews(accessToken, LOCATION_ID);
  } catch (e) {
    log(`Fetch failed — keeping existing reviews. (${e.message})`);
    process.exitCode = 0;
    return;
  }

  const { all, totalReviewCount, averageRating } = result;
  log(`Pulled ${all.length} reviews (Google reports total ${totalReviewCount ?? '?'}, avg ${averageRating ?? '?'}).`);

  const cards = all
    .map(normalize)
    .filter((r) => r.rating >= MIN_RATING)
    .filter((r) => r.text.length >= MIN_TEXT_LEN)
    .sort((a, b) => b.time - a.time)
    .slice(0, MAX_REVIEWS);

  if (!cards.length) {
    log('No qualifying review cards — keeping existing reviews.');
    return;
  }

  const today = new Date().toISOString().slice(0, 10);
  const counts = (await readJson(COUNTS_FILE)) || {};

  // Wrong-profile guard: review totals only creep up. A total far below the
  // one on record means the location id points at another profile (Suffern
  // has roughly a third of Queens' reviews) — refuse to overwrite.
  const previous = (await readJson(OUT_FILE)) || {};
  const knownQueens = Math.max(Number(previous.reviewCount) || 0, Number(counts.queens?.reviewCount) || 0);
  if (!ALLOW_COUNT_DROP && totalReviewCount != null && knownQueens > 0 && totalReviewCount < knownQueens * 0.8) {
    log(`REFUSING TO WRITE: this profile has ${totalReviewCount} reviews but the Queens profile is on record with ${knownQueens}.`);
    log('GOOGLE_BUSINESS_LOCATION_ID is probably not the Queens profile. Fix the id, or set REVIEWS_ALLOW_COUNT_DROP=1 if the drop is real.');
    return;
  }
  if (SUFFERN_LOCATION_ID && SUFFERN_LOCATION_ID === LOCATION_ID) {
    log('REFUSING TO WRITE: GOOGLE_BUSINESS_LOCATION_ID and GOOGLE_BUSINESS_LOCATION_ID_SUFFERN are the same id.');
    return;
  }

  const out = {
    reviews: cards,
    reviewCount: totalReviewCount != null ? String(totalReviewCount) : null,
    ratingValue: oneDecimal(averageRating),
    fetchedAt: today,
  };

  if (await writeIfChanged(OUT_FILE, out)) {
    log(`Wrote ${cards.length} real Google reviews (Queens total ${out.reviewCount}, avg ${out.ratingValue}).`);
  } else {
    log('No change — reviews already current.');
  }

  // ---- per-profile counts (src/data/googleReviewsCounts.json) --------------
  if (totalReviewCount != null) {
    counts.queens = { reviewCount: Number(totalReviewCount), ratingValue: oneDecimal(averageRating), asOf: today, source: 'api' };
  }
  if (SUFFERN_LOCATION_ID) {
    try {
      // One small page is enough: the totals come back with every page.
      const suffern = await fetchAllReviews(accessToken, SUFFERN_LOCATION_ID, 1);
      if (suffern.totalReviewCount != null) {
        counts.suffern = {
          reviewCount: Number(suffern.totalReviewCount),
          ratingValue: oneDecimal(suffern.averageRating),
          asOf: today,
          source: 'api',
        };
        log(`Suffern profile: ${suffern.totalReviewCount} reviews, avg ${suffern.averageRating ?? '?'}.`);
      }
    } catch (e) {
      log(`Suffern count fetch failed — keeping the recorded Suffern count. (${e.message})`);
    }
  } else {
    log('GOOGLE_BUSINESS_LOCATION_ID_SUFFERN not set — Suffern count left as recorded.');
  }
  if (await writeIfChanged(COUNTS_FILE, counts)) log('Updated src/data/googleReviewsCounts.json.');
}

main();
