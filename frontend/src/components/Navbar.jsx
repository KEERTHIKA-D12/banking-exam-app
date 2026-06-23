'use client';
import { usePathname } from 'next/navigation';
import { Bell, Search } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

// Map routes to page titles shown in the top bar
const PAGE_TITLES = {
  '/dashboard':     { title: 'Dashboard',       subtitle: 'Your study overview at a glance' },
  '/question-bank': { title: 'Question Bank',   subtitle: 'Browse questions by exam, topic & difficulty' },
  '/mock-test':     { title: 'Mock Tests',       subtitle: 'Full-length timed practice tests' },
  '/results':       { title: 'Result Analysis',  subtitle: 'Detailed breakdown of your performance' },
  '/practice':      { title: 'Practice Models',  subtitle: 'Topic-wise practice to strengthen weak areas' },
  '/performance':   { title: 'Performance',      subtitle: 'Track your progress over time' },
};

export default function Navbar() {
  const pathname  = usePathname();
  const { user }  = useAuth();

  const page          = PAGE_TITLES[pathname] || { title: 'Banking Exam Prep', subtitle: '' };
  const avatarLetter  = user?.email?.[0]?.toUpperCase() || 'U';

  return (
    <header className="h-16 bg-[#0D1427]/90 backdrop-blur-sm border-b border-white/5 flex items-center justify-between px-6 sticky top-0 z-20 flex-shrink-0">

      {/* Left — Page Title */}
      <div>
        <h1 className="text-white font-semibold text-base leading-tight">{page.title}</h1>
        {page.subtitle && (
          <p className="text-gray-500 text-xs mt-0.5 hidden sm:block">{page.subtitle}</p>
        )}
      </div>

      {/* Right — Actions */}
      <div className="flex items-center gap-2.5">

        {/* Search bar */}
        <div className="hidden md:flex items-center gap-2 bg-white/5 border border-white/10 hover:border-white/15 px-3 py-2 rounded-lg text-gray-400 hover:text-gray-300 transition-all duration-200 cursor-pointer">
          <Search size={13} />
          <span className="text-xs">Search…</span>
          <span className="text-[10px] text-gray-600 border border-white/10 rounded px-1.5 py-0.5 ml-1">⌘K</span>
        </div>

        {/* Notifications bell */}
        <button
          id="navbar-notifications"
          className="relative w-9 h-9 rounded-lg bg-white/5 border border-white/10 hover:border-white/20 flex items-center justify-center text-gray-400 hover:text-white transition-all duration-200"
          aria-label="Notifications"
        >
          <Bell size={15} />
          {/* Badge */}
          <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-yellow-500 text-[#0A0F1E] text-[9px] font-bold flex items-center justify-center">
            3
          </span>
        </button>

        {/* User avatar */}
        <div
          id="navbar-user-avatar"
          className="w-9 h-9 rounded-lg bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center text-[#0A0F1E] font-bold text-sm cursor-pointer hover:scale-105 transition-transform shadow-md shadow-yellow-500/20"
          title={user?.email}
        >
          {avatarLetter}
        </div>
      </div>
    </header>
  );
}
