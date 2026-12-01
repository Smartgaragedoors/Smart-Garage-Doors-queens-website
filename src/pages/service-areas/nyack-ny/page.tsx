import LocationPageTemplate from '../../../components/feature/LocationPageTemplate';
import { SUFFERN_AREA_PHONE, SUFFERN_AREA_PHONE_TEL, SUFFERN_AREA_HERO, priceAnswer, hoursAnswer } from '../suffernArea';

// Nyack, NY — DRAFT (owner brief 2026-12-01, Part 2). See ../suffernArea.ts.
// Sources: Wikipedia "Nyack, New York" (village mostly in Orangetown, small part in
// Clarkstown, ZIP 10960; US 9W, NY 59 becomes Main Street; Thruway Exits 10–11; Edward
// Hopper House Art Center, Memorial Park on the river); "Upper Nyack" (village in
// Clarkstown, median year built 1957); "South Nyack" (dissolved 2022, now a hamlet in
// Orangetown); "Central Nyack"; "West Nyack" (ZIP 10994, Palisades Center).
// US Census ACS 2020–2024 for village 3654100: 22.9% detached, 32.6% owner-occupied,
// median year built 1964, 27.2% built before 1940. 2020 Census population 7,265.
// Village of Nyack Building Department FAQ: contact the department before any work.
// CRM: 8 completed jobs at Nyack/West Nyack addresses, Jul–Oct 2026.
export default function LocationPage() {
  return (
    <LocationPageTemplate
      metaTitle="Garage Door Repair Nyack, NY | Smart Garage Doors"
      metaDescription="Garage door repair in Nyack, Upper Nyack and West Nyack: old carriage-house garages to modern openers. Call (845) 262-2034."
      keywords="Nyack garage door repair, garage door Nyack NY, West Nyack garage door, Upper Nyack garage door, garage door opener Nyack 10960"
      slug="/nyack-ny/"
      cityName="Nyack"
      stateCode="NY"
      stateName="New York"
      geo={{ latitude: '41.0925', longitude: '-73.9225' }}
      phone={SUFFERN_AREA_PHONE}
      phoneTel={SUFFERN_AREA_PHONE_TEL}
      heroImage={SUFFERN_AREA_HERO}
      localIntroduction="Garage door repair in the Nyacks — pre-war garages in the village, 1950s homes in Upper and West Nyack, and modern openers for all of them. One total price before work starts."
      neighborhoods={[
        { name: 'Village of Nyack', description: 'Main Street, Broadway and the streets down to the river. More than a quarter of the homes here were built before 1940 (US Census), so many garages were built for older, narrower doors.' },
        { name: 'Upper Nyack', description: 'The village just north along the river, mostly single-family homes built around the 1950s (US Census).' },
        { name: 'South Nyack', description: 'Now a hamlet of Orangetown (it dissolved as a village in 2022), at the western end of the bridge.' },
        { name: 'Central Nyack', description: 'The Clarkstown hamlet just west of the village.' },
        { name: 'West Nyack (10994)', description: 'The Clarkstown hamlet around the Palisades Center, where half the homes date from the 1950s (US Census).' },
      ]}
      reviews={[]}
      faqs={[
        { question: 'Do you actually work in Nyack?', answer: 'Yes. Our job records show 8 completed garage door jobs at Nyack and West Nyack addresses between July and October 2026 — repairs and opener installations.' },
        { question: 'Our garage is pre-war and the opening is small. Can you fit a modern door?', answer: 'Usually. We measure the opening, headroom and framing first, then quote a door built to that size rather than forcing a standard one. If an opener will not fit the headroom, we will tell you and suggest a low-headroom or wall-mount option.' },
        { question: 'Do I need a permit in the Village of Nyack?', answer: "The Village of Nyack asks residents to contact its Building Department before starting any work. A repair doesn't change the opening; for a full door replacement, check with the Building Department first, and we'll help with door specs if they ask." },
        { question: 'Do you also cover Upper Nyack, South Nyack and West Nyack?', answer: 'Yes, all of the Nyacks, plus Valley Cottage and the rest of Clarkstown and Orangetown.' },
        { question: 'When can you come to Nyack?', answer: hoursAnswer() },
        { question: 'What does garage door repair cost in Nyack?', answer: priceAnswer('Nyack') },
      ]}
    />
  );
}
