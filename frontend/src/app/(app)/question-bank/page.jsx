'use client';
import { useState } from 'react';
import { BookOpen, Filter, Search, Plus, ChevronDown } from 'lucide-react';

const EXAM_TYPES    = ['All Exams', 'IBPS PO', 'SBI Clerk', 'RRB PO', 'SBI PO', 'IBPS Clerk', 'LIC AAO'];
const CATEGORIES    = ['All Categories', 'Quantitative Aptitude', 'Reasoning Ability', 'English Language', 'General Awareness', 'Computer Knowledge'];
const DIFFICULTIES  = ['All Levels', 'Easy', 'Medium', 'Hard'];

// Reusable select component
function FilterSelect({ value, onChange, options, id }) {
  return (
    <div className="relative">
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-[#0A0F1E] border border-white/10 hover:border-white/20 rounded-xl px-4 py-2.5 text-gray-300 focus:outline-none focus:border-yellow-500/50 text-sm appearance-none cursor-pointer transition-all"
      >
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
      <ChevronDown
        size={13}
        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
      />
    </div>
  );
}

export default function QuestionBankPage() {
  const [exam,       setExam]       = useState('All Exams');
  const [category,   setCategory]   = useState('All Categories');
  const [difficulty, setDifficulty] = useState('All Levels');
  const [search,     setSearch]     = useState('');

  return (
    <div id="question-bank-page" className="max-w-7xl mx-auto space-y-6">

      {/* ── Header ── */}
      <div>
        <h1 className="page-title">Question Bank</h1>
        <p className="page-subtitle">Browse and filter questions by exam, topic, and difficulty level</p>
      </div>

      {/* ── Filters ── */}
      <div className="bg-[#0D1427] border border-white/5 rounded-2xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <Filter size={14} className="text-yellow-500" />
          <span className="text-white text-sm font-semibold">Filter Questions</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Search — spans 2 cols on large screens */}
          <div className="relative sm:col-span-2 lg:col-span-1">
            <Search size={13} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-600 pointer-events-none" />
            <input
              id="qb-search"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search questions…"
              className="input-field pl-9"
            />
          </div>

          <FilterSelect id="qb-exam"       value={exam}       onChange={setExam}       options={EXAM_TYPES} />
          <FilterSelect id="qb-category"   value={category}   onChange={setCategory}   options={CATEGORIES} />
          <FilterSelect id="qb-difficulty" value={difficulty} onChange={setDifficulty} options={DIFFICULTIES} />
        </div>

        {/* Active filters display */}
        <div className="flex flex-wrap gap-2 mt-4">
          {exam !== 'All Exams' && (
            <span className="badge bg-yellow-500/20 text-yellow-400">{exam}</span>
          )}
          {category !== 'All Categories' && (
            <span className="badge bg-blue-500/20 text-blue-400">{category}</span>
          )}
          {difficulty !== 'All Levels' && (
            <span className={
              difficulty === 'Easy'   ? 'badge-easy'   :
              difficulty === 'Medium' ? 'badge-medium' : 'badge-hard'
            }>{difficulty}</span>
          )}
        </div>
      </div>

      {/* ── Results bar ── */}
      <div className="flex items-center justify-between">
        <p className="text-gray-400 text-sm">
          Showing <span className="text-white font-semibold">0</span> questions
        </p>
        <button
          id="qb-add-btn"
          className="btn-primary py-2 px-4 text-sm"
        >
          <Plus size={15} />
          Add Question
        </button>
      </div>

      {/* ── Empty State ── */}
      <div className="bg-[#0D1427] border border-white/5 rounded-2xl py-20 px-6 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-yellow-500/10 border border-yellow-500/20 mb-5">
          <BookOpen size={28} className="text-yellow-500" />
        </div>
        <h3 className="text-white font-semibold text-lg mb-2">No Questions Yet</h3>
        <p className="text-gray-500 text-sm mb-6 max-w-md mx-auto leading-relaxed">
          Your question bank is empty. Questions will be bulk-imported in Phase 2.
          You can manually add questions using the button above.
        </p>

        {/* Supported exam type chips */}
        <div className="flex flex-wrap gap-2 justify-center">
          {['IBPS PO', 'SBI Clerk', 'RRB PO', 'SBI PO', 'IBPS Clerk', 'LIC AAO'].map((exam) => (
            <span
              key={exam}
              className="bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 text-xs font-medium px-3 py-1.5 rounded-full"
            >
              {exam}
            </span>
          ))}
        </div>
      </div>

      {/* ── Schema Preview ── */}
      <div className="bg-[#0D1427] border border-white/5 rounded-2xl p-5">
        <h3 className="text-white text-sm font-semibold mb-3">📋 Question Structure (Phase 2 Preview)</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {[
            { field: 'exam',        desc: 'IBPS PO, SBI Clerk, etc.' },
            { field: 'category',    desc: 'Quant, Reasoning, English…' },
            { field: 'topic',       desc: 'Profit & Loss, Syllogism…' },
            { field: 'question',    desc: 'Full question text' },
            { field: 'options',     desc: 'A, B, C, D choices' },
            { field: 'answer',      desc: 'Correct option' },
            { field: 'explanation', desc: 'Step-by-step solution' },
            { field: 'shortcut',    desc: 'Quick solve trick' },
            { field: 'difficulty',  desc: 'Easy / Medium / Hard' },
          ].map(({ field, desc }) => (
            <div key={field} className="bg-white/[0.03] rounded-xl p-3">
              <p className="text-yellow-400 text-xs font-mono font-bold mb-0.5">{field}</p>
              <p className="text-gray-500 text-xs">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
