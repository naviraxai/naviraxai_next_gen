'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import {
  LIMITS,
  isFreeMail,
  normalize,
  serviceOptions,
  validate,
  type ContactErrors
} from '@/lib/contact-schema';
import { track } from '@/lib/analytics';
import { LeadError, submitLead } from '@/lib/leads';

type Status = 'idle' | 'submitting' | 'success' | 'error';

export function ContactForm() {
  const started = useRef(false);
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<ContactErrors>({});
  const [serverMsg, setServerMsg] = useState('');
  const [service, setService] = useState('');
  const [email, setEmail] = useState('');
  const [msgLen, setMsgLen] = useState(0);

  // Pre-select a service when arriving from /contact?service=<slug>
  useEffect(() => {
    const s = new URLSearchParams(window.location.search).get('service');
    if (s && serviceOptions.some((o) => o.value === s)) setService(s);
  }, []);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = normalize(Object.fromEntries(new FormData(form)));
    const v = validate(data);
    setErrors(v);
    if (Object.keys(v).length) {
      const first = form.querySelector<HTMLElement>(`[name="${Object.keys(v)[0]}"]`);
      first?.focus();
      return;
    }
    // Honeypot filled: behave as success without storing anything.
    if (data.website) {
      setStatus('success');
      return;
    }
    setStatus('submitting');
    setServerMsg('');
    try {
      await submitLead(data);
      track('generate_lead', { service: data.service, form: 'contact' });
      setStatus('success');
      form.reset();
      setService('');
      setEmail('');
      setMsgLen(0);
    } catch (err) {
      console.error('[lead] submit failed', err);
      track('lead_error', { service: data.service });
      setServerMsg(
        err instanceof LeadError ? err.message : 'We could not send your message. Please check your connection and try again.'
      );
      setStatus('error');
    }
  };

  const onFirstFocus = () => {
    if (started.current) return;
    started.current = true;
    track('form_start', { form: 'contact' });
  };

  // Clear a field's error as soon as the user edits it.
  const onFieldInput = (e: React.FormEvent<HTMLFormElement>) => {
    const name = (e.target as HTMLInputElement).name as keyof ContactErrors;
    if (name && errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  if (status === 'success') {
    return (
      <div className="form-success" role="status" aria-live="polite">
        <span className="success-icon">
          <Icon name="check" size={32} />
        </span>
        <h3>Thank you. Your inquiry has been received.</h3>
        <p>A member of the Navirax AI team will review your message and reply to the email address you provided.</p>
        <Button variant="secondary" onClick={() => setStatus('idle')}>
          Send another inquiry
        </Button>
      </div>
    );
  }

  const field = (name: keyof ContactErrors) => ({
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined
  });
  const err = (name: keyof ContactErrors) =>
    errors[name] ? (
      <p className="field-error" id={`${name}-error`}>
        {errors[name]}
      </p>
    ) : null;

  return (
    <form className="contact-form" onSubmit={onSubmit} onFocus={onFirstFocus} onInput={onFieldInput} noValidate aria-busy={status === 'submitting'}>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="name">
            Full name <span className="req" aria-hidden="true">*</span>
          </label>
          <input id="name" name="name" type="text" autoComplete="name" required maxLength={LIMITS.name} placeholder="Jane Doe" {...field('name')} />
          {err('name')}
        </div>

        <div className="field">
          <label htmlFor="email">
            Business email <span className="req" aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={LIMITS.email}
            placeholder="jane@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            {...field('email')}
          />
          {err('email')}
          {!errors.email && email && isFreeMail(email) && (
            <p className="field-hint">A company email helps us respond faster, but personal email is fine too.</p>
          )}
        </div>

        <div className="field">
          <label htmlFor="company">
            Company name <span className="req" aria-hidden="true">*</span>
          </label>
          <input id="company" name="company" type="text" autoComplete="organization" required maxLength={LIMITS.company} placeholder="Company Ltd." {...field('company')} />
          {err('company')}
        </div>

        <div className="field">
          <label htmlFor="phone">
            Phone number <span className="opt">(optional)</span>
          </label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={LIMITS.phone} placeholder="+91 98765 43210" {...field('phone')} />
          {err('phone')}
        </div>

        <div className="field field-full">
          <label htmlFor="service">
            Service interested in <span className="req" aria-hidden="true">*</span>
          </label>
          <div className="select-wrap">
            <select id="service" name="service" required value={service} onChange={(e) => setService(e.target.value)} {...field('service')}>
              <option value="" disabled>
                Select a service
              </option>
              {serviceOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
          {err('service')}
        </div>

        <div className="field field-full">
          <label htmlFor="message">
            Project description <span className="req" aria-hidden="true">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={6}
            required
            maxLength={LIMITS.message}
            placeholder="Tell us about your goals, current challenges, timeline and anything else that would help us understand your project."
            onChange={(e) => setMsgLen(e.target.value.length)}
            {...field('message')}
          />
          <div className="field-meta">
            {err('message')}
            <span className="counter">
              {msgLen}/{LIMITS.message}
            </span>
          </div>
        </div>

        {/* Honeypot: hidden from people, visible to naive bots */}
        <div className="hp" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="field field-full">
          <label className="consent">
            <input type="checkbox" name="consent" value="true" required {...field('consent')} />
            <span>
              I agree that Navirax AI may use the information I provide to respond to my inquiry, as described in the{' '}
              <Link href="/privacy-policy">Privacy Policy</Link>. <span className="req" aria-hidden="true">*</span>
            </span>
          </label>
          {err('consent')}
        </div>
      </div>

      <p className="privacy-note">
        <Icon name="lock" size={16} />
        Your details are used only to reply to this inquiry. We do not sell your data or add you to marketing lists without your permission.
      </p>

      {status === 'error' && serverMsg && (
        <p className="form-alert" role="alert">
          {serverMsg}
        </p>
      )}

      <Button type="submit" size="lg" arrow disabled={status === 'submitting'} className="submit-btn">
        {status === 'submitting' ? 'Sending…' : 'Send Inquiry'}
      </Button>
    </form>
  );
}
