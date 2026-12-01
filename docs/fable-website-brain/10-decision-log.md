# Decision Log

Append-only. Date, decision, why, files, SEO/conversion impact, risks, follow-up.
Newest first. (Decisions before 2026-07-06 are reconstructed from this session's
commit history so the log starts complete.)

---

## 2026-12-01 — Owner CRO/SEO brief: location-page fixes + full-site audit (preview branch)

Owner brief (pasted 2026-12-01) with business facts: phones answered 24/7,
appointments Sun–Fri 8–5 (closed Saturday), techs Ben (Suffern) and Amad, NAP per
location. Branch `feat/suffern-cro-audit-2026-12`, preview only until the owner
approves; town drafts on `feat/rockland-town-pages-2026-12` (stacked).

**Location pages (LocationPageTemplate, Suffern first):** one service-call line
from `pricing.ts` `SERVICE_CALL` replaces "Free written estimate" + "ask dispatch
about any visit charge" (contradiction); book button "Book a Service Visit"; hours
line (`BUSINESS_INFO.hours`); hero is a real `<img>` (eager, fetchpriority high)
plus a `heroPhoto` slot for AVIF/WebP srcsets; inline quote form (HeroQuoteForm,
`location_quote_form`) with a "Text us a photo" `sms:` link — the form pipeline
takes no file uploads; WhatsApp/SMS location-aware (`LOCATIONS[*].whatsapp/.sms`,
`SUFFERN_AREA_SLUGS`); Suffern shows Ben + Amad ("Meet the Suffern Team"); Suffern
GBP map in "Serving All of Suffern"; "How We Compare" table → guarantees block
(owner facts only) linking the two vs pages; generic "Complete Garage Door Services
in {city}" block removed. Branch schema: HomeAndConstructionBusiness (same @id),
logo, geo (Census geocode of 31 Deerwood Rd); Suffern areaServed = Rockland,
Orange, Westchester, Bergen, Passaic; Sun–Fri 08:00–17:00 hours. One Facebook URL.

**Site-wide from the audit:** FAQ answers stay in the DOM (hidden) in all four FAQ
accordions — 647 of 785 FAQPage answers were missing from raw HTML; opener page gets
a visible FAQ; old spring/cable/maintenance forms (no lead event, no SMS consent)
→ shared quote form (`service_quote_form`); homepage contact form gets the SMS
consent box; prices back to `pricing.ts` (spring post, wood/custom doors, second
opinion, Westchester/Nassau ranges); `/blog/garage-door-repair-cost-guide-2025/` →
`/blog/garage-door-repair-cost-guide/` (301) and past years out of post titles;
`/services/installation/` 301 → `/garage-door-installation/`; Spanish page
`<html lang="es">` + hreflang pairs; breadcrumbs with trailing slash and "Town, ST"
labels; noindex headers for /report/, /book-now/thank-you/, /lp/*; web vitals to GA4
only; Pearl River footer no longer shows the Queens address.

**Performance:** merged `perf/mobile-lcp-2026-11-gtag-early` (owner's pick) — tags
deferred and never baked into prerendered HTML (fbevents.js and Clarity loaded twice
before; events fired once). `vite.config.ts` manualChunks: `app-shared` for
src/{components,config,utils,hooks,contexts,lib,data}, `blog-content` for blog
bodies — /suffern-ny/ static JS 1,050 kB → 675 kB raw. Prerender 154 ok.

**Not done / owner decisions:** service-call policy, WhatsApp on the 845 line,
Pearl River 551 vs 845, Rockland/Westchester/Nassau county HIC licenses, Queens
schema hours vs GBP "Open 24 hours", Google Ads click-conversion labels, bare-domain
307 (Vercel domain setting), titles > 60 chars on ~120 pages, brand-orange contrast,
chat widget a11y, privacy-policy SMS non-sharing line, CRM noindex. Full list in the
owner report.

---

## 2026-11-24 — Search Console gap pages: panel replacement, door styles, Manhattan springs

Owner asked for pages for queries the site ranks for with no content behind
them (GSC Performance export, 12 months to 2026-11-23). Built:

- `/garage-door-panel-replacement/` (GuidePageTemplate): ~2,000 impr across 15
  panel/section queries at pos 3–9, 1 click. Photo: Dan's real panel repair.
- `/garage-door-styles/` (GuidePageTemplate + DoorStyleGallery): ~3,000 impr
  across steel/wood/vinyl/modern/carriage/flush-mount/for-sale queries. Cost
  table uses only `PRICING`. Vinyl/fiberglass described neutrally —
  `TODO(owner)` to confirm whether we supply them.
- `/manhattan-ny/` strengthened instead of a new city×service page (rule 10;
  city×service URLs were consolidated into city pages earlier): spring-first
  title/meta, `localIntroduction`, spring-led `services`, three spring FAQs.
  ~1,400 impr for Manhattan/NYC spring queries at pos 2–16, 0 clicks.
- GuidePageTemplate gained two optional props: `featureImage` (real job photo
  with alt, under the intro) and `afterIntro` (slot for a block such as the
  gallery). Existing pages are unaffected.
- Links: Services dropdown (desktop + mobile), footer Guides, repair page
  guide links, installation page door-types intro.

Verification: typecheck clean, build, prerender 155 ok, 0 failed (153 + 2).
Not built (next candidates from the same export): remotes/keypads (~900
impr), sensors (~700), locks (~320), seals (~200), commercial installation /
roll-up doors (~1,280), smart Wi-Fi openers on Long Island (~1,700), and town
pages for East Massapequa, South Farmingdale, North Massapequa, Searingtown,
Bay Shore. Ignore the Utah "smart garage door" queries (Roy, Clearfield,
Sunset, Riverdale) — a same-named Utah company.

---

## 2026-11-22 — Trust signals on every location page: real reviews, license bar, starting prices

**Owner asked** (2026-11-18 trust/choice list, items 2–4: "Yes, build them").
Built on branch `feat/trust-signals-2026-11` and shown as a Vercel preview;
owner approved it for production on 2026-11-25 ("Yes, put it live").

- **Real reviews on location pages.** 54 of 61 location pages showed no reviews
  since the October purge. Read all 502 Queens-profile reviews and 157 Suffern-
  profile reviews from the GBP review manager by hand. Only 27 of 466 written
  reviews name a place (far fewer than assumed); 19 are used, mapped to Queens,
  Flushing, Long Island, Nassau, Suffolk, New Canaan and Bergen (plus Fresh
  Meadows ahead of its page). Every other page gets 3 company reviews, spread by
  a slug hash (37 reviews, none on more than 9 pages), titled "What Our
  Customers Say" and labelled plain "Google review". Files:
  `src/data/googleReviewsExport.ts`, `LocationPageTemplate.tsx`.
  Left out: reviews with prices or "24 hours", ones naming other platforms or
  competitors, mixed ones, and a late-2025 group that reads alike and repeats
  search phrases. No review schema added (self-serving reviews earn no stars).
- **License bar.** `LicenseBar.tsx` under the AnnouncementBar on every page that
  uses `<Header />`: NYC DCWP license, NJ and CT HIC registrations ("Reg." on
  phones, full labels with lookup links on desktop). Plain text on phones to keep
  the 44px tap-target rule; the footer keeps the links.
- **Starting prices block** on every location page: repairs, springs, cables and
  rollers, opener repair, new opener, new door — all from `pricing.ts`, with
  `<PricingNote />`. The $115 visit is left out until the owner decides free vs $115.

**Impact:** the location chunk grows ~20 kB raw (~6 kB gzip) from the review
text. 153/153 prerendered. **Risk:** the review count the site shows (486) comes
from the Post Automation sync, which hasn't run since mid-2026; the profile has
502. **Follow-up:** re-run the review sync; refresh this export when new reviews
name towns; consider a Westchester review ask once auto review texts are on.

---

## 2026-11-22 — Attribution branch (PR 9) merged to main and deployed

Owner said "merge and deploy" after the 2026-11-11 live test lead. Merged
`feat/lead-attribution-install-quote` at `4e0d78d` (which includes the
2026-11-15 entries below) into `main` at `8313dba` (one blog post); no
conflicts. Checked on the merged tree before pushing: typecheck clean, build,
prerender 153 ok, 0 failed (152 plus main's new blog post). The merge was done in a separate worktree
because other sessions were working in the main checkout at the time.

Still open (unchanged): CRM columns for attribution, the three GA4 custom
dimensions, and no automatic reply on Local Services leads — see `09`. The
2026-11-11 test job ("TEST - website") was left in the CRM for the owner to
delete.

## 2026-11-15 — Merged main's 2026-11-13 forms commit into the attribution branch

`main` gained `cb05a2f` ("What's going on?" box on the homepage quote form, bot
trap on every lead form) while the branch below was waiting. Both sides edited
`HeroQuoteForm.tsx` and `formSubmission.ts`; both features are kept.

- `HeroQuoteForm`: the message box and `<SpamTrap />` are in, alongside the
  props, the door-style chip and the name/phone check. The box's ids use
  `useId` like the other fields (main's fixed `hqf-message` id would have been
  duplicated by the homepage's two form slots). New optional `messageLabel` /
  `messagePlaceholder` props: the homepage keeps the owner's wording; the
  installation form asks "What are you planning?" and the opener form shows an
  opener example. The opener form's "Four quick fields" became "A few quick
  fields" (there are five now).
- `formSubmission.ts`: `sendLeadToCRM` keeps `buildCrmLeadPayload`. Main sent
  the ZIP as `address`; the branch sends `postal_code` or `city`. The CRM's
  `parseFlat` joins either into the customer address, so main's intent holds.
  The bot check runs first, before attribution and the CRM mirror.

**Verified.** Typecheck clean; build; prerender 152 ok, 0 failed. On the
production build with every outgoing request stubbed: a normal submission
produced the CRM payload with the message, city, lead type, source and landing
page; a submission with the trap filled sent nothing and still reached the
thank-you page. Homepage: two quote forms, no duplicate ids.

**Found while merging, fixed the same day (owner asked).** Two ways a non-lead
was counted as a lead:

1. A trapped submission returns success, so the calling form still fired
   `form_submit` / `generate_lead`. `submitForm` now records its verdict with
   `setSubmissionTrapped()` on every submission and `trackFormSubmit` returns
   early for a trapped one. One place, all eight calling forms.
2. `trackEvent` only checked that `window.gtag` exists. `index.html` defines
   `gtag()` and loads the Google tag on every host, and that tag forwards to
   GA4: a localhost page was seen posting to `G-GBBR220BZD`. So the "blocked on
   localhost and previews" rule in `analytics.ts` never applied to events, and
   any test submission off production was a real `generate_lead`. `trackEvent`
   now returns unless `shouldTrack()`; `?ga_debug=1` still turns events on.
   Production is unaffected (`shouldTrack()` is already true there, or GA4
   would not load).

Verified on the production build with `fetch` and `gtag` replaced by recorders:
localhost, normal submission → requests built, no events; debug flag on, normal
submission → `form_start`, `form_submit`, `generate_lead` with the right
parameters; debug flag on, trap filled → `form_start` only, nothing sent.

**Not changed.** Page views (and web-vitals / exception events, which call
`gtag` directly) still reach GA4 and both Ads tags from localhost and previews,
because the tag itself is in `index.html`. Filter `hostName` when reading GA4.
**Test pollution to know about:** three stubbed test submissions on localhost
earlier on 2026-11-15, before fix 2, almost certainly recorded three
`generate_lead` events with `hostName` localhost. The stubbed test and the live
preview lead on 2026-11-11 will have done the same.

## 2026-11-11 — Lead attribution, lead type, follow-up page, installation quote forms

Branch `feat/lead-attribution-install-quote`; merged and deployed 2026-11-22 (see
that entry). Owner approved building three changes from the growth audit.

**Why.** The CRM showed 82 website leads with no recorded source and one
commercial form lead ever; website leads close at 42% against 65–69% for
Business Profile callers; and door installation, the largest sales line
(average $2,967), was served by a page with no form.

**What changed.**
- `utils/analytics.ts`: attribution is two records, this visit (sessionStorage,
  unchanged) and the first visit (localStorage, 90 days). New click ids
  (`gbraid`, `wbraid`, `msclkid`) and a derived `channel` (`classifyChannel`;
  the `gbp_*` campaign tag wins over `utm_medium=organic`). No event was
  renamed or removed. `lead_channel` added to the six conversion events;
  `lead_type` and `first_touch_channel` to `form_submit` / `generate_lead`.
  `LEAD_FORM_TYPES` is now the single list of forms that count as leads.
- `utils/leadType.ts`: one label per inquiry (commercial / installation /
  repair / careers / other). `spring-replacement` is a repair; only the door
  and opener install values are installations.
- `utils/formSubmission.ts`: `buildCrmLeadPayload` writes lead type, source,
  landing page, first visit, the commercial form's company / request /
  portfolio and the gallery door style into the CRM `notes` (the CRM has no
  columns yet), sends ZIP or city so short forms don't arrive address-less, and
  passes structured keys for future CRM columns. Keys the CRM parser already
  gives a meaning to are avoided (list in the function comment).
- `HeroQuoteForm` takes props and is reused on two service pages; the SMS
  consent text still lives only there. It now blocks a request with no name or
  a phone under ten digits (the form is `noValidate`, so nothing did before).
- `/garage-door-installation/`: quote form in the hero's empty right column;
  the gallery's "Get a quote for this style" fills it instead of leaving for
  `/book-now/` (the `book_click` it fired is kept). `/opener-repair-installation/`:
  quote section, hero link to it, and two dead `<button>` CTAs made real links.
- Thank-you page leads with tracked Call and WhatsApp buttons and a prompt that
  fits the lead type (router state); the previous wording is kept verbatim as
  "What happens next".
- `public/llms.txt`: removed "Established: 2010" (retired 2026-09-08), dated
  the review count, restated prices as starting prices, listed the commercial
  pages. `scripts/verify-pricing.mjs` now fails the build on a range there.

**Verified.** Typecheck clean; production build and prerender 152 routes
ok, 0 failed (151 before, plus the 2026-11-10 blog post). In the browser: gallery → form hand-off, empty-submit
block, a submission with the network calls stubbed (payloads read back, nothing
sent to the office or CRM), thank-you variants, 375 px layouts with no
horizontal overflow, no console errors.

**Live test (same day, owner-approved, branch preview).** One installation lead
named "TEST - website", main line as the phone: Web3Forms accepted it and the
email reached the office inbox; the CRM created the job under Website with the
note lines above (door style, form, lead type, source, landing page, first
visit) and the ZIP as the address; the CRM's automatic text followed in three
seconds. The test job was left in the CRM for the owner to delete.

**Not verified / follow-up.** The bridged call for that test (no call record). GA4
needs three custom dimensions before the new parameters are reportable. CRM
columns are a separate, CRM-repo change. Local Services leads get no automatic
CRM reply (0 of 31 in 90 days). See `09` for the open list.

**Risk.** Each web lead's CRM note gains two to four short labelled lines.
First-visit storage is covered by the privacy policy's existing sentence on
browser storage connecting inquiries to the link that brought the visitor.

---

## 2026-09-09 — Verified directory references and payment follow-up

Confirm the existing claimed Yelp Queens profile and Yahoo Local record against
the primary address, phone and website. Add the verified Yelp and Bing URLs to
central business information and the existing Organization `sameAs` list; do not
invent an Apple profile URL. TypeScript, production build, all 143 prerendered
routes and a parsed homepage JSON-LD check passed. No ranking improvement is
claimed from this metadata change. Listing creation/Apple account verification
remain separate from website metadata.

Meta's unpaid-balance banner disappeared after the owner's payment. #1487194
persists, while Page-admin access and no rejected SGD ads are visible. Owner
two-factor reauthentication is needed to inspect remaining asset permissions.
Apple Business requires owner sign-in; public searches did not confirm the exact
listing. Reuse existing listings rather than creating duplicates. Full facts and
handoff are in `../PRIVACY-AND-MARKETING-HANDOFF-2026-09-09.md`.

## 2026-09-09 — Public privacy policy and contact conversion accuracy

Follow-up: the shared mailto fallback now returns unsuccessful delivery for every
form, preventing success-only handlers from counting an unfinished email draft.
The homepage contact form also preserves its fallback state. Add a separate
`generate_lead` event for accepted customer forms; retain `form_submit` diagnostics
and exclude careers/staff-report types. The new key event is configured without
an invented monetary value in live GA4 property 510931588, already linked to Ads
666-881-4449. Isolated provider/event regression checks and all 143 prerendered
pages passed. Actual CRM receipt, Ads import/attribution and qualified calls are
separate checks, not implied by the code tests.

Add `/privacy-policy/` with metadata, sitemap/prerender coverage, a shared-footer
link and contact-form link. Describe the providers actually present, including
Google, Meta, Clarity and Anthropic chat. Do not invent privacy guarantees.
Correct the contact form's email-app fallback: preserve fields, explain the
request is unsent and count no conversion. Keep SMS consent optional and retain
its exact wording. Isolated actual-handler tests cover rejection, fallback and
accepted delivery without contacting lead receivers. See
`../PRIVACY-AND-MARKETING-HANDOFF-2026-09-09.md` for Claude's handoff, current
Search Console/AI data, Bing's pending announcement and remaining Meta security
check. Browser success still does not prove CRM delivery or Google Ads import.

## 2026-08-26 — GSC soft-404 / legacy-URL cleanup (validated external audit, then fixed)

- **Trigger:** owner brought a Search Console audit (external agent). Validated
  every claim against the live site before acting. Confirmed real: legacy
  `/services/…` + `/service-areas/<city>/` paths returned 200 with homepage HTML
  (soft 404s; GSC "Excluded by noindex" ×36 because the SPA hydrates NotFound
  with noindex over homepage prerender HTML). Rejected as wrong: the
  `/cable-roller-repair` trailing-slash/canonical claim — audited all 118
  prerendered pages, every canonical is self-referencing, and the no-slash form
  already 308s.
- **Root cause of the 200s:** the blanket SPA rewrite `/((?!api/)…)` →
  `/index.html` answered every unknown path with the homepage. Replaced with
  three scoped rewrites (`/lp/*`, `/report/`, `/book-now/thank-you/` — the only
  routed-but-not-prerendered pages). Everything else now falls through to
  Vercel's `404.html`, which `prerender.mjs` renders from the SPA's NotFound
  page (best-effort, non-gating, canonical stripped).
- **Redirects added (vercel.json):** `/services/{opener-repair, spring-replacement,
  emergency-repairs, cable-roller-repair, maintenance, repair}` → flat service
  URLs; generic `/service-areas/:city/` → `/:city/`; `/new-town-ct/` →
  `/newtown-ct/`. `/services/installation/` is a REAL page (Plan-Your-Project) —
  kept, not redirected.
- **Stale redirect REMOVED:** `/flushing-ny/` → `/queens-ny/` (added Jan 2026,
  before the Flushing page existed). Since the 2026-06-11 Tier-1 rollout it had
  been blocking a live, prerendered, sitemapped page — every internal link and
  the sitemap entry 308'd to Queens. This is the documented exception to "never
  remove a 301": remove one only when it conflicts with a live sitemap page.
- **Internal-link fix:** LocationPageTemplate's "Explore services" chips linked
  the four legacy `/services/…` URLs + `/garage-door-installation-new-york/` on
  every template location page — the reason Google kept rediscovering them.
  Now flat URLs.
- **robots.txt** cut from ~100 lines to disallows + AI-crawler blocks + sitemap;
  per-page `Allow:` inventory removed (did nothing, went stale, pointed at
  legacy URLs).
- **Blog orphan fix:** 22 posts had zero internal links from outside `/blog/`
  (`scripts/blog-orphan-report.mjs` is the repeatable check). Added contextual
  guide links via new `GuideLinks` section on 7 service pages, `relatedLinks`
  entries on 2, and 3 new `locationBlogMap` entries (Queens ×2, Westchester ×1).
- **Contact page:** enriched LocalBusiness JSON-LD (geo, 24/7 hours, areaServed,
  sameAs from `BUSINESS_INFO`), converted the plain-text service-area bullets to
  internal links, added footer `/contact/` link sitewide (it had none).
- **Risk/watch:** direct loads of any FUTURE route that is neither prerendered
  nor listed in the scoped rewrites will 404 — new SPA-only routes must be added
  to vercel.json rewrites (or the sitemap/prerender) in the same commit.

## 2026-07-13 — Batch 3: /commercial-northern-nj/ shipped (owner overrode the wait-gate)

- **Decision:** Built the Northern NJ commercial page ahead of observing
  `/commercial-long-island-ny/`'s indexing (the prior gate), on the owner's
  explicit "get everything done without stopping" directive. LI's page was
  still "URL unknown to Google" at ship time — indexing requests for both are
  queued (API blocked on a connector auth issue; owner requesting manually in
  the GSC UI meanwhile).
- Geography kept inside already-published commercial counties (Bergen,
  Passaic, Hudson, Essex + Elizabeth). Meadowlands/port-corridor references
  are real NJ industrial geography, not client claims. NJ HIC #13VH14195600
  cited from `business-info.ts`. Cross-linked from the commercial hub and the
  LI commercial page.

## 2026-07-13 — Batch 2: GA4 diagnosis, prerender CI gate, sitemap dedup, insulation page

- **GA4 finding (the big one):** `VITE_GA_MEASUREMENT_ID` is set nowhere — the
  app's GA4 initialization has never run in production (confirmed by grepping
  the live bundle: no `G-` id exists). All GA4 event data to date arrived only
  because `index.html`'s Google Ads `gtag()` is global and `trackEvent` calls
  piggyback through it. Owner fix documented in `09` (add the env var in
  Vercel). Do NOT "fix" this by hardcoding an invented id.
- **Prerender CI gate:** `prerender.mjs` previously exited 0 even with failed
  routes — a partial prerender would deploy silently. Now exits 1 on any
  failure, ok≠total, or <100 routes (sitemap-collapse floor). The header
  SAFETY comment was updated to match; risk #4 in `09` closed.
- **Sitemap duplicate:** `/commercial-long-island-ny/` was emitted twice
  (coreRoutes + service-area regex both match). Generator now skips
  service-area matches already emitted as core routes.
- **CTR quick-wins from live GSC data:** the homepage was ranking pos ~7.7 for
  "garage door insulation" (812 imp/28d, 0% CTR — title says "Same-Day
  Repair") with no page targeting the intent. Built
  `/garage-door-insulation/` (GuidePageTemplate; generic technical truths
  only, prices deferred to the LI cost guide; retrofit kits described
  neutrally — we did not claim a kit-install service). Retitled
  `/cable-roller-repair/` to lead with "Cable Replacement" (pos 5.4, 0 clicks
  while the homepage soaked the query).

## 2026-07-13 — /careers/ recruiting page (commit `938f929`)

- **Decision:** Built the careers page as a standalone page, NOT on
  GuidePageTemplate — that template's CTAs (estimate/book-now/service links)
  sell service, the wrong ask for a job applicant. Same visual system (ink
  hero, py-8 md:py-12, flat cards), recruiting-specific CTAs only.
- **Why:** Owner wants to hire technicians across the tri-state + eastern PA.
  Also a trust signal for commercial buyers (visibly hiring = established).
- **Key choices:** 3 JobPosting JSON-LD blocks (Google Jobs eligibility, free
  recruiting channel); `CareersApplicationForm` runs through the same
  `submitForm` pipeline with `serviceType: 'careers-application'` so
  applications land in email + CRM but are distinguishable from leads; inline
  success state instead of the service thank-you page; recruitment-specific
  contact-consent wording (the owner-approved TCPA text is service-request
  copy — flagged `TODO(owner)` to review before any automated SMS to
  applicants); no pay/benefits claims (never invent business facts).
- **PA rule respected:** PA appears only as a hiring region — no PA *service*
  pages until dispatch there is real (one intent, one page).
- **Follow-up:** owner review of consent wording; bump `DATE_POSTED` in
  `src/pages/careers/page.tsx` when openings genuinely change.

## 2026-07-13 — GSC MCP access live; first data-driven audit (commit `65b47da`)

- **Finding:** GSC read access now works in Claude Code sessions. 28d data:
  138 clicks / 67K imp / pos 17.2. The 45 "position drop" alerts were mostly
  a 2026-07-12 flood of low-position impressions, not a collapse. All 5 money
  pages verified serving full prerendered HTML.
- **Finding:** `/commercial-long-island-ny/` was "URL unknown to Google" a full
  week after shipping — programmatic indexing push blocked on 2 owner GCP
  steps (see `09`). Northern NJ commercial page stays on hold per the
  watch-LI-indexing decision.

## 2026-07-06 — Completed the page-1 commercial SEO plan (content depth + new Long Island page)

- **Decision:** Closed the gap between the 3 commercial pages shipped 2026-07-05
  and what the page-1 competitive research actually required. Added to
  `/loading-dock-door-repair/`: named counties (Bergen, Passaic, Hudson, Essex NJ;
  Rockland, Nassau, Suffolk, Staten Island NY), a "Dock Leveler Repair" card + FAQs
  naming Kelley/Nordock/Serco/Pentalift/Blue Giant/Rite-Hite, a "Who We Serve"
  section naming verticals (cold storage, pharma/manufacturing, logistics/3PL,
  property management), and expanded the existing anonymized "national logistics
  company" reference into a fuller case-study paragraph. Same treatment (named
  counties + manufacturer names + verticals) applied to
  `/rolling-steel-gate-repair/` (Cornell, Atlas, Wayne Dalton, Cookson, McKeon) and
  `/commercial-maintenance-contracts/`. Built new
  `/commercial-long-island-ny/` — the location-specific commercial page pattern
  the plan called for testing first, using real Long Island industrial geography
  (Hauppauge Industrial Park, Route 110/Melville/Farmingdale corridor, Bohemia,
  Ronkonkoma) — and cross-linked it from all 4 sibling commercial pages, the
  Header dropdown, and the sitemap.
- **Why:** the user asked directly whether the page-1 plan had been implemented;
  checking the actual code showed the container pages existed but none of the
  content that makes them rank did (verified: zero named equipment brands, only
  one generic county mention each, no case studies, no location-specific page).
- **SEO impact:** matches the verified page-1 recipe (1,200+ words of real
  regional copy, named counties, named brands) found in the 2026-07-05 competitive
  research. No new business facts invented — brand names follow the same
  "we service all major brands" pattern already used sitewide for openers/doors,
  not an authorized-dealer claim; the case study reuses the same already-approved
  anonymous reference, just given more prominence.
- **Files:** loading-dock-door-repair, rolling-steel-gate-repair,
  commercial-maintenance-contracts, commercial-garage-door-repair (relatedLinks),
  new commercial-long-island-ny, router/config.tsx, generate-sitemap.js,
  Header.tsx.
- **Risks:** low — additive content only, no removed claims or URLs. Verified tsc
  clean, build clean, prerender 124/124 (up from 123), live-checked in preview
  (mobile + desktop, no overflow, dropdown confirmed).
- **Follow-up:** real (or owner-anonymized) case studies still needed beyond the
  one reused reference; watch `/commercial-long-island-ny/` indexing before
  building the Northern NJ counterpart (per the plan's own sequencing).

## 2026-07-06 — Created the Fable Website Brain; scrubbed dead widget remnants; deleted dead components

- **Decision:** 11 brain docs in `docs/fable-website-brain/` grounded in the
  2026-07-04/05 audit + fixes, not aspirations. Removed the stale
  `widgets.sociablekit.com` dns-prefetch (index.html) and its CSP allowances
  (vercel.json) — no such widget exists in the codebase. Deleted dead
  `Testimonials.tsx` and `CityServiceAreaPage.tsx` (zero imports; deletion was
  deferred earlier only because the files carried another session's uncommitted
  edits — tree now clean).
- **SEO/conversion impact:** none direct; tighter CSP, less dead weight, and a
  knowledge base that stops future agents from re-auditing or re-breaking things.
- **Risks:** minimal — deletions verified by import-grep + tsc + build + prerender.
- **Follow-up:** owner actions #1–3 in `09-known-risks-and-next-actions.md`.

## 2026-08-23 (later) - CSP was silently killing GA4, Clarity, Meta Pixel, and Ads conversions

**The find:** GA4 showed 36 sessions / 28d while GSC showed 111 organic clicks in
the same window, and ~1 key event. Diagnosed live on production: gtag was
building *correct* GA4 hits (tid=G-GBBR220BZD, en=page_view/scroll) but every
single one was refused by `connect-src`. GA4 posts to `analytics.google.com`
(falling back to `www.google.com/g/collect`); the CSP only listed
`www.google-analytics.com`, which modern gtag does not use for measurement.

**Why the GA4 chart shows a cliff at ~2026-07-05 (traced 2026-08-23):**
1. Before ~Jul 5, GA4 was never installed by the app at all - `GA_MEASUREMENT_ID`
   was `VITE_GA_MEASUREMENT_ID || ''` and that env var was set nowhere, so
   `shouldTrack()` was always false. GA4 data arrived only *indirectly*, via the
   Google Ads tag (AW-17709307308) having the GA4 property configured
   server-side as an extra destination. See risk #5 in `09`, diagnosed 2026-07-13.
2. Around Jul 5 that indirect path stopped delivering. The trigger is Google-side
   (tag destination config / rollout) and is NOT visible in this repo - no commit
   in Jun 25-Jul 20 touched the GA path, and `connect-src` was byte-identical
   before and after the cliff.
3. `8e4d4e9` (Jul 14) did the right fix - hardcoded `G-GBBR220BZD` so analytics.ts
   loads GA4 directly. It appeared to do nothing, because...
4. ...the direct path posts to `analytics.google.com`, which the CSP blocked. So
   the chart stayed flat through August despite a correct install.
5. `9b64350` (Aug 23) unblocked it. Chain complete.

**The drop is measurement, not business.** GSC organic clicks over the same
windows: 109 (prior 28d) -> 111 (current 28d), flat. Real traffic did not fall.

**Blast radius - four tools, all dead:**
- GA4: no pageviews, no events, no conversions
- Google Ads + LSA conversion pings (googleads.g.doubleclick.net,
  www.googleadservices.com, www.google.com/ccm|rmkt/collect, ad.doubleclick.net)
- Microsoft Clarity (tag x8xeeozng1) - script refused, never recorded a session
- Meta Pixel (1451447012973445) - script refused

**Verified fixed** on production: page_view + a test call_click reached
analytics.google.com; `window.clarity` and `window.fbq` are live functions.

**Rules this adds:**
1. A CSP change is a tracking change. After editing CSP, load production and
   check the console for "Refused to connect" plus
   `performance.getEntriesByType('resource')` for `tid=G-...` hits.
2. `*.g.doubleclick.net` does NOT match `ad.doubleclick.net`. Use
   `*.doubleclick.net`.
3. Do not trust GA4 numbers from before 2026-08-23 - the property undercounts
   massively. GSC is the reliable historical source. Treat the GA4 baseline as
   starting 2026-08-23.
4. Rule 15 in `08-agent-rules.md` says "new third-party script => CSP update".
   The inverse also holds: a script already in `index.html` is not proof it runs.

## 2026-08-23 — GSC-driven pass: emergency page rebuild, pedestrian doors, blog refresh

- **GSC data (90d):** `/emergency-garage-door-repair/` had 62k impressions for
  "emergency garage door repair" at position 23.7 with 0 clicks — the biggest
  single lever on the site. Page was ~300 words, hardcoded "5.0 / hundreds of
  reviews", untracked CTAs, no SMS consent, not geo-anchored (ranking for Ohio
  towns). Rebuilt: symptom→"right now"→"our fix" triage cards, tri-state area
  chips, tracked CTAs, verbatim TCPA checkbox, live review count, 9 FAQs.
- "garage door insulation" 2,449 imp @7.2 went to the homepage; the dedicated
  page had only a footer link. Retitled for service+local intent; added to
  header nav and homepage Services grid (now 8 cards, 4-col on lg).
- Pedestrian doors page expanded with full synonym coverage (wicket / man door /
  pass door / personnel / walk-through) + commercial pass-door section. Owner is
  actively selling these (new installer found). Supporting comparison post
  `pedestrian-door-vs-side-door-garage` published.
- Three legacy hardcoded posts (~230 words each) rewritten in place at the same
  URL rather than spawning new ones: cost guide (ranked #5 for "garage door
  repair near me"), winter checklist, emergency triage guide.
- Header nav: replaced the duplicate `/services/installation/` link with
  Insulation + Pedestrian Doors (route kept; no URL removed).
- **Rule reinforced:** refresh a thin page that already ranks before creating a
  new URL for the same topic.

## 2026-07-05 — Page-1 plan for commercial/warehouse terms (workflow research)

- Multi-agent competitive research on live SERPs; synthesized plan (artifact +
  summarized in `09`). Key finding: dock/warehouse is a separate, smaller
  competitive set; page-1 recipe = 1,200+ words, named counties, named equipment
  brands; nobody does case studies. Weekly targets in `docs/growth-and-commercial-plan.md`
  remain the umbrella strategy.

## 2026-07-05 — GSC indexing fixes (commit `25dc282`)

- Added missing server-side 301s (greenwich-ct, bottom-seal, installation-stamford,
  greatneck variants — the exact URLs GSC flagged) and hardened prerender against
  empty-root writes (retry 3×, never write empty). Verified live that host/slash
  canonicalization already 301s correctly — the report's canonicalization bucket was
  stale crawl data, not a live bug. **Lesson encoded in rules: client-side redirects
  don't count; prerender is a single point of SEO failure.**

## 2026-07-05 — Commercial buildout (commits `8c1fa69`, `9ed3d1f`, `df5c037`, `a27e83c`)

- 3 new commercial pages (loading-dock, rolling-gate, maintenance-contracts) +
  CommercialLeadForm on all B2B pages + Commercial nav dropdown; SMS consent
  unified across all 5 lead forms (verbatim TCPA text); BrandsServed text-badge row
  (explicitly NO manufacturer logo images — trademark risk); financing badge on
  guide template; `/report/` QR page for on-site staff (noindexed).
  **Why:** owner priority = commercial jobs; B2B visitors want a callback path,
  not a residential booking form.

## 2026-07-05 — Responsive audit → removed global max-width CSS override (commit `b0d8c66`)

- A `@media(min-width:769px)` rule applying `max-width:100%` to every
  div/section/etc. silently beat Tailwind `max-w-*` utilities sitewide (the new
  commercial form rendered 1856px wide on a 1920px screen). Removed; verified zero
  mismatches at 320–1920px. **Lesson encoded in rules: no broad global CSS
  constraints; check computed styles before blaming components.**

## 2026-07-05 — Hero/template unification (commit `df5c037`)

- GuidePageTemplate + ComparisonPageTemplate heroes upgraded to the premium
  ink/serif system already on LocationPageTemplate/homepage; padding + H2 scale
  normalized to the visual-diet rules. One design system across all ~120 pages.

## 2026-07-04 — Multi-agent UI/UX audit: 26 findings, Critical+High+Medium fixed

- Highlights: bundle-splitting regex bug (57 city pages in one 287KB chunk) fixed;
  hardcoded "479 reviews" replaced by live-synced `aggregateRating` across 15
  files; fabricated location-page testimonials purged (real reviews or nothing);
  meta descriptions trimmed ≤160; 44px tap targets; footer Blog/Reviews links;
  iOS zoom fix on the standalone lead widget. **Lessons encoded throughout the
  brain: live review data, no fabricated proof, LSA time-language rules.**

## 2026-07-03 — Homepage "visual diet" (owner-approved)

- Sections `py-8 md:py-12`, H2 `text-2xl md:text-3xl`, one solid CTA per screen,
  flat cards, no scale hovers, TrustBar removed as redundant, quote form collapsed
  behind a tap on mobile. These are standing style rules (see `03`/`04`).


## 2026-09-08 — Apply owner-supplied SEO audit and distinct blog imagery

Use recorded Queens/Suffern identities, Service markup for other towns, and company-labeled reviews without self-serving rating markup. Remove the unsupported 2010 claim. Preserve the live review feed, actual prices/license identifiers, WhatsApp, established URLs and prerender pipeline. Booking carries location, keeps SMS optional with unchanged wording, and reports a lead only after accepted submission; loading a thank-you URL is not a conversion.

Every current blog article receives a distinct local WebP: existing site photographs or clearly illustrated technical guides. A shared image registry controls cards/hero/social metadata, with build-time duplicate/asset checks. Rebuild instructions and remaining account checks are in docs/SEO-AUDIT-IMPLEMENTATION-2026-09-08.md. All three extra local branch tips are already ancestors of main; no source merge is needed.

## 2026-09-09 - Commercial customer acquisition and accurate lead capture

Improve the existing B2B form across commercial pages for warehouse repairs,
preventive maintenance and backup vendor requests. Keep three required contact
fields; add optional site location and request type, a tracked urgent phone link,
and a public one-page capability PDF. No client names, unverified insurance
attestations, pricing or arrival guarantees are added to the public materials.

Enable native form validation and make SMS consent optional without changing its
wording. Treat a mailto fallback as an unsent request, preserve entered details,
and only redirect/track conversion after accepted delivery. The local regression
script intercepts every POST so rejected, fallback and accepted submissions can
be checked without sending test leads. It also checks mobile overflow, required
fields, attribution and the PDF. Run with a local preview on 127.0.0.1:4180.

The separate acquisition workbook and outreach drafts contain private business
research and are not website assets. A submitted vendor-interest form remains an
application until the buyer confirms approval; it is not a booked job.


## 2026-09-09 — August CTR follow-up: qualified service leads

Use the August summary as a baseline, not evidence of the effect of September
changes. Improve seven existing page snippets: pedestrian installation, spring
replacement, opener repair/installation, door installation, Bergen County,
Westchester and Stamford. Align relevant opening copy with actual NY/NJ/CT service
coverage. Keep the recently changed homepage, emergency, Queens and Suffern titles
stable. Preserve URLs, canonicals, forms, tracking, pricing and phone routing.

The shared service-area list now includes Bergen County and Suffern in its first
eight links; seven core service pages show all twelve entries, retaining their ten
previous locations. Emergency links in the shared utilities name the service
explicitly. Local metadata includes state abbreviations so location detection does
not append unrelated coverage to the new descriptions.

Local `npx tsc --noEmit`, production build and image checks pass. Full prerender
cannot launch Chrome in this workspace (socket permission error; the CI Chromium
variant also cannot initialize its temporary fonts). Use a preview branch for
Vercel's unchanged `build:seo` gate and verify preview metadata before merging to
main. This is an environment-specific exception to the local pre-push render gate;
no rendering safeguard is changed. Log release/check results on the pull request.

Still needed: August query-by-page impressions/position and post-recrawl qualified
lead outcomes. Historical zero-click emergency impressions are not a promise of
snippet-only gains. Do not fabricate rankings or automatically submit these service
pages through the restricted Google Indexing API.


## 2026-09-10 — Full-site audit: typecheck, images, tracking safety net

**Typecheck.** `npx tsc --noEmit` against a references-only root tsconfig
type-checks nothing. Added `npm run typecheck` (app + node projects) and made it
the documented step. Not wired into `npm run build` yet: doing so would make any
future type error block a production deploy, which is an owner-level policy call.
Recommended once the team is used to keeping it green.

**`build.treeshake` removed from vite.config.ts.** It is not a Vite option and was
ignored. Removal proven byte-identical (111 assets, same hashes). Do not move it
under `rollupOptions` without testing: `moduleSideEffects: 'no-external'` can drop
side-effect imports.

**Brand logos via build-time discovery.** `import.meta.glob` over
`src/assets/brands/*-logo.svg` instead of `/public/images/brands/` + `onError`.
Reason: a prerendered `<img>` can fail before React hydrates, so `onError` never
runs and the broken icon stays; missing files also cost a request each. Owner's
decision to use real logos is unchanged — adding a file enables that brand.

**Book-now tracking safety net is bubble-phase.** The existing tel/sms/WhatsApp
net is capture-phase (fires before React). A capture-phase book-now net would win
the dedupe race and replace component labels (`header`, `footer`, sticky CTA) with
`auto:<path>`. Bubble phase lets React's root handlers record first. Verified in
jsdom. `book_click` remains intent, not a lead.

**WebP siblings, JPGs kept.** Right-sized WebP (≤1200px wide, q78) for on-page
`<img>` and CSS background layers; original JPGs stay for blog data and social
previews. Note: `getCFBackgroundImage(id, variant, fallback)` builds a multi-layer
background, and browsers download every layer — the "fallback" is always fetched,
so keep fallbacks small.


## 2026-09-22 — Manhattan location, mobile hero, off-Google proof

**Manhattan branch (323 W 96th St, 10025).** Owner-provided address. Wired as a
real branch: `BUSINESS_INFO.addresses[3]`, `LOCATIONS.manhattan`, LocalBusiness
schema gets its own `@id`/address on `/manhattan-ny/`, footer shows the Manhattan
address on that page, breadcrumbs, `/service-areas/` index, borough clusters link
in both ways. Phone: (929) 456-5610 — the owner added it to GHL as "SGD - Manhattan" the same
day (the GHL/Twilio search had offered only (646) 832-4701 in a Manhattan code).
At wiring time the number had **no forwarding number and no ring-all users** in
GHL — inbound calls reach nobody until routing is set (Suffern's pattern:
forward to (914) 557-6816 + ring-all the dispatch users). One place to change it:
`branchContacts.ts`.
`reviews={[]}`, no `recentJobs`: the CRM holds one Manhattan customer (commercial)
and no verified job detail. A Google Business Profile at this address is a separate
owner decision — the eligibility gates in `docs/gbp-launch-workbook.md` apply.

**Mobile hero (375×812).** Lighthouse mobile 43/96/79/100. Visual audit found the
Call CTA at ~650 CSS px on a 375×812 phone — the bottom edge of a 667 px
iPhone-SE-class screen — with the trust badges and the estimate form pushed
off-screen (two-row top bar + wrapped eyebrow + three sub-lines + trust line
stacked above it; after the fix the CTA sits at ~535 px, with the badges and the
form heading above an 812 px fold), the eyebrow's pulse dot orphaned at the left edge when the
line wrapped, and the chat launcher covering the trust-badge row and the Spanish
link. Fixes: top bar is one row on phones ("NY · NJ · CT" tail desktop-only);
eyebrow dot is glued to its first phrase and "Live Dispatcher" is desktop-only; the
third sub-line and the "a real person will answer" trust line are desktop-only
(both repeat the top bar on mobile); the chat launcher mirrors MobileStickyCTA and
stays hidden on phones while `[data-hero-cta]` is on screen. Desktop is unchanged.

**Accessibility.** Three label/name mismatches fixed (hero Call aria-label removed;
Book-Now labels now start with the visible text). Contrast: reviews swipe hint
gray-400→gray-600, "Recent Jobs" accent orange-500→orange-600. **Not changed:**
white text on `orange-500` CTA buttons (2.8:1, nine instances) — moving primary
buttons to `orange-600` (3.55:1, passes at ≥19px bold) is a brand-colour call for
the owner.

**Job photos.** 480px WebP siblings (`*-480.webp`, 19–47 KB vs 82–162 KB) with
`srcset`/`sizes` on both RecentWork `<img>` sites. Originals kept for LocationPage
`localJobPhotos` and social previews.

**Off-Google proof.** Verified by hand 2026-09-22: Thumbtack 4.9★/396 reviews,
Top Pro 2023–2025, hired 734×, background-checked, licence verified; Yelp 4.5★/6.
Stored once in `BUSINESS_INFO.reviewPlatforms` (display only — schema
`aggregateRating` stays Google-only). Shown as ratings + links on the homepage
reviews section and the reviews page. **No review text is copied from either
platform** (Yelp's terms forbid it; Thumbtack treated the same). No Angi or BBB
profile was found; BBB accreditation is paid, so no BBB mark. Licence numbers in the
footer now link to the NYC DCWP, CT eLicense and NJ DCA public lookups.

**Remaining performance levers (unchanged from 2026-09-10, re-measured):**
third-party main-thread time 1.1 s (GTM 538 ms, Meta pixel 436 ms, Clarity 129 ms) —
owner decision; hero Cloudflare `hero` variant is ~173 KB wasted on phones — serve a
smaller variant for CSS-background heroes; ~340 KB unused JS is mostly those tags.


## 2026-09-25 — Installation door gallery, photo provenance, data connectors

**Door gallery (`DoorStyleGallery`, on `/garage-door-installation/#door-styles`).**
Replaces the icon-only "Garage Door Types We Install" block. Ten photos, every
one a Smart Garage Doors install; filter chips; a full-size viewer whose primary
CTA is `/book-now/?style=<door title>` — `/book-now/` now reads `style`, pre-selects
"New Door Installation" and seeds the description so the office sees which door
the lead picked. `door_style_view` event records which styles get opened. Common
colours are approximate CSS swatches, labelled as such. "What recent installs
actually cost" lists five real QuickBooks invoice totals (what the customer paid,
tax/fees included where they applied) — past jobs, never presented as quotes.
**Rule: only real install photos in this gallery.** Add doors by adding real job
photos (900w + 480w WebP in `public/images/gallery/` or `public/images/jobs/`).

**Photo provenance audit (`public/images/*-garage-door-installation-*`).** Real
installs: contemporary (wood-grain modern flush — photographer's shadow), commercial
glass (full-view, people reflected, LiftMaster on the wall), insulated (almond
arched — phone timestamp "17 dic 2025"). **Not ours:** `carriage-house-…jpg` is a
screenshot of Google Images (Lens icon in the corner) and `sectional-…jpg` is a
manufacturer-style render — both removed from `/services/installation/` and deleted
from the repo (copyright + honesty). `custom-…webp` origin unconfirmed — removed
from the page, file kept until the owner confirms. `satisfied-customer-…` shows a
customer's face — not used in the gallery (privacy). EXIF is stripped on all of
these, so provenance was judged visually.

**Data connectors.** The `ga4-analytics` MCP server was pinned to Zack & Elle's GA4
property (387105762 — every row was zackandelle.com), and `gsc-search-console`
defaults to zackandelle.com. The same service account
(`sgd-mcp-reader@sgd-site-reports`) can read SGD's property **510931588
"Smartestgaragedoors.com"** (account 347177237; 479747586 is the sgd-crm app).
Fixed with **local-scope overrides for this project only** (`claude mcp add … -s
local`): GA4 → 510931588, GSC → `sc-domain:smartestgaragedoors.com`. Zack & Elle
sessions keep the user-scope servers. Takes effect in new sessions.

**GA4 key events (owner action).** Since 2026-08-24 the key events are
`book_click` and `generate_lead`; **`call_click` (19 events, 9 users in the month)
is not a key event** even though calls are the main lead action. `book_click` is
intent, not a lead (standing rule). Owner: GA4 Admin → Events → mark `call_click`
as a key event; consider un-marking `book_click`; then map in Google Ads.


## 2026-10-27 — Audit: purge remaining composed testimonials; data-driven plan

**Decision: remove, don't replace.** 21 location pages (all from the 2026-05-13
"Rebuild all 29 location pages" batch, `6476e5e`) still rendered three composed
quotes each. The 2026-08 purge covered Queens/Brooklyn/Bronx/Staten Island and the
newer pages but missed these. Verified against `googleReviews.generated.json`
(0 of 63 present) and `git log -S` (Suffern's came from `bbba966` "replace composed
reviews with real Google reviews" — kept). Set `reviews={[]}`; the template hides
the section when the array is empty and no `reviewProfileUrl` is passed. The pages
get thinner, which is acceptable: a fabricated review is an FTC liability and a
trust failure, and the owner rule is explicit. Replacement is the real-jobs block
used on Queens/Bronx, fed by CRM/QuickBooks — planned per page, not in bulk.

**Decision: blog cadence changes, not volume.** 58 posts earn 343 impressions and
1 click a month. New posts must target a query the site already receives
impressions for (from `content_gaps` / `quick_wins`) and link up to one money page
with an exact anchor. Ten briefs are in `../SEO-GROWTH-PLAN-2026-10-27.md`.

**Decision: the five pages to deepen first** (demand already measured): emergency,
Nassau + Long Island (consolidate roles: Nassau = county page, Long Island = hub),
`/maintenance/`, Brooklyn neighborhoods, and a smart/Wi-Fi opener installation
intent (~670 impressions/month at positions 4–9 landing on the homepage via the
brand name). New city pages remain off the table.

**Observation recorded:** GBP-UTM URLs appear as separate pages in GSC. When a
profile's website field changes, its impressions move between URLs and look like
decay. Always split UTM vs clean URLs before reading a trend.


## 2026-11-02 — Pricing: starting prices only, site-wide

**Owner decision:** stop publishing price ranges; show starting prices with a note
that labor and parts vary by job. Implemented as "From $X" everywhere (437 range
tokens across 95 files converted; 60 location pages, 3 cost guides, service pages,
legacy and JSON blog posts, the Spanish page and posts) plus `<PricingNote />` —
"Starting prices for standard residential doors. Parts and labor vary by job, so we
confirm one total price — including any fees, surcharges and taxes — before any
work begins." — rendered automatically by the Location, Guide and Blog templates and
by hand on the repair, maintenance, opener, cable/roller, installation and Spanish
pages. `src/config/pricing.ts` is the single source; `scripts/verify-pricing.mjs`
runs first in `npm run build` and fails on any range in `src/` (warns for blog JSON).

**Why starting prices rather than "contact us":** the cost-guide pages and ~10 cost
posts exist to rank for "how much" searches, and the brand promise is one total
price before work starts — a page with no number loses the query and reads like
the national chains. "From $X" keeps the intent and the promise without a ceiling.

**Kept:** real past-job totals (installation gallery invoices, Queens/Brooklyn/Great
Neck `recentJobs`) — proof, labelled as past jobs, not quotes. **Unified:** spring
replacement now starts at $175 everywhere; `/garage-door-repair/` and the 2025 cost
posts said $200. **Still open:** PRs #7 and #8 carry range tables written before this
rule — their sessions were asked to rebase and convert; Post Automation's prompt
must gain the rule or every new post will warn. Owner to confirm the starting figures
in `pricing.ts` (they are the low ends the site already published).

**Follow-up the same day:** `pricing.ts` gained `liftmasterBeltWifiFrom` 450,
`tripleLayerDoorFrom` 1800 and `customDoorFrom` 4000 (figures the cost guides already
showed); the three cost-guide tables and the LiftMaster page now read every row from the
config, and the LiftMaster wall-mount figure was unified at $749 (it said $700 while the
opener page said $749). Open owner question: generic belt-drive opener from $399 vs
LiftMaster Wi-Fi belt-drive from $450 — kept as two products, confirm or merge.

**Prerender port:** `scripts/prerender.mjs` now listens on any free port (set
`PRERENDER_PORT` to pin one). Two sessions prerendering at once used to collide on the
fixed 4178 with EADDRINUSE; a stopped run could also leave an orphan holding the port.


## 2026-11-29 — Business Profile lead recovery: review proof, local signals, kit

Owner reported both profiles (Queens, Suffern) quiet "for a while". Branch
`claude/awesome-thompson-ul7p8l`; verified typecheck → build → prerender 155/155.

**Review counts have one source now.** `src/data/googleReviewsCounts.json` (read
only through `googleReviewsCounts.ts`) holds per-profile counts with an as-of date:
Queens 502, Suffern 157, hand-read 2026-11-22. `BUSINESS_INFO.aggregateRating`
takes whichever is newer, the live sync or that file, so the sync wins again once
it is repaired. The sync (`googleReviews.generated.json`) has not updated since
2026-07-03; the cause is in the Post Automation app, not this repo.
`npm run check:reviews` warns in every build while the data is over 30 days old
(never fails). `npm run fetch:reviews` now requires `GOOGLE_BUSINESS_LOCATION_ID`
so it cannot pull Suffern into Queens data. Homepage cards use `FRESHEST_REVIEWS`
(sync + dated export, newest first) and print month and year.

**Composed reviews removed.** `api/google-reviews.ts` served six invented reviews
and now returns 410; the six-review fallback in `staticReviews.ts` was composed
too and is gone. **Still present, not yet removed:** `scripts/update-location-pages.js`
and `.cjs` contain composed reviewer quotes (unused generators — delete them).

**Queens entity.** The homepage, `/queens-ny/` and `/flushing-ny/` emit the same
LocalBusiness node (`@id …/queens-ny/#localbusiness`, `url` = homepage because
the Queens profile links there, `hasMap`, Maps `sameAs`). No geo, hours or rating
markup: hours are unverified and the Flushing coordinates in `business-info.ts`
look wrong (about 2 km east of the address) — verify before emitting.

**Location hero on phones.** Rating row above the call button, diagnostic line
below it, intro clamped to three lines under `md`. Call button measured at y≈562
on 390×844 for Queens and Suffern (was 793 / 763). Technician heading no longer
names a hub city except on the technician's own branch page.

**Suffern phone is (845) 262-2034** (owner re-confirmed 2026-11-29). The Suffern
page shows it in all visible text. **Open:** `ChatWidget.tsx` (lines ~150, ~238)
hardcodes the 914 number and `AnnouncementBar.tsx` (~31) hardcodes the Queens
Maps link on every page.

**Dashboard work** is in `../gbp-power-kit-2026-11.md` (supersedes the Q&A section
of `gbp-playbook.md`: Google retired profile Q&A). It proposes distinct UTM
campaigns per profile (`gbp-queens-*`, `gbp-suffern-*`), which `classifyChannel`
already treats as Business Profile traffic.

**Measurement gap.** The Supermetrics connection cannot run queries (trial expired
2026-07-26), and Business Profile and Search Console are not connected there.
Google Ads structure was readable: only Local Services is enabled; three Smart
campaigns are paused; no Search campaign exists; nothing targets Rockland.

## 2026-11-16 — Mobile LCP: tag scripts deferred, prerendered page kept on screen

Trigger: PageSpeed mobile homepage 56 — LCP 12.8 s, CLS 0.21, with the hero image
itself loading in 170 ms. Branch `perf/mobile-lcp-2026-11`.

> **This branch is variant B (`perf/mobile-lcp-2026-11-gtag-early`).** Everything
> below applies except one thing: the Google tag script (AW-17709307308) is *not*
> deferred — it is a static eager `<script async>` at the top of `<head>`, exactly
> as on main. Only Clarity and the Meta Pixel go through the loader. Where the
> text says "the tag scripts", read "Clarity and the Meta Pixel"; the tracking
> trade-off paragraph then applies to those two only. The three-state numbers
> are at the end of this entry.

**What was actually wrong (measured, slow 4G + 4x CPU, and unthrottled):**
1. *The spinner swap.* `createRoot` + `React.lazy` routes: React's first commit
   replaced the prerendered page with the "Loading page..." spinner and the hero
   came back only when the page chunk arrived — on all 153 prerendered routes.
   Throttled homepage: page at 1.8 s, spinner at 4.7 s, page again at 7.0 s. The
   hero image cannot paint while the hero does not exist, so the LCP paint was the
   client-rendered hero. Unthrottled (the kind of trace PageSpeed records) the
   spinner arrives with the first paint and the hero paints ~0.4 s later — the
   likely source of its "element render delay 740 ms".
2. *The hero image queued behind ~1.4 MB.* Requested at 0.5 s, finished at 8.4 s:
   eager tags (gtag 193 KB, fbevents 99, Meta config 85, Clarity 26), three
   desktop-only RecentWork photos (274 KB, `loading="eager"` inside a
   `hidden md:block` carousel that the 800 px prerender bakes into every page),
   Newsreader (273 KB), app JS (~290 KB), Remix Icon font (152 KB).
3. *The prerender baked the tags.* `page.content()` froze the snippets' injected
   `<script>` elements into every static page — fbevents.js, the Clarity tag and a
   pinned `clarity.js` build — so they were fetched from the HTML and again by
   the snippet, and Clarity started collecting two seconds into the load.
4. *GA4 is not what the code suggests.* The "deferred" block in index.html is an
   empty placeholder. `analytics.ts` requests `gtag/js?id=G-GBBR220BZD` the moment
   the bundle runs (deliberately, since 2026-08-12) — and that URL **returns 404**
   (checked 2026-11-16, also with a browser user agent). GA4 hits do go out, to
   `tid=G-GBBR220BZD`, but they are sent by the AW-17709307308 tag, whose own
   script lists GA4 as a destination: they fire even on localhost, where the
   `analytics.ts` path is switched off. So GA4's timing is the Ads tag's timing.

**Decisions:**
- Tag queues stay inline at the top of `<head>` (same ids, commands and order);
  the script files load on the first interaction (pointerdown, touchstart,
  keydown, wheel, page scroll, mousemove) or at window load + idle (3 s cap),
  whichever is first. `analytics.ts` hands its (404) GA4 request to the same
  trigger through `window.__sgdDeferTag` — nothing measurable today, but if that
  URL ever serves the Google tag library, requesting it at bundle time would
  pull the deferred Ads tag forward with it. A preconnect to
  googletagmanager.com keeps the first-tap fetch short.
- `scripts/prerender.mjs` sets `window.__SGD_PRERENDER__`; the loader then
  appends nothing (additive — the empty-root retry and the build gate are
  untouched).
- Routes use `router/lazyWithPreload.ts`; `main.tsx` loads the page chunk before
  mounting when the root already holds prerendered HTML. One commit, no spinner.
  **Not** `hydrateRoot`: the prerender is a desktop-width DOM snapshot of a
  client render, so mismatches are expected; worth a separate, tested change.
- RecentWork's desktop carousel images are always `loading="lazy"`.
- Remix Icon boxes reserved at 1em in index.css (zero-specificity `:where()`).
  Final rendering compared by full-page screenshot on six pages: at 1280 px at
  most 28 pixels differ per page (four pages: none); at 412 px only the sticky
  bar's text antialiasing differs, with identical element geometry.

**Tracking trade-off (this reverses part of 2026-08-12 — the owner should know):**
a visitor who never touches, scrolls or moves the mouse and leaves before
load + idle is not counted; before, the tags were requested at 0.5 s. On slow 4G
the first GA4 page_view left *earlier* on two of the three pages (9.4 → 8.1 s,
9.0 → 8.1 s, 5.4 → 5.9 s) because the tags no longer fight the page for
bandwidth; on a fast connection it is 0.2–0.6 s later. The first tap starts the
download itself, which is what the August failure (idle + 2 s, no interaction
trigger) lacked. The bounce-to-call race, simulated (tap the instant the real
page is up, push an event the way `call_click` is pushed): on slow 4G the event's
GA4 hit left 2.1 s after the tap before and 3.2 s after it now — but the page is
tappable 2.6 s sooner and the hit leaves 1.6 s sooner on the clock; unthrottled,
1.6 s before and 1.9 s now. Not tested on real phones, where the dialer may
suspend the page. Likely from the deploy date: slightly lower GA4 engagement
time (counted from tag load) and Clarity recordings that begin at the first
interaction. Possible: if a visitor's very first tap is an in-site link, the
tags read gclid / fbclid from the second URL rather than the landing URL.

**Lab result (same harness before and after, medians of 3, cold cache):** LCP
`/` 8.46 → 4.92 s, `/flushing-ny/` 9.23 → 5.49 s, `/spring-replacement/`
4.26 → 2.54 s; FCP 1.79 → 1.63, 2.23 → 1.52, 2.15 → 1.30 s; CLS 0.018 → 0.001,
0.001 → 0.001, 0.001 → 0; window load 10.8 → 5.6 s on the homepage. Applied
throttling, not Lighthouse's simulation — do not compare with PageSpeed's
absolute numbers. PageSpeed itself not re-run (no quota; needs the deploy).

**Follow-up:** remaining levers and open CLS items are in `09` under the
2026-09-10 mobile-speed note.

**Variant B — Google tag eager (this branch) against the all-deferred variant.**
Built so the owner can choose with numbers: the Google tag carries every call
conversion (Ads, LSA and the GA4 destination), and 2026-08-12 moved analytics
earlier because quick tap-to-call visits were losing them. Same harness and
settings, medians of 3, slow 4G + 4x CPU, cold cache; main and variant B measured
back to back, the all-deferred build re-measured the next day within 2% of its
first run.

| | main | variant B: Google tag eager | all deferred (`ae5f234`) |
|---|---|---|---|
| LCP `/` | 8.60 s | 6.14 s | 4.92 s |
| LCP `/flushing-ny/` | 9.23 s | 6.76 s | 5.48 s |
| LCP `/spring-replacement/` | 4.31 s | 2.98 s | 2.59 s |
| FCP (three pages) | 1.65 / 1.44 / 2.17 s | 1.76 / 1.44 / 1.73 s | 1.68 / 1.58 / 1.35 s |
| CLS (three pages) | 0.018 / 0.001 / 0.001 | 0.001 / 0.001 / 0 | 0.001 / 0.001 / 0 |
| Google tag requested | 0.5 s | 0.5 s | 5.7 / 5.6 / 3.5 s |
| Clarity and Pixel requested | 0.5 s | 8.4 / 8.1 / 6.3 s | 5.7 / 5.6 / 3.5 s |
| First GA4 page_view | 9.4 / 9.0 / 5.6 s | 6.8 / 6.4 / 4.5 s | 8.1 / 8.0 / 6.0 s |
| Call tap, slow 4G: page tappable at | 7.27 s | 5.41 s | 4.67 s |
| … tap → GA4 hit / Ads ping | 2.15 / 2.07 s | 1.86 / 1.74 s | 3.17 / 3.08 s |
| Call tap, unthrottled: tap → GA4 hit / Ads ping | 1.59 s / at once | 1.75 s / at once | 1.88 / 0.42 s |

Reading it: variant B keeps about two thirds of the LCP gain (the eager 193 KB
script downloads alongside the hero image and finishes with it) and gives the
shortest tap-to-hit time of the three on a slow connection. Two things worth
knowing: on slow 4G even the eager Google tag is not there yet when the page
becomes tappable (page at 5.2 s, script at 6.2 s on the homepage), so the first
second after an instant tap is a wait in every variant; and in variant B Clarity
and the Pixel start *later* than when everything is deferred, because the
Google tag and its second container hold window load back (8.2 s on the
homepage against 5.6 s).
