import LocationPageTemplate from '../../../components/feature/LocationPageTemplate';
import { SUFFERN_AREA_PHONE, SUFFERN_AREA_PHONE_TEL, SUFFERN_AREA_HERO, priceAnswer, hoursAnswer, njPermitAnswer } from '../suffernArea';

// Mahwah, NJ — DRAFT (owner brief 2026-12-01, Part 2). See ../suffernArea.ts.
// Sources: Wikipedia "Mahwah, New Jersey" (township, Bergen County's northernmost and
// largest by area; ZIPs 07430/07495; I-287 and NJ 17 merge, US 202, CR 507; Mahwah station
// on NJ Transit's Main/Bergen County Lines; Ramapo College; Ramapo Valley County
// Reservation, Campgaw Mountain Reservation, Darlington County Park).
// US Census ACS 2020–2024 for township 3400342750: 46.7% detached, 20.0% attached, 81.1%
// owner-occupied, median year built 1984, 52.1% built 1980–99. 2020 Census pop. 25,487.
// Permit: N.J.A.C. 5:23-2.7(c)1.v (garage door replaced in the same opening = ordinary
// maintenance). CRM: 4 completed jobs, Jun 2025–Aug 2026.
export default function LocationPage() {
  return (
    <LocationPageTemplate
      metaTitle="Garage Door Repair Mahwah, NJ | Smart Garage Doors"
      metaDescription="Garage door repair in Mahwah, NJ: springs, openers, townhouse and single-family doors. NJ HIC #13VH14195600. Call (845) 262-2034."
      keywords="Mahwah garage door repair, garage door Mahwah NJ, garage door opener Mahwah, garage door spring Mahwah 07430, Bergen County garage door"
      slug="/mahwah-nj/"
      cityName="Mahwah"
      stateCode="NJ"
      stateName="New Jersey"
      geo={{ latitude: '41.0821', longitude: '-74.1831' }}
      phone={SUFFERN_AREA_PHONE}
      phoneTel={SUFFERN_AREA_PHONE_TEL}
      heroImage={SUFFERN_AREA_HERO}
      localIntroduction="Garage door repair in Mahwah — single-family homes and townhouse communities, mostly built in the 1980s and 1990s. Springs, openers and replacements, priced in full before work starts."
      neighborhoods={[
        { name: 'Route 17 & I-287', description: 'Homes and businesses near where I-287 and NJ Route 17 merge in Mahwah.' },
        { name: 'Darlington & Route 202', description: 'The US 202 side of the township, near Darlington County Park.' },
        { name: 'Townhouse Communities', description: 'One Mahwah home in five is a single-family attached home (US Census). For HOA rules or shared driveways, tell us who approves the work.' },
        { name: 'Ramapo College Area', description: 'Neighborhoods around Ramapo College and the Ramapo Valley County Reservation.' },
        { name: 'Campgaw Mountain Side', description: 'The eastern part of the township near Campgaw Mountain Reservation.' },
      ]}
      reviews={[]}
      faqs={[
        { question: 'Do you actually work in Mahwah?', answer: 'Yes. Our job records show 4 completed garage door jobs at Mahwah addresses between June 2025 and August 2026. We hold New Jersey Home Improvement Contractor registration #13VH14195600.' },
        { question: 'Do I need a permit to replace a garage door in Mahwah?', answer: njPermitAnswer('Mahwah') },
        { question: 'Our home is from the late 1980s. What usually needs work?', answer: 'Over half of Mahwah\'s homes were built between 1980 and 1999 (US Census). At that age the common jobs are worn torsion springs, frayed cables, noisy rollers and an original opener ready to be replaced. We check them all and price only what is needed.' },
        { question: 'Can you match the door to my townhouse HOA\'s rules?', answer: 'Usually. Send us the HOA\'s requirements (style, color, windows) and a photo of your current door, and we\'ll quote a door that meets them before anything is ordered.' },
        { question: 'When can you come to Mahwah?', answer: hoursAnswer() },
        { question: 'What does garage door repair cost in Mahwah?', answer: priceAnswer('Mahwah') },
      ]}
    />
  );
}
