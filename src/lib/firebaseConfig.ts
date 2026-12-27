const rawSlug = (import.meta.env.VITE_GUIDE_SLUG ?? 'ff13').trim();
export const GUIDE_SLUG = /^[a-z0-9-]+$/.test(rawSlug) ? rawSlug : 'ff13';

export const firebaseConfig = {
  apiKey: (import.meta.env.VITE_FIREBASE_API_KEY ?? '').trim(),
  authDomain: (import.meta.env.VITE_FIREBASE_AUTH_DOMAIN ?? '').trim(),
  projectId: (import.meta.env.VITE_FIREBASE_PROJECT_ID ?? '').trim(),
  storageBucket: (import.meta.env.VITE_FIREBASE_STORAGE_BUCKET ?? '').trim(),
  messagingSenderId: (import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID ?? '').trim(),
  appId: (import.meta.env.VITE_FIREBASE_APP_ID ?? '').trim(),
  measurementId: (import.meta.env.VITE_FIREBASE_MEASUREMENT_ID ?? '').trim() || undefined,
};

export const firebaseEnabled = Boolean(
  /^[a-z0-9-]+$/.test(GUIDE_SLUG) &&
    firebaseConfig.apiKey &&
    firebaseConfig.authDomain &&
    firebaseConfig.projectId &&
    firebaseConfig.appId,
);
