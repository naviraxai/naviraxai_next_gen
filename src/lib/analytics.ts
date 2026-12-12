'use client';

import type { Analytics } from 'firebase/analytics';
import { analyticsConfigured, getFirebaseApp } from './firebase';

/**
 * Consent-gated Google Analytics (via Firebase).
 * Nothing is loaded and no cookies are set until the visitor accepts analytics.
 */
export const CONSENT_KEY = 'navirax-consent-v1';
export type Consent = 'granted' | 'denied';

let analytics: Analytics | null = null;
let loading: Promise<Analytics | null> | null = null;

export function readConsent(): Consent | null {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === 'granted' || v === 'denied' ? v : null;
  } catch {
    return null;
  }
}

export function writeConsent(v: Consent) {
  try {
    localStorage.setItem(CONSENT_KEY, v);
  } catch {
    /* storage unavailable */
  }
  window.dispatchEvent(new CustomEvent('navirax:consent', { detail: v }));
}

async function load(): Promise<Analytics | null> {
  if (!analyticsConfigured || readConsent() !== 'granted') return null;
  if (analytics) return analytics;
  if (!loading) {
    loading = (async () => {
      const app = await getFirebaseApp();
      if (!app) return null;
      const mod = await import('firebase/analytics');
      if (!(await mod.isSupported())) return null;
      mod.setConsent({ analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
      analytics = mod.initializeAnalytics(app, { config: { send_page_view: false, anonymize_ip: true } });
      return analytics;
    })();
  }
  return loading;
}

export async function track(event: string, params: Record<string, string | number | boolean | undefined> = {}) {
  const a = await load();
  if (!a) return;
  const { logEvent } = await import('firebase/analytics');
  logEvent(a, event, params);
}

export function trackPageView(path: string) {
  return track('page_view', { page_path: path, page_location: window.location.href, page_title: document.title });
}

/** Called when consent is withdrawn. GA cookies are cleared on next load. */
export async function disableAnalytics() {
  if (!analytics) return;
  const { setAnalyticsCollectionEnabled } = await import('firebase/analytics');
  setAnalyticsCollectionEnabled(analytics, false);
}
