import { services } from '@/content/services';
import { platform } from '@/content/platform';

/** Shared between the client form and Firestore rules (keep slugs lowercase-hyphenated). */
export const serviceOptions = [
  { value: platform.slug, label: `${platform.name} – platform demo / early access` },
  ...services.map((s) => ({ value: s.slug, label: s.name })),
  { value: 'partnership', label: 'Partnership or collaboration' },
  { value: 'other', label: 'Other / not sure yet' }
] as const;

export interface ContactPayload {
  name: string;
  email: string;
  company: string;
  phone: string;
  service: string;
  message: string;
  consent: boolean;
  website: string; // honeypot – must stay empty
}

export type ContactErrors = Partial<Record<keyof ContactPayload, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\d\s.-]{6,20}$/;
const FREE_MAIL = /@(gmail|yahoo|hotmail|outlook|live|icloud|aol|proton(mail)?)\./i;

export const LIMITS = { name: 100, email: 160, company: 140, phone: 20, message: 4000 } as const;

export function normalize(raw: Record<string, unknown>): ContactPayload {
  const s = (k: string) => (typeof raw[k] === 'string' ? (raw[k] as string).trim() : '');
  return {
    name: s('name'),
    email: s('email').toLowerCase(),
    company: s('company'),
    phone: s('phone'),
    service: s('service'),
    message: s('message'),
    consent: raw.consent === true || raw.consent === 'on' || raw.consent === 'true',
    website: s('website')
  };
}

export function validate(p: ContactPayload): ContactErrors {
  const e: ContactErrors = {};
  if (p.name.length < 2) e.name = 'Please enter your full name.';
  else if (p.name.length > LIMITS.name) e.name = 'Name is too long.';

  if (!EMAIL_RE.test(p.email) || p.email.length > LIMITS.email) e.email = 'Please enter a valid business email address.';

  if (p.company.length < 2) e.company = 'Please enter your company or organization name.';
  else if (p.company.length > LIMITS.company) e.company = 'Company name is too long.';

  if (p.phone && !PHONE_RE.test(p.phone)) e.phone = 'Please enter a valid phone number or leave it blank.';

  if (!serviceOptions.some((o) => o.value === p.service)) e.service = 'Please choose the service you are interested in.';

  if (p.message.length < 20) e.message = 'Please describe your project in at least 20 characters.';
  else if (p.message.length > LIMITS.message) e.message = `Please keep the description under ${LIMITS.message} characters.`;

  if (!p.consent) e.consent = 'Please confirm you agree to us processing your details to respond.';
  return e;
}

/** Soft hint only – free-mail addresses are accepted but flagged in the UI. */
export const isFreeMail = (email: string) => FREE_MAIL.test(email);
