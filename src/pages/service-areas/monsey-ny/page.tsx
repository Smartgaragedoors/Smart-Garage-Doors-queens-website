import LocationPageTemplate from '../../../components/feature/LocationPageTemplate';
import { SUFFERN_AREA_PHONE, SUFFERN_AREA_PHONE_TEL, SUFFERN_AREA_HERO, priceAnswer, hoursAnswer } from '../suffernArea';

// Monsey, NY — DRAFT (owner brief 2026-12-01, Part 2). See ../suffernArea.ts for the rules.
// Sources: Wikipedia "Monsey, New York" (hamlet/CDP in the Town of Ramapo, ZIP 10952,
// Kaser enclave, Monsey Glen), "New York State Route 59" and "NY 306" (306 begins at
// 59 in Monsey); US Census ACS 2020–2024 DP04/B25035 for CDP 3648010 (24.6% single-family
// detached, 34.9% owner-occupied, median year built 2003, 35.2% built 2010–19);
// 2020 Census population 26,954. CRM: 7 completed jobs, Apr–Nov 2026.
export default function LocationPage() {
  return (
    <LocationPageTemplate
      metaTitle="Garage Door Repair Monsey, NY | Smart Garage Doors"
      metaDescription="Garage door repair in Monsey, NY (10952): springs, openers, shared building doors. One total price before work. Call (845) 262-2034."
      keywords="Monsey garage door repair, garage door Monsey NY, garage door opener Monsey, garage door spring Monsey 10952"
      slug="/monsey-ny/"
      cityName="Monsey"
      stateCode="NY"
      stateName="New York"
      geo={{ latitude: '41.1194', longitude: '-74.0658' }}
      phone={SUFFERN_AREA_PHONE}
      phoneTel={SUFFERN_AREA_PHONE_TEL}
      heroImage={SUFFERN_AREA_HERO}
      localIntroduction="Garage door repair in Monsey — single homes and newer multi-family buildings alike. Springs, openers, remotes and keypads, with one total price before any work starts."
      neighborhoods={[
        { name: 'Route 59 Corridor', description: "Monsey's main east–west road, from the Spring Valley line toward Airmont. We cover homes and buildings on both sides of Route 59." },
        { name: 'Route 306 / Main Street', description: 'NY 306 starts at Route 59 in Monsey and heads north as Main Street toward Wesley Hills — homes along it and the side streets off it.' },
        { name: 'Newer Multi-Family Buildings', description: "About a third of Monsey's homes were built in the 2010s, and most are attached or multi-unit (US Census). For a shared garage door we can work with the owner or manager, and program shared remotes and keypads." },
        { name: 'Kaser', description: 'The village of Kaser sits entirely within Monsey. Same phone line, same total-price quotes.' },
        { name: 'Airmont & Spring Valley Edges', description: 'Monsey borders Airmont to the west and Spring Valley to the east. We cover both.' },
      ]}
      reviews={[]}
      faqs={[
        { question: 'Do you actually work in Monsey?', answer: 'Yes. Our job records show 7 completed garage door jobs at Monsey (10952) addresses between April and November 2026 — repairs, an opener installation and a new door installation.' },
        { question: 'Can you fix a garage door that several units share?', answer: 'Yes. For a shared or building garage door we can coordinate with the owner or manager, repair the door and opener, and program remotes and keypads for each unit. Tell us who should approve the quote.' },
        { question: 'My building is only a few years old — why does the door need work already?', answer: 'Newer doors still need adjusting. Springs lose tension with use, safety sensors get knocked out of line, and remotes and keypads need reprogramming when residents change. These are usually quick fixes.' },
        { question: 'When can you come to Monsey?', answer: hoursAnswer() },
        { question: 'What does garage door repair cost in Monsey?', answer: priceAnswer('Monsey') },
      ]}
    />
  );
}
