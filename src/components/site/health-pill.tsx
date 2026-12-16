"use client";

import { useApiHealth } from "@/components/providers/api-health-provider";
import { cn } from "@/lib/utils";

export function HealthPill({ className }: { className?: string }) {
  const { status, latencyMs, checkedAt } = useApiHealth();

  const isOnline = status === "online";
  const isLoading = status === "loading";
  const label = isLoading ? "checking" : isOnline ? `${latencyMs ?? "—"} ms` : "offline";

  return (
    <a
      href="#system-status"
      className={cn(
        "group inline-flex h-8 items-center gap-2 rounded-full border border-line bg-white/[0.025] px-3 font-mono text-[10px] uppercase tracking-[0.12em] text-muted transition-colors hover:border-line-strong hover:text-fg",
        className,
      )}
      title={
        checkedAt
          ? `/api/health checked at ${new Date(checkedAt).toLocaleTimeString()}`
          : "Checking /api/health"
      }
    >
      <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
        {isOnline ? (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
        ) : null}
        <span
          className={cn(
            "relative inline-flex h-1.5 w-1.5 rounded-full",
            isOnline && "bg-accent",
            isLoading && "bg-warn",
            status === "offline" && "bg-danger",
          )}
        />
      </span>
      <span>API</span>
      <span className="h-3 w-px bg-line" aria-hidden="true" />
      <span className={cn("tabular-nums", isOnline && "text-fg")}>{label}</span>
      <span className="sr-only">
        {isOnline
          ? `API online, round-trip latency ${latencyMs} milliseconds.`
          : isLoading
            ? "API status is being checked."
            : "API is unreachable."}
      </span>
    </a>
  );
}
