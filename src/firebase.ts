import { initializeApp, type FirebaseApp } from 'firebase/app';
import {
  getAnalytics,
  isSupported,
  logEvent,
  type Analytics,
} from 'firebase/analytics';
import { getDatabase, type Database } from 'firebase/database';

export const firebaseConfig = {
  apiKey: 'AIzaSyBYw7X0oQzIfzW3NeFjRX_kA1yjM1-ySF8',
  authDomain: 'ssss-de880.firebaseapp.com',
  databaseURL: 'https://ssss-de880-default-rtdb.firebaseio.com',
  projectId: 'ssss-de880',
  storageBucket: 'ssss-de880.firebasestorage.app',
  messagingSenderId: '435440127705',
  appId: '1:435440127705:web:0de52fbaf5a83cb62b78c8',
  measurementId: 'G-43959VXYMB',
};

export const firebaseApp: FirebaseApp = initializeApp(firebaseConfig);
export const realtimeDb: Database = getDatabase(firebaseApp);

let analyticsInstance: Analytics | null = null;

if (typeof window !== 'undefined') {
  isSupported()
    .then((supported) => {
      if (supported) {
        analyticsInstance = getAnalytics(firebaseApp);
      }
    })
    .catch(() => {
      // Analytics unavailable in restricted iframe/browser contexts
    });
}

export function trackGameEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
) {
  if (!analyticsInstance) return;
  try {
    logEvent(analyticsInstance, eventName, params);
  } catch {
    // Ignore analytics errors
  }
}
