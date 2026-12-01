import { useState, useId } from 'react';
import PricingNote from './PricingNote';
import { mentionsPrice, fromPrice, PRICING, serviceCallLine } from '../../config/pricing';
import { getPlaceReviews, getCompanyReviews, type DisplayReview } from '../../data/googleReviewsExport';
import Header from './Header';
import Footer from './Footer';
import Breadcrumbs from '../seo/Breadcrumbs';
import DynamicMetaTags from '../seo/DynamicMetaTags';
import FAQSchema from '../seo/FAQSchema';
import LocalBusinessSchema from '../seo/LocalBusinessSchema';
import NearbyAreasSection from '../seo/NearbyAreasSection';
import { buildCanonical } from '../../config/canonical';
import { BUSINESS_INFO } from '../../config/business-info';
import { getGuidesForLocation } from '../../data/locationBlogMap';
import { getTeamForLocation } from '../../data/techByLocation';
import RecentWork from './RecentWork';
import LcpImagePreload from '../seo/LcpImagePreload';
import { trackPhoneClick, trackBookNowClick } from '../../utils/analytics';
import { getLocationContact } from '../../config/branchContacts';
import HeroQuoteForm from '../conversion/HeroQuoteForm';

export interface LocationNeighborhood {
  name: string;
  description: string;
  /** Link to that town's own page, when one exists. */
  href?: string;
}

export interface LocationReview {
  text: string;
  author: string;
  location: string;
  initials: string;
  color?: string; // tailwind bg class e.g. 'bg-blue-600'
}

export interface LocationFAQ {
  question: string;
  answer: string;
}

export interface LocationService {
  icon: string;
  title: string;
  description: string;
}

export interface LocationAdvantage {
  icon: string;
  title: string;
  description: string;
}

export interface LocationJobPhoto {
  image: string;
  alt: string;
  title: string;
  result: string;
}

export interface LocationRecentJob {
  completedLabel?: string; // Verified month/year or period from the job log
  service: string;   // e.g. 'Opener replacement — two doors'
  area: string;      // neighborhood or street name only — NEVER a house number
  detail: string;    // what was actually done, in plain words
  outcome: string;   // honest result line, e.g. 'Both doors on one visit — about $900 total'
}

export interface LocationPageTemplateProps {
  // SEO
  metaTitle: string;
  metaDescription: string;
  keywords?: string;
  slug: string; // e.g. '/queens-ny/'

  // Identity
  cityName: string;
  stateCode: string;       // e.g. 'NY'
  stateName: string;       // e.g. 'New York'
  reviewCount?: number;
  reviewLabel?: string;
  reviewProfileUrl?: string;
  localIntroduction?: string;
  recentJobsPeriod?: string;

  // Phone override — defaults to the global business number, but a location with
  // its own local line (e.g. Suffern's 845 number) can pass a local number so the
  // CTAs, tracking label, and schema all match what the customer dials.
  phone?: string;          // display, e.g. '(845) 262-2034'
  phoneTel?: string;       // tel: href, e.g. '+18452622034'

  // Hero
  heroImage?: string;
  /**
   * A real local photo for the hero (e.g. the branch technician and van). When
   * set it replaces `heroImage`. Rendered as <picture> with AVIF/WebP srcsets,
   * explicit width/height, fetchpriority="high" and no lazy-loading (it is the
   * LCP candidate).
   */
  heroPhoto?: {
    src: string;
    avifSrcSet?: string;
    webpSrcSet?: string;
    sizes?: string;
    width: number;
    height: number;
    alt: string;
  };

  // Location coordinates for service-area context; these are not business-office coordinates
  geo?: { latitude: number | string; longitude: number | string };

  // Content
  neighborhoods: LocationNeighborhood[];
  reviews: LocationReview[];
  faqs: LocationFAQ[];
  services?: LocationService[];
  advantages?: LocationAdvantage[];

  // Optional
  mapEmbedUrl?: string;
  /** @deprecated No longer rendered (replaced by the guarantees block, 2026-12-01). */
  comparisonRows?: Array<{ feature: string; ours: string }>;

  // Real job photos taken in this specific service area — unique per-page
  // content (vs. the generic sitewide RecentWork carousel every other
  // location page shows) aimed at Google's "thin/templated" objection to
  // location pages. Owner-confirmed city; never fabricate this list.
  localJobPhotos?: LocationJobPhoto[];

  // Real completed jobs in this service area, sourced from the company job
  // log (Drive jobs exports / CRM). Text-only counterpart to localJobPhotos.
  // Same rule: never fabricate an entry, never include a house number or a
  // customer name — neighborhood or street name only.
  recentJobs?: LocationRecentJob[];
}

const PHONE_DEFAULT     = BUSINESS_INFO.phone;
const PHONE_TEL_DEFAULT = BUSINESS_INFO.phoneFormatted;

const DEFAULT_SERVICES: LocationService[] = [
  { icon: 'ri-alarm-warning-line',   title: 'Emergency Repair',            description: 'Broken spring, snapped cable, door off track — call our emergency line and a dispatcher checks current availability.' },
  { icon: 'ri-settings-4-line',      title: 'Spring Replacement',          description: 'Torsion and extension spring replacement using high-cycle springs built to last.' },
  { icon: 'ri-remote-control-line',  title: 'Opener Repair & Install',     description: 'LiftMaster, Chamberlain, Genie — we repair or upgrade to a smart WiFi opener.' },
  { icon: 'ri-door-open-line',       title: 'New Door Installation',       description: 'Steel, wood, carriage-style — we install and help you choose the right door.' },
  { icon: 'ri-links-line',           title: 'Cable & Roller Repair',       description: 'Frayed cables and worn rollers fixed right, so your door runs smooth and safe.' },
  { icon: 'ri-shield-check-line',    title: 'Safety Tune-Up',              description: 'Full inspection, lubrication, balance test, and sensor check — keeps everything safe.' },
];

const DEFAULT_ADVANTAGES: LocationAdvantage[] = [
  { icon: 'ri-time-line',              title: 'Local Dispatch',            description: 'Local technicians, routed by area. Call and a dispatcher checks current availability for your address.' },
  { icon: 'ri-price-tag-3-line',       title: 'Total-Price Quotes',        description: 'You get the full price — including any fees, surcharges, and applicable taxes — before we start.' },
  { icon: 'ri-medal-line',             title: 'Licensed & Insured',        description: 'Fully licensed, fully insured. You\'re protected on every job.' },
  { icon: 'ri-refresh-line',           title: '1-Year Warranty',           description: 'All parts and labor backed by a 1-year warranty. We stand behind our work.' },
];

// Starting prices shown on every location page — figures come only from
// src/config/pricing.ts ("From $X"), always followed by <PricingNote />.
const STARTING_PRICES: Array<{ label: string; price: number; href: string; icon: string }> = [
  { label: 'Garage door repair',   price: PRICING.repairFrom,        href: '/garage-door-repair/',          icon: 'ri-tools-line' },
  { label: 'Spring replacement',   price: PRICING.springFrom,        href: '/spring-replacement/',          icon: 'ri-settings-4-line' },
  { label: 'Cable & roller repair', price: PRICING.cableRollerFrom,  href: '/cable-roller-repair/',         icon: 'ri-links-line' },
  { label: 'Opener repair',        price: PRICING.openerRepairFrom,  href: '/opener-repair-installation/',  icon: 'ri-remote-control-line' },
  { label: 'New opener, installed', price: PRICING.openerInstallFrom, href: '/opener-repair-installation/', icon: 'ri-install-line' },
  { label: 'New door, installed',  price: PRICING.doorFrom,          href: '/garage-door-installation/',    icon: 'ri-door-open-line' },
];

const AVATAR_COLORS = ['bg-blue-600', 'bg-orange-500', 'bg-green-600', 'bg-slate-600', 'bg-teal-600', 'bg-amber-600'];

function initialsOf(name: string): string {
  return name
    .replace(/^(mr|mrs|ms|dr)\.?\s+/i, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');
}

function Stars({ count = 5 }: { count?: number }) {
  return (
    <span className="text-yellow-400 text-lg leading-none" aria-label={`${count} stars`}>
      {'★'.repeat(count)}
    </span>
  );
}

function FAQAccordion({ faqs }: { faqs: LocationFAQ[] }) {
  const [open, setOpen] = useState<number | null>(null);
  // Answers stay in the HTML (hidden while collapsed) so the prerendered page
  // shows the same text as the FAQPage schema.
  const faqUid = useId();
  return (
    <div className="space-y-3">
      {faqs.map((faq, i) => (
        <div key={i} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <button
            className="w-full text-left px-6 py-4 flex items-center justify-between gap-4 font-semibold text-gray-900 hover:bg-gray-50 transition-colors"
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
            aria-controls={`${faqUid}-${i}`}
          >
            <span>{faq.question}</span>
            <i className={`ri-arrow-down-s-line text-xl text-orange-500 flex-shrink-0 transition-transform ${open === i ? 'rotate-180' : ''}`} aria-hidden="true" />
          </button>
          <div id={`${faqUid}-{i}`} hidden={open !== i} className="px-6 pb-5 text-gray-600 leading-relaxed border-t border-gray-100">
              <p className="pt-4">{faq.answer}</p>
            </div>
        </div>
      ))}
    </div>
  );
}

export default function LocationPageTemplate(props: LocationPageTemplateProps) {
  const {
    metaTitle, metaDescription, keywords, slug,
    cityName, stateCode, stateName,
    reviewCount = Number(BUSINESS_INFO.aggregateRating.reviewCount),
    reviewLabel = 'company reviews',
    reviewProfileUrl,
    localIntroduction,
    recentJobsPeriod,
    heroImage,
    heroPhoto,
    geo,
    neighborhoods, reviews, faqs,
    services = DEFAULT_SERVICES,
    advantages = DEFAULT_ADVANTAGES,
    mapEmbedUrl,
    phone = PHONE_DEFAULT,
    phoneTel = PHONE_TEL_DEFAULT,
    localJobPhotos,
    recentJobs,
  } = props;

  const city  = cityName;
  const state = stateCode;
  const PHONE     = phone;
  const PHONE_TEL = phoneTel;
  const trust     = BUSINESS_INFO.trust;
  // Branch contact for texts / WhatsApp (Suffern-area pages → the 845 line).
  const localContact = getLocationContact(slug);

  // Reviews: ones that name a place in this area first, then the page's own
  // curated set (Suffern: its own profile), then company-wide Google reviews —
  // labelled "Google review" with no town, never passed off as local.
  const placeReviews = getPlaceReviews(slug);
  const propReviews: DisplayReview[] = reviews.map((r, i) => ({
    key: `page-${i}`,
    author: r.author,
    text: r.text,
    label: r.location,
  }));
  const allLocal = placeReviews.length >= 3;
  let shownReviews: DisplayReview[] = placeReviews;
  let usesCompanyReviews = false;
  if (!allLocal) {
    const fill = propReviews.length > 0
      ? propReviews
      : getCompanyReviews(slug, 3 - placeReviews.length);
    usesCompanyReviews = propReviews.length === 0;
    shownReviews = [...placeReviews, ...fill].slice(0, 3);
  }

  return (
    <div className="min-h-screen bg-white">
      <LcpImagePreload href={heroPhoto ? undefined : heroImage} />
      <DynamicMetaTags
        title={metaTitle}
        description={metaDescription}
        keywords={keywords}
        canonical={buildCanonical(slug.replace(/\/$/, ''))}
      />
      <FAQSchema faqs={faqs} />
      <LocalBusinessSchema
        locationName={`${cityName}, ${stateCode}`}
        serviceArea={`${cityName}, ${stateName}`}
        customAddress={{
          addressLocality: cityName.replace(/^the\s+/i, ''),
          addressRegion: stateCode,
        }}
        slug={slug}
        geo={geo}
        telephone={phoneTel}
      />
      <Header />
      <Breadcrumbs />

      {/* ── HERO (premium ink/serif — matches homepage) ───────────── */}
      <section className="relative bg-[#161D29] text-white overflow-hidden">
        {/* Hero photo: a real <img> (not a CSS background) so the browser finds it
            while parsing — the LCP candidate, so eager + fetchpriority high. */}
        {heroPhoto ? (
          <picture>
            {heroPhoto.avifSrcSet && <source type="image/avif" srcSet={heroPhoto.avifSrcSet} sizes={heroPhoto.sizes ?? '100vw'} />}
            {heroPhoto.webpSrcSet && <source type="image/webp" srcSet={heroPhoto.webpSrcSet} sizes={heroPhoto.sizes ?? '100vw'} />}
            <img
              src={heroPhoto.src}
              alt={heroPhoto.alt}
              width={heroPhoto.width}
              height={heroPhoto.height}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="absolute inset-0 w-full h-full object-cover opacity-40"
            />
          </picture>
        ) : heroImage ? (
          <img
            src={heroImage}
            alt=""
            aria-hidden="true"
            width={1280}
            height={720}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover opacity-25"
          />
        ) : null}
        {/* Ink scrim keeps the local hero photo legible */}
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(rgba(22,29,41,0.86), rgba(11,15,23,0.82))' }}
          aria-hidden="true"
        />
        {/* Decorative amber corner glow */}
        <div
          className="absolute top-0 right-0 w-[420px] h-[420px] pointer-events-none hidden md:block"
          style={{ background: 'radial-gradient(circle at 75% 25%, rgba(217,100,31,0.16), transparent 64%)' }}
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-14 lg:py-28">
          <div className="max-w-3xl mx-auto text-center">
            {/* Eyebrow — green live dot + local label */}
            <p className="flex items-center justify-center gap-2.5 text-xs md:text-sm font-semibold uppercase tracking-[0.16em] text-[#E8915A] mb-3 md:mb-5">
              <span
                className="inline-block w-[7px] h-[7px] rounded-full bg-[#3FAE72]"
                style={{ boxShadow: '0 0 0 4px rgba(63,174,114,0.25)' }}
                aria-hidden="true"
              />
              {city}, {state} · Licensed &amp; Insured · Live Dispatcher
            </p>
            {/* H1 — keyword + location preserved for local SEO, premium serif */}
            <h1 className="font-newsreader font-medium text-4xl md:text-5xl lg:text-6xl mb-3 md:mb-5 leading-[1.05] tracking-[-0.02em]">
              Garage Door Repair in {city}, {state}
            </h1>
            {/* Phones: clamped to 3 lines so the call button stays above the fold at
                390×844. The full text is still in the DOM (SEO) and shows from md up. */}
            <p className="text-base md:text-xl text-gray-200 mb-4 md:mb-6 max-w-2xl mx-auto leading-relaxed line-clamp-3 md:line-clamp-none">
              {localIntroduction || 'Total-price quotes before work starts and a 1-year warranty on every job. Licensed & insured, with an emergency line for urgent repairs.'}
            </p>
            {/* ONE pricing line (owner 2026-12-01): replaces the "Free written estimate"
                pill and the "ask dispatch about any visit charge" line, which
                contradicted each other. Policy text lives in pricing.ts (SERVICE_CALL). */}
            <p className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 mb-4 md:mb-8 px-5 py-2.5 rounded-2xl md:rounded-full bg-[rgba(217,100,31,0.14)] border border-[rgba(232,145,90,0.45)] text-sm font-semibold text-white">
              <span>Total price incl. fees &amp; taxes before any work</span>
              <span className="text-[#F2B98C]" aria-hidden="true">·</span>
              <span>{serviceCallLine()}</span>
            </p>
            {/* Phones: Google rating directly above the call button. From md up the
                same rating sits in the trust row under the buttons (unchanged). */}
            <p className="md:hidden flex items-center justify-center gap-1.5 mb-3 text-sm text-gray-200">
              <span className="text-[#F2B98C] text-base leading-none" aria-hidden="true">★★★★★</span>
              <strong className="text-white">5.0</strong>
              <span>· {reviewCount} {reviewLabel}</span>
            </p>
            <div data-hero-cta className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={`tel:${PHONE_TEL}`}
                onClick={() => trackPhoneClick(PHONE, `location_hero_${cityName}`)}
                className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-bold text-lg transition-colors shadow-lg"
              >
                <i className="ri-phone-fill" aria-hidden="true" />
                {PHONE}
              </a>
              <a
                href={`/book-now/?location=${encodeURIComponent(`${cityName}, ${stateCode}`)}`}
                onClick={() => trackBookNowClick(`location_hero_${cityName}`)}
                className="inline-flex items-center justify-center gap-2 bg-white text-blue-900 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg"
              >
                <i className="ri-calendar-line" aria-hidden="true" />
                Book a Service Visit
              </a>
            </div>
            {/* Hours next to the phone (owner facts 2026-12-01) */}
            <p className="flex items-center justify-center gap-1.5 text-sm text-gray-200 mt-4">
              <i className="ri-time-line text-[#F2B98C]" aria-hidden="true" />
              {BUSINESS_INFO.hours.display}
            </p>
            {/* Trust row */}
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 mt-5 md:mt-7 text-sm text-gray-300">
              <span className="hidden md:flex items-center gap-1.5">
                <span className="text-[#F2B98C]" aria-hidden="true">★★★★★</span>
                <strong className="text-white">5.0</strong> · {reviewCount} {reviewLabel}
              </span>
              <span className="hidden md:inline" aria-hidden="true">·</span>
              <span>1-year warranty</span>
              <span aria-hidden="true">·</span>
              <span>No call center — local dispatch</span>
            </div>
            {reviewProfileUrl && (
              <a href={reviewProfileUrl} target="_blank" rel="noopener noreferrer" className="inline-block mt-5 text-sm text-orange-200 underline underline-offset-4 hover:text-white">
                Read reviews on our {city} Google profile
              </a>
            )}
          </div>
        </div>
      </section>

      {/* ── TRUST BAR ─────────────────────────────────────────────── */}
      {/* Same ink-navy + orange-accent treatment as the homepage TrustBar.tsx band */}
      <section className="bg-[#16335B] text-white border-t-[3px] border-orange-500 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10 text-sm font-medium">
            <div className="flex items-center gap-2">
              <Stars count={5} />
              <span>5.0 · {reviewCount} {reviewLabel}</span>
            </div>
            {trust?.establishedYear && (
              <div className="flex items-center gap-1.5">
                <i className="ri-calendar-check-fill text-orange-400 text-base" aria-hidden="true" />
                <span>Serving the area since {trust.establishedYear}</span>
              </div>
            )}
            {trust?.jobsCompleted && (
              <div className="flex items-center gap-1.5">
                <i className="ri-tools-fill text-orange-400 text-base" aria-hidden="true" />
                <span>{trust.jobsCompleted.toLocaleString()}+ jobs completed</span>
              </div>
            )}
            <div className="flex items-center gap-1.5">
              <i className="ri-shield-check-fill text-orange-400 text-base" aria-hidden="true" />
              <span>Licensed &amp; Insured</span>
            </div>
            <div className="flex items-center gap-1.5">
              <i className="ri-time-fill text-orange-400 text-base" aria-hidden="true" />
              <span>Emergency Line</span>
            </div>
            <div className="flex items-center gap-1.5">
              <i className="ri-price-tag-3-fill text-orange-400 text-base" aria-hidden="true" />
              <span>No Hidden Fees</span>
            </div>
            <div className="flex items-center gap-1.5">
              <i className="ri-refresh-fill text-orange-400 text-base" aria-hidden="true" />
              <span>1-Year Warranty</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── FINANCING CALLOUT ─────────────────────────────────────── */}
      {trust?.financingAvailable && (
        <section className="bg-orange-50 border-b border-orange-100 py-3">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-sm md:text-base text-gray-800">
              <i className="ri-bank-card-line text-orange-500 text-lg" aria-hidden="true" />
              <span className="font-semibold">0% financing available</span>
              <span className="text-gray-600">on new doors &amp; openers — ask about flexible payment plans when you call.</span>
            </div>
          </div>
        </section>
      )}

      {/* ── QUICK QUOTE FORM (owner 2026-12-01) ───────────────────────
          Reuses HeroQuoteForm: same submitForm() pipeline as /book-now/, the
          owner-approved SMS consent text, and generate_lead on success (which
          Google Ads imports). Name + phone are the only hard requirements; the
          "What's going on?" box takes the problem description. A photo goes by
          text (sms:) — the form pipeline cannot take file uploads. */}
      <section id="quote" className="py-8 md:py-12 bg-gray-50 border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8 items-center">
          <div className="order-2 md:order-1 text-center md:text-left">
            <p className="text-lg text-gray-700 leading-relaxed mb-5">
              Tell us what's wrong in {city} and we'll call or text you back with a total price, fees and taxes included, before any work is booked.
            </p>
            <a
              href={`sms:${localContact.sms}`}
              data-track-source={`location_quote_sms_${cityName}`}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 rounded-xl border-2 border-blue-900 text-blue-900 font-bold hover:bg-blue-50 transition-colors"
            >
              <i className="ri-camera-line text-lg" aria-hidden="true" />
              Text us a photo of the door
            </a>
            <p className="mt-4 flex items-center justify-center md:justify-start gap-1.5 text-sm text-gray-600">
              <i className="ri-time-line text-orange-500" aria-hidden="true" />
              {BUSINESS_INFO.hours.display}
            </p>
          </div>
          <div className="order-1 md:order-2">
            <HeroQuoteForm
              variant="light"
              heading={`Get a Quote in ${city}`}
              subheading="Name and phone are all we need. Add what's going on if you can."
              formName={`Location Quote Form – ${city}, ${state}`}
              formType="location_quote_form"
              messageLabel="What's wrong with the door?"
              messagePlaceholder="e.g. Spring snapped, door won't open"
              submitLabel="Get My Quote"
            />
          </div>
        </div>
      </section>

      {/* ── SERVICES ──────────────────────────────────────────────── */}
      <section className="py-8 md:py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              Garage Door Services in {city}, {state}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We handle everything — from a snapped spring at midnight to a full new door installation.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc, i) => (
              <div key={i} className="border border-gray-100 rounded-2xl p-6 hover:shadow-md transition-shadow group">
                <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-orange-100 transition-colors">
                  <i className={`${svc.icon} text-2xl text-orange-500`} aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{svc.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{svc.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EXPLORE SERVICES (internal links to money/service pages) ── */}
      <section className="pb-8 md:pb-12 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-semibold uppercase tracking-wide text-gray-500 mb-4">
            Garage door services we offer in {city}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { href: '/garage-door-repair/', label: 'Garage Door Repair' },
              { href: '/garage-door-installation/', label: 'New Door Installation' },
              { href: '/spring-replacement/', label: 'Spring Replacement' },
              { href: '/opener-repair-installation/', label: 'Opener Repair & Install' },
              { href: '/liftmaster-opener-installation/', label: 'LiftMaster Smart Opener Installation' },
              { href: '/cable-roller-repair/', label: 'Cable & Roller Repair' },
              { href: '/emergency-garage-door-repair/', label: 'Emergency Garage Door Repair' },
              { href: '/garage-door-insulation/', label: 'Insulated Garage Doors' },
              { href: '/garage-door-styles/', label: 'Carriage-Style & Custom Doors' },
              { href: '/commercial-garage-door-repair/', label: 'Commercial Garage Doors' },
              { href: '/photo-estimate/', label: 'Free Photo Estimate' },
            ].map((s) => (
              <a
                key={s.href}
                href={s.href}
                className="rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm font-medium text-gray-800 transition-colors hover:border-orange-300 hover:bg-orange-50"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── STARTING PRICES (pricing.ts only — "From $X" + PricingNote) ── */}
      <section className="py-8 md:py-12 bg-white border-t border-gray-100" aria-labelledby="starting-prices-heading">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6 md:mb-8">
            <h2 id="starting-prices-heading" className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              Starting Prices in {city}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              You get one total price, including fees and taxes, before any work starts.
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
            {STARTING_PRICES.map((p) => (
              <a
                key={p.label}
                href={p.href}
                className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-3 md:p-4 transition-colors hover:border-orange-300 hover:bg-orange-50"
              >
                <span className="hidden sm:flex w-10 h-10 shrink-0 items-center justify-center rounded-lg bg-orange-50" aria-hidden="true">
                  <i className={`${p.icon} text-xl text-orange-500`} />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm text-gray-600 leading-snug">{p.label}</span>
                  <span className="block text-lg md:text-xl font-bold text-gray-900">{fromPrice(p.price)}</span>
                </span>
              </a>
            ))}
          </div>
          <PricingNote align="center" className="mt-5" />
        </div>
      </section>

      {/* ── HOW IT WORKS ──────────────────────────────────────────── */}
      <section className="py-8 md:py-12 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">How It Works</h2>
            <p className="text-lg text-gray-600">Simple and stress-free from start to finish.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '1', icon: 'ri-phone-line',      title: 'Call or Book Online',   desc: `Call ${PHONE} or fill out our booking form. A dispatcher confirms current availability and books your appointment.` },
              { step: '2', icon: 'ri-truck-line',       title: 'We Come to You',        desc: `A fully-stocked technician arrives at your ${city} location at the scheduled window. Trucks carry common parts.` },
              { step: '3', icon: 'ri-check-double-line', title: 'Problem Solved',        desc: 'Fixed right the first time, backed by a 1-year parts and labor warranty. We clean up before we leave.' },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="relative inline-flex items-center justify-center w-16 h-16 mb-5">
                  <div className="absolute inset-0 bg-orange-500 rounded-2xl rotate-6 opacity-20" />
                  <div className="relative w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center">
                    <i className={`${item.icon} text-2xl text-white`} aria-hidden="true" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-6 h-6 bg-blue-900 text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MEET YOUR TECHNICIAN ──────────────────────────────────── */}
      {(() => {
        // Branch pages with more than one technician (Suffern: Ben + Amad) show
        // the whole team, so the job cards that credit Amad match the section.
        const team = getTeamForLocation(slug);
        if (team.length > 1) {
          const onHomeBranch = team.some((t) => t.isHomePage);
          return (
            <section className="py-8 md:py-12 bg-blue-900 text-white">
              <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-8">
                  <p className="text-orange-400 font-semibold text-sm uppercase tracking-wide mb-1">
                    Your {city} Technicians
                  </p>
                  <h2 className="text-2xl md:text-3xl font-bold">
                    {onHomeBranch ? `Meet the ${city} Team` : 'Meet the Team Covering ' + city}
                  </h2>
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                  {team.map((t) => (
                    <div key={t.name} className="flex items-start gap-4 rounded-2xl bg-white/5 border border-white/10 p-5">
                      {t.photo ? (
                        <img
                          src={t.photo}
                          alt={t.photoAlt || `${t.name}, Smart Garage Doors technician`}
                          className="w-20 h-20 rounded-xl object-cover flex-shrink-0"
                          width={80}
                          height={80}
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-20 h-20 rounded-xl bg-orange-500 flex items-center justify-center text-white text-3xl font-bold flex-shrink-0" aria-hidden="true">
                          {t.initials}
                        </div>
                      )}
                      <div>
                        <h3 className="text-lg font-bold">{t.name}</h3>
                        <p className="text-blue-100 text-sm leading-relaxed mt-1">{t.blurb}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="text-center mt-8">
                  <a
                    href={`tel:${PHONE_TEL}`}
                    onClick={() => trackPhoneClick(PHONE, `location_tech_${cityName}`)}
                    className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-bold transition-colors"
                  >
                    <i className="ri-phone-fill" aria-hidden="true" />
                    {`Call the ${onHomeBranch ? `${city} ` : ''}team — ${PHONE}`}
                  </a>
                  <p className="text-blue-200 text-sm mt-3">
                    A real person answers — no call center, no phone tree.
                  </p>
                </div>
              </div>
            </section>
          );
        }
        const tech = team[0] ?? null;
        if (!tech) return null;
        return (
          <section className="py-8 md:py-12 bg-blue-900 text-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row items-center gap-8">
                {tech.photo ? (
                  <img
                    src={tech.photo}
                    alt={tech.photoAlt || `${tech.name}, Smart Garage Doors technician`}
                    className="w-40 h-40 rounded-2xl object-cover shadow-lg flex-shrink-0"
                    width={160}
                    height={160}
                    loading="lazy"
                  />
                ) : (
                  <div className="w-40 h-40 rounded-2xl bg-orange-500 flex items-center justify-center text-white text-6xl font-bold shadow-lg flex-shrink-0" aria-hidden="true">
                    {tech.initials}
                  </div>
                )}
                <div className="text-center md:text-left">
                  <p className="text-orange-400 font-semibold text-sm uppercase tracking-wide mb-1">
                    Your {city} Technician
                  </p>
                  <h2 className="text-2xl md:text-3xl font-bold mb-3">
                    {/* Hub city shows only on the technician's own branch page (owner rule). */}
                    Meet {tech.name}{tech.isHomePage ? ` — based in ${tech.hub}` : ''}
                  </h2>
                  <p className="text-blue-100 leading-relaxed mb-5">{tech.blurb}</p>
                  <a
                    href={`tel:${PHONE_TEL}`}
                    onClick={() => trackPhoneClick(PHONE, `location_tech_${cityName}`)}
                    className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-bold transition-colors"
                  >
                    <i className="ri-phone-fill" aria-hidden="true" />
                    Call {tech.name}'s dispatch — {PHONE}
                  </a>
                  <p className="text-blue-200 text-sm mt-3">
                    A real person answers — no call center, no phone tree.
                  </p>
                </div>
              </div>
            </div>
          </section>
        );
      })()}

      {/* ── NEIGHBORHOODS ─────────────────────────────────────────── */}
      <section className="py-8 md:py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              Serving All of {city}, {state}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We know {city}'s neighborhoods well — local technicians who know the area.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {neighborhoods.map((n, i) => {
              const body = (
                <>
                  <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <i className="ri-map-pin-2-fill text-orange-500" aria-hidden="true" />
                    {n.name}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{n.description}</p>
                  {n.href && (
                    <span className="mt-2 inline-block text-sm font-semibold text-blue-700">Garage door service in {n.name} →</span>
                  )}
                </>
              );
              return n.href ? (
                <a key={i} href={n.href} className="block bg-gray-50 rounded-xl p-5 border border-gray-100 hover:border-orange-300 hover:bg-orange-50 transition-colors">
                  {body}
                </a>
              ) : (
                <div key={i} className="bg-gray-50 rounded-xl p-5 border border-gray-100">{body}</div>
              );
            })}
          </div>
          {/* Branch map (lazy, below the fold) — only pages with their own profile pass one */}
          {mapEmbedUrl && (
            <div className="mt-8 h-72 lg:h-96 w-full overflow-hidden rounded-2xl border border-gray-200">
              <iframe
                src={mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Smart Garage Doors ${city}, ${state} on Google Maps`}
              />
            </div>
          )}
        </div>
      </section>

      {/* ── REVIEWS (real Google reviews, word for word — see data/googleReviewsExport.ts) ── */}
      {shownReviews.length > 0 && (
      <section className="py-8 md:py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              {usesCompanyReviews ? 'What Our Customers Say' : `What ${city} Customers Say`}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {allLocal
                ? `Real Google reviews from customers in and around ${city}, word for word.`
                : usesCompanyReviews
                  ? `Real reviews from our Google profile, word for word: ${BUSINESS_INFO.aggregateRating.ratingValue} stars from ${BUSINESS_INFO.aggregateRating.reviewCount} reviews.`
                  : reviewProfileUrl ? `Read customer feedback on our ${city} Google profile.` : 'Real reviews from your neighbors'}
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {shownReviews.map((r, i) => (
              // Cards 4–6 (place-review pages only) stay off small screens to keep the scroll short.
              <figure key={r.key} className={`bg-gray-50 rounded-2xl p-6 border border-gray-100 flex flex-col ${i >= 3 ? 'hidden md:flex' : ''}`}>
                <Stars />
                <blockquote className="text-gray-700 mt-3 mb-5 italic leading-relaxed whitespace-pre-line flex-1">
                  “{r.text}”
                </blockquote>
                <figcaption className="flex items-center gap-3">
                  <div className={`w-11 h-11 ${AVATAR_COLORS[i % AVATAR_COLORS.length]} rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0`} aria-hidden="true">
                    {initialsOf(r.author)}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">{r.author}</div>
                    <div className="text-gray-500 text-xs">{r.label}</div>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="text-center mt-8">
            <a
              href={reviewProfileUrl || BUSINESS_INFO.socialMedia.googleReviews}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium transition-colors"
            >
              <i className="ri-external-link-line" aria-hidden="true" />
              {reviewProfileUrl ? `See ${city} reviews on Google` : 'See company reviews on Google'}
            </a>
          </div>
        </div>
      </section>
      )}

      {/* ── RECENT JOBS (real photos — visual proof) ──────────────── */}
      {localJobPhotos && localJobPhotos.length > 0 ? (
        <section className="py-8 md:py-12 bg-gray-50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-6">
              <h2 className="text-2xl md:text-3xl font-bold text-blue-900">
                Recent Jobs in <span className="text-orange-500">{city}</span>
              </h2>
              <p className="text-gray-500 mt-1 text-sm md:text-base">
                Real work by our {city} technicians — no stock photos.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {localJobPhotos.map((photo, i) => (
                <div key={i} className="rounded-xl overflow-hidden border border-gray-200 shadow-sm bg-white">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={photo.image}
                      alt={photo.alt}
                      className="w-full h-full object-cover"
                      width={400}
                      height={300}
                      loading="lazy"
                    />
                  </div>
                  <div className="px-3 py-2.5">
                    <p className="text-sm font-semibold text-gray-800 truncate">{photo.title}</p>
                    <p className="flex items-center gap-1.5 text-xs text-green-700 mt-0.5">
                      <i className="ri-checkbox-circle-fill text-green-500 flex-shrink-0" aria-hidden="true" />
                      <span className="truncate">{photo.result}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <RecentWork />
      )}

      {/* ── RECENT JOBS FROM THE JOB LOG (real work, text) ────────── */}
      {recentJobs && recentJobs.length > 0 && (
        <section className="py-8 md:py-12 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-6">
              <h2 className="text-2xl md:text-3xl font-bold text-blue-900">
                Garage Door Work in <span className="text-orange-500">{city}</span>
              </h2>
              <p className="text-gray-500 mt-1 text-sm md:text-base">
                {recentJobsPeriod ? `${recentJobsPeriod} · ` : ''}Examples from our completed job records. Each door is assessed and quoted separately.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {recentJobs.map((job, i) => (
                <div key={i} className="rounded-xl border border-gray-200 bg-gray-50 p-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-orange-600 mb-1">{job.area}</p>
                  {job.completedLabel && <p className="text-xs text-gray-500 mb-2">Completed {job.completedLabel}</p>}
                  <h3 className="font-semibold text-gray-900 mb-2">{job.service}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-2">{job.detail}</p>
                  <p className="flex items-start gap-1.5 text-sm text-green-700">
                    <i className="ri-checkbox-circle-fill text-green-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{job.outcome}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── WHY CHOOSE US ─────────────────────────────────────────── */}
      <section className="py-8 md:py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              Why {city} Homeowners Choose Us
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {advantages.map((a, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <i className={`${a.icon} text-2xl text-orange-500`} aria-hidden="true" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{a.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{a.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── OUR GUARANTEES (owner 2026-12-01: replaces the "How We Compare"
          table whose competitor column only said "Varies"). Owner facts only. ── */}
      <section className="py-8 md:py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              What We Guarantee in {city}
            </h2>
          </div>
          <ul className="grid sm:grid-cols-2 gap-4">
            <li className="flex items-start gap-3 rounded-xl border border-gray-200 p-5">
              <i className="ri-price-tag-3-line text-2xl text-orange-500 flex-shrink-0" aria-hidden="true" />
              <span>
                <strong className="block text-gray-900">One total price before any work</strong>
                <span className="text-sm text-gray-600">Parts, labor, fees and taxes included in the quote you approve.</span>
              </span>
            </li>
            <li className="flex items-start gap-3 rounded-xl border border-gray-200 p-5">
              <i className="ri-refresh-line text-2xl text-orange-500 flex-shrink-0" aria-hidden="true" />
              <span>
                <strong className="block text-gray-900">1-year parts &amp; labor warranty</strong>
                <span className="text-sm text-gray-600">On the work we do.</span>
              </span>
            </li>
            <li className="flex items-start gap-3 rounded-xl border border-gray-200 p-5">
              <i className="ri-shield-check-line text-2xl text-orange-500 flex-shrink-0" aria-hidden="true" />
              <span>
                <strong className="block text-gray-900">Licensed and registered in NY, NJ and CT</strong>
                <span className="text-sm text-gray-600">{BUSINESS_INFO.licenses.map((l) => l.shortLabel).join(' · ')}</span>
              </span>
            </li>
            <li className="flex items-start gap-3 rounded-xl border border-gray-200 p-5">
              <i className="ri-phone-line text-2xl text-orange-500 flex-shrink-0" aria-hidden="true" />
              <span>
                <strong className="block text-gray-900">A person answers, day or night</strong>
                <span className="text-sm text-gray-600">{BUSINESS_INFO.hours.display}. Closed Saturday.</span>
              </span>
            </li>
          </ul>
          <p className="text-center text-sm text-gray-600 mt-6">
            Comparing companies? See how we stack up against{' '}
            <a href="/vs-precision-garage-door/" className="font-semibold text-blue-700 underline underline-offset-2 hover:text-blue-900">Precision Garage Door</a>
            {' '}and{' '}
            <a href="/vs-overhead-door/" className="font-semibold text-blue-700 underline underline-offset-2 hover:text-blue-900">Overhead Door</a>.
          </p>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────────────────── */}
      <section className="py-8 md:py-12 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              {city} Garage Door FAQ
            </h2>
            <p className="text-gray-600">Common questions from {city} homeowners</p>
          </div>
          <FAQAccordion faqs={faqs} />
          {faqs.some((f) => mentionsPrice(f.answer)) && <PricingNote align="center" className="mt-6" />}
        </div>
      </section>

      {/* ── FINAL CTA ─────────────────────────────────────────────── */}
      <section className="py-8 md:py-12 bg-orange-500 text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">
            Need a Garage Door Tech in {city}?
          </h2>
          <p className="text-orange-100 text-lg mb-8">
            Call or book online. We'll give you the total price — including fees and applicable taxes — before we start.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`tel:${PHONE_TEL}`}
              onClick={() => trackPhoneClick(PHONE, `location_final_${cityName}`)}
              className="inline-flex items-center justify-center gap-2 bg-white text-orange-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-orange-50 transition-colors shadow-lg"
            >
              <i className="ri-phone-fill" aria-hidden="true" />
              {PHONE}
            </a>
            <a
              href={`/book-now/?location=${encodeURIComponent(`${cityName}, ${stateCode}`)}`}
              onClick={() => trackBookNowClick(`location_final_${cityName}`)}
              className="inline-flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-colors shadow-lg border border-orange-400"
            >
              <i className="ri-calendar-line" aria-hidden="true" />
              Book a Service Visit
            </a>
          </div>
          <p className="text-orange-100 text-sm mt-5">{BUSINESS_INFO.hours.display}</p>
        </div>
      </section>

      {/* ── LOCAL GUIDES (blog ↔ location internal links) ─────────── */}
      {(() => {
        const guides = getGuidesForLocation(slug);
        if (guides.length === 0) return null;
        return (
          <section className="py-8 md:py-12 bg-white border-t border-gray-100">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                Garage Door Guides for {city} Homeowners
              </h2>
              <div className="grid sm:grid-cols-3 gap-5">
                {guides.map((g) => (
                  <a
                    key={g.slug}
                    href={`/blog/${g.slug}/`}
                    className="block bg-gray-50 hover:bg-orange-50 border border-gray-100 rounded-xl p-5 transition-colors group"
                  >
                    <i className="ri-article-line text-2xl text-orange-500 mb-3 block" aria-hidden="true" />
                    <span className="font-semibold text-gray-900 group-hover:text-orange-600 transition-colors">
                      {g.title}
                    </span>
                    <span className="block text-sm text-gray-500 mt-2">Read the guide →</span>
                  </a>
                ))}
              </div>
            </div>
          </section>
        );
      })()}

      <NearbyAreasSection currentPath={slug} cityName={cityName} />
      {/* The generic "Complete Garage Door Services in {city}" list was cut
          (owner 2026-12-01: thin repeated text). Service links stay in the
          "Garage door services we offer" chips near the top of the page. */}
      <Footer />
    </div>
  );
}
