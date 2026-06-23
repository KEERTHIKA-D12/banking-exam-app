'use client';
// Providers.jsx — wraps the app in client-side context providers
// This pattern is required because Next.js App Router root layout is a Server Component
import { AuthProvider } from '@/context/AuthContext';

export default function Providers({ children }) {
  return <AuthProvider>{children}</AuthProvider>;
}
