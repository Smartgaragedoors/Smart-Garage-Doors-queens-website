import LocationPageTemplate from '../../../components/feature/LocationPageTemplate';
import { SUFFERN_AREA_PHONE, SUFFERN_AREA_PHONE_TEL, SUFFERN_AREA_HERO, priceAnswer, hoursAnswer } from '../suffernArea';

// Spring Valley, NY — DRAFT (owner brief 2026-12-01, Part 2). See ../suffernArea.ts.
// Sources: Wikipedia "Spring Valley, New York" (village mostly in Ramapo, small part in
// Clarkstown, ZIP 10977; Spring Valley Transit Center = end of NJ Transit's Pascack Valley
// Line; Memorial Park); "NY 59" / Thruway exit list (Exit 14, NY 59, Spring Valley/Nanuet);
// "NY 45" (South/North Main Street). US Census ACS 2020–2024 for village 3670420: 12.8%
// detached, 25.0% owner-occupied, median year built 1972, 52.0% built 1960–79.
// 2020 Census population 33,066. CRM: 7 completed jobs (repairs), Mar 2025–Jul 2026.
export default function LocationPage() {
  return (
    <LocationPageTemplate
      metaTitle="Garage Door Repair Spring Valley, NY | Smart Garage Doors"
      metaDescription="Garage door repair in Spring Valley, NY: springs, openers, cables, landlord-approved quotes. Se habla español. Call (845) 262-2034."
      keywords="Spring Valley garage door repair, garage door Spring Valley NY, garage door spring Spring Valley 10977, reparación de puertas de garaje Spring Valley"
      slug="/spring-valley-ny/"
      cityName="Spring Valley"
      stateCode="NY"
      stateName="New York"
      geo={{ latitude: '41.1144', longitude: '-74.0478' }}
      phone={SUFFERN_AREA_PHONE}
      phoneTel={SUFFERN_AREA_PHONE_TEL}
      heroImage={SUFFERN_AREA_HERO}
      localIntroduction="Garage door repair in Spring Valley for homeowners, renters and landlords — springs, cables, openers and off-track doors, with one total price before any work starts."
      neighborhoods={[
        { name: 'Main Street (Route 45)', description: 'Downtown Spring Valley along South and North Main Street, the stretch of NY 45 through the village.' },
        { name: 'Route 59 & Thruway Exit 14', description: 'The Route 59 corridor around Thruway Exit 14, on the Spring Valley–Nanuet side of the village.' },
        { name: 'Around the Transit Center', description: "The blocks near the Spring Valley Transit Center, where NJ Transit's Pascack Valley Line ends." },
        { name: 'Memorial Park Area', description: 'Residential streets around Spring Valley Memorial Park.' },
        { name: 'Monsey & Chestnut Ridge Edges', description: 'Spring Valley borders Monsey and Chestnut Ridge, and parts of the 10977 ZIP reach into both. We cover all of it.' },
      ]}
      reviews={[]}
      faqs={[
        { question: 'Do you actually work in Spring Valley?', answer: 'Yes. Our job records show 7 completed garage door repairs at Spring Valley (10977) addresses between March 2025 and July 2026.' },
        { question: 'I rent — can you still help with the garage door?', answer: "Yes. Most homes in Spring Valley are rented (US Census), so this comes up often. We can give you the total price in writing to pass to your landlord, or talk to the landlord or building manager directly before any work starts." },
        { question: 'My door and opener are decades old. Repair or replace?', answer: "About half of Spring Valley's homes were built between 1960 and 1979 (US Census). If your door or opener dates from the original build, it is likely past its expected service life. We will tell you honestly whether a repair is enough, and price both options when it's close." },
        { question: '¿Hablan español?', answer: 'Sí. Llame al (845) 262-2034 o vea nuestra página en español: /reparacion-de-puertas-de-garaje/.' },
        { question: 'When can you come to Spring Valley?', answer: hoursAnswer() },
        { question: 'What does garage door repair cost in Spring Valley?', answer: priceAnswer('Spring Valley') },
      ]}
    />
  );
}
