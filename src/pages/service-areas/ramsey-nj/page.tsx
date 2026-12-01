import LocationPageTemplate from '../../../components/feature/LocationPageTemplate';
import { SUFFERN_AREA_PHONE, SUFFERN_AREA_PHONE_TEL, SUFFERN_AREA_HERO, priceAnswer, hoursAnswer, njPermitAnswer } from '../suffernArea';

// Ramsey, NJ — DRAFT (owner brief 2026-12-01, Part 2). See ../suffernArea.ts.
// Sources: Wikipedia "Ramsey, New Jersey" (borough in Bergen County, incorporated 1908,
// ZIP 07446; NJ Route 17 and CR 507; Ramsey Main Street station (1868) — "the oldest
// operating passenger station in New Jersey"; Ramsey Route 17 station; Finch Park;
// Ramsey Golf & Country Club). US Census ACS 2020–2024 for borough 3400361680: 65.0%
// detached, 10.2% attached, 79.2% owner-occupied, median year built 1968, 65.6% built
// before 1980. 2020 Census population 14,798. Permit: N.J.A.C. 5:23-2.7(c)1.v.
// CRM: 4 completed jobs (incl. a door installation and an opener installation), Feb–Aug 2026.
export default function LocationPage() {
  return (
    <LocationPageTemplate
      metaTitle="Garage Door Repair Ramsey, NJ | Smart Garage Doors"
      metaDescription="Garage door repair and new doors in Ramsey, NJ: springs, openers, 1960s-era garages. NJ HIC #13VH14195600. Call (845) 262-2034."
      keywords="Ramsey garage door repair, garage door Ramsey NJ, garage door installation Ramsey, garage door opener Ramsey 07446, Bergen County garage door"
      slug="/ramsey-nj/"
      cityName="Ramsey"
      stateCode="NJ"
      stateName="New Jersey"
      geo={{ latitude: '41.0613', longitude: '-74.1470' }}
      phone={SUFFERN_AREA_PHONE}
      phoneTel={SUFFERN_AREA_PHONE_TEL}
      heroImage={SUFFERN_AREA_HERO}
      localIntroduction="Garage door repair and new doors in Ramsey — mostly single-family homes, two-thirds of them built before 1980. Springs, openers and replacements, priced in full before work starts."
      neighborhoods={[
        { name: 'Downtown & Main Street Station', description: 'The streets around Ramsey Main Street station, built in 1868 and still in service.' },
        { name: 'Route 17 Corridor', description: 'Homes and businesses along NJ Route 17, near the Ramsey Route 17 park-and-ride station.' },
        { name: 'Finch Park Area', description: 'Residential streets around Finch Park.' },
        { name: 'Golf Club Side', description: 'Neighborhoods near the Ramsey Golf & Country Club.' },
        { name: 'Mahwah & Allendale Borders', description: 'Ramsey sits between Mahwah and Allendale. We cover the borough edge to edge.' },
      ]}
      reviews={[]}
      faqs={[
        { question: 'Do you actually work in Ramsey?', answer: 'Yes. Our job records show 4 completed garage door jobs at Ramsey (07446) addresses between February and August 2026, including a new door installation and an opener installation. We hold New Jersey HIC registration #13VH14195600.' },
        { question: 'Do I need a permit to replace a garage door in Ramsey?', answer: njPermitAnswer('Ramsey') },
        { question: 'Our Ramsey house is from the 1960s. Repair or replace the door?', answer: "Two-thirds of Ramsey's homes were built before 1980 (US Census). If the door is original, check for rust at the bottom section, cracked panels and a door that feels heavy when lifted by hand. Many older doors are still worth repairing; if yours isn't, we'll price a replacement in full." },
        { question: 'How long does a new garage door installation take?', answer: 'Most single-door replacements are done in one visit once the door arrives. We confirm the size, style and total price first, then schedule the install.' },
        { question: 'When can you come to Ramsey?', answer: hoursAnswer() },
        { question: 'What does garage door repair cost in Ramsey?', answer: priceAnswer('Ramsey') },
      ]}
    />
  );
}
