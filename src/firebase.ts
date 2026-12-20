import { initializeApp } from 'firebase/app';
import { connectAuthEmulator, getAuth } from 'firebase/auth';
import { connectFirestoreEmulator, getFirestore } from 'firebase/firestore';

const projectId = import.meta.env.VITE_FIREBASE_PROJECT_ID;

// Only a production build reaches the real project.
const app = initializeApp(
  import.meta.env.MODE === 'production'
    ? {
        projectId,
        apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
        authDomain: `${projectId}.firebaseapp.com`,
      }
    : {
        projectId: 'demo-home-inventory',
        apiKey: 'demo',
        authDomain: '127.0.0.1',
      },
);

export const auth = getAuth(app);
export const db = getFirestore(app);

if (import.meta.env.MODE !== 'production') {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
  connectFirestoreEmulator(db, '127.0.0.1', 8080);
}
