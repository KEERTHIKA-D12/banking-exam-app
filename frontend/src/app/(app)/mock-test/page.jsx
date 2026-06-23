'use client';
import { ClipboardList, Clock, FileText, ChevronRight, Info, Lock } from 'lucide-react';

const EXAM_PACKS = [
  {
    id:         'ibps-po',
    exam:       'IBPS PO',
    fullForm:   'Institute of Banking Personnel Selection — Probationary Officer',
    tests:      10,
    questions:  100,
    duration:   '60 min',
    sections:   ['Reasoning', 'Quantitative Aptitude', 'English', 'General Awareness'],
    difficulty: 'Hard',
    border:     'border-yellow-500/20 hover:border-yellow-500/40',
    badge:      'bg-yellow-500/20 text-yellow-400',
    iconBg:     'bg-yellow-500/10',
    iconColor:  'text-yellow-500',
  },
  {
    id:         'sbi-clerk',
    exam:       'SBI Clerk',
    fullForm:   'State Bank of India — Junior Associate (Customer Support & Sales)',
    tests:      8,
    questions:  100,
    duration:   '60 min',
    sections:   ['Reasoning', 'Quantitative Aptitude', 'English'],
    difficulty: 'Medium',
    border:     'border-blue-500/20 hover:border-blue-500/40',
    badge:      'bg-blue-500/20 text-blue-400',
    iconBg:     'bg-blue-500/10',
    iconColor:  'text-blue-400',
  },
  {
    id:         'rrb-po',
    exam:       'RRB PO',
    fullForm:   'Regional Rural Banks — Officer Scale I',
    tests:      6,
    questions:  80,
    duration:   '45 min',
    sections:   ['Reasoning', 'Quantitative Aptitude', 'General Awareness'],
    difficulty: 'Medium',
    border:     'border-green-500/20 hover:border-green-500/40',
    badge:      'bg-green-500/20 text-green-400',
    iconBg:     'bg-green-500/10',
    iconColor:  'text-green-400',
  },
  {
    id:         'sbi-po',
    exam:       'SBI PO',
    fullForm:   'State Bank of India — Probationary Officer',
    tests:      10,
    questions:  100,
    duration:   '60 min',
    sections:   ['Reasoning', 'Quantitative Aptitude', 'English', 'General Awareness'],
    difficulty: 'Hard',
    border:     'border-purple-500/20 hover:border-purple-500/40',
    badge:      'bg-purple-500/20 text-purple-400',
    iconBg:     'bg-purple-500/10',
    iconColor:  'text-purple-400',
  },
];

export default function MockTestPage() {
  return (
    <div id="mock-test-page" className="max-w-7xl mx-auto space-y-6">

      {/* ── Header ── */}
      <div>
        <h1 className="page-title">Mock Tests</h1>
        <p className="page-subtitle">Full-length timed practice tests for all major banking exams</p>
      </div>

      {/* ── Phase 1 Notice ── */}
      <div className="flex items-start gap-3 bg-blue-500/10 border border-blue-500/20 rounded-2xl p-4">
        <Info size={15} className="text-blue-400 mt-0.5 flex-shrink-0" />
        <div>
          <p className="text-blue-300 text-sm font-semibold mb-0.5">Phase 1 — Foundation Complete</p>
          <p className="text-gray-400 text-xs leading-relaxed">
            The test infrastructure and exam categories are set up. Questions and the live test engine
            will be added in Phase 2. Explore the exam packs below to see what's coming.
          </p>
        </div>
      </div>

      {/* ── Exam Pack Cards ── */}
      <div className="grid sm:grid-cols-2 gap-5">
        {EXAM_PACKS.map((pack) => (
          <div
            id={`exam-card-${pack.id}`}
            key={pack.id}
            className={`bg-[#0D1427] border border-white/5 ${pack.border} rounded-2xl p-6 transition-all duration-300 cursor-pointer group`}
          >
            {/* Top row: icon + badge */}
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl ${pack.iconBg} flex items-center justify-center`}>
                <ClipboardList size={22} className={pack.iconColor} />
              </div>
              <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${pack.badge}`}>
                {pack.difficulty}
              </span>
            </div>

            {/* Exam name & full form */}
            <h3 className="text-white font-bold text-xl mb-1">{pack.exam}</h3>
            <p className="text-gray-500 text-xs mb-4 leading-relaxed">{pack.fullForm}</p>

            {/* Stats row */}
            <div className="flex items-center gap-4 pb-4 mb-4 border-b border-white/5">
              <div className="flex items-center gap-1.5 text-gray-400 text-xs">
                <FileText size={11} />
                <span>{pack.tests} Tests</span>
              </div>
              <div className="flex items-center gap-1.5 text-gray-400 text-xs">
                <ClipboardList size={11} />
                <span>{pack.questions} Questions</span>
              </div>
              <div className="flex items-center gap-1.5 text-gray-400 text-xs">
                <Clock size={11} />
                <span>{pack.duration}</span>
              </div>
            </div>

            {/* Section chips */}
            <div className="flex flex-wrap gap-1.5 mb-5">
              {pack.sections.map((s) => (
                <span key={s} className="bg-white/5 text-gray-400 text-xs px-2.5 py-1 rounded-lg">
                  {s}
                </span>
              ))}
            </div>

            {/* CTA button */}
            <button
              id={`start-test-${pack.id}`}
              className="w-full flex items-center justify-center gap-2 bg-white/[0.04] border border-white/10 hover:bg-white/[0.07] text-gray-400 hover:text-gray-200 font-medium py-3 rounded-xl transition-all duration-200 text-sm"
              disabled
            >
              <Lock size={13} className="text-gray-600" />
              <span>Coming in Phase 2</span>
              <ChevronRight size={13} className="ml-auto" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
