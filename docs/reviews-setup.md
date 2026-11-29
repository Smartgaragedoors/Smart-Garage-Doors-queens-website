# Reviews: real Google reviews, baked in (not an iframe widget)

Last rewritten 2026-11-29. The earlier version of this file described a
GoHighLevel fetcher (`scripts/fetch-reviews.mjs`, `GHL_API_TOKEN`) that was never
in this repo. The fetcher that exists talks to the **Google Business Profile
API**, and this file now describes that one.

## The decision (2026-06-12, still standing)

We display real Google reviews in the **native, prerendered** reviews sections
instead of embedding a review **widget**:

- A widget is an **iframe** → the review text isn't in the prerendered HTML.
- **No star-snippet upside.** Google does not show stars for reviews a business
  controls on its own site, embedded widgets included.
- **Schema risk.** Widgets inject their own review schema and could re-trigger
  the "multiple aggregate ratings" GSC error fixed on 2026-06-12.
- **Speed + brand.** Third-party JS adds layout shift; the native section is fast.

## Where review data lives

| File | What it holds | Who writes it |
|---|---|---|
| `src/data/googleReviews.generated.json` | 12 newest 5-star reviews of the **Queens** profile (exact dates) + Queens total, average, `fetchedAt` | the sync (`npm run fetch:reviews`, or the Post Automation app) |
| `src/data/googleReviewsCounts.json` | One dated count per Google profile: `queens`, `suffern` (`reviewCount`, `ratingValue`, `asOf`, `source`) | by hand, or `npm run fetch:reviews` |
| `src/data/googleReviewsExport.ts` | Hand export of real Queens-profile reviews, word for word, month precision | by hand |

How the site reads them:

- **Counts** — `src/data/googleReviewsCounts.ts` is the only reader. For Queens
  it takes whichever is **newer**: the sync's `fetchedAt` or the recorded
  `asOf`. That result is `BUSINESS_INFO.aggregateRating` (sitewide) and the
  Queens page's hero count. The Suffern page uses the `suffern` entry.
  **Never type a count into page copy.**
- **Homepage review cards** — `FRESHEST_REVIEWS` in `src/data/staticReviews.ts`:
  sync + export merged, de-duplicated by text, newest first, dated as
  "Month Year" (never "N months ago", which ages on a prerendered page).
- **/reviews/ and the WhatsApp landing page** — `STATIC_REVIEWS` (the synced
  reviews, exact dates).
- **Location pages** — `googleReviewsExport.ts` (unchanged).

There are no composed/"curated" reviews anywhere any more. `api/google-reviews`
used to serve six invented ones; it now answers `410 Gone`.

## Updating a count by hand (2 minutes, no API)

1. Open the profile in Google Business Profile and read the total review count.
2. Edit `src/data/googleReviewsCounts.json`: set that profile's `reviewCount`,
   set `asOf` to today (`YYYY-MM-DD`), keep `"source": "hand-read"`.
3. Commit and deploy. Every page picks it up.

## Reviving the automatic sync

The sync stopped on 2026-07-03. `npm run build` now prints a loud **warning**
(never an error) when either file above is more than 30 days old
(`scripts/check-review-freshness.mjs`, also `npm run check:reviews`).

**The build never calls Google.** `npm run fetch:reviews` is a separate command;
it writes the two JSON files, and those files must be committed to reach the
site. So there are two ways to get fresh data, and Vercel's build is not one of
them:

- **A. The Post Automation app** (the sync that used to run). It lives outside
  this repo, pushes `googleReviews.generated.json` here via GitHub, and has its
  own settings — this repo does not record why it stopped. If it is repaired,
  the site updates by itself: a newer `fetchedAt` wins automatically.
- **B. This repo's script**, run from a computer (or any scheduler that can run
  Node and commit to GitHub). Steps below.

### One-time setup for option B

1. **Google Cloud project** with these APIs enabled (the script calls all
   three): *My Business Account Management API*, *My Business Business
   Information API*, and the legacy *Google My Business API* (v4 — reviews live
   there). These APIs start with a quota of 0 requests/minute until Google
   approves access; a quota error from the script says so.
2. **OAuth client** in that project with `http://localhost:3000` as an
   authorized redirect URI. Put its id and secret in `.env.local` (gitignored)
   in the project root:
   ```
   GOOGLE_OAUTH_CLIENT_ID=...
   GOOGLE_OAUTH_CLIENT_SECRET=...
   ```
3. Run `node scripts/google-oauth-setup.mjs`. Sign in with the Google account
   that **owns the business profiles** and approve. The terminal prints a
   refresh token and every account and location it can see, with city.
4. Add to `.env.local`:
   ```
   GOOGLE_OAUTH_REFRESH_TOKEN=...            # printed in step 3
   GOOGLE_BUSINESS_LOCATION_ID=locations/... # the QUEENS (Flushing) profile
   GOOGLE_BUSINESS_LOCATION_ID_SUFFERN=locations/...  # optional: Suffern, count only
   GOOGLE_BUSINESS_ACCOUNT_ID=accounts/...   # only needed if step 3 listed more than one account
   ```
5. Run `npm run fetch:reviews`. It should log
   `Wrote 12 real Google reviews (Queens total …)` and
   `Updated src/data/googleReviewsCounts.json`.
6. Check the two JSON files, run `npm run check:reviews` (no warning), commit,
   deploy.

### Environment variables (exact names the script reads)

| Variable | Required | What it is |
|---|---|---|
| `GOOGLE_OAUTH_CLIENT_ID` | yes | OAuth client id from the Google Cloud project |
| `GOOGLE_OAUTH_CLIENT_SECRET` | yes | That client's secret |
| `GOOGLE_OAUTH_REFRESH_TOKEN` | yes | Printed by `scripts/google-oauth-setup.mjs` |
| `GOOGLE_BUSINESS_LOCATION_ID` | yes | `locations/…` id of the **Queens** profile. No default: without it the script lists the locations it can see and stops |
| `GOOGLE_BUSINESS_LOCATION_ID_SUFFERN` | no | `locations/…` id of the Suffern profile. Refreshes its count and average only; its review text is never pulled |
| `GOOGLE_BUSINESS_ACCOUNT_ID` | no | `accounts/…`. Auto-detected when the login sees exactly one account |
| `REVIEWS_ALLOW_COUNT_DROP` | no | Set to `1` to override the wrong-profile guard |

The script reads `.env.local`, then `.env`, then the process environment (an
already-set environment variable wins).

**Vercel:** nothing in the Vercel build or in `api/` reads these variables
today, so adding them in Vercel → Project → Settings → Environment Variables
changes nothing by itself. They belong wherever the fetch runs. If the fetch is
ever moved onto Vercel (a scheduled function that commits the JSON back), these
same names are the ones to add there — that job does not exist yet.

### Safety built into the script

- Missing credentials or any API failure → nothing is written, exit code 0.
- **Wrong-profile guard:** if the profile it fetched has under 80% of the Queens
  count already on record, it refuses to write (Suffern has about a third of
  Queens' reviews, so a swapped id is caught). Same if both location ids match.
- Only 5-star reviews with at least 40 characters become cards; last names are
  cut to an initial.

## Rules (brain 08)

- Real review text only, word for word, from the Google profile.
- Customer quotes may mention arrival times; our own copy may not.
- Off-Google platforms (Thumbtack, Yelp): ratings only, never their review text.
