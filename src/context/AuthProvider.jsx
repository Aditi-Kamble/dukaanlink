import { useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { AuthContext } from './AuthContext';
import { auth, googleProvider, isFirebaseConfigured } from '../lib/firebase';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(isFirebaseConfigured);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isFirebaseConfigured) {
      return undefined;
    }

    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setIsLoading(false);
    });

    return unsubscribe;
  }, []);

  async function signInWithGoogle() {
    setError('');

    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const ignored = [
        'auth/popup-closed-by-user',
        'auth/cancelled-popup-request',
      ];

      if (!ignored.includes(err.code)) {
        setError('Sign-in failed. Please try again.');
      }
    }
  }

  async function logOut() {
    await signOut(auth);
  }

  const value = {
    user,
    isLoading,
    error,
    isConfigured: isFirebaseConfigured,
    signInWithGoogle,
    logOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}