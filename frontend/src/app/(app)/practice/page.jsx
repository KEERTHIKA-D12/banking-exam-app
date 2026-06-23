'use client';
import { PenSquare, ChevronRight } from 'lucide-react';

const TOPICS = [
  {
    id:        'quant',
    category:  'Quantitative Aptitude',
    emoji:     '🔢',
    border:    'border-blue-500/20 hover:border-blue-500/40',
    iconBg:    'bg-blue-500/10',
    subtopics: [
      'Number System', 'Simplification', 'Percentage', 'Profit & Loss',
      'Simple Interest', 'Compound Interest', 'Time & Work', 'Speed & Distance',
      'Time & Distance', 'Mixtures', 'Data Interpretation', 'Averages',
    ],
    questions: 0,
  },
  {
    id:        'reasoning',
    category:  'Reasoning Ability',
    emoji:     '🧩',
    border:    'border-purple-500/20 hover:border-purple-500/40',
    iconBg:    'bg-purple-500/10',
    subtopics: [
      'Syllogism', 'Blood Relations', 'Coding-Decoding', 'Puzzles & Seating',
      'Direction Sense', 'Inequalities', 'Input-Output', 'Order & Ranking',
    ],
    questions: 0,
  },
  {
    id:        'english',
    category:  'English Language',
    emoji:     '📖',
    border:    'border-green-500/20 hover:border-green-500/40',
    iconBg:    'bg-green-500/10',
    subtopics: [
      'Reading Comprehension', 'Error Detection', 'Fill in the Blanks',
      'Para Jumbles', 'Cloze Test', 'Sentence Improvement', 'Vocabulary',
    ],
    questions: 0,
  },
  {
    id:        'gk',
    category:  'General Awareness',
    emoji:     '🌍',
    border:    'border-yellow-500/20 hover:border-yellow-500/40',
    iconBg:    'bg-yellow-500/10',
    subtopics: [
      'Banking Awareness', 'Current Affairs', 'Static GK',
      'Financial Awareness', 'Government Schemes', 'RBI Policies',
    ],
    questions: 0,
  },
  {
    id:        'computer',
    category:  'Computer Knowledge',
    emoji:     '💻',
    border:    'border-red-500/20 hover:border-red-500/40',
    iconBg:    'bg-red-500/10',
    subtopics: [
      'Computer Basics', 'MS Office', 'Internet & Networking',
      'Operating Systems', 'Database Concepts', 'Security',
    ],
    questions: 0,
  },
];

export default function PracticePage() {
  return (
    <div id="practice-page" className="max-w-7xl mx-auto space-y-6">

      {/* ── Header ── */}
      <div>
        <h1 className="page-title">Practice Models</h1>
        <p className="page-subtitle">Topic-wise practice questions to strengthen your weak areas</p>
      </div>

      {/* ── Overview banner ── */}
      <div className="bg-gradient-to-r from-yellow-500/10 to-transparent border border-yellow-500/20 rounded-2xl p-5 flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-yellow-500/15 flex items-center justify-center flex-shrink-0">
          <PenSquare size={18} className="text-yellow-500" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-white font-semibold text-sm">5 Subjects · 40+ Topics</p>
          <p className="text-gray-400 text-xs">Build expertise one topic at a time</p>
        </div>
        <div className="text-right flex-shrink-0 hidden sm:block">
          <p className="text-yellow-500 font-bold text-xl">0</p>
          <p className="text-gray-500 text-xs">Questions Ready</p>
        </div>
      </div>

      {/* ── Topic Accordion Cards ── */}
      <div className="space-y-3">
        {TOPICS.map((topic) => (
          <div
            id={`practice-topic-${topic.id}`}
            key={topic.id}
            className={`bg-[#0D1427] border border-white/5 ${topic.border} rounded-2xl overflow-hidden transition-all duration-300 group`}
          >
            {/* Topic header row */}
            <div className="p-5 flex items-center gap-4 cursor-pointer">
              <div className={`w-11 h-11 rounded-xl ${topic.iconBg} flex items-center justify-center text-xl flex-shrink-0`}>
                {topic.emoji}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-white font-semibold text-base">{topic.category}</h3>
                <p className="text-gray-500 text-xs mt-0.5">
                  {topic.subtopics.length} topics • {topic.questions} questions available
                </p>
              </div>

              {/* Progress bar */}
              <div className="hidden sm:block text-right mr-2">
                <div className="w-24 bg-white/5 rounded-full h-1.5 mb-1">
                  <div
                    className="bg-yellow-500 rounded-full h-1.5 transition-all duration-500"
                    style={{ width: '0%' }}
                  />
                </div>
                <p className="text-gray-600 text-[10px]">0% done</p>
              </div>

              <ChevronRight
                size={16}
                className="text-gray-600 group-hover:text-gray-400 flex-shrink-0 transition-colors"
              />
            </div>

            {/* Subtopic chips */}
            <div className="px-5 pb-5 flex flex-wrap gap-2">
              {topic.subtopics.map((sub) => (
                <button
                  key={sub}
                  id={`practice-subtopic-${topic.id}-${sub.toLowerCase().replace(/\s+/g, '-')}`}
                  className="bg-white/[0.04] hover:bg-white/[0.08] border border-white/5 hover:border-white/10 text-gray-400 hover:text-gray-200 text-xs px-3 py-1.5 rounded-lg transition-all duration-200 cursor-pointer"
                >
                  {sub}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
