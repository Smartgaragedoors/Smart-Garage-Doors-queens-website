import { LOCATIONS } from '../../../config/branchContacts';
import LocationPageTemplate from '../../../components/feature/LocationPageTemplate';
import { PROFILE_REVIEW_COUNTS } from '../../../data/googleReviewsCounts';

export default function LocationPage() {

  return (
    <LocationPageTemplate
      metaTitle="Garage Door Repair in Suffern, NY | Smart Garage Doors"
      metaDescription="Garage door repair in Suffern, NY: 5.0★ Google reviews, total-price quotes, spring and opener repair. Licensed in NY, NJ & CT. Call (845) 262-2034."
      keywords="Suffern garage door repair, garage door installation Suffern, emergency garage door Suffern, spring replacement Suffern"
      slug="/suffern-ny/"
      cityName="Suffern"
      stateCode="NY"
      stateName="New York"
      geo={{ latitude: '41.1148', longitude: '-74.1496' }}
      phone={LOCATIONS.suffern.phone}
      phoneTel={LOCATIONS.suffern.phoneTel}
      reviewCount={PROFILE_REVIEW_COUNTS.suffern.reviewCount}
      reviewLabel="Suffern Google reviews"
      reviewProfileUrl={LOCATIONS.suffern.mapsUrl}
      localIntroduction="Garage door stuck, spring broken, or opener reversing? Call our Suffern line for service in Suffern, Airmont, Montebello and nearby Rockland communities. We confirm availability and the full repair price before work starts."
      recentJobs={[
        {
          service: 'Torsion-bar repair',
          area: 'Suffern',
          completedLabel: 'August 2026',
          detail: 'Repaired the torsion-bar system on an existing garage door. The homeowner also asked about a future door and opener replacement.',
          outcome: 'Amad completed the repair; replacement options were discussed separately.',
        },
        {
          service: 'Spring work on a second garage door',
          area: 'Suffern',
          completedLabel: 'August 2026',
          detail: 'A returning customer needed spring work on the second door of their garage.',
          outcome: 'Amad completed the spring service on the additional door.',
        },
      ]}
      localJobPhotos={[
        {
          image: '/images/jobs/mahogany-wood-grain-raised-panel-garage-door.webp',
          alt: 'Mahogany wood-grain raised-panel garage door after full replacement in Suffern, NY',
          title: 'Wood-Grain Door — Mahogany Finish',
          result: 'Full raised-panel replacement',
        },
      ]}
      // TODO(Dan): a real photo of Ben and the van in a Suffern driveway. When it
      // arrives, export AVIF + WebP at 640/1280/1920 wide into /public/images/
      // and pass it as `heroPhoto` (it replaces this generic background).
      heroImage="https://imagedelivery.net/qHBP5gILWOpC78ZgZPcRpg/251bb224-5425-49d4-7ab9-6fceaf7a3b00/hero"
      // The Suffern Google Business Profile's own map (lazy iframe in the
      // "Serving All of Suffern" section).
      mapEmbedUrl="https://www.google.com/maps/embed?origin=mfe&pb=!1m3!3m2!1m1!4s16461212184781849068"
      neighborhoods={[{"name": "Suffern Village", "description": "Our home base. We're as local as it gets — our Suffern technician lives and works here."}, {"name": "Airmont & Montebello", "description": "Neighboring communities right next to our base. We have longtime customers throughout both villages."}, {"name": "Wesley Hills & Pomona", "description": "Rockland communities just north of Suffern, close to our base.", "href": "/pomona-ny/"}, {"name": "Mahwah & Ramsey NJ", "description": "Just across the state line. We serve northern Bergen County from our Suffern base.", "href": "/mahwah-nj/"}, {"name": "Hillburn & Tuxedo", "description": "Small communities along the NY/NJ border. We know these roads well."}, {"name": "Sloatsburg & Tuxedo Park", "description": "Route 17 corridor communities. We cover this stretch regularly."}, {"name": "Monsey", "description": "Just east along Route 59 — homes and newer multi-family buildings.", "href": "/monsey-ny/"}, {"name": "Spring Valley", "description": "Main Street (Route 45) and the Route 59 corridor around Thruway Exit 14.", "href": "/spring-valley-ny/"}, {"name": "New City", "description": "Rockland's county seat, mostly single-family homes from the 1950s–70s.", "href": "/new-city-ny/"}, {"name": "Nanuet", "description": "Homes, townhouses and the Route 59 commercial strip.", "href": "/nanuet-ny/"}, {"name": "Chestnut Ridge", "description": "Along Chestnut Ridge Road (Route 45) up from the New Jersey line.", "href": "/chestnut-ridge-ny/"}, {"name": "Nyack", "description": "The village and Upper, South, Central and West Nyack.", "href": "/nyack-ny/"}, {"name": "Monroe", "description": "The Village and Town of Monroe in Orange County.", "href": "/monroe-ny/"}, {"name": "Ramsey NJ", "description": "Bergen County borough next to Mahwah, along Route 17.", "href": "/ramsey-nj/"}, {"name": "Pearl River", "description": "Orangetown hamlet on the New Jersey line.", "href": "/pearl-river-ny/"}]}
      reviews={[{"text":"Great team, good communication, and efficient work. They ultimately suggested that I repair my current doors instead of installing new ones. They priced out both options (both very reasonable) and I ended up going with the door repair with new openers. Everything works great now. Definitely recommend!","author":"Carl B.","location":"Suffern, NY","initials":"CB","color":"bg-blue-600"},{"text":"Amazing service and quality work! Showed up on a Sunday to evaluate my door that had a spring broken. Highly recommend! 5 stars all way.","author":"Luis G.","location":"Suffern, NY","initials":"LG","color":"bg-orange-500"},{"text":"We recently had our garage door springs and cables replaced, and the service was outstanding from start to finish. The technician arrived on time, was professional, knowledgeable. The garage door now operates smoothly and quietly. I highly recommend this company to anyone in need of garage door repairs!","author":"Vicki C.","location":"Suffern, NY","initials":"VC","color":"bg-green-600"},{"text":"Had a pleasure working with Ben and discussing options for my garage door. He is very professional, meticulous, and responsive. He took time to review everything and ensured every detail was covered.","author":"Ilyas A.","location":"Suffern, NY","initials":"IA","color":"bg-purple-600"}]}
      // TODO(Dan): Rockland County requires its own home-improvement license — add the
      // number here (and to BUSINESS_INFO.licenses) if you hold one.
      faqs={[{"question":"Why is Suffern your base?","answer":"Suffern is central to Rockland County, close to the NJ border, and gives us great access to northern NJ and the Hudson Valley. Our technician Ben is based here and knows the area extremely well."},{"question":"How does scheduling work in Suffern?","answer":"Our technician is based right in Suffern. Call and a dispatcher checks his current availability — actual arrival depends on his current job, traffic, and your distance from him, and we confirm an honest window on the call."},{"question":"Do you serve areas around Suffern?","answer":"Yes — Airmont, Montebello, Wesley Hills, Pomona, Sloatsburg, Tuxedo, Hillburn, and across the border into Mahwah and Ramsey NJ."},{"question":"What does garage door repair cost in Suffern?","answer":"Repairs run from $150, spring replacement from $175, opener from $150 — starting prices; your total, including any fees, surcharges and taxes, is confirmed before work begins. Upfront pricing always."},{"question":"What brands do you service in Suffern?","answer":"All major brands — LiftMaster, Chamberlain, Genie, Clopay, Wayne Dalton, Amarr, and more."},{"question":"Do you prioritize Suffern calls?","answer":"This is our home territory — we prioritize local calls, and a dispatcher confirms an honest arrival window when you phone."},{"question":"Is Smart Garage Doors a good choice for garage door repair in Suffern?","answer":"Yes — we hold NYC DCWP license #2130164-DCWP, NJ HIC registration #13VH14195600 and CT HIC registration #HIC.0704479, and our Suffern profile has real Google reviews you can read. We back our work with upfront pricing (no surprise fees) and a warranty on parts and labor. Suffern is our home base, so you're calling a technician who lives and works in this area. Call (845) 262-2034 to check availability."}]}
      
    />
  );
}
