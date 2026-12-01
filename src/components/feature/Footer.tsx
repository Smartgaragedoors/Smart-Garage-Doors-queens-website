import { getLocationContact, getBookingHref } from '../../config/branchContacts';
import { memo, useMemo } from 'react';
import OrganizationSchema from '../seo/OrganizationSchema';
import { useLocation } from 'react-router-dom';
import { BUSINESS_INFO } from '../../config/business-info';
import { trackBookNowClick } from '../../utils/analytics';

function Footer() {
  const routerLocation = useLocation();
  const contact = getLocationContact(routerLocation.pathname, routerLocation.search);
  const bookingHref = getBookingHref(routerLocation.pathname, routerLocation.search);

  const serviceAreas = useMemo(() => [
    { name: 'Queens', href: '/queens-ny/' },
    { name: 'Brooklyn', href: '/brooklyn-ny/' },
    { name: 'The Bronx', href: '/bronx-ny/' },
    { name: 'Manhattan', href: '/manhattan-ny/' },
    { name: 'Staten Island', href: '/staten-island-ny/' },
    { name: 'Long Island', href: '/long-island-ny/' },
    { name: 'Westchester County', href: '/westchester-county-ny/' },
    { name: 'Suffern, NY', href: '/suffern-ny/' },
    { name: 'Bergen County', href: '/bergen-county-nj/' },
    { name: 'Jackson, NJ', href: '/jackson-nj/' },
    { name: 'Stamford, CT', href: '/stamford-ct/' }
  ], []);

  // Suffern-branch towns (owner brief 2026-12-01, Part 2).
  const suffernTowns = useMemo(() => [
    { name: 'Monsey', href: '/monsey-ny/' },
    { name: 'Spring Valley', href: '/spring-valley-ny/' },
    { name: 'New City', href: '/new-city-ny/' },
    { name: 'Nanuet', href: '/nanuet-ny/' },
    { name: 'Pearl River', href: '/pearl-river-ny/' },
    { name: 'Chestnut Ridge', href: '/chestnut-ridge-ny/' },
    { name: 'Pomona', href: '/pomona-ny/' },
    { name: 'Nyack', href: '/nyack-ny/' },
    { name: 'Monroe', href: '/monroe-ny/' },
    { name: 'Mahwah, NJ', href: '/mahwah-nj/' },
    { name: 'Ramsey, NJ', href: '/ramsey-nj/' },
  ], []);

  const currentPath = routerLocation.pathname;
  const currentAddress = useMemo(() => {
    // Any branch that publishes an address (Suffern, Manhattan, ...) shows its own.
    if (contact.id !== 'queens' && contact.address) {
      const address = contact.address;
      return `${address.streetAddress}, ${address.addressLocality}, ${address.addressRegion} ${address.postalCode}`;
    }
    // A branch line with no published address (Pearl River's 551 line) must not
    // pair with the Queens street address — that is a NAP mismatch (audit 2026-12-01).
    if (contact.id !== 'queens') return null;
    if (currentPath.includes('brooklyn')) return '71st 12th Ave, Dyker Heights, Brooklyn, NY';
    return '141-24 70th Ave, Flushing, NY 11367';
  }, [currentPath, contact]);

  return (
    <footer className="bg-gradient-to-r from-blue-900 to-blue-800 text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <img
              src="/smart-garage-doors-logo.webp"
              alt="Smart Garage Doors"
              className="h-16 w-auto mb-4"
              width="499"
              height="160"
              loading="lazy"
              decoding="async"
              fetchPriority="low"
            />
            <p className="text-gray-200 mb-4">
              Tri-State garage door repair and replacement with local-feeling dispatch, real reviews, and an emergency line for urgent issues.
            </p>
            <div className="flex space-x-4">
              <a href={BUSINESS_INFO.socialMedia.facebook} target="_blank" rel="noopener noreferrer" aria-label="Visit our Facebook page" className="text-gray-200 hover:text-orange-400 transition-colors">
                <i className="ri-facebook-fill text-xl" aria-hidden="true"></i>
              </a>
              <a href="https://www.instagram.com/smartgaragedoorss/" target="_blank" rel="noopener noreferrer" aria-label="Visit our Instagram page" className="text-gray-200 hover:text-orange-400 transition-colors">
                <i className="ri-instagram-fill text-xl" aria-hidden="true"></i>
              </a>
              {contact.mapsUrl && <a href={contact.mapsUrl} target="_blank" rel="noopener noreferrer" aria-label={`View our ${contact.city} location on Google Maps`} className="text-gray-200 hover:text-orange-400 transition-colors">
                <i className="ri-map-pin-fill text-xl" aria-hidden="true"></i>
              </a>}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Services</h3>
            <ul className="space-y-2">
              <li><a href="/emergency-garage-door-repair/" className="text-gray-200 hover:text-orange-400 transition-colors">Emergency Garage Door Repair</a></li>
              <li><a href="/garage-door-repair/" className="text-gray-200 hover:text-orange-400 transition-colors">Garage Door Repair</a></li>
              <li><a href="/spring-replacement/" className="text-gray-200 hover:text-orange-400 transition-colors">Spring Replacement</a></li>
              <li><a href="/opener-repair-installation/" className="text-gray-200 hover:text-orange-400 transition-colors">Opener Repair</a></li>
              <li><a href="/garage-door-installation/" className="text-gray-200 hover:text-orange-400 transition-colors">Installation Services</a></li>
              <li><a href="/liftmaster-opener-installation/" className="text-gray-200 hover:text-orange-400 transition-colors">LiftMaster Installation</a></li>
              <li><a href="/pedestrian-garage-doors/" className="text-gray-200 hover:text-orange-400 transition-colors">Pedestrian Garage Doors</a></li>
              <li><a href="/commercial-garage-door-repair/" className="text-gray-200 hover:text-orange-400 transition-colors">Commercial Door Repair</a></li>
              <li><a href="/commercial-pennsylvania-dock-doors/" className="text-gray-200 hover:text-orange-400 transition-colors">Pennsylvania Commercial Division</a></li>
              <li><a href="/overhead-door-repair/" className="text-gray-200 hover:text-orange-400 transition-colors">Overhead Door Repair</a></li>
              <li><a href="/reparacion-de-puertas-de-garaje/" lang="es" className="text-gray-200 hover:text-orange-400 transition-colors">Reparación de Puertas de Garaje</a></li>
              <li><a href="/property-managers/" className="text-gray-200 hover:text-orange-400 transition-colors">For Property Managers</a></li>
              <li><a href="/photo-estimate/" className="text-gray-200 hover:text-orange-400 transition-colors">Free Photo Estimate</a></li>
              <li><a href="/second-opinion/" className="text-gray-200 hover:text-orange-400 transition-colors">Get a Second Opinion</a></li>
              <li><a href="/vs-precision-garage-door/" className="text-gray-200 hover:text-orange-400 transition-colors">vs. Precision Garage Door</a></li>
              <li><a href="/vs-overhead-door/" className="text-gray-200 hover:text-orange-400 transition-colors">vs. Overhead Door</a></li>
              <li><a href="/blog/" className="text-gray-200 hover:text-orange-400 transition-colors">Blog</a></li>
              <li><a href="/reviews/" className="text-gray-200 hover:text-orange-400 transition-colors">Customer Reviews</a></li>
              <li><a href="/careers/" className="text-gray-200 hover:text-orange-400 transition-colors">Careers — We&apos;re Hiring</a></li>
              <li><a href={bookingHref} onClick={() => trackBookNowClick('footer')} className="text-gray-200 hover:text-orange-400 transition-colors">Request Service</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Local Pages</h3>
            <ul className="space-y-2">
              <li>
                <a href="/service-areas/" className="text-orange-400 hover:text-orange-300 font-semibold transition-colors">
                  View All Areas →
                </a>
              </li>
              {serviceAreas.map((area, index) => (
                <li key={index}>
                  <a href={area.href} className="text-gray-200 hover:text-orange-400 transition-colors">
                    {area.name}
                  </a>
                </li>
              ))}
            </ul>
            <h3 className="text-lg font-semibold mb-4 mt-6">Rockland &amp; North Jersey</h3>
            <p className="text-sm leading-relaxed">
              {suffernTowns.map((town, i) => (
                <span key={town.href}>
                  {i > 0 && <span className="text-gray-400" aria-hidden="true"> · </span>}
                  <a href={town.href} className="text-gray-200 hover:text-orange-400 transition-colors">{town.name}</a>
                </span>
              ))}
            </p>
            <h3 className="text-lg font-semibold mb-4 mt-6">Guides</h3>
            <ul className="space-y-2">
              <li><a href="/garage-door-replacement-cost-nassau-county/" className="text-gray-200 hover:text-orange-400 transition-colors">Nassau County Cost Guide</a></li>
              <li><a href="/garage-door-installation-cost-westchester/" className="text-gray-200 hover:text-orange-400 transition-colors">Westchester Cost Guide</a></li>
              <li><a href="/insulated-garage-door-cost-long-island/" className="text-gray-200 hover:text-orange-400 transition-colors">Insulated Door Cost Guide</a></li>
              <li><a href="/garage-door-insulation/" className="text-gray-200 hover:text-orange-400 transition-colors">Garage Door Insulation Guide</a></li>
              <li><a href="/garage-door-styles/" className="text-gray-200 hover:text-orange-400 transition-colors">Garage Door Styles Guide</a></li>
              <li><a href="/garage-door-panel-replacement/" className="text-gray-200 hover:text-orange-400 transition-colors">Panel Replacement Guide</a></li>
              <li><a href="/best-garage-door-company-queens/" className="text-gray-200 hover:text-orange-400 transition-colors">Choosing a Company in Queens</a></li>
              <li><a href="/best-garage-door-company-tri-state/" className="text-gray-200 hover:text-orange-400 transition-colors">Best Company in the Tri-State Area</a></li>
              <li><a href="/local-vs-national-garage-door-company/" className="text-gray-200 hover:text-orange-400 transition-colors">Local vs. National Companies</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <i className="ri-customer-service-2-fill text-orange-500" aria-hidden="true"></i>
                <a href="/contact/" className="text-gray-200 hover:text-orange-400 transition-colors">
                  Contact &amp; Schedule Service
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <i className="ri-phone-fill text-orange-500" aria-hidden="true"></i>
                <a href={`tel:${contact.phoneTel}`} className="text-gray-200 hover:text-orange-400 transition-colors">
                  {contact.phone}
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <i className="ri-mail-fill text-orange-500" aria-hidden="true"></i>
                <a href="mailto:info@smartestgaragedoors.com" className="text-gray-200 hover:text-orange-400 transition-colors">
                  info@smartestgaragedoors.com
                </a>
              </div>
              {currentAddress && (
                <div className="flex items-start space-x-2">
                  <i className="ri-map-pin-fill text-orange-500 mt-1" aria-hidden="true"></i>
                  <span className="text-gray-200">{currentAddress}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-blue-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-3">
          <div className="text-gray-200 text-sm">
            © {new Date().getFullYear()} Smart Garage Doors. All rights reserved.
          </div>
          <a href="/privacy-policy/" className="inline-flex min-h-11 items-center text-sm text-gray-200 underline underline-offset-4 hover:text-orange-400">
            Privacy Policy
          </a>
          <div className="text-gray-300 text-xs text-center md:text-right">
            {BUSINESS_INFO.licenses.map((l, i) => (
              <span key={l.region}>
                {i > 0 && ' · '}
                <a
                  href={l.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 decoration-gray-500 hover:text-white"
                  title={`Verify on the ${l.region} license lookup`}
                >
                  {l.label}
                </a>
              </span>
            ))}
            {' · Fully Insured'}
          </div>
        </div>
      </div>
      <OrganizationSchema />
    </footer>
  );
}

export default memo(Footer);
