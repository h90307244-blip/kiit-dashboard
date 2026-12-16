import { useMemo, useState } from 'react';
import { ArrowUpRight, Filter } from 'lucide-react';

const difficultyStyles = {
  Easy: 'bg-[var(--dash-green-soft)] text-[var(--dash-green)] border-[var(--dash-border)]',
  Medium: 'bg-[var(--dash-blue-soft)] text-[var(--dash-text)] border-[var(--dash-border-strong)]',
  Hard: 'bg-[var(--dash-orange-soft)] text-[var(--dash-text-muted)] border-[var(--dash-border-strong)]',
};

const statusStyles = {
  Accepted: 'text-[var(--dash-green)]',
  'Wrong Answer': 'text-[var(--dash-red)]',
  Pending: 'text-[var(--dash-orange)]',
};

function StatusBadge({ status }) {
  const dotColor =
    status === 'Accepted'
      ? 'bg-[var(--dash-green)]'
      : status === 'Wrong Answer'
        ? 'bg-[var(--dash-red)]'
        : 'bg-[var(--dash-orange)]';
  return (
    <span className={`inline-flex items-center gap-2 text-[13px] font-medium ${statusStyles[status] || 'text-[var(--dash-text-muted)]'}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} aria-hidden="true" />
      {status}
    </span>
  );
}

function DifficultyBadge({ difficulty }) {
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium ${
        difficultyStyles[difficulty] || 'bg-[var(--dash-surface-alt)] text-[var(--dash-text-muted)] border-[var(--dash-border)]'
      }`}
    >
      {difficulty}
    </span>
  );
}

const FILTERS = ['All', 'Accepted', 'Wrong Answer', 'Pending'];

export default function RecentSubmissions({ submissions }) {
  const [filter, setFilter] = useState('All');
  const filtered = useMemo(
    () => (filter === 'All' ? submissions : submissions.filter((s) => s.status === filter)),
    [submissions, filter],
  );

  return (
    <section className="dash-card flex h-full flex-col p-5 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-[16px] font-semibold tracking-[-0.01em] text-[var(--dash-text)]">Recent submissions</h2>
          <p className="mt-1 text-[13px] text-[var(--dash-text-muted)]">Your latest problem submissions</p>
        </div>
        <div className="flex items-center gap-2">
          <label className="inline-flex items-center gap-2 rounded-lg border border-[var(--dash-border)] bg-[var(--dash-surface-alt)] px-2.5 py-1.5 text-[12px] text-[var(--dash-text-muted)]">
            <Filter size={13} aria-hidden="true" />
            <span className="sr-only">Filter submissions</span>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="bg-transparent pr-1 text-[12px] font-medium text-[var(--dash-text)] outline-none"
              aria-label="Filter submissions by status"
            >
              {FILTERS.map((f) => <option key={f} value={f}>{f}</option>)}
            </select>
          </label>
          <a
            href="#"
            className="dash-focus inline-flex items-center gap-1 rounded-md px-1 py-1 text-[13px] font-medium text-[var(--dash-text)] underline decoration-[var(--dash-border-strong)] underline-offset-4 transition-colors hover:decoration-[var(--dash-text)]"
            aria-label="View all submissions (placeholder)"
          >
            View all
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="mt-5 -mx-5 overflow-x-auto px-5 sm:-mx-6 sm:px-6">
        <table className="w-full min-w-[560px] text-left">
          <thead>
            <tr className="border-b border-[var(--dash-border)] text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--dash-text-soft)]">
              <th scope="col" className="pb-3 pr-4 font-semibold">Problem</th>
              <th scope="col" className="pb-3 pr-4 font-semibold">Difficulty</th>
              <th scope="col" className="pb-3 pr-4 font-semibold">Status</th>
              <th scope="col" className="pb-3 font-semibold">Submitted</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--dash-border)]">
            {filtered.map((sub) => (
              <tr key={sub.id} className="group transition-colors hover:bg-[var(--dash-surface-alt)]">
                <td className="py-3.5 pr-4">
                  <a
                    href="#"
                    className="dash-focus inline-block rounded text-[14px] font-medium text-[var(--dash-text)] transition-colors hover:underline hover:decoration-[var(--dash-border-strong)] hover:underline-offset-4"
                    aria-label={`Open problem ${sub.problem} (placeholder)`}
                  >
                    {sub.problem}
                  </a>
                </td>
                <td className="py-3.5 pr-4">
                  <DifficultyBadge difficulty={sub.difficulty} />
                </td>
                <td className="py-3.5 pr-4">
                  <StatusBadge status={sub.status} />
                </td>
                <td className="py-3.5 text-[13px] text-[var(--dash-text-muted)] whitespace-nowrap">
                  {sub.displayTime}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center py-10 text-center">
          <p className="text-[14px] font-medium text-[var(--dash-text)]">No submissions match this filter</p>
          <p className="mt-1 text-[13px] text-[var(--dash-text-muted)]">Try a different status filter.</p>
        </div>
      ) : null}
    </section>
  );
}
