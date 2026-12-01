import LocationPageTemplate from '../../../components/feature/LocationPageTemplate';
import { SUFFERN_AREA_PHONE, SUFFERN_AREA_PHONE_TEL, SUFFERN_AREA_HERO, priceAnswer, hoursAnswer } from '../suffernArea';

// Chestnut Ridge, NY — DRAFT (owner brief 2026-12-01, Part 2). See ../suffernArea.ts.
// Sources: Wikipedia "Chestnut Ridge, New York" (village in the Town of Ramapo,
// incorporated 1986, formerly "South Spring Valley"; ZIPs 10952/10965/10977; Little Red
// Schoolhouse Museum (1890), Fellowship Community at 101 Ackertown Rd); "NY 45"
// (Chestnut Ridge Road, starts at the NJ line, crosses the Thruway); Thruway exit list
// (Exit 14A, Garden State Parkway connector; Red Schoolhouse Rd, CR 41).
// US Census ACS 2020–2024 for village 3615400: 84.4% detached, 76.1% owner-occupied,
// median year built 1967, 40.0% built in the 1960s. 2020 Census population 10,505.
// CRM: no completed jobs matched Chestnut Ridge in the last 24 months — so no job claim.
// TODO(Dan): any Chestnut Ridge jobs or photos we can show.
export default function LocationPage() {
  return (
    <LocationPageTemplate
      metaTitle="Garage Door Repair Chestnut Ridge, NY | Smart Garage Doors"
      metaDescription="Garage door repair in Chestnut Ridge, NY: springs, openers and 1960s-era doors along Route 45. Total price before work. Call (845) 262-2034."
      keywords="Chestnut Ridge garage door repair, garage door Chestnut Ridge NY, garage door opener Chestnut Ridge, Ramapo garage door"
      slug="/chestnut-ridge-ny/"
      cityName="Chestnut Ridge"
      stateCode="NY"
      stateName="New York"
      geo={{ latitude: '41.0819', longitude: '-74.0514' }}
      phone={SUFFERN_AREA_PHONE}
      phoneTel={SUFFERN_AREA_PHONE_TEL}
      heroImage={SUFFERN_AREA_HERO}
      localIntroduction="Garage door repair in Chestnut Ridge — mostly single-family homes, many from the 1960s. Springs, cables, openers and replacements, priced in full before work starts."
      neighborhoods={[
        { name: 'Chestnut Ridge Road (Route 45)', description: 'NY 45 runs through the village as Chestnut Ridge Road, from the New Jersey line north across the Thruway.' },
        { name: 'Red Schoolhouse Road', description: 'Homes along Red Schoolhouse Road near Thruway Exit 14A, past the 1890 Little Red Schoolhouse Museum.' },
        { name: 'Ackertown Road', description: 'The Ackertown Road side of the village, home to the Fellowship Community.' },
        { name: 'Three ZIP Codes', description: 'Chestnut Ridge addresses use the Monsey (10952), Pearl River (10965) and Spring Valley (10977) ZIP codes. Whatever your mailing town says, it is the same phone line and the same quotes.' },
        { name: 'Montvale & Park Ridge, NJ', description: 'Just across the state line. We hold a New Jersey Home Improvement Contractor registration, so crossing over is routine.' },
      ]}
      reviews={[]}
      faqs={[
        { question: 'My Chestnut Ridge house is from the 1960s. What usually fails first?', answer: "Four in ten Chestnut Ridge homes were built in the 1960s (US Census). On doors that old the usual failures are the torsion springs and lift cables, then worn rollers and an opener without modern safety features. We'll check all of it and tell you what actually needs doing." },
        { question: 'Do you serve both the NY and NJ sides of the line?', answer: 'Yes. We hold an NYC DCWP license and New Jersey and Connecticut home-improvement registrations, and our Suffern-area team covers Chestnut Ridge and the Bergen County towns across the line.' },
        { question: 'Can you replace just one damaged panel?', answer: 'Often, if the manufacturer still makes a matching section for your door. If not, we will tell you before quoting a full replacement. See our panel replacement guide for how we decide.' },
        { question: 'When can you come to Chestnut Ridge?', answer: hoursAnswer() },
        { question: 'What does garage door repair cost in Chestnut Ridge?', answer: priceAnswer('Chestnut Ridge') },
      ]}
    />
  );
}
