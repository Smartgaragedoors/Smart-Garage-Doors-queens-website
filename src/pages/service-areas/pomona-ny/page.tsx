import LocationPageTemplate from '../../../components/feature/LocationPageTemplate';
import { SUFFERN_AREA_PHONE, SUFFERN_AREA_PHONE_TEL, SUFFERN_AREA_HERO, priceAnswer, hoursAnswer } from '../suffernArea';

// Pomona, NY — DRAFT (owner brief 2026-12-01, Part 2). See ../suffernArea.ts.
// Sources: Wikipedia "Pomona, New York" (village split between the towns of Haverstraw and
// Ramapo, ZIP 10970; Clover Stadium; Pomona Cultural Center at 584 Route 306; east of
// Harriman State Park); PIP exit list (Exit 13 US 202, Exit 12 NY 45 / Clover Stadium);
// "NY 306" (ends at US 202 in Pomona). US Census ACS 2020–2024 for village 3658992:
// 92.2% detached, 94.3% owner-occupied, median year built 1982, 30.2% built in the 1980s
// (small sample, wide margins). 2020 Census population 3,824.
// CRM: 2 completed jobs, Jun 2026.
export default function LocationPage() {
  return (
    <LocationPageTemplate
      metaTitle="Garage Door Repair Pomona, NY | Smart Garage Doors"
      metaDescription="Garage door repair in Pomona, NY: springs, openers and two-car doors on 1980s homes off Route 202 and 306. Call (845) 262-2034."
      keywords="Pomona garage door repair, garage door Pomona NY, garage door opener Pomona 10970, garage door spring Pomona"
      slug="/pomona-ny/"
      cityName="Pomona"
      stateCode="NY"
      stateName="New York"
      geo={{ latitude: '41.1864', longitude: '-74.0556' }}
      phone={SUFFERN_AREA_PHONE}
      phoneTel={SUFFERN_AREA_PHONE_TEL}
      heroImage={SUFFERN_AREA_HERO}
      localIntroduction="Garage door repair in Pomona — nearly every home here is a single-family house, many built in the 1980s. Springs, openers and full replacements, priced before work starts."
      neighborhoods={[
        { name: 'Route 202 & Parkway Exit 13', description: 'Homes off US 202 near Palisades Parkway Exit 13.' },
        { name: 'Route 306', description: 'NY 306 ends at US 202 in Pomona — homes along it, past the Pomona Cultural Center.' },
        { name: 'Route 45 & Clover Stadium', description: 'The Route 45 side near Parkway Exit 12, the one signed for Clover Stadium.' },
        { name: 'Haverstraw & Ramapo Sides', description: 'Pomona is split between the towns of Haverstraw and Ramapo. We cover both halves.' },
        { name: 'Toward Harriman State Park', description: 'The western edge of the village, toward Harriman State Park.' },
      ]}
      reviews={[]}
      faqs={[
        { question: 'Do you actually work in Pomona?', answer: 'Yes. Our job records show 2 completed garage door jobs at Pomona (10970) addresses in June 2026.' },
        { question: 'Our house is from the 1980s. Should we replace the original opener?', answer: "Many Pomona homes were built in the 1980s (US Census), so original openers are now 35–45 years old. Openers that old usually lack features newer ones have, like battery backup and app control. If the opener still runs safely, a repair is fine; if it's failing, we'll quote a replacement." },
        { question: 'Is a wooded lot hard on a garage door?', answer: 'Leaves and debris collect in the tracks and along the bottom seal, and they can make a door bind or not close fully. Keep the tracks clear; if the door still drags, a roller or seal replacement usually fixes it.' },
        { question: 'When can you come to Pomona?', answer: hoursAnswer() },
        { question: 'What does garage door repair cost in Pomona?', answer: priceAnswer('Pomona') },
      ]}
    />
  );
}
