'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { analyticsConfigured } from '@/lib/firebase';
import { disableAnalytics, readConsent, track, trackPageView, writeConsent, type Consent } from '@/lib/analytics';
import { captureAttribution } from '@/lib/leads';

/**
 * Handles analytics consent, SPA page views, CTA click tracking and
 * lead attribution. Renders the consent banner when a choice is needed.
 */
export function AnalyticsProvider() {
  const pathname = usePathname();
  const [consent, setConsent] = useState<Consent | null | 'unknown'>('unknown');

  useEffect(() => {
    captureAttribution();
    setConsent(readConsent());
    const onConsent = (e: Event) => setConsent((e as CustomEvent<Consent>).detail);
    const reopen = () => setConsent(null);
    window.addEventListener('navirax:consent', onConsent);
    window.addEventListener('navirax:open-consent', reopen);
    return () => {
      window.removeEventListener('navirax:consent', onConsent);
      window.removeEventListener('navirax:open-consent', reopen);
    };
  }, []);

  // Page views on every client-side navigation (after consent)
  useEffect(() => {
    if (consent === 'granted') trackPageView(pathname);
  }, [pathname, consent]);

  // CTA / outbound click tracking
  useEffect(() => {
    if (consent !== 'granted') return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a.btn, a.chip, a.card-link');
      if (!a) return;
      track('cta_click', {
        link_text: (a.textContent ?? '').trim().slice(0, 80),
        link_url: a.getAttribute('href') ?? '',
        page_path: window.location.pathname
      });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [consent]);

  if (!analyticsConfigured || consent !== null) return null;

  const choose = (v: Consent) => {
    writeConsent(v);
    if (v === 'denied') disableAnalytics();
  };

  return (
    <div className="consent-banner glass-panel" role="dialog" aria-live="polite" aria-label="Cookie consent">
      <p>
        We use Google Analytics cookies to understand how visitors use this site and improve it. No advertising
        cookies are used. See our <Link href="/privacy-policy#cookies">Privacy Policy</Link>.
      </p>
      <div className="consent-actions">
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => choose('denied')}>
          <span className="btn-label">Decline</span>
        </button>
        <button type="button" className="btn btn-primary btn-sm" onClick={() => choose('granted')}>
          <span className="btn-label">Accept analytics</span>
        </button>
      </div>
    </div>
  );
}

/** Footer link that reopens the consent banner. */
export function CookieSettingsButton() {
  if (!analyticsConfigured) return null;
  return (
    <button type="button" className="link-button" onClick={() => window.dispatchEvent(new Event('navirax:open-consent'))}>
      Cookie settings
    </button>
  );
}
