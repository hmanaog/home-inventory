import { initializeApp } from 'firebase/app';
import { connectAuthEmulator, getAuth } from 'firebase/auth';
import { connectFirestoreEmulator, getFirestore } from 'firebase/firestore';

// shortcut: emulators only, add the real project's config when the app goes online (ticket 02)
const app = initializeApp({
  projectId: 'demo-home-inventory',
  apiKey: 'demo',
  authDomain: '127.0.0.1',
});

export const auth = getAuth(app);
connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });

export const db = getFirestore(app);
connectFirestoreEmulator(db, '127.0.0.1', 8080);
