'use client';
import { BarChart2, Clock, CheckCircle, XCircle, MinusCircle, Calendar, Trophy } from 'lucide-react';

const SUMMARY_CARDS = [
  { label: 'Tests Taken',       value: '0',     icon: Calendar,    color: 'text-blue-400',   bg: 'bg-blue-500/10' },
  { label: 'Best Score',        value: '—',     icon: Trophy,      color: 'text-yellow-400', bg: 'bg-yellow-500/10' },
  { label: 'Correct Answers',   value: '0',     icon: CheckCircle, color: 'text-green-400',  bg: 'bg-green-500/10' },
  { label: 'Total Time Spent',  value: '0 min', icon: Clock,       color: 'text-purple-400', bg: 'bg-purple-500/10' },
];

const TABLE_HEADERS = ['Test Name', 'Date', 'Score %', 'Correct', 'Wrong', 'Time Taken'];

export default function ResultsPage() {
  return (
    <div id="results-page" className="max-w-7xl mx-auto space-y-6">

      {/* ── Header ── */}
      <div>
        <h1 className="page-title">Result Analysis</h1>
        <p className="page-subtitle">Detailed breakdown of your test performance and answers</p>
      </div>

      {/* ── Summary Stats ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {SUMMARY_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="bg-[#0D1427] border border-white/5 rounded-2xl p-5">
              <div className={`inline-flex p-2.5 rounded-xl ${card.bg} mb-3`}>
                <Icon size={16} className={card.color} />
              </div>
              <p className="text-2xl font-bold text-white mb-0.5">{card.value}</p>
              <p className="text-gray-400 text-xs">{card.label}</p>
            </div>
          );
        })}
      </div>

      {/* ── Test History Table ── */}
      <div className="bg-[#0D1427] border border-white/5 rounded-2xl overflow-hidden">

        {/* Table title bar */}
        <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between">
          <h2 className="text-white font-semibold text-sm flex items-center gap-2">
            <BarChart2 size={15} className="text-yellow-500" />
            Test History
          </h2>
          <span className="text-gray-600 text-xs">0 results found</span>
        </div>

        {/* Column headers */}
        <div className="px-6 py-3 grid grid-cols-6 gap-4 bg-white/[0.02] border-b border-white/5">
          {TABLE_HEADERS.map((h) => (
            <span key={h} className="text-gray-600 text-[11px] font-semibold uppercase tracking-wider">
              {h}
            </span>
          ))}
        </div>

        {/* Empty state */}
        <div className="px-6 py-20 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-yellow-500/10 border border-yellow-500/20 mb-5">
            <BarChart2 size={28} className="text-yellow-500" />
          </div>
          <h3 className="text-white font-semibold text-lg mb-2">No Results Yet</h3>
          <p className="text-gray-500 text-sm leading-relaxed max-w-sm mx-auto">
            Take your first mock test to see results here. Each result shows your score,
            correct/wrong counts, and time taken.
          </p>
        </div>
      </div>

      {/* ── Scoring Legend ── */}
      <div className="bg-[#0D1427] border border-white/5 rounded-2xl p-5">
        <h3 className="text-white text-sm font-semibold mb-4">📊 Scoring System</h3>
        <div className="flex flex-wrap gap-6">
          <div className="flex items-center gap-2">
            <CheckCircle size={14} className="text-green-400" />
            <div>
              <p className="text-green-400 text-sm font-semibold">+1 mark</p>
              <p className="text-gray-500 text-xs">Correct Answer</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <XCircle size={14} className="text-red-400" />
            <div>
              <p className="text-red-400 text-sm font-semibold">−0.25 mark</p>
              <p className="text-gray-500 text-xs">Wrong Answer (Negative Marking)</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <MinusCircle size={14} className="text-gray-500" />
            <div>
              <p className="text-gray-400 text-sm font-semibold">0 marks</p>
              <p className="text-gray-500 text-xs">Unanswered Question</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
