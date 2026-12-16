'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

function LegendRow({ label, solved, total, color }) {
  const pct = total > 0 ? Math.round((solved / total) * 100) : 0;
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex min-w-0 items-center gap-2.5">
        <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: color }} aria-hidden="true" />
        <span className="text-[13px] text-[var(--dash-text-muted)]">{label}</span>
      </div>
      <div className="flex items-center gap-3 text-[13px]">
        <span className="font-medium tabular-nums text-[var(--dash-text)]">
          {solved}
          <span className="font-normal text-[var(--dash-text-soft)]">/{total}</span>
        </span>
        <span className="w-10 text-right tabular-nums text-[var(--dash-text-soft)]">{pct}%</span>
      </div>
    </div>
  );
}

function CustomTooltip({ active, payload }) {
  if (!active || !payload || !payload.length) return null;
  const item = payload[0].payload;
  return (
    <div className="rounded-lg border border-[var(--dash-border-strong)] bg-[var(--dash-surface)] px-3 py-2 text-[12px] shadow-lg">
      <p className="font-medium text-[var(--dash-text)]">{item.label}</p>
      <p className="mt-0.5 text-[var(--dash-text-muted)]">
        {item.solved} solved <span className="text-[var(--dash-text-soft)]">of {item.total}</span>
      </p>
    </div>
  );
}

export default function DifficultyBreakdown({ data }) {
  const { total, segments } = data;
  // Use theme-aware grayscale palette for the chart.
  const palette = ['var(--dash-green)', 'var(--dash-chart-2)', 'var(--dash-chart-3)'];
  const chartData = segments.map((s, i) => ({
    ...s,
    color: palette[i] || s.color,
    name: s.label,
    value: s.solved,
  }));

  return (
    <section className="dash-card flex h-full flex-col p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-[16px] font-semibold tracking-[-0.01em] text-[var(--dash-text)]">Problem-solving breakdown</h2>
          <p className="mt-1 text-[13px] text-[var(--dash-text-muted)]">Solved problems by difficulty</p>
        </div>
      </div>

      <div className="mt-5 flex flex-col items-center gap-6 sm:flex-row sm:items-center">
        <div className="relative h-[190px] w-[190px] shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                innerRadius={62}
                outerRadius={86}
                paddingAngle={3}
                cornerRadius={4}
                stroke="none"
              >
                {chartData.map((entry) => (
                  <Cell key={entry.key} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} cursor={false} />
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-[28px] font-bold leading-none tracking-[-0.02em] text-[var(--dash-text)]">{total}</span>
            <span className="mt-1 text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--dash-text-soft)]">Solved</span>
          </div>
        </div>

        <div className="w-full flex-1 space-y-4">
          {chartData.map((seg) => (
            <LegendRow key={seg.key} label={seg.label} solved={seg.solved} total={seg.total} color={seg.color} />
          ))}
          <div className="border-t border-[var(--dash-border)] pt-4">
            <div className="flex items-center justify-between text-[13px]">
              <span className="text-[var(--dash-text-muted)]">Total solved</span>
              <span className="font-semibold text-[var(--dash-text)]">{total}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
