'use client';

import { useMemo, useState } from 'react';

const LEVEL_VARS = [
  'var(--dash-heat-0)',
  'var(--dash-heat-1)',
  'var(--dash-heat-2)',
  'var(--dash-heat-3)',
  'var(--dash-heat-4)',
];

function getLevel(count) {
  if (count <= 0) return 0;
  if (count === 1) return 1;
  if (count <= 3) return 2;
  if (count <= 5) return 3;
  return 4;
}

function formatDate(iso) {
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function monthLabel(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-IN', { month: 'short' });
}

function buildWeeks(days) {
  if (!days.length) return [];
  const first = new Date(days[0].date + 'T00:00:00');
  const startPad = first.getDay();
  const cells = [];
  for (let i = 0; i < startPad; i++) cells.push(null);
  for (const day of days) cells.push(day);
  while (cells.length % 7 !== 0) cells.push(null);

  const weeks = [];
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7));
  }
  return weeks;
}

export default function ActivityHeatmap({ data }) {
  const [tooltip, setTooltip] = useState(null);

  const { weeks, monthLabels, totalSubmissions, activeDays, maxStreak, bestDay } = useMemo(() => {
    const weeksArr = buildWeeks(data);
    const labels = [];
    let lastMonth = '';
    weeksArr.forEach((week, i) => {
      const firstReal = week.find(Boolean);
      if (!firstReal) {
        labels.push('');
        return;
      }
      const m = monthLabel(firstReal.date);
      if (m !== lastMonth) {
        labels.push(m);
        lastMonth = m;
      } else {
        labels.push('');
      }
    });

    const total = data.reduce((sum, d) => sum + d.count, 0);
    const active = data.filter((d) => d.count > 0).length;
    const best = data.reduce((acc, d) => (d.count > acc.count ? d : acc), data[0] || { count: 0, date: '' });
    let max = 0;
    let run = 0;
    for (const d of data) {
      if (d.count > 0) {
        run += 1;
        if (run > max) max = run;
      } else {
        run = 0;
      }
    }

    return { weeks: weeksArr, monthLabels: labels, totalSubmissions: total, activeDays: active, maxStreak: max, bestDay: best };
  }, [data]);

  const cellSize = 13;
  const gap = 4;

  return (
    <section id="activity" className="dash-card scroll-mt-20 p-5 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-[16px] font-semibold tracking-[-0.01em] text-[var(--dash-text)]">Submission activity</h2>
          <p className="mt-1 text-[13px] text-[var(--dash-text-muted)]">
            <span className="font-semibold text-[var(--dash-text)]">{totalSubmissions.toLocaleString('en-IN')}</span> submissions in the last year
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-[var(--dash-text-muted)]">
          <span>
            Active days: <span className="font-medium text-[var(--dash-text)]">{activeDays}</span>
          </span>
          <span className="hidden h-3.5 w-px bg-[var(--dash-border)] sm:inline-block" aria-hidden="true" />
          <span>
            Max streak: <span className="font-medium text-[var(--dash-text)]">{maxStreak} days</span>
          </span>
          <span className="hidden h-3.5 w-px bg-[var(--dash-border)] sm:inline-block" aria-hidden="true" />
          <span>
            Best day: <span className="font-medium text-[var(--dash-text)]">{bestDay?.count || 0}</span>
          </span>
        </div>
      </div>

      <div className="mt-5 overflow-x-auto pb-1">
        <div className="min-w-[760px]">
          <div className="mb-2 ml-8 flex text-[10px] text-[var(--dash-text-soft)]" aria-hidden="true">
            {monthLabels.map((label, i) => (
              <div
                key={i}
                style={{ width: `${cellSize + gap}px`, minWidth: `${cellSize + gap}px` }}
                className="leading-none"
              >
                {label}
              </div>
            ))}
          </div>

          <div className="flex">
            <div className="mr-2 flex w-6 shrink-0 flex-col text-[10px] text-[var(--dash-text-soft)]" aria-hidden="true">
              <span style={{ height: `${cellSize}px`, marginBottom: `${gap}px` }} />
              <span style={{ height: `${cellSize}px`, marginBottom: `${gap}px`, lineHeight: `${cellSize}px` }}>Mon</span>
              <span style={{ height: `${cellSize}px`, marginBottom: `${gap}px` }} />
              <span style={{ height: `${cellSize}px`, marginBottom: `${gap}px`, lineHeight: `${cellSize}px` }}>Wed</span>
              <span style={{ height: `${cellSize}px`, marginBottom: `${gap}px` }} />
              <span style={{ height: `${cellSize}px`, marginBottom: `${gap}px`, lineHeight: `${cellSize}px` }}>Fri</span>
              <span style={{ height: `${cellSize}px`, lineHeight: `${cellSize}px` }} />
            </div>

            <div
              className="grid"
              style={{ gridTemplateColumns: `repeat(${weeks.length}, ${cellSize}px)`, gap: `${gap}px` }}
              role="grid"
              aria-label="Coding activity heatmap for the last year"
            >
              {weeks.map((week, wi) => (
                <div key={wi} role="row" className="grid" style={{ gridTemplateRows: `repeat(7, ${cellSize}px)`, gap: `${gap}px` }}>
                  {week.map((day, di) => {
                    if (!day) {
                      return (
                        <div
                          key={`empty-${wi}-${di}`}
                          style={{ width: `${cellSize}px`, height: `${cellSize}px` }}
                          className="rounded-[3px] bg-transparent"
                          role="gridcell"
                          aria-hidden="true"
                        />
                      );
                    }
                    const level = getLevel(day.count);
                    const isActive = tooltip && tooltip.date === day.date;
                    return (
                      <button
                        type="button"
                        key={day.date}
                        role="gridcell"
                        aria-label={`${formatDate(day.date)}: ${day.count} submission${day.count === 1 ? '' : 's'}`}
                        className={`dash-focus rounded-[3px] transition-transform hover:scale-110 ${isActive ? 'ring-2 ring-[var(--dash-text)] ring-offset-1 ring-offset-[var(--dash-surface)]' : ''}`}
                        style={{ width: `${cellSize}px`, height: `${cellSize}px`, backgroundColor: LEVEL_VARS[level] }}
                        onMouseEnter={(e) => {
                          const rect = e.currentTarget.getBoundingClientRect();
                          setTooltip({ date: day.date, count: day.count, x: rect.left + rect.width / 2, y: rect.top });
                        }}
                        onMouseLeave={() => setTooltip(null)}
                        onFocus={(e) => {
                          const rect = e.currentTarget.getBoundingClientRect();
                          setTooltip({ date: day.date, count: day.count, x: rect.left + rect.width / 2, y: rect.top });
                        }}
                        onBlur={() => setTooltip(null)}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-[11px] text-[var(--dash-text-soft)]">
          {tooltip ? `${formatDate(tooltip.date)}: ${tooltip.count} submission${tooltip.count === 1 ? '' : 's'}` : 'Hover or focus a day for details'}
        </p>
        <div className="flex items-center gap-2 text-[11px] text-[var(--dash-text-soft)]">
          <span>Less</span>
          <div className="flex items-center gap-1" aria-hidden="true">
            {LEVEL_VARS.map((color, i) => (
              <span key={i} className="h-[12px] w-[12px] rounded-[3px] border border-[var(--dash-border)]" style={{ backgroundColor: color }} />
            ))}
          </div>
          <span>More</span>
        </div>
      </div>

      {tooltip ? (
        <div
          className="pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-[calc(100%+10px)] rounded-lg border border-[var(--dash-border-strong)] bg-[var(--dash-surface)] px-3 py-2 text-[12px] shadow-lg"
          style={{ left: tooltip.x, top: tooltip.y }}
          role="status"
        >
          <p className="font-medium text-[var(--dash-text)]">
            {tooltip.count} submission{tooltip.count === 1 ? '' : 's'}
          </p>
          <p className="mt-0.5 text-[var(--dash-text-muted)]">{formatDate(tooltip.date)}</p>
        </div>
      ) : null}
    </section>
  );
}
