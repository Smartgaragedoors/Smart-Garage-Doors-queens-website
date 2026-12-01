// Maps each location page to the technician who actually covers it, for the
// "Meet your technician" section. Owner rule: location pages never name a hub
// city — only the technician's own branch page (homeSlug) says where he is based. Personal, named technicians are
// the strongest trust signal for in-home services — no competitor does this.
// photo is optional: Ben has a real on-the-job photo; add headshots for Luka
// and Yitzi when available and they'll replace the initials avatar.

export interface TechProfile {
  name: string;
  initials: string;
  hub: string;            // where they're based — internal; shown only on the tech's own branch page
  homeSlug?: string;      // the technician's own branch page (e.g. 'suffern-ny')
  homeBlurb?: string;     // copy for that branch page only — may name the base
  photo?: string;         // path or URL; omit to show initials avatar
  photoAlt?: string;
  blurb: string;          // honest, coverage-based copy
}

const LUKA: TechProfile = {
  name: 'Luka',
  initials: 'L',
  hub: 'Brooklyn, NY',
  blurb: 'Luka covers NYC, Long Island, and the nearby North Shore. His truck carries the most common springs, openers, and parts so most jobs finish in one visit.',
};

const BEN: TechProfile = {
  name: 'Ben',
  initials: 'B',
  hub: 'Suffern, NY',
  photo: '/images/garage-door-repair-technician-ben-smart-garage-doors.webp',
  photoAlt: 'Ben, Smart Garage Doors technician, working on a garage door installation',
  homeSlug: 'suffern-ny',
  homeBlurb: 'Based in Suffern, Ben covers Rockland, Westchester, the Hudson Valley, Fairfield County CT, and Northern NJ. He knows these roads — and gives honest arrival windows.',
  blurb: 'Ben covers Rockland, Westchester, the Hudson Valley, Fairfield County CT, and Northern NJ. He knows these roads — and gives honest arrival windows.',
};

const YITZI: TechProfile = {
  name: 'Yitzi',
  initials: 'Y',
  hub: 'Jackson, NJ',
  blurb: 'Yitzi covers Monmouth, Ocean, Middlesex, and the central NJ shore. Fully stocked truck and total-price quotes before work starts.',
};

// Amad — owner fact (2026-12-01): Ben and Amad are the Suffern technicians; the
// Suffern job log credits Amad with recent repairs. Blurb stays to what the job
// records show. TODO(Dan): a photo of Amad, and anything you'd like said about him.
const AMAD: TechProfile = {
  name: 'Amad',
  initials: 'A',
  hub: 'Suffern, NY',
  blurb: 'Amad handles repairs, springs and opener work across the Suffern area alongside Ben.',
};

/**
 * Branch pages with more than one technician show "Meet the {city} team".
 * Suffern-area town pages (see SUFFERN_AREA_SLUGS) share the Suffern team.
 */
const TEAM_BY_LOCATION: Record<string, TechProfile[]> = {
  'suffern-ny': [BEN, AMAD],
  'monsey-ny': [BEN, AMAD],
  'spring-valley-ny': [BEN, AMAD],
  'new-city-ny': [BEN, AMAD],
  'nanuet-ny': [BEN, AMAD],
  'chestnut-ridge-ny': [BEN, AMAD],
  'pomona-ny': [BEN, AMAD],
  'nyack-ny': [BEN, AMAD],
  'monroe-ny': [BEN, AMAD],
  'mahwah-nj': [BEN, AMAD],
  'ramsey-nj': [BEN, AMAD],
};

const TECH_BY_LOCATION: Record<string, TechProfile> = {
  // Luka — NYC + Long Island
  'brooklyn-ny': LUKA,
  'queens-ny': LUKA,
  'bronx-ny': LUKA,
  'staten-island-ny': LUKA,
  'long-island-ny': LUKA,
  'nassau-county-ny': LUKA,
  'suffolk-county-ny': LUKA,
  'hauppauge-ny': LUKA,
  'smithtown-ny': LUKA,
  // Ben — Hudson Valley, Westchester, CT, North NJ
  'suffern-ny': BEN,
  'westchester-county-ny': BEN,
  'white-plains-ny': BEN,
  'new-rochelle-ny': BEN,
  'scarsdale-ny': BEN,
  'stamford-ct': BEN,
  'greenwich-ct': BEN,
  'darien-ct': BEN,
  'new-canaan-ct': BEN,
  'westport-ct': BEN,
  'norwalk-ct': BEN,
  'fairfield-ct': BEN,
  'newtown-ct': BEN,
  'bergen-county-nj': BEN,
  'paramus-nj': BEN,
  'teaneck-nj': BEN,
  // Yitzi — Central NJ
  'jackson-nj': YITZI,
  'edison-nj': YITZI,
  'elizabeth-nj': YITZI,
};

export interface LocationTech extends TechProfile {
  /** True only on the technician's own branch page — the one place the base city may show. */
  isHomePage: boolean;
}

function withPageContext(tech: TechProfile, key: string): LocationTech {
  const isHomePage = tech.homeSlug === key;
  return { ...tech, isHomePage, blurb: isHomePage && tech.homeBlurb ? tech.homeBlurb : tech.blurb };
}

export function getTechForLocation(locationSlug: string): LocationTech | null {
  const key = locationSlug.replace(/^\/+|\/+$/g, '');
  const tech = TECH_BY_LOCATION[key];
  if (!tech) return null;
  return withPageContext(tech, key);
}

/** Everyone who covers this page: a team where one is set, else the single tech. */
export function getTeamForLocation(locationSlug: string): LocationTech[] {
  const key = locationSlug.replace(/^\/+|\/+$/g, '');
  const team = TEAM_BY_LOCATION[key];
  if (team) return team.map((t) => withPageContext(t, key));
  const single = getTechForLocation(locationSlug);
  return single ? [single] : [];
}
