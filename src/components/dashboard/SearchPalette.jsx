'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  LayoutDashboard,
  Code2,
  Trophy,
  BarChart3,
  Users,
  BookOpen,
  User,
  Settings,
  Search,
  CornerDownLeft,
  X,
} from 'lucide-react';
import { navItems, recommendedProblems } from '@/data/mockDashboard';

const navIconMap = {
  LayoutDashboard,
  Code2,
  Trophy,
  BarChart3,
  Users,
  BookOpen,
  User,
  Settings,
};

function buildResults(query) {
  const q = query.trim().toLowerCase();
  const matches = (value) => !q || String(value).toLowerCase().includes(q);

  const problems = recommendedProblems
    .filter((problem) => matches(problem.title) || matches(problem.topic) || matches(problem.difficulty))
    .map((problem) => ({
      id: `problem-${problem.id}`,
      type: 'Problem',
      title: problem.title,
      subtitle: `${problem.difficulty} · ${problem.topic} · ${problem.acceptance} acceptance`,
      icon: Code2,
    }));

  const links = navItems
    .filter((item) => matches(item.label))
    .map((item) => ({
      id: `nav-${item.key}`,
      type: 'Go to',
      title: item.label,
      subtitle: item.key === 'overview' ? 'Dashboard overview' : 'Dashboard section (preview)',
      href: item.href,
      icon: navIconMap[item.icon] || LayoutDashboard,
    }));

  return [...problems, ...links];
}

export default function SearchPalette({ open, onClose, onSelect }) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  const results = useMemo(() => buildResults(query), [query]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActiveIndex(0);
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return undefined;
    const handleEscape = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [open, onClose]);

  if (!open) return null;

  const handleKeyDown = (event) => {
    if (!results.length) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % results.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((index) => (index - 1 + results.length) % results.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      onSelect(results[activeIndex]);
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-[12vh]">
      <button
        type="button"
        className="absolute inset-0 cursor-default bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-label="Close search"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search problems and dashboard sections"
        className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--dash-border)] bg-[var(--dash-surface)] shadow-[0_24px_70px_rgba(0,0,0,0.35)]"
      >
        <div className="flex items-center gap-3 border-b border-[var(--dash-border)] px-4">
          <Search size={18} className="shrink-0 text-[var(--dash-text-soft)]" aria-hidden="true" />
          <input
            ref={inputRef}
            id="kiit-dashboard-search-input"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={handleKeyDown}
            type="text"
            placeholder="Search problems, contests, sections..."
            className="h-14 w-full bg-transparent text-[14px] text-[var(--dash-text)] outline-none placeholder:text-[var(--dash-text-soft)]"
            aria-label="Search problems and dashboard sections"
            aria-controls="kiit-dashboard-search-results"
            aria-activedescendant={results.length ? `search-result-${activeIndex}` : undefined}
          />
          <button
            type="button"
            onClick={onClose}
            className="dash-focus inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[var(--dash-text-soft)] hover:bg-[var(--dash-surface-alt)] hover:text-[var(--dash-text)]"
            aria-label="Close search"
          >
            <X size={17} aria-hidden="true" />
          </button>
        </div>

        <div id="kiit-dashboard-search-results" role="listbox" className="max-h-[52vh] overflow-y-auto p-2">
          {results.length ? (
            results.map((result, index) => {
              const Icon = result.icon;
              return (
                <button
                  key={result.id}
                  id={`search-result-${index}`}
                  type="button"
                  role="option"
                  aria-selected={index === activeIndex}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => onSelect(result)}
                  className={`dash-focus flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                    index === activeIndex ? 'bg-[var(--dash-blue-soft)]' : 'hover:bg-[var(--dash-surface-alt)]'
                  }`}
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--dash-surface-alt)] text-[var(--dash-text-muted)]">
                    <Icon size={17} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13px] font-medium text-[var(--dash-text)]">{result.title}</span>
                    <span className="block truncate text-[11px] text-[var(--dash-text-soft)]">{result.subtitle}</span>
                  </span>
                  <span className="hidden shrink-0 rounded border border-[var(--dash-border)] px-1.5 py-0.5 text-[10px] text-[var(--dash-text-soft)] sm:inline-block">
                    {result.type}
                  </span>
                </button>
              );
            })
          ) : (
            <div className="px-4 py-10 text-center">
              <p className="text-[13px] font-medium text-[var(--dash-text)]">No matches found</p>
              <p className="mt-1 text-[12px] text-[var(--dash-text-soft)]">Try a problem title, topic, or section name.</p>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--dash-border)] bg-[var(--dash-surface-alt)] px-4 py-2.5 text-[11px] text-[var(--dash-text-soft)]">
          <span className="inline-flex items-center gap-1.5">
            <CornerDownLeft size={13} aria-hidden="true" /> to open
          </span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
}
