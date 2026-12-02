import { ArrowRight, Check, ExternalLink, MapPin, Phone, ShieldCheck, Star } from 'lucide-react';
import { ResponsiveImage } from '../components/ResponsiveImage';
import { BUSINESS_INFO, SERVICES_CATALOG, SITE_IMAGES } from '../data/siteData';
import type { ServiceKind } from '../utils/estimateCalculator';
import type { PageRoute } from '../utils/validation';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  onSelectServiceForEstimate: (service: ServiceKind) => void;
}

export function HomePage({ onNavigate, onSelectServiceForEstimate }: HomePageProps) {
  const featuredServices = SERVICES_CATALOG.slice(0, 4);

  return (
    <div>
      {/* Hero Split Section */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-8 pb-10 lg:pt-12 lg:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between bg-white border border-[#DCE2DC] rounded-2xl p-6 sm:p-8 lg:p-10">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#4A5951]">
                <span className="whitespace-nowrap">Wichita Falls, TX</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-[#18221D] font-semibold whitespace-nowrap">
                  <Star className="w-3.5 h-3.5 text-[#D97706] fill-[#D97706]" aria-hidden="true" />
                  <span className="font-mono tabular-nums">{BUSINESS_INFO.rating}</span>
                  <span>({BUSINESS_INFO.reviewCount} Google Reviews)</span>
                </span>
                <span className="hidden sm:inline" aria-hidden="true">·</span>
                <span className="whitespace-nowrap">{BUSINESS_INFO.addressLine}</span>
              </div>

              <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-[#111C17] text-balance">
                Safe tree removal and canopy care across Wichita Falls.
              </h1>

              <p className="text-base sm:text-[17px] leading-relaxed text-[#44524B] max-w-[54ch]">
                Greg&apos;s Custom Tree Services handles technical takedowns, seasonal oak and pecan pruning, stump grinding, and storm limb recovery—with full debris haul-off included on every yard.
              </p>
            </div>

            <div className="pt-8 mt-8 border-t border-[#E6ECE7] flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#D97706] hover:bg-[#B45309] text-white font-semibold text-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E]"
              >
                <span>Request Free Estimate</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={BUSINESS_INFO.telHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg border border-[#CFD7D0] bg-[#F7F8F6] hover:bg-[#EDF1ED] text-[#111C17] font-mono tabular-nums font-semibold text-sm transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4 text-[#1B4D3E]" aria-hidden="true" />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] sm:min-h-[360px] rounded-2xl overflow-hidden border border-[#DCE2DC] bg-[#182820]">
              <ResponsiveImage
                src={SITE_IMAGES.hero.src}
                alt={SITE_IMAGES.hero.alt}
                variant="dark"
                className="w-full h-full min-h-[280px] sm:min-h-[360px]"
                fallbackLabel="Greg's Custom Tree Services — Wichita Falls Crew"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/85 via-black/50 to-transparent"
              />
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-xs text-white/95">
                <span className="font-medium">Harnessed Climber &amp; Sectional Rigging</span>
                <span className="font-mono tabular-nums">{BUSINESS_INFO.hoursEmergency}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-[#DCE2DC] rounded-xl p-5">
            <div className="text-xs font-medium text-[#526058]">Verified Customer Rating</div>
            <div className="mt-1.5 flex items-baseline gap-2">
              <span className="font-mono tabular-nums text-2xl font-bold text-[#111C17]">5.0</span>
              <span className="text-sm text-[#44524B]">from 16 Google Reviews</span>
            </div>
          </div>

          <div className="bg-white border border-[#DCE2DC] rounded-xl p-5">
            <div className="text-xs font-medium text-[#526058]">Local Dispatch Shop</div>
            <div className="mt-1.5 font-display text-lg font-semibold text-[#111C17]">
              {BUSINESS_INFO.addressLine}
            </div>
            <div className="text-xs text-[#526058] mt-0.5">{BUSINESS_INFO.cityStateZip}</div>
          </div>

          <div className="bg-white border border-[#DCE2DC] rounded-xl p-5">
            <div className="text-xs font-medium text-[#526058]">Direct Estimate Line</div>
            <a
              href={BUSINESS_INFO.telHref}
              className="mt-1.5 inline-block font-mono tabular-nums text-2xl font-bold text-[#1B4D3E] hover:underline"
            >
              {BUSINESS_INFO.phoneDisplay}
            </a>
          </div>

          <div className="bg-white border border-[#DCE2DC] rounded-xl p-5">
            <div className="text-xs font-medium text-[#526058]">Clean Yard Standard</div>
            <div className="mt-1.5 font-display text-lg font-semibold text-[#111C17]">
              100% Debris Haul-Off
            </div>
            <div className="text-xs text-[#526058] mt-0.5">Brush chipped, lawn raked clean</div>
          </div>
        </div>
      </section>

      {/* Capabilities Asymmetric Bento Grid */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 lg:py-16 border-t border-[#E1E6E2]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium text-[#1B4D3E]">Core Capabilities</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111C17] text-balance">
              Complete tree care built for North Texas weather and mature residential lots.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B4D3E] hover:text-[#143B2F] whitespace-nowrap shrink-0"
          >
            <span>Explore Services &amp; Estimate Calculator</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {featuredServices.map((service, idx) => {
            const isWide = idx === 0 || idx === 3;
            return (
              <article
                key={service.id}
                className={`bg-white border border-[#DCE2DC] rounded-2xl overflow-hidden flex flex-col justify-between ${
                  isWide ? 'lg:col-span-2' : 'lg:col-span-1'
                }`}
              >
                <div className={`grid grid-cols-1 ${isWide ? 'md:grid-cols-12' : ''} h-full`}>
                  <div className={`${isWide ? 'md:col-span-5' : ''} aspect-[4/3] md:aspect-auto md:min-h-[240px] bg-[#EDF1ED]`}>
                    <ResponsiveImage
                      src={service.image.src}
                      alt={service.image.alt}
                      imgClassName={service.image.imgClassName}
                      className="w-full h-full object-cover"
                      fallbackLabel={service.title}
                    />
                  </div>
                  <div className={`${isWide ? 'md:col-span-7' : ''} p-6 flex flex-col justify-between gap-5`}>
                    <div className="space-y-3">
                      <h3 className="font-display text-xl font-bold text-[#111C17]">
                        {service.index}. {service.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#44524B]">
                        {service.summary}
                      </p>
                      <ul className="space-y-1.5 pt-1">
                        {service.deliverables.slice(0, 2).map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs text-[#313D37]">
                            <Check className="w-3.5 h-3.5 text-[#1B4D3E] shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-[#EDF1ED] flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          onSelectServiceForEstimate(service.id);
                          onNavigate('services');
                        }}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B4D3E] hover:text-[#D97706] transition-colors"
                      >
                        <span>Estimate {service.title.split('&')[0].trim()}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Proof & Local Dispatch Section */}
      <section className="bg-[#111C17] text-[#E6ECE7]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-2 text-xs font-medium text-[#F59E0B]">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Wichita Falls &amp; Wichita County Service</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white text-balance">
                5.0-star workmanship backed by 16 local Google reviews.
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#B4C1B8] max-w-[58ch]">
                Homeowners from Country Club and Faith Village to Burkburnett and Iowa Park rely on Greg&apos;s Custom Tree Services for straightforward pricing, safe rigging around roofs and utility drops, and spotless yard cleanup when the truck pulls away.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white text-[#111C17] hover:bg-[#EDF1ED] text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <MapPin className="w-4 h-4 text-[#1B4D3E]" aria-hidden="true" />
                  <span>View Location &amp; 16 Reviews on Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#526058]" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('work')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#31473C] text-white hover:bg-[#1A2B23] text-sm font-medium transition-colors whitespace-nowrap"
                >
                  <span>Browse Recent Wichita Falls Jobs</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#192821] border border-[#293D33] rounded-2xl p-6 sm:p-7 space-y-5">
              <div>
                <div className="text-xs text-[#9FB0A5]">Serving Greater Wichita Falls</div>
                <div className="mt-1 font-display text-xl font-bold text-white">
                  {BUSINESS_INFO.fullAddress}
                </div>
              </div>
              <div className="h-px bg-[#293D33]" />
              <div className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-[#D1DCD5]">
                {BUSINESS_INFO.serviceAreas.slice(0, 8).map((area) => (
                  <div key={area} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" aria-hidden="true" />
                    <span>{area}</span>
                  </div>
                ))}
              </div>
              <div className="h-px bg-[#293D33]" />
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs text-[#9FB0A5]">Fast phone quotes</span>
                <a
                  href={BUSINESS_INFO.telHref}
                  className="font-mono tabular-nums text-base font-bold text-[#F59E0B] hover:underline"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
