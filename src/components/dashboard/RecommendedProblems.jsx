'use client';

import { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Bookmark, BookmarkCheck, Shuffle } from 'lucide-react';

const difficultyStyles = {
  Easy: 'text-[var(--dash-green)]',
  Medium: 'text-[var(--dash-text)]',
  Hard: 'text-[var(--dash-text-muted)]',
};

const FILTERS = ['All', 'Easy', 'Medium', 'Hard'];

export default function RecommendedProblems({ problems }) {
  const [difficulty, setDifficulty] = useState('All');
  const [savedIds, setSavedIds] = useState(() => new Set());
  const [shuffleKey, setShuffleKey] = useState(0);

  const visible = useMemo(() => {
    const base = difficulty === 'All' ? problems : problems.filter((p) => p.difficulty === difficulty);
    // stable-ish shuffle by key: rotate list
    const offset = shuffleKey % Math.max(base.length, 1);
    return [...base.slice(offset), ...base.slice(0, offset)];
  }, [problems, difficulty, shuffleKey]);

  const toggleSave = (id) => {
    setSavedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <section className="dash-card flex h-full flex-col p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-[16px] font-semibold tracking-[-0.01em] text-[var(--dash-text)]">Recommended for you</h2>
          <p className="mt-1 text-[13px] text-[var(--dash-text-muted)]">Practice problems picked for your level</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShuffleKey((k) => k + 1)}
            className="dash-focus inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--dash-border)] bg-[var(--dash-surface)] text-[var(--dash-text-muted)] hover:bg-[var(--dash-surface-alt)] hover:text-[var(--dash-text)]"
            aria-label="Shuffle recommendations"
            title="Shuffle recommendations"
          >
            <Shuffle size={16} aria-hidden="true" />
          </button>
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--dash-blue-soft)] text-[var(--dash-text)]">
            <BookOpen size={18} aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5" aria-label="Filter by difficulty">
        {FILTERS.map((f) => {
          const active = f === difficulty;
          return (
            <button
              key={f}
              type="button"
              onClick={() => setDifficulty(f)}
              aria-pressed={active}
              className={`dash-focus rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                active
                  ? 'border-[var(--dash-text)] bg-[var(--dash-text)] text-[var(--dash-surface)]'
                  : 'border-[var(--dash-border)] bg-[var(--dash-surface)] text-[var(--dash-text-muted)] hover:bg-[var(--dash-surface-alt)] hover:text-[var(--dash-text)]'
              }`}
            >
              {f}
            </button>
          );
        })}
        {savedIds.size > 0 && (
          <span className="ml-auto self-center text-[11px] text-[var(--dash-text-soft)]">{savedIds.size} saved</span>
        )}
      </div>

      <ul className="mt-4 divide-y divide-[var(--dash-border)]">
        {visible.map((problem) => {
          const saved = savedIds.has(problem.id);
          return (
            <li key={problem.id} className="group -mx-2 flex items-center gap-2 rounded-lg px-2 py-3.5 transition-colors hover:bg-[var(--dash-surface-alt)]">
              <a
                href="#"
                className="dash-focus min-w-0 flex-1 rounded"
                aria-label={`Open problem ${problem.title} (${problem.difficulty}, ${problem.topic}) - placeholder`}
              >
                <p className="truncate text-[14px] font-medium text-[var(--dash-text)] group-hover:underline group-hover:decoration-[var(--dash-border-strong)] group-hover:underline-offset-4 transition-colors">
                  {problem.title}
                </p>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px]">
                  <span className={`font-medium ${difficultyStyles[problem.difficulty] || 'text-[var(--dash-text-muted)]'}`}>
                    {problem.difficulty}
                  </span>
                  <span className="text-[var(--dash-text-soft)]" aria-hidden="true">·</span>
                  <span className="rounded-md bg-[var(--dash-bg)] px-1.5 py-0.5 text-[11px] font-medium text-[var(--dash-text-muted)] border border-[var(--dash-border)]">
                    {problem.topic}
                  </span>
                  <span className="text-[var(--dash-text-soft)]" aria-hidden="true">·</span>
                  <span className="text-[var(--dash-text-soft)]">{problem.acceptance} acceptance</span>
                </div>
              </a>
              <button
                type="button"
                onClick={() => toggleSave(problem.id)}
                className="dash-focus inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[var(--dash-text-soft)] hover:bg-[var(--dash-surface)] hover:text-[var(--dash-text)]"
                aria-label={saved ? `Unsave ${problem.title}` : `Save ${problem.title}`}
                aria-pressed={saved}
                title={saved ? 'Saved' : 'Save for later'}
              >
                {saved ? <BookmarkCheck size={16} aria-hidden="true" /> : <Bookmark size={16} aria-hidden="true" />}
              </button>
              <ArrowRight
                size={16}
                className="shrink-0 text-[var(--dash-text-soft)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--dash-text)]"
                aria-hidden="true"
              />
            </li>
          );
        })}
      </ul>

      {visible.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center py-10 text-center">
          <p className="text-[14px] font-medium text-[var(--dash-text)]">No recommendations for this filter</p>
          <p className="mt-1 text-[13px] text-[var(--dash-text-muted)]">Try another difficulty.</p>
        </div>
      ) : null}

      <div className="mt-auto pt-4">
        <a
          href="#"
          className="dash-focus inline-flex items-center gap-1 rounded-md text-[13px] font-medium text-[var(--dash-text)] underline decoration-[var(--dash-border-strong)] underline-offset-4 transition-colors hover:decoration-[var(--dash-text)]"
        >
          Browse all problems
          <ArrowRight size={14} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
