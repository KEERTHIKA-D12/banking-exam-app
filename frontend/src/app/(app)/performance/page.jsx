'use client';
import { TrendingUp, Award, Target, Activity, BarChart, ArrowUp } from 'lucide-react';

const METRICS = [
  { label: 'Overall Accuracy',  value: '—', icon: Target,    color: 'text-blue-400',   bg: 'bg-blue-500/10' },
  { label: 'Best Score',        value: '—', icon: Award,     color: 'text-yellow-400', bg: 'bg-yellow-500/10' },
  { label: 'Tests Attempted',   value: '0', icon: Activity,  color: 'text-purple-400', bg: 'bg-purple-500/10' },
  { label: 'Improvement',       value: '—', icon: TrendingUp, color: 'text-green-400', bg: 'bg-green-500/10' },
];

const SUBJECTS = [
  { name: 'Quantitative Aptitude', score: 0, color: 'bg-blue-500' },
  { name: 'Reasoning Ability',     score: 0, color: 'bg-purple-500' },
  { name: 'English Language',      score: 0, color: 'bg-green-500' },
  { name: 'General Awareness',     score: 0, color: 'bg-yellow-500' },
  { name: 'Computer Knowledge',    score: 0, color: 'bg-red-500' },
];

const TIPS = [
  { tip: 'Consistent Practice',    desc: 'Aim for at least 50 questions daily across all subjects' },
  { tip: 'Time Management',        desc: 'Practice answering within time limits to improve speed' },
  { tip: 'Analyze Mistakes',       desc: 'Review wrong answers carefully to avoid repeating errors' },
  { tip: 'Focus on Weak Areas',    desc: 'Identify low-scoring topics and dedicate extra time there' },
  { tip: 'Mock Test Strategy',     desc: 'Take full-length mocks weekly under real exam conditions' },
  { tip: 'Revision Schedule',      desc: 'Revise previously learned concepts every 3 days' },
];

export default function PerformancePage() {
  return (
    <div id="performance-page" className="max-w-7xl mx-auto space-y-6">

      {/* ── Header ── */}
      <div>
        <h1 className="page-title">Performance Analytics</h1>
        <p className="page-subtitle">Track your progress and identify areas for improvement</p>
      </div>

      {/* ── Key Metrics ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {METRICS.map((m) => {
          const Icon = m.icon;
          return (
            <div key={m.label} className="bg-[#0D1427] border border-white/5 rounded-2xl p-5">
              <div className={`inline-flex p-2.5 rounded-xl ${m.bg} mb-3`}>
                <Icon size={16} className={m.color} />
              </div>
              <p className="text-2xl font-bold text-white mb-0.5">{m.value}</p>
              <p className="text-gray-400 text-xs">{m.label}</p>
            </div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">

        {/* ── Subject Breakdown ── */}
        <div className="bg-[#0D1427] border border-white/5 rounded-2xl p-6">
          <h2 className="text-white font-semibold text-sm mb-5 flex items-center gap-2">
            <BarChart size={15} className="text-yellow-500" />
            Subject-wise Score Breakdown
          </h2>
          <div className="space-y-4">
            {SUBJECTS.map((item) => (
              <div key={item.name}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-gray-300 text-sm">{item.name}</span>
                  <span className="text-gray-600 text-xs font-mono">{item.score}/100</span>
                </div>
                <div className="w-full bg-white/5 rounded-full h-2">
                  <div
                    className={`${item.color} rounded-full h-2 transition-all duration-700`}
                    style={{ width: `${item.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <p className="text-gray-700 text-xs mt-5 text-center">
            Complete tests to populate your scores
          </p>
        </div>

        {/* ── Score Trend (placeholder) ── */}
        <div className="bg-[#0D1427] border border-white/5 rounded-2xl p-6 flex flex-col">
          <h2 className="text-white font-semibold text-sm mb-5 flex items-center gap-2">
            <TrendingUp size={15} className="text-yellow-500" />
            Score Trend Over Time
          </h2>

          {/* Placeholder chart area */}
          <div className="flex-1 flex flex-col items-center justify-center py-8">
            <div className="w-full h-32 flex items-end justify-around gap-1.5 mb-4 px-4">
              {/* Decorative bar stubs */}
              {[20, 35, 15, 45, 10, 55, 25, 60].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 bg-white/5 rounded-t-sm"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-yellow-500/10 border border-yellow-500/20 mb-3">
              <TrendingUp size={24} className="text-yellow-500" />
            </div>
            <p className="text-white font-semibold text-sm mb-1">No Data Yet</p>
            <p className="text-gray-500 text-xs text-center max-w-xs leading-relaxed">
              Take at least one mock test to start tracking your score trend.
            </p>
          </div>
        </div>
      </div>

      {/* ── Improvement Tips ── */}
      <div className="bg-[#0D1427] border border-white/5 rounded-2xl p-6">
        <h2 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
          <ArrowUp size={15} className="text-yellow-500" />
          Performance Improvement Tips
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {TIPS.map((item) => (
            <div key={item.tip} className="bg-white/[0.03] border border-white/5 rounded-xl p-4">
              <p className="text-yellow-400 text-sm font-semibold mb-1">{item.tip}</p>
              <p className="text-gray-500 text-xs leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
