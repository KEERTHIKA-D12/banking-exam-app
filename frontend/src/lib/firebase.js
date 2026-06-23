// Firebase initialization — Banking Exam Prep App
import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyANZ7FYmr4UvNbAh-f4OKMSOzVuOiktEWM",
  authDomain: "banking-exam-app.firebaseapp.com",
  projectId: "banking-exam-app",
  storageBucket: "banking-exam-app.firebasestorage.app",
  messagingSenderId: "966921809680",
  appId: "1:966921809680:web:29ef4946bd85d4fa2cff95"
};

// Prevent duplicate initialization in Next.js dev mode (hot reload)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

// Firebase services
const auth = getAuth(app);
const db   = getFirestore(app);

export { app, auth, db };
