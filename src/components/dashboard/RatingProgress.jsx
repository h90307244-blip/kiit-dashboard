'use client';

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

function formatContestDate(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });
}

function CustomTooltip({ active, payload }) {
  if (!active || !payload || !payload.length) return null;
  const d = payload[0].payload;
  const deltaPositive = d.delta >= 0;
  return (
    <div className="rounded-lg border border-[var(--dash-border-strong)] bg-[var(--dash-surface)] px-3 py-2 text-[12px] shadow-lg">
      <p className="font-medium text-[var(--dash-text)]">{d.contest}</p>
      <p className="mt-0.5 text-[var(--dash-text-muted)]">
        Rating: <span className="font-semibold text-[var(--dash-text)]">{d.rating}</span>
      </p>
      <p className={`mt-0.5 font-medium ${deltaPositive ? 'text-[var(--dash-green)]' : 'text-[var(--dash-red)]'}`}>
        {deltaPositive ? '+' : ''}
        {d.delta} from previous
      </p>
    </div>
  );
}

export default function RatingProgress({ data }) {
  const { currentRating, maxRating, globalRank, history } = data;
  const latestDelta = history.length > 1 ? history[history.length - 1].delta : 0;
  const deltaPositive = latestDelta >= 0;

  return (
    <section className="dash-card flex h-full flex-col p-5 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-[16px] font-semibold tracking-[-0.01em] text-[var(--dash-text)]">Contest rating</h2>
          <p className="mt-1 text-[13px] text-[var(--dash-text-muted)]">Rating progression across recent contests</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--dash-text-soft)]">Current</p>
            <div className="flex items-baseline gap-1.5">
              <span className="text-[22px] font-bold tracking-[-0.02em] text-[var(--dash-text)]">{currentRating}</span>
              <span className={`text-[12px] font-medium ${deltaPositive ? 'text-[var(--dash-green)]' : 'text-[var(--dash-red)]'}`}>
                {deltaPositive ? '+' : ''}{latestDelta}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[12px] text-[var(--dash-text-muted)]">
        <span>Max: <span className="font-semibold text-[var(--dash-text)]">{maxRating}</span></span>
        <span>Global rank: <span className="font-semibold text-[var(--dash-text)]">#{globalRank.toLocaleString('en-IN')}</span></span>
      </div>

      <div className="mt-5 h-[240px] w-full sm:h-[260px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={history} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="4 4" stroke="var(--dash-border)" vertical={false} />
            <XAxis
              dataKey="date"
              tickFormatter={formatContestDate}
              tick={{ fontSize: 11, fill: 'var(--dash-text-soft)' }}
              axisLine={{ stroke: 'var(--dash-border)' }}
              tickLine={false}
              dy={8}
              interval="preserveStartEnd"
            />
            <YAxis
              domain={['dataMin - 40', 'dataMax + 40']}
              tick={{ fontSize: 11, fill: 'var(--dash-text-soft)' }}
              axisLine={false}
              tickLine={false}
              width={42}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'var(--dash-border-strong)', strokeDasharray: '4 4' }} />
            <Line
              type="monotone"
              dataKey="rating"
              stroke="var(--dash-chart-1)"
              strokeWidth={2.5}
              dot={{ r: 3, fill: 'var(--dash-chart-1)', strokeWidth: 0 }}
              activeDot={{ r: 5, fill: 'var(--dash-chart-1)', stroke: 'var(--dash-surface)', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <p className="mt-3 text-[11px] text-[var(--dash-text-soft)]">* Sample contest history for demonstration. Real data will come from the platform API.</p>
    </section>
  );
}
