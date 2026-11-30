export type PageRoute = 'home' | 'services' | 'work' | 'contact';

export interface EstimateFormValues {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  service: string;
  details: string;
}

export interface EstimateFormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  address?: string;
  service?: string;
}

export function parseRouteFromHash(hash: string): PageRoute {
  const cleaned = hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (cleaned === 'services') return 'services';
  if (cleaned === 'work' || cleaned === 'projects') return 'work';
  if (cleaned === 'contact' || cleaned === 'estimate') return 'contact';
  return 'home';
}

export function formatHashForRoute(route: PageRoute): string {
  return route === 'home' ? '#/' : `#/${route}`;
}

export function normalizeDigits(raw: string): string {
  return raw.replace(/\D/g, '');
}

export function isValidUsPhone(raw: string): boolean {
  const digits = normalizeDigits(raw);
  if (digits.length === 10) return true;
  if (digits.length === 11 && digits.startsWith('1')) return true;
  return false;
}

export function formatUsPhone(raw: string): string {
  const digits = normalizeDigits(raw);
  const ten = digits.length === 11 && digits.startsWith('1') ? digits.slice(1) : digits;
  if (ten.length !== 10) return raw.trim();
  return `(${ten.slice(0, 3)}) ${ten.slice(3, 6)}-${ten.slice(6)}`;
}

export function isValidEmailIfProvided(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

export function validateEstimateForm(values: EstimateFormValues): EstimateFormErrors {
  const errors: EstimateFormErrors = {};

  if (values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your name.';
  }
  if (!isValidUsPhone(values.phone)) {
    errors.phone = 'Enter a valid 10-digit phone number (e.g., 940-555-0192).';
  }
  if (!isValidEmailIfProvided(values.email)) {
    errors.email = 'Enter a valid email address or leave blank.';
  }
  if (values.address.trim().length < 4) {
    errors.address = 'Enter your street address or Wichita Falls neighborhood.';
  }
  if (!values.service.trim()) {
    errors.service = 'Please select the primary service needed.';
  }

  return errors;
}

export function buildEstimateTicketText(values: EstimateFormValues): string {
  const lines = [
    "FREE ESTIMATE REQUEST — Greg's Custom Tree Services",
    `Name: ${values.fullName.trim()}`,
    `Phone: ${formatUsPhone(values.phone)}`,
    values.email.trim() ? `Email: ${values.email.trim()}` : null,
    `Location: ${values.address.trim()}`,
    `Service: ${values.service.trim()}`,
    values.details.trim() ? `Scope & Notes: ${values.details.trim()}` : null,
  ].filter(Boolean);

  return lines.join('\n');
}

export function buildSmsHref(businessPhoneDigits: string, values: EstimateFormValues): string {
  const body = buildEstimateTicketText(values);
  return `sms:${businessPhoneDigits}?&body=${encodeURIComponent(body)}`;
}
