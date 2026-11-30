import { useEffect, useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  MessageSquare,
  Phone,
  Printer,
  Star,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';
import {
  buildEstimateTicketText,
  buildSmsHref,
  formatUsPhone,
  validateEstimateForm,
  type EstimateFormErrors,
  type EstimateFormValues,
} from '../utils/validation';

interface ContactPageProps {
  prefillService: string;
  prefillDetails: string;
}

const SERVICE_OPTIONS = [
  'Tree Removal',
  'Trimming & Crown Pruning',
  'Stump Grinding',
  'Storm Cleanup',
  'Lot & Brush Clearing',
];

export function ContactPage({ prefillService, prefillDetails }: ContactPageProps) {
  const [values, setValues] = useState<EstimateFormValues>({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    service: prefillService || 'Tree Removal',
    details: prefillDetails || '',
  });
  const [errors, setErrors] = useState<EstimateFormErrors>({});
  const [submittedValues, setSubmittedValues] = useState<EstimateFormValues | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (prefillService || prefillDetails) {
      setValues((prev) => ({
        ...prev,
        service: prefillService || prev.service,
        details: prefillDetails || prev.details,
      }));
    }
  }, [prefillService, prefillDetails]);

  const updateField = <K extends keyof EstimateFormValues>(field: K, value: EstimateFormValues[K]) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof EstimateFormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateEstimateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const normalized: EstimateFormValues = {
      ...values,
      phone: formatUsPhone(values.phone),
    };
    setErrors({});
    setSubmittedValues(normalized);
    setCopied(false);
  };

  const handleCopyTicket = async () => {
    if (!submittedValues) return;
    const text = buildEstimateTicketText(submittedValues);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 lg:py-14 space-y-10">
      {/* Page Intro */}
      <div className="space-y-3 pb-8 border-b border-[#DCE2DC] max-w-3xl">
        <div className="text-xs font-medium text-[#1B4D3E]">
          Contact &amp; Free On-Site Estimate
        </div>
        <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.1] tracking-tight text-[#111C17] text-balance">
          Call directly or build your on-site quote request.
        </h1>
        <p className="text-base text-[#44524B]">
          Everything runs cleanly on-site with no login or third-party account required. Call <a href={BUSINESS_INFO.telHref} className="font-mono tabular-nums font-semibold text-[#1B4D3E] underline underline-offset-4">{BUSINESS_INFO.phoneDisplay}</a> or complete the scope card below to text or copy your details straight to Greg.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Direct Dispatch Info */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="bg-[#111C17] text-[#E6ECE7] rounded-2xl p-6 sm:p-7 space-y-6">
            <div>
              <div className="text-xs text-[#9FB0A5]">Direct Dispatch Line</div>
              <a
                href={BUSINESS_INFO.telHref}
                className="mt-1.5 inline-flex items-center gap-2.5 font-mono tabular-nums text-2xl sm:text-3xl font-bold text-white hover:text-[#F59E0B] transition-colors"
              >
                <Phone className="w-6 h-6 text-[#F59E0B]" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <p className="mt-2 text-xs text-[#B4C1B8]">
                Fastest way to schedule an estimate or request urgent storm cleanup.
              </p>
            </div>

            <div className="h-px bg-[#293D33]" />

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="font-semibold text-white">Local Shop Address</div>
                  <div className="text-[#B4C1B8]">{BUSINESS_INFO.addressLine}</div>
                  <div className="text-[#B4C1B8]">{BUSINESS_INFO.cityStateZip}</div>
                  <a
                    href={BUSINESS_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#F59E0B] hover:underline"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="font-semibold text-white">Operating Hours</div>
                  <div className="text-[#B4C1B8]">{BUSINESS_INFO.hoursPrimary}</div>
                  <div className="text-[#B4C1B8]">{BUSINESS_INFO.hoursEmergency}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Star className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="font-semibold text-white">
                    <span className="font-mono tabular-nums">{BUSINESS_INFO.rating}</span> Rating ({BUSINESS_INFO.reviewCount} Google Reviews)
                  </div>
                  <a
                    href={BUSINESS_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#B4C1B8] hover:text-white underline underline-offset-4"
                  >
                    Read customer reviews on Google Maps
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-[#DCE2DC] rounded-2xl p-6 space-y-3">
            <h2 className="font-display text-base font-bold text-[#111C17]">
              Service Coverage Radius
            </h2>
            <p className="text-sm text-[#44524B]">
              Serving residential yards, rental properties, and commercial lots across:
            </p>
            <div className="text-xs leading-relaxed text-[#313D37]">
              {BUSINESS_INFO.serviceAreas.join(' · ')}
            </div>
          </div>
        </aside>

        {/* Right Column: On-Site Quote Builder Form / Confirmation */}
        <section aria-labelledby="quote-form-heading" className="lg:col-span-7">
          {submittedValues ? (
            <div
              data-testid="estimate-confirmation"
              className="bg-white border border-[#DCE2DC] rounded-2xl p-6 sm:p-8 space-y-6"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-[#E8F2EC] text-[#1B4D3E] flex items-center justify-center shrink-0">
                  <Check className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <h2 className="font-display text-2xl font-bold text-[#111C17]">
                    Estimate Summary Ready
                  </h2>
                  <p className="text-sm text-[#44524B]">
                    Your request ticket is formatted below. Send it right away by text message to {BUSINESS_INFO.phoneDisplay}, copy it, or call directly.
                  </p>
                </div>
              </div>

              <pre className="bg-[#F7F8F6] border border-[#DCE2DC] rounded-xl p-4 text-xs sm:text-sm font-mono whitespace-pre-wrap text-[#18221D] leading-relaxed">
                {buildEstimateTicketText(submittedValues)}
              </pre>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={buildSmsHref(BUSINESS_INFO.phoneDigits, submittedValues)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>Text Scope to {BUSINESS_INFO.phoneDisplay}</span>
                </a>

                <a
                  href={BUSINESS_INFO.telHref}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#1B4D3E] hover:bg-[#143B2F] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyTicket}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-[#CFD7D0] bg-white hover:bg-[#F7F8F6] text-sm font-medium text-[#111C17] transition-colors whitespace-nowrap"
                >
                  <Copy className="w-4 h-4 text-[#1B4D3E]" aria-hidden="true" />
                  <span>{copied ? 'Copied Summary' : 'Copy Summary'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-[#CFD7D0] bg-white hover:bg-[#F7F8F6] text-sm font-medium text-[#111C17] transition-colors whitespace-nowrap"
                >
                  <Printer className="w-4 h-4 text-[#526058]" aria-hidden="true" />
                  <span>Print Quote Ticket</span>
                </button>
              </div>

              <div className="pt-4 border-t border-[#E6ECE7] flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setSubmittedValues(null)}
                  className="text-sm font-semibold text-[#1B4D3E] hover:underline"
                >
                  Edit Scope Details
                </button>
                <span className="text-xs text-[#526058]">100% On-Site · No Data Stored Externally</span>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-white border border-[#DCE2DC] rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <div className="space-y-1">
                <h2 id="quote-form-heading" className="font-display text-2xl font-bold text-[#111C17]">
                  Build Your Free Estimate Request
                </h2>
                <p className="text-sm text-[#526058]">
                  Fill in your yard details to generate an instant call-ready or text-ready estimate summary.
                </p>
                {prefillDetails && (
                  <p className="text-xs font-medium text-[#1B4D3E] pt-1">
                    Scope pre-filled from estimator: {prefillService}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="est-name" className="block text-xs font-semibold text-[#313D37] mb-1.5">
                    Your Name <span className="text-[#B91C1C]">*</span>
                  </label>
                  <input
                    id="est-name"
                    type="text"
                    value={values.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder="e.g. Jordan Miller"
                    aria-invalid={Boolean(errors.fullName)}
                    className="w-full h-11 px-3.5 rounded-lg border border-[#CFD7D0] bg-[#F7F8F6] text-sm text-[#111C17] focus-visible:outline-2 focus-visible:outline-[#1B4D3E]"
                  />
                  {errors.fullName && (
                    <p role="alert" className="mt-1 text-xs font-medium text-[#B91C1C]">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="est-phone" className="block text-xs font-semibold text-[#313D37] mb-1.5">
                    Callback Phone <span className="text-[#B91C1C]">*</span>
                  </label>
                  <input
                    id="est-phone"
                    type="tel"
                    value={values.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="940-555-0192"
                    aria-invalid={Boolean(errors.phone)}
                    className="w-full h-11 px-3.5 rounded-lg border border-[#CFD7D0] bg-[#F7F8F6] text-sm font-mono text-[#111C17] focus-visible:outline-2 focus-visible:outline-[#1B4D3E]"
                  />
                  {errors.phone && (
                    <p role="alert" className="mt-1 text-xs font-medium text-[#B91C1C]">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="est-address" className="block text-xs font-semibold text-[#313D37] mb-1.5">
                    Street Address or Neighborhood <span className="text-[#B91C1C]">*</span>
                  </label>
                  <input
                    id="est-address"
                    type="text"
                    value={values.address}
                    onChange={(e) => updateField('address', e.target.value)}
                    placeholder="e.g. Faith Village, Wichita Falls"
                    aria-invalid={Boolean(errors.address)}
                    className="w-full h-11 px-3.5 rounded-lg border border-[#CFD7D0] bg-[#F7F8F6] text-sm text-[#111C17] focus-visible:outline-2 focus-visible:outline-[#1B4D3E]"
                  />
                  {errors.address && (
                    <p role="alert" className="mt-1 text-xs font-medium text-[#B91C1C]">
                      {errors.address}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="est-email" className="block text-xs font-semibold text-[#313D37] mb-1.5">
                    Email (Optional)
                  </label>
                  <input
                    id="est-email"
                    type="email"
                    value={values.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full h-11 px-3.5 rounded-lg border border-[#CFD7D0] bg-[#F7F8F6] text-sm text-[#111C17] focus-visible:outline-2 focus-visible:outline-[#1B4D3E]"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1 text-xs font-medium text-[#B91C1C]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="est-service" className="block text-xs font-semibold text-[#313D37] mb-1.5">
                  Primary Service Needed <span className="text-[#B91C1C]">*</span>
                </label>
                <select
                  id="est-service"
                  value={values.service}
                  onChange={(e) => updateField('service', e.target.value)}
                  aria-invalid={Boolean(errors.service)}
                  className="w-full h-11 px-3.5 rounded-lg border border-[#CFD7D0] bg-[#F7F8F6] text-sm text-[#111C17] focus-visible:outline-2 focus-visible:outline-[#1B4D3E]"
                >
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <p role="alert" className="mt-1 text-xs font-medium text-[#B91C1C]">
                    {errors.service}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="est-details" className="block text-xs font-semibold text-[#313D37] mb-1.5">
                  Tree Details, Gate Access &amp; Notes
                </label>
                <textarea
                  id="est-details"
                  rows={4}
                  value={values.details}
                  onChange={(e) => updateField('details', e.target.value)}
                  placeholder="Describe tree species, approximate height, fence gate width, or proximity to roof/power lines..."
                  className="w-full p-3.5 rounded-lg border border-[#CFD7D0] bg-[#F7F8F6] text-sm text-[#111C17] focus-visible:outline-2 focus-visible:outline-[#1B4D3E]"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <span>Prepare Estimate Request</span>
                </button>
                <span className="text-xs text-[#526058]">
                  Or call <a href={BUSINESS_INFO.telHref} className="font-mono font-semibold text-[#111C17] hover:underline">{BUSINESS_INFO.phoneDisplay}</a> now
                </span>
              </div>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
