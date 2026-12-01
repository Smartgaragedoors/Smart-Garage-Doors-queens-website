import LocationPageTemplate from '../../../components/feature/LocationPageTemplate';

// Pearl River, NY — Rockland County (Town of Orangetown), directly on the NJ line.
// 2026-12-01 (owner brief Part 2, "Pearl River if thin"): unsourced house-style claims
// removed; local facts now sourced — Wikipedia "Pearl River, New York" (hamlet/CDP in
// Orangetown, ZIP 10965; Pearl River station on the Pascack Valley Line; Blue Hill Plaza,
// 1972; St. Patrick's Day parade), "NY 304" (starts at the NJ line in Pearl River); US
// Census ACS 2020–2024 for CDP 3656902 (72.3% detached, 77.4% owner-occupied, median year
// built 1961, 30.0% built in the 1950s, 12.9% before 1940); Orangetown "Projects that
// Require a Building Permit" lists window & door replacement.
// TODO(Dan): Pearl River keeps its own (551) line here. The brief says Suffern-area pages
// use 845 everywhere — confirm which number Pearl River should show.
// Phone: (551) 345-5592 — the dedicated Pearl River line, owner-confirmed
// 2026-08-24. Passed as a prop so the CTAs, the tracking label, and the
// LocalBusiness schema all match the number the customer actually dials.
// 551 is the NJ overlay for Bergen County, which is the market immediately
// across the line from Pearl River.
export default function LocationPage() {

  return (
    <LocationPageTemplate
      metaTitle="Garage Door Repair Pearl River, NY | Smart Garage Doors"
      metaDescription="Garage door repair in Pearl River, NY. Spring replacement, opener repair, new doors. Total-price quotes, licensed in NY & NJ. Call (551) 345-5592."
      keywords="Pearl River garage door repair, garage door installation Pearl River NY, garage door spring replacement Pearl River, garage door opener repair Rockland County"
      slug="/pearl-river-ny/"
      cityName="Pearl River"
      stateCode="NY"
      stateName="New York"
      geo={{ latitude: '41.0587', longitude: '-74.0215' }}
      phone="(551) 345-5592"
      phoneTel="+15513455592"
      heroImage="https://imagedelivery.net/qHBP5gILWOpC78ZgZPcRpg/251bb224-5425-49d4-7ab9-6fceaf7a3b00/hero"
      neighborhoods={[
        {
          name: 'Downtown & Central Avenue',
          description: "The older core around Central Avenue and Pearl River station on NJ Transit's Pascack Valley Line. About one Pearl River home in eight was built before 1940 (US Census), so some garages here were built for smaller doors — we measure the opening and framing before quoting.",
        },
        {
          name: 'Blue Hill',
          description: 'The Blue Hill side of town, from Blue Hill Plaza (1972) to the residential streets nearby. Three in ten Pearl River homes went up in the 1950s (US Census), so many doors and openers here are on their second or third replacement.',
        },
        {
          name: 'Nauraushaun',
          description: 'The east side of Pearl River toward Orangeburg. Where a garage sits under or beside living space, opener noise and door insulation matter more — tell us how the garage is used and we will quote to fit.',
        },
        {
          name: 'Sickletown & Crooked Hill Road',
          description: 'The northern side of the hamlet along Sickletown Road and Crooked Hill Road, toward Nanuet.',
        },
        {
          name: 'Orangeburg & Blauvelt',
          description: 'Neighboring Orangetown hamlets we cover on the same runs as Pearl River, including the business-park buildings along the Route 303 corridor.',
        },
        {
          name: 'Montvale, Park Ridge & River Vale, NJ',
          description: "Right over the state line. We're licensed in New Jersey as well as New York, so crossing into northern Bergen County from Pearl River is routine for us.",
        },
      ]}
      reviews={[]}
      faqs={[
        {
          question: 'Do you serve Pearl River and the rest of Orangetown?',
          answer: 'Yes — Pearl River, Orangeburg, Blauvelt, Tappan, Nanuet, and the surrounding Rockland County communities. Call and a dispatcher will check current availability for your address and confirm an honest window on the phone.',
        },
        {
          question: 'Can you cross into Bergen County, NJ from Pearl River?',
          answer: 'Yes. Pearl River sits on the state line, and we hold a New Jersey Home Improvement Contractor registration (#13VH14195600) alongside our New York license, so we work both sides of the border — Montvale, Park Ridge, River Vale, Old Tappan, and Northvale included.',
        },
        {
          question: 'My Pearl River house has an old single detached garage — can you still fit a modern opener?',
          answer: 'Almost always. Older garages often have low headroom or a non-standard opening, which is why an off-the-shelf opener kit sometimes will not fit. We measure headroom, backroom, and the door height first, then quote the right opener — including low-headroom rail kits when the ceiling is tight.',
        },
        {
          question: 'Do you do commercial overhead and dock doors in Pearl River?',
          answer: 'Yes. The business-park buildings around Pearl River and the Route 303 corridor in Orangeburg run rolling steel doors, sectional overhead doors, and loading-dock equipment. We repair and replace all of it, and we set up scheduled maintenance for property managers with several buildings.',
        },
        {
          question: 'Is an insulated garage door worth it in Rockland County?',
          answer: 'If the garage is attached or has living space above it, yes. An insulated door meaningfully cuts how cold that room runs in January and how much opener noise carries upstairs. On a detached garage you use for storage, it usually is not worth the upgrade, and we will tell you so.',
        },
        {
          question: 'Do I need a permit to replace a garage door in Pearl River?',
          answer: "The Town of Orangetown lists window and door replacement among projects that need a building permit; it does not name garage doors specifically. A repair doesn't change the opening. Before a full door replacement, check with the Orangetown building department.",
        },
        {
          question: 'What does garage door repair cost in Pearl River?',
          answer: 'Repairs typically run from $150, spring replacement from $175, and opener repair from $150. Those are starting prices; your total, including any fees, surcharges and taxes, is confirmed before we start, not estimates that grow on the invoice.',
        },
        {
          question: 'What brands do you service in Pearl River?',
          answer: 'All major brands — LiftMaster, Chamberlain, Genie, Clopay, Wayne Dalton, Amarr, Raynor, and more. Our trucks carry the springs, rollers, cables, and opener parts that fit the majority of homes in this area, so most repairs finish in one visit.',
        },
        {
          question: 'Is Smart Garage Doors a good choice for garage door repair in Pearl River?',
          answer: 'We hold NYC DCWP license #2130164-DCWP, NJ HIC registration #13VH14195600 and CT HIC registration #HIC.0704479, with a 5.0★ average across our Google reviews, upfront total-price quotes, and a 1-year warranty on parts and labor. Call (551) 345-5592 and a dispatcher will check current availability for Pearl River.',
        },
      ]}
    />
  );
}
