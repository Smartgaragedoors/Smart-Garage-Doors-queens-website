import { LOCATIONS, isSuffernAreaPath } from '../../config/branchContacts';
import React from 'react';
import { BUSINESS_INFO } from '../../config/business-info';

interface LocalBusinessSchemaProps {
  locationName?: string;
  serviceArea?: string;
  customAddress?: {
    streetAddress?: string;
    addressLocality?: string;
    addressRegion?: string;
    postalCode?: string;
  };
  /** Page path (e.g. '/queens-ny/') — used for a unique @id and url per location page */
  slug?: string;
  /** Location-specific coordinates; falls back to the primary address */
  geo?: { latitude: number | string; longitude: number | string };
  /** Local line override (e.g. Suffern's 845 number) so schema matches what customers dial */
  telephone?: string;
}

const LocalBusinessSchema: React.FC<LocalBusinessSchemaProps> = ({
  locationName,
  serviceArea,
  customAddress,
  slug,
  telephone,
}) => {
  // The Queens Google Business Profile (141-24 70th Ave, Flushing) links to the
  // homepage, so the homepage (no slug), /queens-ny/ and /flushing-ny/ (the
  // profile's own locality) all describe ONE Queens entity: same @id, same url,
  // same hasMap / Maps sameAs. Suffern and Manhattan keep their own nodes.
  const isQueensEntityPage = !slug || slug === '/queens-ny/' || slug === '/flushing-ny/';
  const branch =
    isQueensEntityPage ? LOCATIONS.queens
    : slug === '/suffern-ny/' ? LOCATIONS.suffern
    : slug === '/manhattan-ny/' ? LOCATIONS.manhattan
    : undefined;
  const isQueensEntity = branch?.id === 'queens';
  const primaryAddress = branch?.address || BUSINESS_INFO.addresses[0]!;
  const pageUrl = slug
    ? `${BUSINESS_INFO.website}${slug.endsWith('/') ? slug : `${slug}/`}`
    : `${BUSINESS_INFO.website}/`;
  // Queens entity url = the page its Google profile links to (the homepage);
  // other branches use their own page.
  const entityUrl = isQueensEntity ? `${BUSINESS_INFO.website}/` : pageUrl;
  const address = branch?.address || customAddress || {
    streetAddress: primaryAddress.streetAddress,
    addressLocality: primaryAddress.addressLocality,
    addressRegion: primaryAddress.addressRegion,
    postalCode: primaryAddress.postalCode,
  };
  // The Queens node must read the same on every page that emits it, so it never
  // takes the page's (or the visitor's detected) city as an extra areaServed.
  const extraArea = isQueensEntity ? undefined : serviceArea;
  const entityId = `${BUSINESS_INFO.website}${branch?.path || "/queens-ny/"}#localbusiness`;
  const isSuffernEntity = branch?.id === 'suffern';

  // Suffern serves its own region only (owner 2026-12-01); Queens, Brooklyn,
  // Ocean County etc. belong to the Queens entity.
  const SUFFERN_AREA_SERVED = [
    "Rockland County, NY",
    "Orange County, NY",
    "Westchester County, NY",
    "Bergen County, NJ",
    "Passaic County, NJ",
  ].map((name) => ({ "@type": "AdministrativeArea", name }));

  const defaultAreaServed = extraArea
    ? [
        { "@type": "City", "name": extraArea },
        ...BUSINESS_INFO.serviceAreas.map(area => ({ "@type": area.type, "name": area.name })),
      ]
    : BUSINESS_INFO.serviceAreas.map(area => ({ "@type": area.type, "name": area.name }));

  // Appointment hours (owner facts 2026-12-01: Sun–Fri 8–5, closed Saturday;
  // phones answered 24/7). Only the Suffern entity carries them for now —
  // TODO(Dan): the Queens Google profile lists "Open 24 hours" incl. Saturday;
  // confirm which hours Queens should publish before adding them there.
  const suffernHours = [{
    "@type": "OpeningHoursSpecification",
    dayOfWeek: BUSINESS_INFO.hours.appointmentDays,
    opens: BUSINESS_INFO.hours.appointmentOpens,
    closes: BUSINESS_INFO.hours.appointmentCloses,
  }];

  const branchAddress = branch?.address as { latitude?: number; longitude?: number } | undefined;
  const geoNode = branchAddress?.latitude && branchAddress?.longitude
    ? { "@type": "GeoCoordinates", latitude: branchAddress.latitude, longitude: branchAddress.longitude }
    : undefined;

  const schema = {
    "@context": "https://schema.org",
    // HomeAndConstructionBusiness is the LocalBusiness subtype for home-repair
    // trades. @id unchanged so existing references keep resolving.
    "@type": "HomeAndConstructionBusiness",
    "@id": entityId,
    "parentOrganization": { "@id": `${BUSINESS_INFO.website}/#organization` },
    "name": BUSINESS_INFO.name,
    "legalName": BUSINESS_INFO.legalName,
    "image": "https://www.smartestgaragedoors.com/hero-van-1280.webp",
    "logo": BUSINESS_INFO.logo,
    "url": entityUrl,
    ...(geoNode ? { geo: geoNode } : {}),
    ...(isSuffernEntity ? { openingHoursSpecification: suffernHours } : {}),
    "telephone": branch?.phoneTel || telephone || BUSINESS_INFO.phoneFormatted,
    "priceRange": BUSINESS_INFO.priceRange,
    "paymentAccepted": BUSINESS_INFO.paymentAccepted.join(", "),
    "currenciesAccepted": BUSINESS_INFO.currenciesAccepted,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": address.streetAddress,
      "addressLocality": address.addressLocality,
      "addressRegion": address.addressRegion,
      "postalCode": address.postalCode,
      "addressCountry": "US",
    },
    "sameAs": [
      BUSINESS_INFO.socialMedia.facebook,
      BUSINESS_INFO.socialMedia.instagram,
      ...(branch?.mapsUrl ? [branch.mapsUrl] : []),
    ],
    "areaServed": isSuffernEntity ? SUFFERN_AREA_SERVED : defaultAreaServed,
    "hasMap": branch?.mapsUrl,
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Garage Door Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Garage Door Repair",
            "description": "Professional garage door repair services including spring replacement, cable repair, and track alignment"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Garage Door Installation",
            "description": "Complete garage door installation services with professional setup and warranty"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Emergency Garage Door Service",
            "description": "Emergency garage door repair line for urgent situations"
          }
        }
      ]
    }
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    name: `Garage door service in ${locationName}`,
    url: pageUrl,
    serviceType: "Garage door repair and installation",
    areaServed: { "@type": "Place", name: serviceArea || locationName },
    // /flushing-ny/ is the Queens profile's own locality: its Service is provided
    // by the Queens entity (emitted alongside). Suffern-area town pages (Monsey,
    // Mahwah, …) reference the Suffern entity by @id — no new addresses. Other
    // town pages stay Service-only under the Organization.
    provider: {
      "@id": branch
        ? entityId
        : slug && isSuffernAreaPath(slug)
          ? `${BUSINESS_INFO.website}${LOCATIONS.suffern.path}#localbusiness`
          : `${BUSINESS_INFO.website}/#organization`,
    },
  };
  const emitService = Boolean(slug) && (!branch || slug === '/flushing-ny/');
  const emitBusiness = Boolean(branch);

  // One object per script tag (not an array / @graph) — tooling and
  // scripts/test-seo-audit.mjs read each node by its top-level @type.
  return (
    <>
      {emitBusiness && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      )}
      {emitService && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
        />
      )}
    </>
  );
};

export default LocalBusinessSchema;

