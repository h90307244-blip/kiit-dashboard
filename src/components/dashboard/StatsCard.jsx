import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export default function StatsCard({ icon: Icon, label, value, suffix = '', note, trend, accent = 'blue' }) {
  const accentMap = {
    blue: {
      iconBg: 'bg-[var(--dash-blue-soft)]',
      iconColor: 'text-[var(--dash-text)]',
      bar: 'bg-[var(--dash-chart-1)]',
    },
    green: {
      iconBg: 'bg-[var(--dash-green-soft)]',
      iconColor: 'text-[var(--dash-green)]',
      bar: 'bg-[var(--dash-green)]',
    },
    orange: {
      iconBg: 'bg-[var(--dash-orange-soft)]',
      iconColor: 'text-[var(--dash-text-muted)]',
      bar: 'bg-[var(--dash-chart-3)]',
    },
  };
  const a = accentMap[accent] || accentMap.blue;

  const TrendIcon =
    trend?.direction === 'up' ? TrendingUp : trend?.direction === 'down' ? TrendingDown : Minus;
  const trendColor =
    trend?.direction === 'up'
      ? 'text-[var(--dash-green)]'
      : trend?.direction === 'down'
        ? 'text-[var(--dash-text-muted)]'
        : 'text-[var(--dash-text-soft)]';

  const displayValue = typeof value === 'number' ? value.toLocaleString('en-IN') : value;

  return (
    <article className="dash-card flex h-full flex-col p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-[13px] font-medium text-[var(--dash-text-muted)]">{label}</p>
          <div className="mt-3 flex items-baseline gap-1">
            <span className="text-[30px] font-bold leading-none tracking-[-0.02em] text-[var(--dash-text)]">
              {displayValue}
            </span>
            {suffix ? <span className="text-[14px] font-medium text-[var(--dash-text-soft)]">{suffix}</span> : null}
          </div>
        </div>
        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${a.iconBg} ${a.iconColor}`}>
          <Icon size={20} aria-hidden="true" />
        </div>
      </div>

      <div className="mt-4 flex min-h-[20px] items-center gap-2 text-[12px]">
        {trend ? (
          <span className={`inline-flex items-center gap-1 font-medium ${trendColor}`}>
            <TrendIcon size={13} aria-hidden="true" />
            {trend.value}
          </span>
        ) : null}
        {note ? <span className="truncate text-[var(--dash-text-soft)]">{note}</span> : null}
        {!trend && !note ? <span className="text-[var(--dash-text-soft)]"> </span> : null}
      </div>

      <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-[var(--dash-bg)]" aria-hidden="true">
        <div className={`h-full w-2/5 rounded-full ${a.bar} opacity-70`} />
      </div>
    </article>
  );
}
