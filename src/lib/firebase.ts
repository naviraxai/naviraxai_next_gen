'use client';

import { getApp, getApps, initializeApp, type FirebaseApp, type FirebaseOptions } from 'firebase/app';

/**
 * Firebase web config. These values are public by design (they ship in the
 * browser bundle); access is enforced by firestore.rules and API key restrictions.
 * NEXT_PUBLIC_* environment variables override the defaults if set.
 */
const env = process.env;
const config: FirebaseOptions = {
  apiKey: env.NEXT_PUBLIC_FIREBASE_API_KEY || 'AIzaSyCOtRdTW58G_SkrH5SSZkdDwyBAmf-tLpc',
  authDomain: env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || 'naviraxai.firebaseapp.com',
  projectId: env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || 'naviraxai',
  storageBucket: env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || 'naviraxai.firebasestorage.app',
  messagingSenderId: env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '293568588540',
  appId: env.NEXT_PUBLIC_FIREBASE_APP_ID || '1:293568588540:web:0e9a5812be37addba14579',
  measurementId: env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || 'G-F2Y5GNJQV7'
};

export const firebaseConfigured = Boolean(config.apiKey && config.projectId && config.appId);
export const analyticsConfigured = firebaseConfigured && Boolean(config.measurementId);

let appCheckStarted = false;

/** Lazily initializes the Firebase app (browser only). Returns null when not configured. */
export async function getFirebaseApp(): Promise<FirebaseApp | null> {
  if (!firebaseConfigured || typeof window === 'undefined') return null;
  const app = getApps().length ? getApp() : initializeApp(config);

  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
  if (siteKey && !appCheckStarted) {
    appCheckStarted = true;
    const { initializeAppCheck, ReCaptchaV3Provider } = await import('firebase/app-check');
    initializeAppCheck(app, { provider: new ReCaptchaV3Provider(siteKey), isTokenAutoRefreshEnabled: true });
  }
  return app;
}
