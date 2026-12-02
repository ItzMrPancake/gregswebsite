import { useMemo, useState } from 'react';
import { ArrowRight, Calculator, Check, Phone } from 'lucide-react';
import { ResponsiveImage } from '../components/ResponsiveImage';
import { BUSINESS_INFO, SERVICES_CATALOG } from '../data/siteData';
import {
  calculateEstimateRange,
  SERVICE_LABELS,
  SIZE_LABELS,
  type ServiceKind,
  type TreeSizeTier,
} from '../utils/estimateCalculator';
import type { PageRoute } from '../utils/validation';

interface ServicesPageProps {
  initialService: ServiceKind;
  onNavigate: (route: PageRoute) => void;
  onApplyCalculatorToContact: (serviceLabel: string, scopeSummary: string) => void;
}

export function ServicesPage({
  initialService,
  onNavigate,
  onApplyCalculatorToContact,
}: ServicesPageProps) {
  const [selectedService, setSelectedService] = useState<ServiceKind>(initialService);
  const [quantity, setQuantity] = useState<number>(1);
  const [size, setSize] = useState<TreeSizeTier>('medium');
  const [nearStructures, setNearStructures] = useState<boolean>(false);
  const [haulDebris, setHaulDebris] = useState<boolean>(true);
  const [emergencyDispatch, setEmergencyDispatch] = useState<boolean>(false);

  const estimate = useMemo(
    () =>
      calculateEstimateRange({
        service: selectedService,
        quantity,
        size,
        nearStructures,
        haulDebris,
        emergencyDispatch,
      }),
    [selectedService, quantity, size, nearStructures, haulDebris, emergencyDispatch],
  );

  const handleSendToEstimateForm = () => {
    onApplyCalculatorToContact(estimate.serviceLabel, estimate.summaryText);
    onNavigate('contact');
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 lg:py-14 space-y-14">
      {/* Page Intro */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 border-b border-[#DCE2DC]">
        <div className="lg:col-span-8 space-y-3">
          <div className="text-xs font-medium text-[#1B4D3E]">
            Tree Services · Wichita Falls, TX
          </div>
          <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.1] tracking-tight text-[#111C17] text-balance">
            Residential &amp; commercial tree work done cleanly from canopy to curb.
          </h1>
          <p className="text-base text-[#44524B] max-w-[60ch]">
            Every job starts with an honest walk-through at your property. Review our five core services below or build a quick ballpark range on-site before requesting your free written quote.
          </p>
        </div>
        <div className="lg:col-span-4 flex lg:justify-end">
          <a
            href={BUSINESS_INFO.telHref}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#CFD7D0] bg-white hover:bg-[#EDF1ED] text-[#111C17] font-mono tabular-nums text-sm font-semibold transition-colors whitespace-nowrap"
          >
            <Phone className="w-4 h-4 text-[#1B4D3E]" aria-hidden="true" />
            <span>Speak with Greg: {BUSINESS_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Interactive On-Site Estimate Range Calculator */}
      <section
        aria-labelledby="estimator-heading"
        className="bg-white border border-[#DCE2DC] rounded-2xl p-6 sm:p-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[#1B4D3E]">
                <Calculator className="w-4 h-4" aria-hidden="true" />
                <span>On-Site Ballpark Estimator (No Account Needed)</span>
              </div>
              <h2 id="estimator-heading" className="font-display text-2xl font-bold text-[#111C17]">
                Preview your project scope
              </h2>
              <p className="text-sm text-[#526058]">
                Select the service, count, and yard conditions for an instant Wichita Falls ballpark range. Exact pricing is always confirmed free on-site.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <span className="block text-xs font-semibold text-[#313D37] mb-2">
                  1. Select Primary Service
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {(Object.keys(SERVICE_LABELS) as ServiceKind[]).map((key) => {
                    const active = selectedService === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setSelectedService(key)}
                        aria-pressed={active}
                        className={`px-3.5 py-2.5 rounded-lg text-left text-xs font-semibold border transition-colors whitespace-nowrap truncate ${
                          active
                            ? 'bg-[#1B4D3E] text-white border-[#1B4D3E]'
                            : 'bg-[#F7F8F6] text-[#313D37] border-[#DCE2DC] hover:border-[#9EB0A3]'
                        }`}
                      >
                        {SERVICE_LABELS[key]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="calc-quantity" className="block text-xs font-semibold text-[#313D37] mb-1.5">
                    2. Number of Trees / Stumps
                  </label>
                  <select
                    id="calc-quantity"
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    className="w-full h-11 px-3 rounded-lg border border-[#CFD7D0] bg-[#F7F8F6] text-sm font-mono tabular-nums text-[#111C17] focus-visible:outline-2 focus-visible:outline-[#1B4D3E]"
                  >
                    {[1, 2, 3, 4, 5, 6].map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? 'Unit' : 'Units'}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="calc-size" className="block text-xs font-semibold text-[#313D37] mb-1.5">
                    3. Approximate Size / Height
                  </label>
                  <select
                    id="calc-size"
                    value={size}
                    onChange={(e) => setSize(e.target.value as TreeSizeTier)}
                    className="w-full h-11 px-3 rounded-lg border border-[#CFD7D0] bg-[#F7F8F6] text-sm text-[#111C17] focus-visible:outline-2 focus-visible:outline-[#1B4D3E]"
                  >
                    {(Object.keys(SIZE_LABELS) as TreeSizeTier[]).map((tier) => (
                      <option key={tier} value={tier}>
                        {SIZE_LABELS[tier]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-[#313D37] mb-2">
                  4. Site &amp; Access Factors
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <label className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg border border-[#DCE2DC] bg-[#F7F8F6] text-xs font-medium text-[#18221D] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={nearStructures}
                      onChange={(e) => setNearStructures(e.target.checked)}
                      className="w-4 h-4 accent-[#1B4D3E]"
                    />
                    <span>Near roof or lines</span>
                  </label>

                  <label className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg border border-[#DCE2DC] bg-[#F7F8F6] text-xs font-medium text-[#18221D] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={haulDebris}
                      onChange={(e) => setHaulDebris(e.target.checked)}
                      className="w-4 h-4 accent-[#1B4D3E]"
                    />
                    <span>Full haul-off &amp; rake</span>
                  </label>

                  <label className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg border border-[#DCE2DC] bg-[#F7F8F6] text-xs font-medium text-[#18221D] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={emergencyDispatch}
                      onChange={(e) => setEmergencyDispatch(e.target.checked)}
                      className="w-4 h-4 accent-[#1B4D3E]"
                    />
                    <span>Urgent storm priority</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Calculator Output Panel */}
          <div className="lg:col-span-5 bg-[#111C17] text-[#E6ECE7] rounded-xl p-6 sm:p-7 space-y-6">
            <div>
              <div className="text-xs text-[#9FB0A5]">Estimated On-Site Range</div>
              <div
                data-testid="estimate-range-output"
                className="mt-2 font-mono tabular-nums text-3xl sm:text-4xl font-bold text-white"
              >
                ${estimate.low.toLocaleString('en-US')} – ${estimate.high.toLocaleString('en-US')}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#B4C1B8]">
                Includes crew labor, rigging gear, and Wichita Falls local dispatch. Final written price is confirmed after Greg inspects tree access in person.
              </p>
            </div>

            <div className="pt-4 border-t border-[#293D33] space-y-2 text-xs text-[#D1DCD5]">
              <div className="font-semibold text-white">Selected Scope Summary</div>
              <p className="leading-relaxed text-[#B4C1B8]">{estimate.summaryText}</p>
            </div>

            <button
              type="button"
              onClick={handleSendToEstimateForm}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <span>Lock In &amp; Request On-Site Quote</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Complete 5-Service Detailed Editorial List */}
      <section className="space-y-8">
        <div className="space-y-1.5">
          <h2 className="font-display text-2xl font-bold text-[#111C17]">
            Full Service Specifications
          </h2>
          <p className="text-sm text-[#526058]">
            Practical methods, clean execution, and transparent deliverables for every job.
          </p>
        </div>

        <div className="space-y-6">
          {SERVICES_CATALOG.map((service, idx) => {
            const imageFirst = idx % 2 === 0;
            return (
              <article
                key={service.id}
                className="bg-white border border-[#DCE2DC] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
              >
                <div
                  className={`lg:col-span-5 aspect-[4/3] lg:aspect-auto min-h-[240px] bg-[#EDF1ED] ${
                    imageFirst ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <ResponsiveImage
                    src={service.image.src}
                    alt={service.image.alt}
                    imgClassName={service.image.imgClassName}
                    className="w-full h-full object-cover"
                    fallbackLabel={service.title}
                  />
                </div>

                <div
                  className={`lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6 ${
                    imageFirst ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="text-xs font-medium text-[#1B4D3E]">{service.subtitle}</div>
                    <h3 className="font-display text-2xl font-bold text-[#111C17]">
                      {service.index}. {service.title}
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed text-[#44524B]">
                      {service.summary}
                    </p>
                    <ul className="space-y-2 pt-2">
                      {service.deliverables.map((point) => (
                        <li key={point} className="flex items-start gap-2.5 text-sm text-[#18221D]">
                          <Check className="w-4 h-4 text-[#1B4D3E] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#E6ECE7] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-[#526058]">
                      <span className="font-semibold text-[#18221D]">Best for:</span> {service.idealFor}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        onApplyCalculatorToContact(SERVICE_LABELS[service.id], `${SERVICE_LABELS[service.id]} inquiry`);
                        onNavigate('contact');
                      }}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#1B4D3E] hover:bg-[#143B2F] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Schedule Free Estimate</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
