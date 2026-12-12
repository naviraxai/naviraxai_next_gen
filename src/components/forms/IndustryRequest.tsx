'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { track } from '@/lib/analytics';
import { normalize, validate, type ContactErrors } from '@/lib/contact-schema';
import { LeadError, submitLead } from '@/lib/leads';

type Status = 'closed' | 'open' | 'submitting' | 'success' | 'error';

/** "Don't see your industry?" – expandable request form that saves a lead. */
export function IndustryRequest() {
  const [status, setStatus] = useState<Status>('closed');
  const [errors, setErrors] = useState<ContactErrors & { industry?: string }>({});
  const [msg, setMsg] = useState('');

  const open = () => {
    setStatus('open');
    track('industry_request_open');
    setTimeout(() => document.getElementById('ir-industry')?.focus(), 50);
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const industry = (f.industry || '').trim();
    const challenge = (f.challenge || '').trim();
    const data = normalize({
      ...f,
      service: 'other',
      message: `[Industry request: ${industry}] ${challenge}`
    });
    const v: ContactErrors & { industry?: string } = validate(data);
    if (industry.length < 2) v.industry = 'Please tell us your industry.';
    if (challenge.length < 10) v.message = 'Please describe your challenge in a few words (at least 10 characters).';
    else delete v.message;
    setErrors(v);
    if (Object.keys(v).length) return;
    if (data.website) return setStatus('success');

    setStatus('submitting');
    try {
      await submitLead(data);
      track('generate_lead', { service: 'other', form: 'industry_request' });
      setStatus('success');
    } catch (err) {
      setMsg(err instanceof LeadError ? err.message : 'We could not send your request. Please try again.');
      setStatus('error');
    }
  };

  if (status === 'closed') {
    return (
      <button type="button" className="note-box ir-trigger" onClick={open} aria-expanded="false" aria-controls="industry-request">
        <Icon name="spark" size={20} />
        <span>
          <strong>Don&apos;t see your industry?</strong> The same AI, automation and engineering capabilities apply
          across many sectors. Tell us about your challenge and we will tell you honestly whether we can help.
        </span>
        <span className="ir-cta">
          Tell us <Icon name="arrow" size={16} />
        </span>
      </button>
    );
  }

  if (status === 'success') {
    return (
      <div className="note-box ir-box ir-success" role="status" aria-live="polite">
        <span className="success-icon">
          <Icon name="check" size={28} />
        </span>
        <h3>Thank you for telling us about your industry.</h3>
        <p>
          We have received your request and will review it personally. You will hear from us at the email address you
          provided, usually within two business days.
        </p>
      </div>
    );
  }

  const err = (k: string) =>
    (errors as Record<string, string | undefined>)[k] ? (
      <p className="field-error" id={`ir-${k}-error`}>
        {(errors as Record<string, string>)[k]}
      </p>
    ) : null;
  const inv = (k: string) => ({
    'aria-invalid': (errors as Record<string, string | undefined>)[k] ? true : undefined,
    'aria-describedby': (errors as Record<string, string | undefined>)[k] ? `ir-${k}-error` : undefined
  });

  return (
    <div className="note-box ir-box" id="industry-request">
      <div className="ir-head">
        <Icon name="spark" size={20} />
        <div>
          <h3>Tell us about your industry</h3>
          <p>Share a little about your sector and challenge. We will reply honestly about how we can help.</p>
        </div>
        <button type="button" className="ir-close" aria-label="Close" onClick={() => setStatus('closed')}>
          ×
        </button>
      </div>
      <form className="contact-form" onSubmit={onSubmit} noValidate aria-busy={status === 'submitting'}>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="ir-industry">Your industry *</label>
            <input id="ir-industry" name="industry" maxLength={80} placeholder="e.g. Manufacturing, Legal, Real estate" {...inv('industry')} />
            {err('industry')}
          </div>
          <div className="field">
            <label htmlFor="ir-name">Full name *</label>
            <input id="ir-name" name="name" autoComplete="name" maxLength={100} {...inv('name')} />
            {err('name')}
          </div>
          <div className="field">
            <label htmlFor="ir-email">Business email *</label>
            <input id="ir-email" name="email" type="email" autoComplete="email" maxLength={160} {...inv('email')} />
            {err('email')}
          </div>
          <div className="field">
            <label htmlFor="ir-company">Company name *</label>
            <input id="ir-company" name="company" autoComplete="organization" maxLength={140} {...inv('company')} />
            {err('company')}
          </div>
          <div className="field field-full">
            <label htmlFor="ir-challenge">What would you like to improve or automate? *</label>
            <textarea id="ir-challenge" name="challenge" rows={3} maxLength={3800} {...inv('message')} />
            {err('message')}
          </div>
          <div className="hp" aria-hidden="true">
            <label htmlFor="ir-website">Website</label>
            <input id="ir-website" name="website" tabIndex={-1} autoComplete="off" />
          </div>
          <div className="field field-full">
            <label className="consent">
              <input type="checkbox" name="consent" value="true" {...inv('consent')} />
              <span>
                I agree that Navirax AI may use these details to respond to me, as described in the{' '}
                <Link href="/privacy-policy">Privacy Policy</Link>.
              </span>
            </label>
            {err('consent')}
          </div>
        </div>
        {status === 'error' && msg && (
          <p className="form-alert" role="alert">
            {msg}
          </p>
        )}
        <Button type="submit" arrow disabled={status === 'submitting'} className="submit-btn">
          {status === 'submitting' ? 'Sending…' : 'Send request'}
        </Button>
      </form>
    </div>
  );
}
