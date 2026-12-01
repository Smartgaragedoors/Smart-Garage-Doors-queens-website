import LocationPageTemplate from '../../../components/feature/LocationPageTemplate';
import { SUFFERN_AREA_PHONE, SUFFERN_AREA_PHONE_TEL, SUFFERN_AREA_HERO, priceAnswer, hoursAnswer } from '../suffernArea';

// Nanuet, NY — DRAFT (owner brief 2026-12-01, Part 2). See ../suffernArea.ts.
// Sources: Wikipedia "Nanuet, New York" (hamlet/CDP in Clarkstown, ZIP 10954; The Shops at
// Nanuet, Rockland Plaza, Nanuet station on the Pascack Valley Line; 1950s Thruway/Tappan
// Zee/PIP opening drove development); "NY 59", "NY 304" (interchange with 59 in Nanuet);
// Thruway exit list (Exit 14); PIP exit list (Exit 7 Town Line Rd, Exit 8 NY 59).
// US Census ACS 2020–2024 for CDP 3649407: 46.7% detached, 12.8% attached, 64.8%
// owner-occupied, median year built 1975. 2020 Census population 18,886.
// CRM: 3 completed jobs (repair, opener installation), Apr–Aug 2026.
export default function LocationPage() {
  return (
    <LocationPageTemplate
      metaTitle="Garage Door Repair Nanuet, NY | Smart Garage Doors"
      metaDescription="Garage door repair in Nanuet, NY: homes, townhouses and Route 59 businesses. Springs, openers, cables. Call (845) 262-2034."
      keywords="Nanuet garage door repair, garage door Nanuet NY, garage door opener Nanuet, garage door spring Nanuet 10954"
      slug="/nanuet-ny/"
      cityName="Nanuet"
      stateCode="NY"
      stateName="New York"
      geo={{ latitude: '41.0953', longitude: '-74.0156' }}
      phone={SUFFERN_AREA_PHONE}
      phoneTel={SUFFERN_AREA_PHONE_TEL}
      heroImage={SUFFERN_AREA_HERO}
      localIntroduction="Garage door repair in Nanuet for single homes, townhouses and the businesses along Route 59 — springs, openers and cables, priced in full before work starts."
      neighborhoods={[
        { name: 'Route 59 Commercial Strip', description: 'The busy Route 59 corridor around The Shops at Nanuet and Rockland Plaza, including overhead doors on commercial buildings.' },
        { name: 'Route 304 & Route 59 Interchange', description: 'Homes near the NY 304 interchange with Route 59, in the middle of the hamlet.' },
        { name: 'Near Nanuet Station', description: "Streets around Nanuet station on NJ Transit's Pascack Valley Line." },
        { name: 'Town Line Road (Parkway Exit 7)', description: 'Neighborhoods off Town Line Road at Palisades Parkway Exit 7, on the West Nyack side.' },
        { name: 'Townhouse Communities', description: 'About one Nanuet home in eight is a single-family attached home (US Census). For a shared driveway or HOA door rules, tell us who approves the work.' },
      ]}
      reviews={[]}
      faqs={[
        { question: 'Do you actually work in Nanuet?', answer: 'Yes. Our job records show 3 completed garage door jobs at Nanuet (10954) addresses between April and August 2026, including an opener installation.' },
        { question: 'Do you repair commercial overhead doors on Route 59?', answer: 'Yes. We repair and replace commercial sectional and rolling doors and set up scheduled maintenance for owners and managers. Call and tell us the door type and size.' },
        { question: 'My townhouse has HOA rules about the garage door. Can you match them?', answer: 'Usually, yes. Send us the HOA\'s door requirements (style, color, windows) and a photo of your door. We\'ll quote a door that meets them before ordering anything.' },
        { question: 'When can you come to Nanuet?', answer: hoursAnswer() },
        { question: 'What does garage door repair cost in Nanuet?', answer: priceAnswer('Nanuet') },
      ]}
    />
  );
}
