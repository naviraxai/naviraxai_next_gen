'use client';

import { firebaseConfigured, getFirebaseApp } from './firebase';
import { serviceOptions, type ContactPayload } from './contact-schema';

export class LeadError extends Error {}

const ATTR_KEY = 'navirax-attribution';

/** Remembers the first landing page and UTM params for lead attribution (session only, no cookies). */
export function captureAttribution() {
  try {
    if (sessionStorage.getItem(ATTR_KEY)) return;
    const q = new URLSearchParams(window.location.search);
    sessionStorage.setItem(
      ATTR_KEY,
      JSON.stringify({
        landingPage: window.location.pathname,
        referrer: document.referrer ? new URL(document.referrer).hostname : '',
        utmSource: q.get('utm_source') ?? '',
        utmMedium: q.get('utm_medium') ?? '',
        utmCampaign: q.get('utm_campaign') ?? ''
      })
    );
  } catch {
    /* ignore */
  }
}

function attribution() {
  const empty = { landingPage: '', referrer: '', utmSource: '', utmMedium: '', utmCampaign: '' };
  try {
    const parsed = JSON.parse(sessionStorage.getItem(ATTR_KEY) ?? 'null');
    if (!parsed) return empty;
    const clip = (v: unknown) => (typeof v === 'string' ? v.slice(0, 200) : '');
    return {
      landingPage: clip(parsed.landingPage),
      referrer: clip(parsed.referrer),
      utmSource: clip(parsed.utmSource),
      utmMedium: clip(parsed.utmMedium),
      utmCampaign: clip(parsed.utmCampaign)
    };
  } catch {
    return empty;
  }
}

/** Writes a validated lead to Firestore collection `leads` (create-only per security rules). */
export async function submitLead(p: ContactPayload) {
  if (!firebaseConfigured) {
    if (process.env.NODE_ENV !== 'production') {
      console.info('[lead] Firebase not configured – lead not stored:', p);
      return;
    }
    throw new LeadError('Our inquiry service is being set up. Please try again shortly.');
  }
  const app = await getFirebaseApp();
  if (!app) throw new LeadError('Our inquiry service is unavailable. Please try again shortly.');

  const { getFirestore, collection, addDoc, serverTimestamp } = await import('firebase/firestore');
  const db = getFirestore(app);
  const label = serviceOptions.find((o) => o.value === p.service)?.label ?? p.service;

  const write = (service: string, message: string) => {
    // Firestore waits indefinitely while offline; fail visibly instead of hanging on "Sending…".
    const timeout = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new LeadError('The connection timed out. Please check your network and try again.')), 15000)
    );
    return Promise.race([
      timeout,
      addDoc(collection(db, 'leads'), {
        name: p.name,
        email: p.email,
        company: p.company,
        phone: p.phone,
        service,
        serviceLabel: label.slice(0, 120),
        message,
        consent: true,
        status: 'new',
        source: 'website-contact-form',
        ...attribution(),
        userAgent: navigator.userAgent.slice(0, 300),
        createdAt: serverTimestamp()
      })
    ]);
  };

  try {
    await write(p.service, p.message);
  } catch (err) {
    const code = (err as { code?: string })?.code;
    if (code === 'permission-denied' && p.service !== 'other') {
      // Older security rules may not list a newer service value (e.g. a new product).
      // Never lose the lead: retry as "other" with the original choice preserved in the message.
      await write('other', `[${label}] ${p.message}`.slice(0, 4000));
      return;
    }
    if (err instanceof LeadError) throw err;
    if (code === 'permission-denied' || code === 'invalid-argument') {
      throw new LeadError('Some details could not be accepted. Please review the form and try again.');
    }
    if (code === 'unavailable' || code === 'deadline-exceeded') {
      throw new LeadError('We could not reach our server. Please check your connection and try again.');
    }
    throw new LeadError('Something went wrong while sending your message. Please try again in a moment.');
  }
}
