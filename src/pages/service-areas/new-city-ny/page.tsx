import LocationPageTemplate from '../../../components/feature/LocationPageTemplate';
import { SUFFERN_AREA_PHONE, SUFFERN_AREA_PHONE_TEL, SUFFERN_AREA_HERO, priceAnswer, hoursAnswer } from '../suffernArea';

// New City, NY — DRAFT (owner brief 2026-12-01, Part 2). See ../suffernArea.ts.
// Sources: Wikipedia "New City, New York" (hamlet/CDP in the Town of Clarkstown, county
// seat of Rockland, ZIP 10956; Rockland County Courthouse, Lake DeForest, High Tor, New
// City Free Library; rural until the 1950s Tappan Zee Bridge / Palisades Parkway);
// "NY 304"; Palisades Parkway exit list (Exit 10 North Middletown Rd, Exit 11 New Hempstead
// Rd). US Census ACS 2020–2024 for CDP 3650100: 86.5% detached, 93.2% owner-occupied,
// median year built 1968, 72.7% built 1950–79. 2020 Census population 34,135.
// CRM: 15 completed jobs (repairs, opener installations), Jul 2025–Oct 2026.
export default function LocationPage() {
  return (
    <LocationPageTemplate
      metaTitle="Garage Door Repair New City, NY | Smart Garage Doors"
      metaDescription="Garage door repair in New City, NY: springs, openers, older doors from the 1950s–70s. One total price before work. Call (845) 262-2034."
      keywords="New City garage door repair, garage door New City NY, garage door opener New City, garage door spring New City 10956, Clarkstown garage door"
      slug="/new-city-ny/"
      cityName="New City"
      stateCode="NY"
      stateName="New York"
      geo={{ latitude: '41.1456', longitude: '-73.9950' }}
      phone={SUFFERN_AREA_PHONE}
      phoneTel={SUFFERN_AREA_PHONE_TEL}
      heroImage={SUFFERN_AREA_HERO}
      localIntroduction="Garage door repair in New City — broken springs, worn openers and doors from the 1950s–70s building boom. One total price before any work starts."
      neighborhoods={[
        { name: 'Downtown & the Courthouse', description: "Main Street and the streets around the Rockland County Courthouse — New City is the county seat." },
        { name: 'Route 304 Corridor', description: 'Homes along and off NY 304, which links the Palisades Parkway to downtown Main Street.' },
        { name: 'Parkway Exits 10 & 11', description: 'Neighborhoods off North Middletown Road and New Hempstead Road, at Palisades Parkway Exits 10 and 11.' },
        { name: 'Lake DeForest Side', description: 'The eastern side of the hamlet toward Lake DeForest.' },
        { name: 'Below High Tor', description: 'The northern edge of New City at the southern base of High Tor.' },
      ]}
      reviews={[]}
      faqs={[
        { question: 'Do you actually work in New City?', answer: 'Yes — it is one of our busiest Rockland towns. Our job records show 15 completed garage door jobs at New City (10956) addresses between July 2025 and October 2026, mostly repairs and opener installations.' },
        { question: 'Our house was built in the 1960s. Is the garage door original?', answer: "It may be — almost three-quarters of New City's homes were built between 1950 and 1979 (US Census). An original door or opener is well past its expected service life, and older openers lack the safety features newer ones have. We'll check the springs, cables and opener, and price a repair and a replacement side by side when it's close." },
        { question: 'Can you replace an old opener with a quieter Wi-Fi one?', answer: 'Yes. Opener installation is a large part of our New City work. We fit belt-drive and smart (Wi-Fi) openers, set up the app, remotes and keypad, and test the safety reverse before we leave.' },
        { question: 'Do I need a permit to replace a garage door in New City?', answer: 'We could not find a Town of Clarkstown rule that names garage doors specifically. Repairs don\'t change the opening; before a full door replacement, check with the Clarkstown building department, and we\'ll match the door to the existing opening unless you plan to change it.' },
        { question: 'When can you come to New City?', answer: hoursAnswer() },
        { question: 'What does garage door repair cost in New City?', answer: priceAnswer('New City') },
      ]}
    />
  );
}
