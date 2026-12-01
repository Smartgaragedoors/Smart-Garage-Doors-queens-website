import LocationPageTemplate from '../../../components/feature/LocationPageTemplate';
import { SUFFERN_AREA_PHONE, SUFFERN_AREA_PHONE_TEL, SUFFERN_AREA_HERO, priceAnswer, hoursAnswer } from '../suffernArea';

// Monroe, NY (Orange County) — DRAFT (owner brief 2026-12-01, Part 2). See ../suffernArea.ts.
// Sources: Wikipedia "Monroe (village), New York" and "Monroe, New York" (village within
// the Town of Monroe, ZIP 10950; NY 17M main street; Round, Walton and Mombasha lakes);
// "New York State Route 17" exit list (Exit 129 Museum Village Rd, Exit 130 NY 208);
// villageofmonroe.org (Crane Park, Mill Ponds); hudsonrivervalley.org (Museum Village).
// US Census ACS 2020–2024: village 3647988 — 73.8% detached, 81.0% owner-occupied, median
// year built 1980; town — median year built 1981. 2020 Census village population 9,343.
// CRM: 1 completed job (repair), Nov 2026.
export default function LocationPage() {
  return (
    <LocationPageTemplate
      metaTitle="Garage Door Repair Monroe, NY | Smart Garage Doors"
      metaDescription="Garage door repair in Monroe, NY (Orange County): springs, openers and replacements around Route 17M and the lakes. Call (845) 262-2034."
      keywords="Monroe NY garage door repair, garage door Monroe NY, garage door opener Monroe 10950, Orange County NY garage door"
      slug="/monroe-ny/"
      cityName="Monroe"
      stateCode="NY"
      stateName="New York"
      geo={{ latitude: '41.3242', longitude: '-74.1869' }}
      phone={SUFFERN_AREA_PHONE}
      phoneTel={SUFFERN_AREA_PHONE_TEL}
      heroImage={SUFFERN_AREA_HERO}
      localIntroduction="Garage door repair in the Village and Town of Monroe, Orange County — springs, openers, cables and new doors, with one total price before any work starts."
      neighborhoods={[
        { name: 'Village Center (Route 17M)', description: 'NY 17M is the village\'s main street; homes around Crane Park and the Mill Ponds.' },
        { name: 'Route 17 Exits 129 & 130', description: 'Neighborhoods near Exit 129 (Museum Village Road) and Exit 130 (Route 208).' },
        { name: 'Round Lake & Walton Lake', description: 'Homes around the lakes in the Town of Monroe.' },
        { name: 'Mombasha Lake', description: 'The southeastern part of the town around Mombasha Lake.' },
        { name: 'Route 6 Corridor', description: 'Homes along US 6 through the town.' },
      ]}
      reviews={[]}
      faqs={[
        { question: 'Do you come out to Monroe in Orange County?', answer: 'Yes. Our Suffern-area team covers Monroe, and our job records show a completed repair at a Monroe (10950) address in November 2026. Call and a dispatcher will confirm availability for your address.' },
        { question: 'Our house was built around 1980. Is the opener due for replacement?', answer: "Half the homes in Monroe were built after about 1980 (US Census), so many original openers are 40+ years old. If yours still runs safely, a repair may be all it needs; if it's struggling or lacks safety features, we'll quote a replacement with the price in full." },
        { question: 'Do you install insulated doors for attached garages?', answer: 'Yes. If the garage is attached or has a room above it, an insulated door keeps that space warmer in winter and quieter. On a detached garage used for storage it usually isn\'t worth the extra cost, and we\'ll say so.' },
        { question: 'When can you come to Monroe?', answer: hoursAnswer() },
        { question: 'What does garage door repair cost in Monroe?', answer: priceAnswer('Monroe') },
      ]}
    />
  );
}
