import { BUSINESS_INFO } from '../../config/business-info';
import { LOCATIONS } from '../../config/branchContacts';
import { trackPhoneClick, trackEvent } from '../../utils/analytics';

/**
 * Homepage "our locations" block — the on-page match for the two Google Business
 * Profiles: Queens (links to the homepage) and Suffern (links to /suffern-ny/).
 * Name, address and phone come only from config so they stay identical to the
 * profiles. No opening hours here: they are not owner-verified.
 * Visual diet: flat bordered cards, text links only — the hero keeps the one
 * solid orange call button.
 */
const BRANCHES = [
  { branch: LOCATIONS.queens, title: 'Queens', pageLabel: 'Garage door repair in Queens', source: 'homepage_branch_queens' },
  { branch: LOCATIONS.suffern, title: 'Suffern', pageLabel: 'Garage door repair in Suffern', source: 'homepage_branch_suffern' },
] as const;

export default function BranchLocations() {
  return (
    <section className="bg-white py-8 md:py-12 border-t border-gray-100" aria-labelledby="branch-locations-heading">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="branch-locations-heading" className="text-2xl md:text-3xl font-bold text-blue-900 text-center mb-5 md:mb-8">
          Our Queens and Suffern Locations
        </h2>
        <div className="grid md:grid-cols-2 gap-4">
          {BRANCHES.map(({ branch, title, pageLabel, source }) => {
            const address = branch.address;
            return (
              <div key={branch.id} className="rounded-xl border border-gray-200 shadow-sm bg-white p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {BUSINESS_INFO.name} — {title}
                </h3>
                {address && (
                  <address className="not-italic text-gray-700 flex items-start gap-2 mb-1">
                    <i className="ri-map-pin-2-fill text-orange-500 mt-0.5" aria-hidden="true" />
                    <span>
                      {address.streetAddress}, {address.addressLocality}, {address.addressRegion} {address.postalCode}
                    </span>
                  </address>
                )}
                <a
                  href={`tel:${branch.phoneTel}`}
                  onClick={() => trackPhoneClick(branch.phone, source)}
                  data-track-source={source}
                  className="inline-flex items-center gap-2 min-h-11 font-bold text-blue-900 hover:text-orange-600 transition-colors"
                >
                  <i className="ri-phone-fill text-orange-500" aria-hidden="true" />
                  {branch.phone}
                </a>
                <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm font-medium">
                  {branch.mapsUrl && (
                    <a
                      href={branch.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent('cta_click', { category: 'Homepage', action: 'google_profile_click', label: source })}
                      className="inline-flex items-center gap-1.5 min-h-11 text-blue-700 underline underline-offset-4 hover:text-orange-600"
                    >
                      <i className="ri-google-fill" aria-hidden="true" />
                      View on Google Maps
                    </a>
                  )}
                  <a
                    href={branch.path}
                    className="inline-flex items-center gap-1.5 min-h-11 text-blue-700 underline underline-offset-4 hover:text-orange-600"
                  >
                    {pageLabel}
                    <i className="ri-arrow-right-line" aria-hidden="true" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
