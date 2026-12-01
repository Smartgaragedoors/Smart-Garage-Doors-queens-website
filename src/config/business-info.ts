// Centralized business information for NAP consistency and SEO
import { SITEWIDE_GOOGLE_RATING } from '../data/googleReviewsCounts';

// aggregateRating.reviewCount/ratingValue come from src/data/googleReviewsCounts.ts:
// the newer of the live Google sync (googleReviews.generated.json) and the dated
// per-profile count (googleReviewsCounts.json). Never type a count here or in copy.

/**
 * Counties and boroughs we dispatch to, grouped by state. Single source for the
 * homepage service-area section, the footer and schema `areaServed`, kept in
 * step with the LSA and GBP service-area lists (docs/REACH-RADIUS-PLAN-2026-11-03.md §5).
 * Counties, not towns: towns live in `locations.ts` as pages.
 */
export const SERVICE_COUNTIES = [
  {
    state: 'New York',
    abbr: 'NY',
    areas: [
      'Queens', 'Brooklyn', 'The Bronx', 'Manhattan', 'Staten Island',
      'Nassau County', 'Suffolk County', 'Westchester County',
      'Rockland County', 'Orange County', 'Putnam County',
    ],
  },
  {
    state: 'New Jersey',
    abbr: 'NJ',
    areas: [
      'Bergen County', 'Passaic County', 'Hudson County', 'Essex County',
      'Union County', 'Morris County', 'Somerset County', 'Middlesex County',
      'Monmouth County', 'Mercer County', 'Ocean County',
    ],
  },
  {
    state: 'Connecticut',
    abbr: 'CT',
    areas: ['Fairfield County'],
  },
] as const;

export const BUSINESS_INFO = {
  name: "Smart Garage Doors",
  legalName: "Smart Garage Doors",
  phone: "(914) 557-6816",
  phoneFormatted: "+19145576816",
  email: "info@smartestgaragedoors.com",
  website: "https://www.smartestgaragedoors.com",
  addresses: [
    {
      type: "primary",
      streetAddress: "141-24 70th Ave",
      addressLocality: "Flushing",
      addressRegion: "NY",
      postalCode: "11367",
      addressCountry: "US",
      latitude: 40.7282,
      longitude: -73.7949,
    },
    {
      type: "secondary",
      streetAddress: "71st 12th Ave",
      addressLocality: "Dyker Heights",
      addressRegion: "NY",
      postalCode: "11228",
      addressCountry: "US",
      latitude: 40.6189,
      longitude: -74.0126,
    },
    {
      type: "secondary",
      streetAddress: "31 Deerwood Road",
      addressLocality: "Suffern",
      addressRegion: "NY",
      postalCode: "10901",
      addressCountry: "US",
      // US Census geocoder match for "31 DEERWOOD RD, SUFFERN, NY, 10901" (2026-12-01).
      // The old values (41.1148, -74.1496) were the village center, not the address.
      latitude: 41.163046,
      longitude: -74.06232,
    },
    {
      // Manhattan — owner-provided 2026-09-22 (Upper West Side / Manhattan Valley).
      // Coordinates geocoded from the street address.
      type: "secondary",
      streetAddress: "323 W 96th St",
      addressLocality: "New York",
      addressRegion: "NY",
      postalCode: "10025",
      addressCountry: "US",
      latitude: 40.7959,
      longitude: -73.9742,
    },
  ],
  // Absolute logo URL for schema (`logo`). Same file the header shows.
  logo: "https://www.smartestgaragedoors.com/smart-garage-doors-logo.webp",
  /**
   * Owner facts (2026-12-01): phones are answered 24/7; appointments are
   * Sunday–Friday, 8am–5pm; closed Saturday (observant). `display` is the one
   * visible line shown next to phone numbers.
   */
  hours: {
    display: "Answering 24/7 · Appointments Sun–Fri 8–5",
    appointmentDays: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    appointmentOpens: "08:00",
    appointmentCloses: "17:00",
  },
  socialMedia: {
    // One canonical Facebook URL sitewide (schema sameAs + visible links). The
    // numeric profile URL is what the visible links already used.
    // TODO(Dan): confirm this is the business Page (the old schema value
    // facebook.com/smartgaragedoorss could not be checked — Facebook blocks bots).
    facebook: "https://www.facebook.com/profile.php?id=61563773137785",
    instagram: "https://www.instagram.com/smartgaragedoorss/",
    // Existing business profiles verified September 9, 2026; not new listings.
    yelp: "https://www.yelp.com/biz/smart-garage-doors-queens-3",
    thumbtack: "https://www.thumbtack.com/ny/new-york/garage-door-repair/smart-garage-doors-llc/service/487552121048801312",
    bingMaps: "https://www.bing.com/maps?ss=ypid.YNE137082C20C446F4&mkt=en-US",
    googleMaps: "https://maps.app.goo.gl/GjfsFbH5kQ2smvdU8",
    googlePlaceId: "ChIJucuPoePGzGMRGWWH9YOmAX4",
    googleReviews: "https://www.google.com/maps/place/?q=place_id:ChIJucuPoePGzGMRGWWH9YOmAX4",
    googleWriteReview: "https://search.google.com/local/writereview?placeid=ChIJucuPoePGzGMRGWWH9YOmAX4",
  },
  openingHours: {
    monday: { opens: "00:00", closes: "23:59" },
    tuesday: { opens: "00:00", closes: "23:59" },
    wednesday: { opens: "00:00", closes: "23:59" },
    thursday: { opens: "00:00", closes: "23:59" },
    friday: { opens: "00:00", closes: "23:59" },
    saturday: { opens: "00:00", closes: "23:59" },
    sunday: { opens: "00:00", closes: "23:59" },
  },
  // verifyUrl = the state's public license-lookup page, so a visitor can check
  // the number themselves (a checkable license is the one trust signal a scam
  // operator cannot fake).
  // shortLabel = the compact form for the site-wide LicenseBar (NJ and CT are
  // registrations, not licenses — keep "Reg." so the bar never overstates them).
  licenses: [
    { region: "NY", label: "NYC DCWP License #2130164-DCWP", shortLabel: "NYC Lic. #2130164-DCWP", verifyUrl: "https://www.nyc.gov/site/dca/consumers/license-check.page" },
    { region: "CT", label: "CT HIC Registration #HIC.0704479", shortLabel: "CT Reg. #HIC.0704479", verifyUrl: "https://www.elicense.ct.gov/Lookup/LicenseLookup.aspx" },
    { region: "NJ", label: "NJ Home Improvement Contractor Registration #13VH14195600", shortLabel: "NJ Reg. #13VH14195600", verifyUrl: "https://newjersey.mylicense.com/verification/Search.aspx" },
  ],
  // Off-Google review platforms — read by hand from the public profile pages on
  // 2026-09-22. Display only: schema aggregateRating stays Google-only, and no
  // review TEXT from these platforms is ever copied onto the site (Yelp's terms
  // forbid it; we treat Thumbtack the same). Re-verify before changing a number.
  reviewPlatforms: {
    thumbtack: { rating: 4.9, count: 396, badge: "Top Pro 2023–2025", hired: 734 },
    yelp: { rating: 4.5, count: 6 },
  },
  priceRange: "$$",
  currenciesAccepted: "USD",
  paymentAccepted: ["Cash", "Credit Card", "Debit Card", "Bank Transfer", "Check"],
  aggregateRating: {
    ratingValue: SITEWIDE_GOOGLE_RATING.ratingValue,
    reviewCount: SITEWIDE_GOOGLE_RATING.reviewCount,
    bestRating: "5",
    worstRating: "1",
  },
  /**
   * Schema.org `areaServed` for the Organization / LocalBusiness markup.
   * Counties and boroughs from SERVICE_COUNTIES, not whole states.
   */
  serviceAreas: SERVICE_COUNTIES.flatMap((group) =>
    group.areas.map((area) => ({ type: "AdministrativeArea", name: `${area}, ${group.abbr}` }))
  ),

  /**
   * Concrete trust signals surfaced on location pages (dated specificity ranks
   * and converts better than generic "licensed & insured" claims).
   *
   * ⚠️ CONFIRM BEFORE RELYING ON THESE — they must be truthful for the legal
   * entity (LSA / false-advertising compliance):
   *  - establishedYear: carried over from the prior Suffern site's public claim.
   *  - jobsCompleted: leave null until you have a defensible figure; set a number
   *    (e.g. 5000) to surface a "5,000+ jobs completed" badge across location pages.
   */
  trust: {
    establishedYear: null as number | null,
    jobsCompleted: null as number | null,
    financingAvailable: true,
  },

  /**
   * Operational dispatch hubs (~50 mile service radius each).
   * Used for homepage/hero messaging—honest positioning without implying a storefront in every town.
   */
  dispatchHubs: [
    {
      id: 'brooklyn',
      label: 'Brooklyn, NY',
      technician: 'Luka',
      coverageSummary: 'NYC, Long Island (Nassau & western Suffolk), and nearby North Shore communities',
    },
    {
      id: 'suffern',
      label: 'Suffern, NY',
      technician: 'Ben',
      coverageSummary: 'Rockland, Westchester, Hudson Valley corridor, Fairfield County CT, and Northern NJ',
    },
    {
      id: 'jackson-nj',
      label: 'Jackson, NJ',
      technician: 'Yitzi',
      coverageSummary: 'Monmouth, Ocean, Middlesex, and the central NJ shore markets',
    },
  ] as const,

  /**
   * High-intent, higher-income markets we explicitly serve (research: Gold Coast LI, Westchester, Fairfield CT, Monmouth shore).
   * For copy and internal linking—not a claim of physical locations in each town.
   */
  premiumServiceMarkets: {
    longIsland: ['Great Neck', 'Manhasset', 'Roslyn', 'Syosset', 'Oyster Bay'],
    westchester: ['Scarsdale', 'Rye', 'White Plains', 'Bronxville', 'Chappaqua'],
    fairfieldCounty: ['Greenwich', 'Stamford', 'Darien', 'New Canaan', 'Westport'],
    newJersey: ['Rumson', 'Holmdel', 'Colts Neck', 'Spring Lake', 'Princeton'],
  },
};

/** Customer-facing CTAs use "complimentary"; meta/FAQ copy keeps "free" for SEO. */
export const MARKETING_COPY = {
  bookEstimate: 'Request a Complimentary Estimate',
  getEstimate: 'Get a Complimentary Estimate',
  requestQuote: 'Request a Complimentary Quote',
  getQuote: 'Get a Complimentary Quote',
  getMyQuote: 'Get My Complimentary Quote',
  callForQuote: 'Call for a Complimentary Quote',
} as const;

