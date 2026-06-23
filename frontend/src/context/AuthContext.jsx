'use client';
import { createContext, useContext, useState, useEffect } from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { auth } from '@/lib/firebase';

// Create Auth Context
const AuthContext = createContext({});

// AuthProvider wraps your whole app and tracks login state
export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null);
  const [loading, setLoading] = useState(true); // true while Firebase checks login status

  // Listen for login/logout changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    // Cleanup listener when component unmounts
    return () => unsubscribe();
  }, []);

  // Sign in with email + password
  const login = (email, password) =>
    signInWithEmailAndPassword(auth, email, password);

  // Create new account
  const register = (email, password) =>
    createUserWithEmailAndPassword(auth, email, password);

  // Sign out
  const logout = () => signOut(auth);

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook — use this in any component to get auth state
export const useAuth = () => useContext(AuthContext);
