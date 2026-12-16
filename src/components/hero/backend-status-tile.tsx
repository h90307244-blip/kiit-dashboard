"use client";

import { Activity, RefreshCw } from "lucide-react";

import { useApiHealth } from "@/components/providers/api-health-provider";
import { cn, formatTimestamp, formatUptime } from "@/lib/utils";

export function BackendStatusTile() {
  const { status, latencyMs, uptime, checkedAt, history, error, refresh } = useApiHealth();

  const isOnline = status === "online";
  const isLoading = status === "loading";

  const maxLatency = Math.max(...history, 40);
  const slots = Array.from({ length: 12 }, (_, index) => {
    const value = history[index];
    return typeof value === "number" ? value : null;
  });

  return (
    <article
      id="system-status"
      data-hero-tile
      className="bento bento-hover scroll-mt-24 flex flex-col p-5 sm:p-6"
      aria-labelledby="backend-status-heading"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
          <Activity className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          <h2 id="backend-status-heading">Live backend</h2>
        </div>

        <button
          type="button"
          onClick={refresh}
          className="grid h-7 w-7 place-items-center rounded-md border border-line text-dim transition-colors hover:border-line-strong hover:text-fg"
          aria-label="Refresh API status"
          disabled={isLoading}
        >
          <RefreshCw
            className={cn("h-3 w-3", isLoading && "animate-spin")}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="mt-5 flex items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[36px] leading-none tracking-[-0.05em] tabular-nums text-fg">
            {isOnline ? latencyMs : "—"}
            <span className="ml-1 text-sm font-normal tracking-normal text-dim">ms</span>
          </p>
          <p className="mt-2 text-[11.5px] text-muted">Round-trip latency</p>
        </div>

        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em]",
            isOnline && "border-accent/25 bg-accent-soft text-accent-bright",
            isLoading && "border-warn/25 bg-warn/10 text-warn",
            status === "offline" && "border-danger/25 bg-danger/10 text-danger",
          )}
        >
          <span
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              isOnline && "bg-accent",
              isLoading && "bg-warn",
              status === "offline" && "bg-danger",
            )}
            aria-hidden="true"
          />
          {isOnline ? "Operational" : isLoading ? "Connecting" : "Unreachable"}
        </span>
      </div>

      <p className="sr-only" aria-live="polite">
        {isOnline
          ? `Backend is operational with ${latencyMs} milliseconds round-trip latency.`
          : isLoading
            ? "Checking backend status."
            : "Backend health check failed."}
      </p>

      <div className="mt-5 flex h-9 items-end gap-1" aria-hidden="true">
        {slots.map((value, index) => (
          <span
            key={index}
            className={cn(
              "flex-1 rounded-[2px]",
              value === null ? "bg-line" : isOnline ? "bg-accent/55" : "bg-danger/40",
            )}
            style={{
              height:
                value === null
                  ? "3px"
                  : `${Math.max(18, Math.round((value / maxLatency) * 100))}%`,
            }}
          />
        ))}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 border-t border-line pt-4">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-dim">Uptime</p>
          <p className="mt-1 font-mono text-[12px] tabular-nums text-muted">
            {formatUptime(uptime)}
          </p>
        </div>
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-dim">
            Last check
          </p>
          <p className="mt-1 font-mono text-[12px] tabular-nums text-muted">
            {formatTimestamp(checkedAt)}
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 font-mono text-[9px] uppercase tracking-[0.1em] text-dim">
        <span className="truncate">GET /api/health</span>
        <span>{error ? "retry armed" : "poll 30s"}</span>
      </div>
    </article>
  );
}
