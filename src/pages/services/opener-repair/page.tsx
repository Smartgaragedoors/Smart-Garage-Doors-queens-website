import Header from '../../../components/feature/Header';
import { PRICING, fromPrice, serviceCallLine } from '../../../config/pricing';
import Footer from '../../../components/feature/Footer';
import Breadcrumbs from '../../../components/seo/Breadcrumbs';
import DynamicMetaTags from '../../../components/seo/DynamicMetaTags';
import FAQSchema from '../../../components/seo/FAQSchema';
import RelatedServices from '../../../components/seo/RelatedServices';
import ServiceAreaLinks from '../../../components/seo/ServiceAreaLinks';
import { useLocation } from '../../../contexts/LocationContext';
import { getCFImageUrl } from '../../../data/cloudflareImages';
import GuideLinks from '../../../components/seo/GuideLinks';
import { trackBookNowClick, trackEvent, trackPhoneClick } from '../../../utils/analytics';
import HeroQuoteForm, { type QuoteServiceOption } from '../../../components/conversion/HeroQuoteForm';

// Values feed the CRM job description and the lead-type label (utils/leadType.ts):
// installation / smart-opener values are installation leads, the rest repairs.
const OPENER_SERVICE_OPTIONS: QuoteServiceOption[] = [
  { value: 'opener-repair', label: 'Repair my opener' },
  { value: 'opener-installation', label: 'New opener installation' },
  { value: 'smart-opener-upgrade', label: 'Smart / Wi-Fi opener upgrade' },
  { value: 'opener-remote-keypad', label: 'Remote, keypad or sensor problem' },
  { value: 'opener-diagnosis', label: 'Not sure — need a diagnosis' },
];

export default function OpenerRepair() {
  const { location, locationName, isLoading } = useLocation();
  
  const displayLocation = (location?.city === 'Queens' || !location || isLoading) 
    ? 'your area' 
    : locationName;
  
  const faqs = [
    {
      question: `How much does garage door opener repair cost in ${displayLocation}?`,
      answer: `Opener repair costs depend on what's wrong — sensor alignment and remote programming are simpler jobs, while motor or circuit board replacement involves more parts and labor. We diagnose it on site and give you one total price, fees and taxes included, before starting any work (${serviceCallLine()}). Call us to describe the issue and we can give you a general estimate.`,
    },
    {
      question: 'What types of garage door openers do you repair?',
      answer: 'We repair all types of garage door openers including chain drive, belt drive, screw drive, and wall mount openers. We service all major brands including LiftMaster, Chamberlain, Genie, Craftsman, Linear, and more. Our technicians are trained on both residential and commercial opener systems.',
    },
    {
      question: 'How do I know if my garage door opener needs repair?',
      answer: 'Signs that your opener needs repair include: the door won\'t open or close, the opener motor runs but the door doesn\'t move, the door reverses immediately after closing, the opener makes unusual noises, the remote control doesn\'t work, or the opener doesn\'t respond to the wall switch. If you notice any of these issues, call us for a diagnostic.',
    },
    {
      question: 'Can you fix my opener or do I need a new one?',
      answer: 'Most opener issues can be repaired. Common repairs include sensor alignment, motor capacitor replacement, gear and sprocket replacement, circuit board repair, and remote programming. However, if your opener is very old (15+ years), severely damaged, or the cost of repair approaches a new unit, we may recommend replacement. We\'ll always provide options and help you make the best decision.',
    },
    {
      question: `How does scheduling work for opener repair in ${displayLocation}?`,
      answer: `Call us and our dispatcher will check current technician availability for your area — the arrival window depends on the technician's current job, traffic, and distance, and we confirm it with you on the call. If you have an urgent situation, let us know and we will prioritize your job. We carry common parts on our trucks so many repairs can be finished on the first visit.`,
    },
    {
      question: 'Do you install new garage door openers?',
      answer: 'Yes, we install new garage door openers of all types and brands. We can help you choose the right opener for your door size and needs, install it professionally, and program all remotes and keypads. Installation typically takes 2-3 hours and includes warranty coverage.',
    },
    {
      question: 'What\'s the difference between chain, belt, and screw drive openers?',
      answer: 'Chain drive openers use a metal chain and are the most common, durable, and affordable. Belt drive openers use a rubber belt and are quieter but more expensive. Screw drive openers use a threaded steel rod and are low-maintenance. Wall mount openers are installed beside the door and are ideal for high-ceiling garages. Our technicians can recommend the best type for your needs.',
    },
  ];

  return (
    <div className="min-h-screen">
      <DynamicMetaTags 
        title="Garage Door Opener Repair & Installation | NY, NJ & CT"
        description="Garage door opener not working? Repair or replace chain, belt and wall-mount openers in NY, NJ & CT. Call for diagnosis and available service times."
        keywords="garage door opener repair, opener installation, chain drive, belt drive, wall mount"
      />
      <FAQSchema faqs={faqs} />
      <Header />
      <Breadcrumbs />

      <main>
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-purple-900 via-purple-800 to-blue-900 text-white py-20">
          <div className="absolute inset-0">
            <img
              src={getCFImageUrl('9c8e2d0e-321d-4470-ba7c-5c1ee803d700', 'hero')}
              alt="Smart Garage Doors technician performing garage door opener repair in Queens NY"
              className="w-full h-full object-cover object-top opacity-20"
              width={1600} height={900}
              loading="eager"
              fetchPriority="high"
            />
          </div>
          <div className="relative max-w-7xl mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Garage Door Opener Repair &amp; Installation
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-purple-100">
              Opener not working? We repair and install chain, belt and wall-mount openers across NY, NJ & CT. Call to discuss repair or replacement and current availability.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:+19145576816" data-track-source="opener_repair_hero" className="bg-orange-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-orange-600 transition-colors whitespace-nowrap">
                Call: (914) 557-6816
              </a>
              <a href="/book-now/" onClick={() => trackBookNowClick('opener_repair_hero')} className="bg-white text-purple-900 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors whitespace-nowrap">
                Book Now
              </a>
            </div>
            <a
              href="#quote"
              onClick={() => trackEvent('cta_click', { category: 'Opener', action: 'scroll_to_quote', label: 'opener_repair_hero' })}
              className="inline-flex items-center min-h-[44px] mt-4 text-purple-100 hover:text-white underline underline-offset-4 font-semibold"
            >
              Or request a written quote online
            </a>
          </div>
        </section>

        {/* Service Overview */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Professional Opener Repair Services
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Our certified technicians repair all types of garage door openers with reliable service and warranty protection.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <i className="ri-tools-line text-3xl text-purple-600"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Expert Diagnosis</h3>
                <p className="text-gray-600">Complete inspection to identify the exact problem with your opener system.</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <i className="ri-time-line text-3xl text-purple-600"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Local Technicians</h3>
                <p className="text-gray-600">We prioritize urgent calls — most repairs completed on the first visit.</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <i className="ri-shield-check-line text-3xl text-purple-600"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Warranty Protection</h3>
                <p className="text-gray-600">All repairs backed by comprehensive warranty for your peace of mind.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Opener Types & Pricing */}
        <section id="pricing" className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Opener Types & Pricing
              </h2>
              <p className="text-xl text-gray-600">
                Professional installation and repair for all opener systems
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg p-8 hover:shadow-lg transition-shadow">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <i className="ri-home-line text-3xl text-purple-600"></i>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Chain Drive</h3>
                  <p className="text-gray-600">Reliable and cost-effective</p>
                </div>
                
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center">
                    <i className="ri-check-line text-green-600 mr-3"></i>
                    <span className="text-gray-700">Durable chain mechanism</span>
                  </li>
                  <li className="flex items-center">
                    <i className="ri-check-line text-green-600 mr-3"></i>
                    <span className="text-gray-700">Affordable installation</span>
                  </li>
                  <li className="flex items-center">
                    <i className="ri-check-line text-green-600 mr-3"></i>
                    <span className="text-gray-700">Ideal for detached garages</span>
                  </li>
                </ul>
                
                <div className="text-center">
                  <span className="text-2xl font-bold text-purple-600">{fromPrice(PRICING.openerInstallFrom)}</span>
                  <p className="text-sm text-gray-500">Starting price — total confirmed before work begins</p>
                </div>
              </div>

              <div className="bg-white rounded-lg p-8 hover:shadow-lg transition-shadow">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <i className="ri-sound-module-line text-3xl text-purple-600"></i>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Belt Drive</h3>
                  <p className="text-gray-600">Quiet and durable performance</p>
                </div>
                
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center">
                    <i className="ri-check-line text-green-600 mr-3"></i>
                    <span className="text-gray-700">Smooth, quiet operation</span>
                  </li>
                  <li className="flex items-center">
                    <i className="ri-check-line text-green-600 mr-3"></i>
                    <span className="text-gray-700">Low maintenance</span>
                  </li>
                  <li className="flex items-center">
                    <i className="ri-check-line text-green-600 mr-3"></i>
                    <span className="text-gray-700">Great for attached garages</span>
                  </li>
                </ul>
                
                <div className="text-center mb-4">
                  <span className="text-2xl font-bold text-purple-600">{fromPrice(PRICING.beltOpenerFrom)}</span>
                  <p className="text-sm text-gray-500">Starting price — total confirmed before work begins</p>
                </div>
                
                <div className="border-t pt-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Available Add-on:</h4>
                  <div className="bg-blue-50 rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-blue-900">Security Camera</p>
                        <p className="text-sm text-blue-700">Built-in monitoring & alerts</p>
                      </div>
                      <span className="text-lg font-bold text-blue-600">From $150</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-8 hover:shadow-lg transition-shadow">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <i className="ri-tools-line text-3xl text-purple-600"></i>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Wall Mount Torsion</h3>
                  <p className="text-gray-600">Premium space-saving solution</p>
                </div>
                
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center">
                    <i className="ri-check-line text-green-600 mr-3"></i>
                    <span className="text-gray-700">Space-saving wall mount</span>
                  </li>
                  <li className="flex items-center">
                    <i className="ri-check-line text-green-600 mr-3"></i>
                    <span className="text-gray-700">Advanced torsion system</span>
                  </li>
                  <li className="flex items-center">
                    <i className="ri-check-line text-green-600 mr-3"></i>
                    <span className="text-gray-700">Premium performance</span>
                  </li>
                  <li className="flex items-center">
                    <i className="ri-check-line text-green-600 mr-3"></i>
                    <span className="text-gray-700">Professional grade</span>
                  </li>
                </ul>
                
                <div className="text-center">
                  <span className="text-2xl font-bold text-purple-600">{fromPrice(PRICING.wallMountOpenerFrom)}</span>
                  <p className="text-sm text-gray-500">Starting price — total confirmed before work begins</p>
                </div>
              </div>
            </div>

            <p className="text-sm text-gray-600 text-center mt-8 max-w-3xl mx-auto">
              All figures shown are starting prices. Your total — parts, labor and any fees, surcharges and taxes included — is confirmed with a free written estimate before any work begins.
            </p>
          </div>
        </section>

        {/* Common Problems */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Common Opener Problems We Fix
              </h2>
              <p className="text-xl text-gray-600">
                Expert solutions for all garage door opener issues
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-gray-50 rounded-lg p-6">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                  <i className="ri-error-warning-line text-2xl text-red-600"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Opener Won't Start</h3>
                <p className="text-gray-600">Power issues, remote problems, or motor failure diagnosis and repair.</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-6">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                  <i className="ri-volume-up-line text-2xl text-orange-600"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Noisy Operation</h3>
                <p className="text-gray-600">Chain, belt, or gear problems causing excessive noise during operation.</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-6">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <i className="ri-remote-control-line text-2xl text-blue-600"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Remote Issues</h3>
                <p className="text-gray-600">Programming, battery, or signal problems with garage door remotes.</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-6">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <i className="ri-settings-line text-2xl text-green-600"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Limit Switch Problems</h3>
                <p className="text-gray-600">Door not opening/closing completely due to limit switch issues.</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-6">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                  <i className="ri-eye-line text-2xl text-purple-600"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Safety Sensor Issues</h3>
                <p className="text-gray-600">Misaligned or faulty safety sensors preventing proper door operation.</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-6">
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-4">
                  <i className="ri-flashlight-line text-2xl text-yellow-600"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Light Problems</h3>
                <p className="text-gray-600">Opener light not working or staying on constantly.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Quote form — the page previously had no way to request a quote without leaving it */}
        <section id="quote" className="py-8 md:py-12 bg-gray-50 scroll-mt-24">
          <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
                Request an Opener Quote
              </h2>
              <p className="text-gray-600 mb-5">
                Tell us whether you need a repair or a new opener. We'll call or text you back, and you get a
                written total-price quote, fees and taxes included, before any work begins.
              </p>
              <ul className="space-y-2.5 text-gray-700">
                <li className="flex items-start gap-2.5">
                  <i className="ri-checkbox-circle-fill text-green-600 mt-0.5" aria-hidden="true" />
                  <span>Chain, belt and wall-mount openers, repaired or installed</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <i className="ri-checkbox-circle-fill text-green-600 mt-0.5" aria-hidden="true" />
                  <span>Smart Wi-Fi openers installed and set up on your phone</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <i className="ri-checkbox-circle-fill text-green-600 mt-0.5" aria-hidden="true" />
                  <span>Licensed &amp; insured, with a 1-year parts and labor warranty</span>
                </li>
              </ul>
            </div>
            <HeroQuoteForm
              variant="light"
              heading="Get Your Free Opener Quote"
              subheading="A few quick fields. No obligation."
              formName="Opener Quote Form"
              formType="opener_quote_form"
              serviceOptions={OPENER_SERVICE_OPTIONS}
              messagePlaceholder="e.g. Opener hums but the door won't move"
            />
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-purple-900 text-white">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Need Opener Repair?
            </h2>
            <p className="text-xl mb-8 text-purple-100">
              Professional service — call to check current scheduling
            </p>
            {/* These were <button>s with no action; now real links. */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+19145576816"
                data-track-source="opener_repair_bottom_cta"
                onClick={() => trackPhoneClick('914-557-6816', 'opener_repair_bottom_cta')}
                className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-4 text-lg rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 inline-flex items-center justify-center whitespace-nowrap"
              >
                <i className="ri-phone-fill mr-2" aria-hidden="true"></i>
                Call: (914) 557-6816
              </a>
              <a
                href="/book-now/"
                onClick={() => trackBookNowClick('opener_repair_bottom_cta')}
                className="bg-purple-600 text-white hover:bg-purple-700 px-8 py-4 text-lg rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 inline-flex items-center justify-center whitespace-nowrap"
              >
                <i className="ri-calendar-line mr-2" aria-hidden="true"></i>
                Schedule Repair
              </a>
            </div>
          </div>
        </section>

        {/* Visible FAQ (2026-12-01): the FAQPage schema above had no visible
            counterpart on this page. Native <details> keeps every answer in the
            prerendered HTML and works with the keyboard. */}
        <section className="py-8 md:py-12 bg-gray-50">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 text-center">Opener Repair &amp; Installation FAQ</h2>
            <div className="space-y-3">
              {faqs.map((faq) => (
                <details key={faq.question} className="group bg-white rounded-xl border border-gray-200 overflow-hidden">
                  <summary className="cursor-pointer list-none px-6 py-4 flex items-center justify-between gap-4 font-semibold text-gray-900 hover:bg-gray-50">
                    <span>{faq.question}</span>
                    <i className="ri-arrow-down-s-line text-xl text-orange-500 flex-shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="px-6 pb-5 pt-4 text-gray-600 leading-relaxed border-t border-gray-100">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <GuideLinks
        title="Opener Guides & Answers"
        links={[
          { label: 'How to Fix a Garage Door Opener', href: '/blog/how-to-fix-garage-door-opener/' },
          { label: 'Repair or Replace Your Opener?', href: '/blog/repair-or-replace-garage-door-opener/' },
          { label: 'Opener Not Working After a Power Outage', href: '/blog/garage-door-opener-not-working-after-power-outage/' },
          { label: 'Chain Drive vs Belt Drive Openers', href: '/blog/chain-drive-vs-belt-drive-opener/' },
          { label: 'Quiet Openers for Attached Garages', href: '/blog/quiet-garage-door-openers-attached-garages/' },
        ]}
      />
      <RelatedServices />
      <ServiceAreaLinks 
        serviceType="opener"
        title="Opener Repair Services in Your Area"
        showDescription={true}
        maxLinks={12}
      />
      <Footer />
    </div>
  );
}
