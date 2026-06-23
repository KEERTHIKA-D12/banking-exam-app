'use client';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import {
  BookOpen,
  ClipboardList,
  Target,
  Zap,
  ArrowRight,
  Star,
  Clock,
  TrendingUp,
} from 'lucide-react';

// ── Stat cards data ──
const STATS = [
  {
    label:     'Total Questions',
    value:     '0',
    sub:       'Available in bank',
    icon:      BookOpen,
    iconColor: 'text-blue-400',
    iconBg:    'bg-blue-500/10',
  },
  {
    label:     'Tests Completed',
    value:     '0',
    sub:       'Mock tests taken',
    icon:      ClipboardList,
    iconColor: 'text-purple-400',
    iconBg:    'bg-purple-500/10',
  },
  {
    label:     'Average Score',
    value:     '—',
    sub:       'Across all tests',
    icon:      Target,
    iconColor: 'text-yellow-400',
    iconBg:    'bg-yellow-500/10',
  },
  {
    label:     'Study Streak',
    value:     '0',
    sub:       'Consecutive days',
    icon:      Zap,
    iconColor: 'text-green-400',
    iconBg:    'bg-green-500/10',
  },
];

// ── Quick action cards ──
const QUICK_ACTIONS = [
  {
    label:  'Take a Mock Test',
    desc:   'Test your preparation with a full-length timed exam',
    href:   '/mock-test',
    icon:   ClipboardList,
    color:  'text-purple-400',
    bg:     'bg-purple-500/10',
    hover:  'hover:border-purple-500/30',
  },
  {
    label:  'Practice Questions',
    desc:   'Topic-wise practice to strengthen your weak areas',
    href:   '/practice',
    icon:   BookOpen,
    color:  'text-blue-400',
    bg:     'bg-blue-500/10',
    hover:  'hover:border-blue-500/30',
  },
  {
    label:  'View Performance',
    desc:   'Analyze your scores and track your progress',
    href:   '/performance',
    icon:   TrendingUp,
    color:  'text-green-400',
    bg:     'bg-green-500/10',
    hover:  'hover:border-green-500/30',
  },
];

// ── Supported exams ──
const EXAMS = [
  { name: 'IBPS PO',    badge: 'Popular',    color: 'bg-yellow-500/20 text-yellow-400' },
  { name: 'SBI Clerk',  badge: 'Easy Start', color: 'bg-green-500/20  text-green-400' },
  { name: 'RRB PO',     badge: 'Regional',   color: 'bg-blue-500/20   text-blue-400' },
  { name: 'SBI PO',     badge: 'Tough',      color: 'bg-red-500/20    text-red-400' },
  { name: 'IBPS Clerk', badge: 'Common',     color: 'bg-purple-500/20 text-purple-400' },
  { name: 'LIC AAO',    badge: 'Insurance',  color: 'bg-orange-500/20 text-orange-400' },
];

// ── Getting Started steps ──
const STEPS = [
  { step: '01', title: 'Explore Question Bank', desc: 'Browse available questions by topic and difficulty' },
  { step: '02', title: 'Take a Mock Test',       desc: 'Try your first full-length practice test' },
  { step: '03', title: 'Review Performance',     desc: 'Analyze results and improve weak areas' },
];

export default function DashboardPage() {
  const { user } = useAuth();

  // Use part of email before @ as display name
  const displayName = user?.email?.split('@')[0] || 'Student';

  return (
    <div id="dashboard-page" className="max-w-7xl mx-auto space-y-8">

      {/* ── Welcome Header ── */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">
            Welcome back,{' '}
            <span className="text-yellow-500 capitalize">{displayName}</span>! 👋
          </h1>
          <p className="text-gray-400 text-sm">
            Ready to crack your banking exam? Let's study smart today.
          </p>
        </div>
        <div className="hidden md:flex items-center gap-2 bg-[#0D1427] border border-white/5 rounded-xl px-4 py-2.5">
          <Clock size={13} className="text-gray-500" />
          <span className="text-gray-400 text-sm">Phase 1 • Foundation</span>
        </div>
      </div>

      {/* ── Stats Grid ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              id={`stat-card-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}
              className="bg-[#0D1427] border border-white/5 hover:border-white/10 rounded-2xl p-5 transition-all duration-300"
            >
              <div className={`inline-flex p-2.5 rounded-xl ${stat.iconBg} mb-3`}>
                <Icon size={16} className={stat.iconColor} />
              </div>
              <p className="text-2xl font-bold text-white mb-0.5">{stat.value}</p>
              <p className="text-gray-200 text-sm font-medium">{stat.label}</p>
              <p className="text-gray-500 text-xs mt-0.5">{stat.sub}</p>
            </div>
          );
        })}
      </div>

      {/* ── Quick Actions + Supported Exams ── */}
      <div className="grid lg:grid-cols-3 gap-6">

        {/* Quick Actions */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-white font-semibold text-sm flex items-center gap-2">
            <Zap size={15} className="text-yellow-500" />
            Quick Actions
          </h2>
          <div className="space-y-3">
            {QUICK_ACTIONS.map((action) => {
              const Icon = action.icon;
              return (
                <Link key={action.href} href={action.href}>
                  <div
                    className={`bg-[#0D1427] border border-white/5 ${action.hover} rounded-2xl p-4 flex items-center gap-4 hover:bg-white/[0.02] transition-all duration-200 cursor-pointer group`}
                  >
                    <div className={`flex-shrink-0 w-10 h-10 rounded-xl ${action.bg} flex items-center justify-center`}>
                      <Icon size={17} className={action.color} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-semibold">{action.label}</p>
                      <p className="text-gray-500 text-xs mt-0.5">{action.desc}</p>
                    </div>
                    <ArrowRight
                      size={15}
                      className="text-gray-600 group-hover:text-gray-400 flex-shrink-0 transition-colors"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Supported Exams */}
        <div className="space-y-4">
          <h2 className="text-white font-semibold text-sm flex items-center gap-2">
            <Star size={15} className="text-yellow-500" />
            Supported Exams
          </h2>
          <div className="bg-[#0D1427] border border-white/5 rounded-2xl p-4 space-y-3">
            {EXAMS.map((exam) => (
              <div key={exam.name} className="flex items-center justify-between">
                <span className="text-gray-300 text-sm font-medium">{exam.name}</span>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${exam.color}`}>
                  {exam.badge}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Getting Started ── */}
      <div className="bg-gradient-to-br from-yellow-500/8 to-transparent border border-yellow-500/15 rounded-2xl p-6">
        <div className="mb-5">
          <h2 className="text-white font-semibold text-base flex items-center gap-2 mb-1">
            <Star size={15} className="text-yellow-500" />
            Getting Started — Phase 1
          </h2>
          <p className="text-gray-500 text-sm">Complete these steps to begin your preparation</p>
        </div>
        <div className="grid sm:grid-cols-3 gap-3">
          {STEPS.map((item) => (
            <div key={item.step} className="bg-white/[0.04] rounded-xl p-4 border border-white/5">
              <div className="text-yellow-500 font-black text-2xl mb-2 font-mono leading-none">
                {item.step}
              </div>
              <p className="text-white text-sm font-semibold mb-1">{item.title}</p>
              <p className="text-gray-500 text-xs leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
