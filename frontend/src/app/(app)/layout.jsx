'use client';
// App Layout — wraps all protected pages (dashboard, question bank, etc.)
// If user is NOT logged in, redirects to /login
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import Sidebar from '@/components/Sidebar';
import Navbar from '@/components/Navbar';

// Loading spinner shown while Firebase checks auth state
function LoadingScreen() {
  return (
    <div className="min-h-screen bg-[#0A0F1E] flex flex-col items-center justify-center gap-4">
      <div className="w-12 h-12 border-2 border-white/10 border-t-yellow-500 rounded-full animate-spin" />
      <p className="text-gray-500 text-sm">Loading your portal…</p>
    </div>
  );
}

export default function AppLayout({ children }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  // Show spinner while Firebase verifies session
  if (loading) return <LoadingScreen />;

  // Prevent flash of protected content before redirect
  if (!user) return null;

  return (
    <div className="flex h-screen bg-[#0A0F1E] overflow-hidden">
      {/* Fixed sidebar — 256px wide */}
      <Sidebar />

      {/* Main content area — offset by sidebar width */}
      <div className="flex-1 flex flex-col overflow-hidden ml-64">
        {/* Sticky top navbar */}
        <Navbar />

        {/* Scrollable page content */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
