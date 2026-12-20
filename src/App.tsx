import { FirebaseError } from 'firebase/app';
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import { doc, onSnapshot } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { auth, db } from './firebase';

// Without this, Google silently reuses the last account, so nobody could switch.
const google = new GoogleAuthProvider().setCustomParameters({
  prompt: 'select_account',
});

export function App() {
  // undefined: not known yet. null: signed out.
  const [user, setUser] = useState<User | null>();

  useEffect(() => onAuthStateChanged(auth, setUser), []);

  if (user === undefined) return <Loading />;
  if (user === null) return <SignIn />;
  return <SignedIn key={user.uid} user={user} />;
}

function Loading() {
  return (
    <main>
      <p role="status">Loading…</p>
    </main>
  );
}

function SignIn() {
  const [failed, setFailed] = useState(false);

  async function signIn() {
    setFailed(false);
    try {
      await signInWithPopup(auth, google);
    } catch (error) {
      const code = error instanceof FirebaseError ? error.code : '';
      const changedTheirMind =
        code === 'auth/popup-closed-by-user' ||
        code === 'auth/cancelled-popup-request';
      if (!changedTheirMind) {
        console.error(error);
        setFailed(true);
      }
    }
  }

  return (
    <main>
      <h1>Home Inventory</h1>
      <p>Sign in to see your household’s shopping list.</p>
      <button onClick={signIn}>Sign in with Google</button>
      {failed && (
        <p role="alert">
          Sign-in did not work. Check your connection, allow pop-ups for this
          site, and try again.
        </p>
      )}
    </main>
  );
}

function SignedIn({ user }: { user: User }) {
  const [access, setAccess] = useState<
    'checking' | 'approved' | 'refused' | 'failed'
  >('checking');

  useEffect(
    () =>
      // The database rules decide: only approved members can read this record.
      onSnapshot(
        doc(db, 'households/home'),
        (household) => {
          // Without a connection the answer is an empty record. Firestore keeps
          // trying, and answers again once it gets through.
          setAccess(household.exists() ? 'approved' : 'failed');
        },
        (error) =>
          setAccess(error.code === 'permission-denied' ? 'refused' : 'failed'),
      ),
    [],
  );

  if (access === 'checking') return <Loading />;

  if (access === 'approved') {
    return (
      <main>
        <header>
          <h1>Shopping list</h1>
          <button onClick={() => signOut(auth)}>Sign out</button>
        </header>
        <p>Nothing is needed right now.</p>
      </main>
    );
  }

  return (
    <main>
      <h1>Home Inventory</h1>
      <p role="alert">
        {access === 'refused'
          ? `${user.email} is not approved for this household. Ask the person who manages access to add it, then reload this page, or use a different account.`
          : 'The shopping list could not be opened. Check your connection, or reload this page.'}
      </p>
      <button onClick={() => signOut(auth)}>Use a different account</button>
    </main>
  );
}
