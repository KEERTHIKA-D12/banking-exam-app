'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import {
  LayoutDashboard,
  BookOpen,
  ClipboardList,
  BarChart2,
  PenSquare,
  TrendingUp,
  LogOut,
  GraduationCap,
} from 'lucide-react';

// Navigation items with their routes and icons
const navItems = [
  { label: 'Dashboard',       href: '/dashboard',      icon: LayoutDashboard },
  { label: 'Question Bank',   href: '/question-bank',  icon: BookOpen },
  { label: 'Mock Test',       href: '/mock-test',      icon: ClipboardList },
  { label: 'Result Analysis', href: '/results',        icon: BarChart2 },
  { label: 'Practice Models', href: '/practice',       icon: PenSquare },
  { label: 'Performance',     href: '/performance',    icon: TrendingUp },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const router = useRouter();

  // Get first letter of email for avatar
  const avatarLetter = user?.email?.[0]?.toUpperCase() || 'U';

  const handleLogout = async () => {
    try {
      await logout();
      router.push('/login');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <aside className="w-64 h-screen bg-[#0D1427] border-r border-white/5 flex flex-col fixed left-0 top-0 z-30">

      {/* ── Logo / Brand ── */}
      <div className="p-5 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center shadow-lg shadow-yellow-500/20 flex-shrink-0">
            <GraduationCap size={20} className="text-[#0A0F1E]" strokeWidth={2.5} />
          </div>
          <div>
            <p className="text-white font-bold text-sm leading-tight">Banking Exam</p>
            <p className="text-yellow-500 text-xs font-medium tracking-wide">Prep Portal</p>
          </div>
        </div>
      </div>

      {/* ── Navigation ── */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        <p className="text-gray-600 text-[10px] font-bold uppercase tracking-widest px-3 mb-3">
          Main Menu
        </p>

        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative ${
                isActive
                  ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20'
                  : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <Icon
                size={17}
                strokeWidth={isActive ? 2.5 : 2}
                className={`flex-shrink-0 transition-colors ${
                  isActive ? 'text-yellow-400' : 'text-gray-500 group-hover:text-gray-300'
                }`}
              />
              <span className="text-sm font-medium">{item.label}</span>

              {/* Active indicator dot */}
              {isActive && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-yellow-400 flex-shrink-0" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* ── User Profile & Logout ── */}
      <div className="p-3 border-t border-white/5 space-y-1">
        {/* User info */}
        <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-white/[0.03]">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center text-[#0A0F1E] font-bold text-sm flex-shrink-0">
            {avatarLetter}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-xs font-medium truncate">{user?.email}</p>
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
              <span className="text-green-400 text-[10px]">Online</span>
            </div>
          </div>
        </div>

        {/* Logout button */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200 group border border-transparent hover:border-red-500/10"
        >
          <LogOut size={15} className="flex-shrink-0" />
          <span className="text-sm font-medium">Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
