# Known Risks & Next Actions

> **2026-11-11 — Growth audit + first build (Fable 5.2), branch
> `feat/lead-attribution-install-quote`, merged to `main` and deployed
> 2026-11-22 (PR 9) with the owner's go-ahead.** Decision log has the
> detail. **Channel economics are readable**: the Supabase CRM (`all_jobs` ×
> `lead_platforms`) records sale amount and lead cost per source. 365 days to
> 2026-11-11: Business Profile calls close 65–69% (Queens $224K, Suffern $63K),
> website forms 42% ($53K, 74 leads, ~$716 per lead), Thumbtack 27% ($309K),
> Local Services 29% ($19K since June). Door installation averages $2,967 a job
> against $748 for repair. Treat these as CRM-recorded sales, not reconciled
> revenue (QuickBooks shows far less).
>
> **Still open after this branch:**
> 1. **CRM columns for attribution** (owner approval, CRM repo). Until then lead
>    type, source and landing page arrive as labelled lines in the CRM note; the
>    structured keys are already in the webhook payload.
> 2. **GA4 custom dimensions** `lead_type`, `lead_channel`, `first_touch_channel`
>    (owner, GA4 Admin → Custom definitions) or the new parameters can't be
>    reported on.
> 3. **Local Services leads get no automatic reply**: 0 of 31 in 90 days have an
>    outbound message in the CRM, against 27 of 38 website leads answered within
>    five minutes. CRM-side fix.
> 4. ~~No live test lead~~ **Done 2026-11-11, owner-approved, on the branch
>    preview:** one "TEST - website" installation lead reached the office inbox
>    (Web3Forms) and the CRM (job `30bf1662…`, Website / New Lead) with the lead
>    type, source, landing page and first-visit lines in the note; the CRM's
>    automatic text went out three seconds later. Not confirmed: the bridged
>    call (no `call_events` row) and GA4 events (analytics is off on preview
>    hosts). **Preview deployments are fully live for forms**: they carry the
>    Web3Forms key and the CRM accepts any origin. A test still needs the
>    owner's approval each time.
> 5. Owner facts still unverified: Saturday emergency coverage (markup says open
>    24 hours daily; Local Services is off Saturdays) and who provides the "0%
>    financing" the site and `llms.txt` mention.
> 6. **This repo has no ESLint config** (`npx eslint` fails), so lint is not part
>    of the verification loop; typecheck + build + prerender are.
> 7. Connector trap: the GA4 and Search Console connectors can load the other
>    business's property in a session. Check `hostName` before quoting numbers.
> 8. ~~Bot-trapped submissions counted as leads in analytics~~ **Fixed
>    2026-11-15** on this branch, with a second leak found beside it: events
>    fired on localhost and preview deployments reached the real GA4 property
>    through the Google tag in `index.html`, so item 4's "analytics is off on
>    preview hosts" was wrong for events until now. Both are closed in
>    `analytics.ts` (decision log, 2026-11-15). **Still true:** page views from
>    localhost and previews reach GA4 and both Ads tags, and a handful of test
>    `generate_lead` events with `hostName` localhost or a `vercel.app` host
>    exist for 2026-11-11 and 2026-11-15. Filter `hostName` when counting leads.
>    To see events on a preview on purpose, add `?ga_debug=1`.

> **2026-10-27 — Full-site audit (Fable 5.1).** Plan and data in
> `../SEO-GROWTH-PLAN-2026-10-27.md` (read it before planning content). Fixed:
> **21 location pages still carried composed testimonials** from the 2026-05-13
> template batch (63 quotes, none in the Google feed, several promising arrival
> times) — all set to `reviews={[]}`; Suffern's four are real (`bbba966`) and kept.
> Six legacy blog posts pointed at dead `wp-content` images (never rendered, but
> shipped) — swapped for manifest paths. Two new diagnosis posts now link to the
> emergency page. `tmp/`, `output/`, `outputs/`, root `*.png` gitignored. Five new
> Post-Automation posts submitted to the Indexing API. 151/151 routes prerender.
>
> **Read the data correctly.** The clean homepage URL "decayed" on 2026-09-28
> only because the Suffern GBP website link moved to `/suffern-ny/?utm…` that day;
> the map-pack impressions moved with it. Two GBP-UTM URLs now carry ~10.5K of the
> site's 17.8K monthly impressions. Pure organic is small: emergency page 2,317
> impressions at position 17 with 0 clicks (biggest lever), Long Island 1,185 at
> 52, the whole blog 343 impressions / 1 click. Real 28d decline: 82 → 59 clicks.
>
> **Not a defect:** rapid curl bursts from one IP get Vercel's platform challenge
> page (`X-Vercel-Mitigated: challenge`, 403) — no custom firewall config exists on
> the project and GSC shows Googlebot fetched the homepage fine on 2026-10-25.
> Don't hammer production during audits; read `out/` locally instead.
>
> **Still open (owner/dashboard):** non-www → www is still a 307; `call_click` is
> still not a GA4 key event; **`crm.smartestgaragedoors.com` is indexable** (200,
> no noindex, no robots.txt, surfacing for brand searches) — fix in the CRM repo;
> Apple Business location still "In Review". **Standing fact:** Post Automation
> commits straight to `main` — `git pull` before every editing session.

> **2026-09-10 — Full-site audit (Opus 5).** Fixed and deployed in three commits:
> dead WordPress hero images on `/garage-door-repair/` and `/garage-door-installation/`
> (403 → blank heroes); stale "479 reviews" in four county FAQs/FAQPage schema (now
> live-synced); homepage brand row that shipped eight 404ing logo `<img>`s (now
> build-time discovery from `src/assets/brands/`, text badges until files exist);
> 7.1 MB → 1.6 MB of oversized carousel/service photos (WebP siblings); Edison and
> Norwalk linked only from `/service-areas/`; emergency-form type and book-now
> clicks silently untracked; non-E.164 `tel:` links. **The documented `npx tsc
> --noEmit` checked zero files** (root tsconfig is references-only) — use
> `npm run typecheck`, now green across both projects (34 errors fixed).
> Clean on audit: 0 broken internal links, 0 duplicate titles, 0 canonical
> mismatches, 0 empty roots, 0 JSON-LD parse errors, 143/143 in sitemap, robots and
> security headers correct, all 60 CF/og/schema image URLs return 200.
>
> **Owner actions (dashboard-only, not fixable in code):**
> 1. **Vercel → Domains → `smartestgaragedoors.com` → redirect to www as 308.**
>    Live check: `https://smartestgaragedoors.com/*` returns **307 Temporary**, and
>    `http://smartestgaragedoors.com` takes two hops (308 → https non-www → 307 →
>    www). The `vercel.json` host rule never fires because the domain-level
>    redirect runs first.
> 2. **Add UTM tags to every GBP's website link.** GSC shows the bare homepage at
>    position 1–2 for "garage door installation" (1,016 impr), "garage door repair",
>    "emergency garage door repair" etc. with 0 clicks — map-pack impressions from a
>    profile whose website field has no UTM. The Queens profile is tagged
>    (`gbp-profile`); at least one other is not. Matches the open "current Suffern
>    GBP destination" item.
>
> **Mobile speed (Lighthouse 12.8, mobile, production, 2026-09-10).** The hero
> is a CSS background, so the browser found it 4–7s late; and `index.html`
> preloaded an unused `/hero-van-*.webp` at high priority on every page. Fixed
> with per-page `<LcpImagePreload>` (81 pages) and removing the stale preload.
>
> | Page | Score before → after | LCP load delay | Page weight |
> |---|---|---|---|
> | `/` | 30 → 40–41 | 6.6s → 2.5–3.4s | 2,266 → 1,836 KB |
> | `/garage-door-repair/` | 45 → 49–54 | 6.7s → 2.2–2.9s | 1,570 → 1,295 KB |
> | `/queens-ny/` | 38 → 42–43 | 4.2s → 1.3–1.7s | 1,836 → 1,561 KB |
>
> LCP totals are still ~8–12s in the lab. **Remaining levers, in order:**
> (1) third-party main-thread time ~0.8–1.7s — two Google Ads gtag loads
> (AW-17709307308 + AW-11306665258, ~336 KB), Meta pixel (~175 KB), Clarity.
> Deferring them is an **owner decision**: analytics was moved *earlier* on
> 2026-08-12 because quick bounce-to-call visits were losing conversions.
> (2) ~336 KB unused JS per page. (3) Serve a smaller Cloudflare variant to
> mobile for CSS-background heroes (currently the 170–245 KB `hero` variant).
> (4) Remixicon icon font (152 KB, full set) — subset it. Field data (CrUX) was
> not checked: the shared PageSpeed API quota was exhausted.
>
> **2026-11-16 follow-up (PageSpeed mobile homepage that day: 56, LCP 12.8 s,
> CLS 0.21).** Lever (1), in two variants for the owner to choose between. This
> branch, `perf/mobile-lcp-2026-11-gtag-early` (variant B): Clarity and the Meta
> Pixel download on the first interaction or at load + idle; **the Google tag
> stays eager**, because it carries every call conversion. Branch
> `perf/mobile-lcp-2026-11` defers the Google tag too. Queues unchanged in both
> (three-state numbers and the tracking trade-off in `10-decision-log.md`; rules
> in `05`). Two causes the September pass missed: **(a)** every page swapped its
> prerendered HTML for the "Loading page..." spinner when React mounted and only
> got the hero back when the page chunk arrived, so the hero image could not
> paint in between — fixed by loading the page chunk before mounting; **(b)** the
> prerender baked the tags' injected `<script>` elements and RecentWork's
> desktop-only `loading="eager"` photos into every static page — both gone.
> Local lab, slow 4G + 4x CPU, medians of 3 (applied throttling, so not
> comparable with PageSpeed's simulated figures), main → this variant → Google
> tag deferred too: LCP `/` 8.6 → 6.1 → 4.9 s, `/flushing-ny/` 9.2 → 6.8 →
> 5.5 s, `/spring-replacement/` 4.3 → 3.0 → 2.5 s; CLS `/` 0.018 → 0.001 in
> both. **Not re-run on PageSpeed** (no quota; needs a deploy first).
> What bounds LCP now is the hero image itself sharing a slow link with fonts
> and JS: lever (3) (`hero` variant: 174 KB on the homepage, where it sits under
> an 82–88% dark scrim, 244 KB on `/flushing-ny/`), the two Newsreader files
> (129 + 144 KB; the font URL asks for the whole `opsz` range), lever (4), and
> the `page-blog` chunk (96 KB compressed) that the homepage and
> service pages pull in through shared modules — lever (2). **Found on the way,
> owner/analytics to confirm:** `gtag/js?id=G-GBBR220BZD` (the script
> `analytics.ts` requests) returns 404; GA4 hits for that id are sent by the
> AW-17709307308 tag, which carries GA4 as a destination. Still open for CLS:
> the Newsreader swap (0.05 at 360–375 px wide, where the H1 falls from three
> lines to two) and `img { content-visibility: auto }` resizing images whose
> width/height attributes do not match the file.
>
> **Deliberately not changed:** 114 titles >60 chars and 80 descriptions >160.
> Google truncates by pixel width and often rewrites; a mass rewrite would also
> contaminate the 2026-09-09 CTR measurement window. Revisit after that review,
> page-by-page with GSC query data, never in bulk.
>
> **Organic reality (GSC, 28d to 2026-09-09, US):** outside the map pack, city
> pages sit at positions 30–50 with ~0 clicks (Long Island 47, Queens 33.5,
> Brooklyn 40.5; `/emergency-garage-door-repair/` 23.6 for its head term). That is
> the known authority/backlink gap (risk 3) plus location-page depth (risk 2), not
> a technical defect.

> **2026-09-09 — Latest account/listing verification:** Google Ads import
> `Website - Accepted Lead` (7755193645) is verified Primary / Count One; legacy
> `Form` is Secondary. Real inbox/CRM receipt and ad attribution remain untested.
> Meta's unpaid banner is gone, but #1487194 remains and billing/asset roles need
> owner two-factor reauthentication. The qualified form is attached; new ads are
> off. Apple Business requires owner sign-in before the existing listing can be
> confirmed or created. Yelp is already Claimed, and Yahoo/Bing listings exist.
> Verified Yelp/Bing references were added to Organization schema; they do not
> create an Apple listing or guarantee voice-search rankings.

> **2026-09-09 — Privacy and conversion review:** public privacy route/footer link
> added; contact-form fallback no longer counts a conversion or clears details.
> SMS remains optional with unchanged wording. Policy must stay aligned with
> data handling; consent/advertising controls are separate functionality. CRM
> receipt, qualified-call tracking and Google Ads conversion imports still need
> end-to-end account verification. Claude/future agents: read
> `../PRIVACY-AND-MARKETING-HANDOFF-2026-09-09.md` before resuming marketing work.

> The shared fallback is now unsuccessful for all forms. Accepted customer forms
> emit distinct `generate_lead`; careers/staff reports are excluded. It is marked
> as a key event in GA4 510931588. Keep booking-button clicks separate from real
> inquiries. Confirm the new Ads conversion import and real receipt before
> launching conversion-based bidding; preserve the existing inactive campaigns.

> **2026-09-09 — CTR follow-up:** seven existing service/local snippets and
> supporting introductions improved; the shared core-service regional links now
> include Bergen County and Suffern without dropping the original ten locations.
> Homepage/emergency and Queens/Suffern titles stay stable for post-change review.
> August page/query impressions and positions remain unavailable in this session;
> compare US nonbranded results by device after recrawl, alongside qualified calls,
> forms and booked jobs. Preview deployment must pass full prerender before release
> because local Chrome is blocked by workspace permissions.

> **2026-09-09 - Commercial lead capture:** the shared commercial form now asks
> whether the visitor needs a repair, maintenance, or vendor account, with an
> optional site city/ZIP, urgent phone link, and downloadable capability sheet.
> Native required-field validation is enabled; SMS consent is optional with the
> existing wording. A mailto fallback preserves the request and reports that it
> has not been sent; it does not redirect or record a conversion. Account approval,
> dispatch availability, job scope, insurance documents and commercial terms still
> require the team's confirmation. Private prospect research stays outside Git.

> **2026-08-26 - RESOLVED: soft-404s / legacy URL pattern.** Unknown paths now
> return a real 404 (the blanket SPA rewrite is gone — see `10-decision-log.md`);
> legacy `/services/…` and `/service-areas/<city>/` URLs 301 to the flat pages;
> the stale `/flushing-ny/`→`/queens-ny/` redirect that was blocking the live
> Flushing page is removed; 22 orphaned blog posts got contextual internal links.
> **New standing rule:** a new route that is NOT prerendered (not in the sitemap)
> must be added to the scoped rewrites in `vercel.json` (`/lp/*`, `/report/`,
> `/book-now/thank-you/`) or it will 404 on direct load. Owner action: after
> deploy, spot-check `curl -sI` on a legacy URL (expect 301/308) and a garbage
> URL (expect 404), then use GSC "Validate Fix" on the noindex-excluded bucket.

> **2026-08-23 - RESOLVED: CSP was blocking GA4, Clarity, Meta Pixel and Ads
> conversion pings.** See `10-decision-log.md`. GA4 data before this date is
> unreliable and undercounts badly; use GSC for historical trends and treat
> 2026-08-23 as the GA4 baseline. Owner action: re-check Google Ads conversion
> volume after a week - Ads conversion tracking was affected too.


State as of 2026-07-06. The full multi-agent audit (2026-07-04/05) found 26 issues;
all Critical/High and nearly all Medium/Low are FIXED — don't re-audit those. This
is what remains.

## Highest risks

1. ~~**Flying blind on analytics.**~~ **PARTIALLY RESOLVED 2026-07-13:** a GSC
   MCP connection is now live in Claude Code sessions (site_snapshot, quick_wins,
   alerts, custom queries all verified working). GA4 event verification still
   pending. Real numbers (28d to 2026-07-12): 138 clicks, 67K impressions, 0.2%
   CTR, avg position 17.2. Daily data shows high volatility, not a collapse —
   impressions fell ~2/3 around 06-29 while position improved; a 07-12 flood of
   low-position impressions (4,129 @ pos 27) triggered 45 GSC alerts that are
   mostly noise. Live-checked 5 money pages 2026-07-13: all serve full prerendered
   HTML + schema. Commercial pages barely surface yet: `/commercial-garage-door-
   repair/` pos 55.3 / 12 impressions; the commercial *blog* posts rank far better
   (spring-cycle-ratings pos 7.3). Quick-win queries sitting at pos 5-10 with ~0%
   CTR: "garage door insulation" (812 imp), "garage door repair" (818 imp),
   "garage door repair queens" (151 imp, pos 6.6), "garage door cable replacement"
   (144 imp, pos 5.4).
2. **Location-page content quality vs Google's scaled-content policies.** The
   technical indexing causes were fixed; the remaining "crawled – not indexed"
   pages need genuine per-city depth (real reviews, real photos, unique FAQs) —
   grinding content work, per `07`.
3. **Weak backlink profile** — the most common reason a technically-sound local
   site sits on page 2. Off-site work (owner/marketing): ThomasNet, IDA membership,
   BOMA/IREM chapters, Avetta/ISNetworld for commercial procurement, local/trade
   links. From the page-1 plan.
4. ~~**Prerender is a single point of SEO failure.**~~ **FIXED 2026-07-13:**
   `scripts/prerender.mjs` now exits nonzero if any route fails, the ok count
   mismatches the route count, or fewer than 100 routes render (sitemap-collapse
   floor) — a failing prerender now fails the Vercel build and the previous
   deployment stays live. Previously it exited 0 regardless, so a partial
   failure would have deployed empty shells silently.
5. **[RESOLVED 2026-08-23]** ~~**GA4 is not actually installed — diagnosed 2026-07-13.**~~
   Fixed in two parts: `8e4d4e9` (Jul 14) hardcoded the measurement id so the app
   installs GA4 directly, and `9b64350` (Aug 23) unblocked `analytics.google.com`
   in the CSP so the hits can actually leave the browser. Original diagnosis kept
   below for context — it correctly identified the fragile Ads-tag dependency that
   caused the ~Jul 5 traffic cliff.
   **GA4 is not actually installed — diagnosed 2026-07-13.** `analytics.ts`
   loads GA4 from `VITE_GA_MEASUREMENT_ID`, but that env var is set NOWHERE
   (no env file, not in Vercel — confirmed absent from the live production
   bundle). `shouldTrack()` is always false, so the app's GA4 init never runs.
   The ONLY reason GA4 showed any June data: `index.html` defines a global
   `gtag()` for the two Google Ads tags (AW-17709307308, AW-11306665258), and
   the app's `trackEvent` calls piggyback through it — reaching GA4 only if
   the Google tag has the GA4 property configured as an extra destination
   server-side. This makes event delivery fragile and unauditable, and likely
   explains dropped/missing events (whatsapp_click 0). **Owner fix (~5 min):
   GA4 Admin → Data streams → copy the `G-XXXXXXXXXX` Measurement ID → add
   `VITE_GA_MEASUREMENT_ID` env var in Vercel project settings → redeploy.**
   The code path is already built and correct.

## Smaller known issues

- wp-content-hosted images remain on 2 hero backgrounds + 6 legacy blog posts
  (Cloudflare migration blocked on upload access — owner or credentials needed).
- No native `sms:` link — WhatsApp is the deliberate text channel; a true SMS
  option is an untested conversion experiment (`trackSmsClick` helper already
  exists, unused).
- No lab-metrics CI (Lighthouse) — CWV regressions would be caught only manually.
- `whatsapp_click` events showed 0 in June GA4 despite tracked links — verify
  events actually arrive once GA4 access lands (possible event-name mismatch).
- Blog `[slug]/page.tsx` still contains 6 hardcoded legacy posts with wp-content
  images (works, but content lives in code instead of `content/blog/`).

## Missing (deliberately not built yet)

- Online booking with real dispatch windows (growth-plan P4 — needs owner's
  calendar/CRM decision, "only expose real, dispatchable windows").
- Review-velocity automation (ask every completed job — SOP in gbp-playbook).
- ~~A second location-specific commercial page (Northern NJ)~~ — SHIPPED
  2026-07-13 (`/commercial-northern-nj/`); owner overrode the watch-LI-first
  gate. See decision log.

## Top 10 next actions

1. **Owner: activate GSC/GA4 access** (5 steps, ~15 min) — then re-validate the
   page-1 plan against real data.
2. **Owner: rotate the leaked CRM DB password** (different repo, but same owner —
   see the CRM brain; it's still outstanding).
3. Resubmit sitemap + Request Indexing for the newest pages (4 commercial pages
   incl. the new `/commercial-long-island-ny/`, recent blog posts) in GSC.
   **RESOLVED 2026-07-13 (evening):** owner enabled the Indexing API, added
   both URL-prefix properties (www + non-www), and set the service account
   (sgd-mcp-reader@sgd-site-reports.iam.gserviceaccount.com) to **Owner** —
   note: "Full" permission is NOT enough for the Sitemaps/Indexing APIs, and
   permission changes took ~90 min to propagate (all API calls, including
   previously-working reads, returned "Insufficient Permission" during the
   window — don't panic-debug that again, just wait). Sitemap resubmitted +
   10 URLs batch-submitted via the Indexing API (4 commercial pages incl.
   northern-nj, property-managers, commercial hub, careers, insulation,
   cable-roller). GSC write access is now fully working for future sessions;
   daily Indexing API quota is 200 URLs.
4. Deep-content upgrade for the 10 highest-opportunity location pages: real photos,
   real city-tagged reviews (owner supplies), unique FAQs — attack risk #2.
5. ~~Write `/loading-dock-door-repair/` up to the page-1 recipe~~ — DONE 2026-07-06
   (see decision log): named counties, named equipment brands, dock-leveler
   section, named verticals, case study. Also done on rolling-steel-gate-repair
   and commercial-maintenance-contracts, plus a new location-specific commercial
   page. **Next step in this thread, not yet done:** real (or owner-anonymized)
   case studies beyond the one reused reference, and a second location-specific
   commercial page (Northern NJ) once Long Island's indexing is observed.
6. Owner: ThomasNet listing + NAP citation cleanup (cheap, table stakes) — see
   `docs/fable-brain/backlinks/local-citations-plan.md`, now has confirmed NAP.
7. Migrate the remaining wp-content images to Cloudflare once access exists.
8. Add a prerender CI check (fail deploy if any route renders empty / count drops).
9. Verify GA4 event flow end-to-end (esp. whatsapp_click) once access lands; fix
   names rather than adding new events.
10. Convert the 6 hardcoded legacy blog posts to `content/blog/` JSON (with
    Cloudflare images) so all content flows one pipeline.

## Standing constraints (don't "fix" these)

- WhatsApp-first texting is a business decision, not a gap.
- No online-booking promises until real dispatch windows exist.
- Commercial anchor client stays anonymous.
- The visual diet is owner-approved — don't re-add visual weight.


## 2026-09-08 audit follow-up

Fixed: broken installation photograph and Services breadcrumb, unsupported 2010 history claim, repeated town LocalBusiness/rating markup, Suffern shared contact routing, thin Queens/Suffern articles, stale blog index schema, booking location context/optional SMS/conversion guard, repeated blog images and build-wide fabricated lastmod. All current posts have unique local images and a duplicate-image build guard.

Still needs account/business evidence: current Suffern GBP destination, diagnostic fee and warranty/financing scope, durable CRM acceptance/deduplication/notification delivery, exact Semrush external-link report. The root typecheck passes but the app-project typecheck still has existing errors; do not confuse that with full type safety. See the implementation report for scope and verification.
