# Blog Topic Backlog — consumed by the weekly auto-blog routine

**How this works:** the scheduled blog agent takes the TOP unchecked topic,
writes it as `content/blog/<slug>.json`, checks it off here (same commit), and
publishes. Topics are ordered by real GSC opportunity. Humans: add topics
anywhere, reorder freely — the agent always takes the top unchecked one.

**Rules the agent must follow (non-negotiable, from `docs/fable-website-brain/08-agent-rules.md`):**
- One post per run. Never invent facts, prices, clients, or reviews — price
  ranges only from ranges already published on the site ($150–$300 repairs,
  $175–$350 springs, $150–$350 openers, from $800 installs).
- No arrival-time promises ("exact ETA when you call" is the approved phrasing).
- No hub cities. No fake city posts. FAQ block only for visible FAQs.
- Titles ≤60 chars where possible, meta descriptions ≤160.
- Full verification loop before push: `npx tsc --noEmit` → `npm run build` →
  `npm run prerender` (must end "N ok, 0 failed" — the gate enforces it).
- After deploy: submit the new URL via the GSC Indexing API if available, and
  run `npm run indexnow -- /blog/<slug>/` (Bing, which feeds ChatGPT search and Copilot).
- If nothing in this list fits or the list is empty: pull GSC quick-wins
  (positions 5–15) and add 3 new topics to this file INSTEAD of publishing.

## Backlog (top = next to publish)

- [x] Garage door cable replacement: signs & cost (2026-08-12, `garage-door-cable-replacement-cost-signs`)
- [x] Roll-up gate repair guide for facilities managers (2026-08-12, `roll-up-gate-repair-facilities-guide`)
- [x] Garage door opener won't work after a power outage: reset steps that actually work (2026-08-18, `garage-door-opener-not-working-after-power-outage`)
- [x] Pedestrian door vs. side door vs. opener upgrade (2026-08-23, `pedestrian-door-vs-side-door-garage`) — supports /pedestrian-garage-doors/
- [x] REWRITE (same URL): garage-door-repair-cost-guide-2025 → 2026 update, ~1,000 words (2026-08-23; ranked #5 for "garage door repair near me" at 229 words)
- [x] REWRITE (same URL): winter-garage-door-maintenance-tips → full checklist (2026-08-23; GSC "winter garage door care" @40)
- [x] REWRITE (same URL): emergency-garage-door-repair-guide → first-10-minutes triage (2026-08-23; feeds /emergency-garage-door-repair/)
- [x] GSC 2026-08-23: "garage door maintenance plans" 188 imp @49.6 — residential tune-up plan explainer; links /maintenance/ (NOT commercial contracts) (2026-08-25, `garage-door-maintenance-plans-explained`)
- [x] GSC 2026-08-23: "garage door company near me" 1,650 imp @27.5 — "How to choose a garage door company in NY/NJ/CT: 9 questions to ask"; links /best-garage-door-company-tri-state/ and /local-vs-national-garage-door-company/ (2026-09-01, `how-to-choose-garage-door-company-tri-state`)
- [x] GSC 2026-08-23: "commercial garage door maintenance" 81 imp @80 — "Commercial garage door maintenance schedule by door type"; links /commercial-maintenance-contracts/ (2026-09-08, `commercial-garage-door-maintenance-schedule-by-door-type`)
- [SKIPPED] GSC 2026-08-23: "luxury garage doors" 68 imp @29.7 / "custom garage doors long island" 74 @38.8 — custom & luxury door options guide; links /garage-door-installation/ — **already covered**: `content/blog/best-garage-doors-luxury-homes-queens.json` (2026-06-10) targets the same "luxury/custom garage doors" intent and keywords almost exactly (insulated steel, carriage-style, custom wood, full-view glass, pricing by type). Publishing a near-duplicate would violate the "one intent, one page" rule (`08-agent-rules.md` #10). If this keyword gap is still real, the fix is to refresh/expand the existing post (e.g. add Long Island-specific framing) rather than spawn a new URL — leaving unchecked for a human to decide.
- [x] Garage door insulation R-values explained: what the tri-state climate actually requires (supports /garage-door-insulation/ — internal-link it) (2026-09-15, `garage-door-insulation-r-values-explained`)
- [x] Why is my garage door so loud? Noise diagnosis by sound (grinding vs. squeaking vs. banging) (2026-09-22, `garage-door-noise-diagnosis-by-sound`)
- [x] Cómo mantener su puerta de garaje en invierno (Spanish — winter prep; publish late October, skip until then) (2026-10-27, `como-mantener-puerta-garaje-en-invierno`)
- [SKIPPED] Loading dock door vs. dock leveler problems: which one is actually broken? (commercial; links /loading-dock-door-repair/) — **blocked on image inventory, not content**: every existing dock/commercial-themed asset (`/blog-images/loading-dock-door-repair-warehouse-guide.webp`, `/images/jobs/commercial-loading-dock-door-installation.webp`) is already claimed by another post, and `scripts/verify-blog-images.mjs` hard-fails the build on a duplicate hero image. The only unclaimed `/images/jobs/*.webp` files left are residential door photos (raised-panel, decorative-window, wood-grain) that would visually mismatch a commercial dock-leveler article. A human needs to add a new commercial/dock photo or illustration (this agent's write surface doesn't include `scripts/` or new binary assets) before this topic can publish — leaving unchecked so it's retried once that exists, rather than shipping a mismatched image on a lead-gen page for facilities managers.
- [x] Garage door spring replacement: torsion vs. extension, and why cycle rating matters more than price (2026-09-29, `garage-door-spring-torsion-vs-extension`)
- [x] What a commercial door baseline survey covers (and why FMs use it for budgeting) (commercial; links /commercial-maintenance-contracts/) (2026-10-06, `commercial-door-baseline-survey-fm-budgeting`)
- [x] Snapped garage door cable vs. broken spring: how to tell which one you have (2026-10-13, `snapped-cable-vs-broken-spring`)
- [SKIPPED] Storefront security gate compliance & maintenance for NYC retail (commercial; links /rolling-steel-gate-repair/) — **blocked on image inventory, same issue as the dock-leveler topic below**: the only unclaimed `/images/jobs/*.webp` files are residential garage-door photos (mahogany raised-panel, white door with window inserts) that would visually mismatch a storefront security-gate article, and every storefront/gate-themed asset (`roll-up-gate-repair-facilities-guide.webp`, `parking-garage-door-gate-repair-buildings.webp`) is already claimed by another post (`verify-blog-images.mjs` hard-fails on duplicate hero images). Needs a human to add a new storefront/rolling-gate photo or illustration before this can publish — leaving unchecked so it's retried once that exists.
- [x] Garage door won't open in the cold: frozen seal, stiff springs, and opener force limits (2026-10-20, `garage-door-wont-open-in-cold`)
- [x] Garage door sensor misalignment: why your door won't close or reverses right away (added 2026-11-03 — all prior topics checked/skipped; DIY troubleshooting intent, links /garage-door-repair/ and /opener-repair-installation/) (2026-11-10, `garage-door-sensor-misalignment-wont-close`)
- [x] Bent track vs worn rollers: diagnosing a garage door that jumps, jerks, or jams on the way up (2026-11-17, `bent-track-vs-worn-rollers-garage-door`)
- [SKIPPED] Overhead door vs. garage door: what's actually different, and which repair page you need (added 2026-11-03; links /overhead-door-repair/ and /vs-overhead-door/) — **blocked on image inventory, same root cause as the two commercial topics below**: checked every asset in the two allowed pools (images already referenced by an existing `content/blog/*.json` post, and every file under `public/images/jobs/*.webp`) and both are now fully claimed — `scripts/verify-blog-images.mjs` dedupes by exact path and by resized pixel hash, so reusing any of them for a new post's hero image fails the build. The only "unclaimed" files left are `-480` thumbnail crops and `.svg` renders of images other posts already use (same photograph/illustration, just a different export) and one orphaned `modern-glass-garage-door-install-queens-b77j.jpg` that doesn't fit this topic. Technically passing the pixel-hash check with one of those would be cutting a corner, not a real distinct image, so leaving this unchecked rather than ship it. **This is now a site-wide blocker, not specific to this topic** — a human needs to add new real photos/illustrations to `public/images/jobs/` or `public/blog-images/` before any further posts (of any topic) can safely publish.
- [x] Garage door panel replacement: when one dented or rusted panel is enough, and when the whole door has to go (supports /garage-door-panel-replacement/ — no blog post currently covers this service page) (2026-12-01, `garage-door-panel-replacement-repair-or-replace`)
- [x] LiftMaster vs. other opener brands: what actually changes when you upgrade your opener (supports /liftmaster-opener-installation/ — no blog post currently covers this service page) (2026-12-08, `liftmaster-vs-other-opener-brands`)
- [x] New garage door installation cost in 2026: what actually changes the price — material, size, insulation tier, opener (supports /garage-door-installation-new-york/ and /garage-door-styles/ — existing cost content covers repair, not new installs) (2026-12-15, `new-garage-door-installation-cost-2026`)
- [ ] Added 2026-12-22 (all prior topics checked/skipped, no GSC export available — grounded in existing service pages instead, per `src/pages/`): Belt-drive vs. chain-drive garage door openers: noise, price, and which one we actually recommend — supports /opener-repair-installation/ and /liftmaster-opener-installation/; no existing post covers opener drive-type selection, and `public/blog-images/chain-drive-vs-belt-drive-opener.webp` is a real, already-existing, unclaimed image (not referenced by any current `content/blog/*.json`), so this is not blocked by the site-wide image-inventory issue noted above.
- [ ] Added 2026-12-22: Garage door won't close or keeps reversing in summer heat: swollen panels, sun glare on the safety sensors, and opener heat cutoffs — supports /garage-door-repair/ and /opener-repair-installation/; the direct warm-weather counterpart to the existing cold-weather post (`garage-door-wont-open-in-cold`), a genuinely distinct intent/season, not a duplicate. Candidate unclaimed images: `public/blog-images/how-to-fix-garage-door-wont-close.webp` or `public/blog-images/garage-door-safety-tips-homeowner.webp` — verify against `verify-blog-images.mjs` before use.
- [ ] Added 2026-12-22: How a photo estimate actually works: what to send us for an accurate garage door repair or replacement quote — supports /photo-estimate/ and /second-opinion/, two service pages with no supporting blog post today. Candidate unclaimed image: `public/blog-images/professional-vs-diy-garage-door-repair.webp` — verify against `verify-blog-images.mjs` before use.

## Cadence guidance

Weekly is the ceiling for this site. If the last 2 posts haven't been indexed
yet (check GSC), SKIP a week rather than stack unindexed content — indexing
health beats volume. Never publish more than 1 post per run.
