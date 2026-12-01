import { getLocationContact } from '../../config/branchContacts';
import { BUSINESS_INFO } from '../../config/business-info';
/**
 * Slim, site-wide top bar rendered ABOVE the sticky <header> (in normal document
 * flow, so it is NOT sticky — it scrolls away and the nav then sticks to top-0).
 * Kept above the header rather than inside it so it can never overlap the bottom
 * mobile sticky CTA bar.
 *
 * This is the single top strip for the whole site (it replaced the old separate
 * desktop "blue top bar"):
 *   - ALL viewports: a trust message ("a real person answers your call") + a one-tap
 *     phone CTA. The estimate offer is NOT repeated here — it lives in the hero, so the
 *     bar stays a distinct, non-duplicated signal (design handoff §3).
 *   - Desktop (md+): also the visitor's LOCAL serving area, email, and socials —
 *     so there is one clean bar instead of two stacked strips.
 *
 * The serving-area text is localized to the visitor (IP-detected city) or the
 * location page they're on — local feel without ever naming hubs or drive times
 * (see utils/serviceArea.ts). Phone tracking reuses the existing global tel: click
 * tracker via `data-track-source` (initGlobalClickTracking in utils/analytics.ts) —
 * no extra onClick, so there is zero risk of double-counting.
 */

import { useLocation as useLocationContext } from '../../contexts/LocationContext';
import { useLocation as useRouterLocation } from 'react-router-dom';
import { localServiceAreaLabel } from '../../utils/serviceArea';


const SOCIALS = [
  { href: BUSINESS_INFO.socialMedia.facebook, icon: 'ri-facebook-fill', label: 'Facebook' },
  { href: 'https://www.instagram.com/smartgaragedoorss/', icon: 'ri-instagram-fill', label: 'Instagram' },
];

export default function AnnouncementBar() {
  const { location } = useLocationContext();
  const { pathname, search } = useRouterLocation();
  const contact = getLocationContact(pathname, search);
  const PHONE_DISPLAY = contact.phone;
  const PHONE_HREF = `tel:${contact.phoneTel}`;
  const areaLabel = localServiceAreaLabel(location, pathname);

  return (
    <div className="bg-[#161D29] text-white" role="region" aria-label="Promotion and contact">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 py-1 sm:py-1.5 flex flex-nowrap items-center justify-between gap-x-2 sm:gap-x-3">
        {/* Left (desktop only): visitor's local serving area + email */}
        <div className="hidden md:flex items-center gap-x-4 text-xs text-gray-300 min-w-0">
          <span className="flex items-center gap-1.5 min-w-0">
            <i className="ri-map-pin-line text-[#E8915A]" aria-hidden="true" />
            <span className="truncate">{areaLabel}</span>
          </span>
          <a
            href="mailto:info@smartestgaragedoors.com"
            className="flex items-center gap-1.5 hover:text-white transition-colors whitespace-nowrap"
          >
            <i className="ri-mail-line" aria-hidden="true" />
            <span>info@smartestgaragedoors.com</span>
          </a>
        </div>

        {/* Center: trust message (the estimate offer lives in the hero — not duplicated here, per design handoff §3) */}
        <p className="flex-1 min-w-0 text-left md:text-center text-[11px] sm:text-sm font-medium leading-snug flex items-center justify-start md:justify-center gap-1.5">
          <span
            className="inline-block w-[7px] h-[7px] rounded-full bg-[#3FAE72] animate-pulse shrink-0"
            style={{ boxShadow: '0 0 0 3px rgba(63,174,114,0.25)' }}
            aria-hidden="true"
          />
          <span>
            A real person answers <span className="font-semibold">your call</span>
            <span className="hidden sm:inline"> — no call center, no phone tree</span>
            <span className="hidden sm:inline text-gray-400"> · NY · NJ · CT</span>
          </span>
        </p>

        {/* Right: phone CTA (+ socials on desktop) */}
        <div className="flex items-center gap-x-3 shrink-0">
          <a
            href={PHONE_HREF}
            data-track-source="announcement_bar"
            aria-label={`Call Smart Garage Doors now at ${PHONE_DISPLAY}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-orange-500 hover:bg-orange-600 active:bg-orange-700 px-2.5 sm:px-3 py-2.5 sm:py-1 min-h-[44px] sm:min-h-0 text-[11px] sm:text-sm font-semibold text-white transition-colors whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-1 focus:ring-offset-[#161D29]"
          >
            <i className="ri-phone-fill" aria-hidden="true" />
            <span className="hidden sm:inline">Call </span>{PHONE_DISPLAY}
          </a>
          <div className="hidden md:flex items-center gap-x-2 text-gray-300">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit our ${s.label} page`}
                className="hover:text-white transition-colors"
              >
                <i className={s.icon} aria-hidden="true" />
              </a>
            ))}
            {/* Maps link follows the branch whose number is shown; hidden when that branch has no profile link. */}
            {contact.mapsUrl && (
              <a
                href={contact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit our ${contact.city} Google Maps page`}
                className="hover:text-white transition-colors"
              >
                <i className="ri-map-pin-fill" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
