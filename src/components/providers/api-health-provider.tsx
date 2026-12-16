"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

export type HealthStatus = "loading" | "online" | "offline";

export interface ApiHealthState {
  status: HealthStatus;
  latencyMs: number | null;
  uptime: number | null;
  checkedAt: string | null;
  history: number[];
  error: string | null;
}

export interface ApiHealthContextValue extends ApiHealthState {
  refresh: () => void;
}

const ApiHealthContext = createContext<ApiHealthContextValue | null>(null);

const POLL_INTERVAL_MS = 30_000;
const REQUEST_TIMEOUT_MS = 6_000;

const initialState: ApiHealthState = {
  status: "loading",
  latencyMs: null,
  uptime: null,
  checkedAt: null,
  history: [],
  error: null,
};

export function ApiHealthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ApiHealthState>(initialState);
  const mountedRef = useRef(true);
  const inFlightRef = useRef<AbortController | null>(null);

  const check = useCallback(async () => {
    inFlightRef.current?.abort();

    const controller = new AbortController();
    inFlightRef.current = controller;
    let timedOut = false;

    const timeout = window.setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, REQUEST_TIMEOUT_MS);

    const startedAt = performance.now();

    try {
      const response = await fetch("/api/health", {
        cache: "no-store",
        headers: { Accept: "application/json" },
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error(`Health check returned HTTP ${response.status}.`);
      }

      const payload = (await response.json()) as {
        status?: string;
        timestamp?: string;
        uptime?: number;
      };

      if (payload.status !== "ok") {
        throw new Error("Health check returned a non-ok status.");
      }

      const latencyMs = Math.max(1, Math.round(performance.now() - startedAt));

      if (!mountedRef.current) return;

      setState((previous) => ({
        status: "online",
        latencyMs,
        uptime: typeof payload.uptime === "number" ? payload.uptime : null,
        checkedAt: payload.timestamp ?? new Date().toISOString(),
        history: [...previous.history, latencyMs].slice(-12),
        error: null,
      }));
    } catch {
      if (!mountedRef.current) return;
      // A superseded request is expected; only surface real failures.
      if (controller.signal.aborted && !timedOut) return;

      setState((previous) => ({
        ...previous,
        status: "offline",
        latencyMs: null,
        error: timedOut ? "Health check timed out." : "Health check failed.",
      }));
    } finally {
      window.clearTimeout(timeout);
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;

    // Kick off outside the effect body so the async state updates are not
    // applied during the commit phase.
    const kickoff = window.setTimeout(() => void check(), 0);

    const interval = window.setInterval(() => {
      if (document.visibilityState === "visible") void check();
    }, POLL_INTERVAL_MS);

    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") void check();
    };

    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      mountedRef.current = false;
      window.clearTimeout(kickoff);
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      inFlightRef.current?.abort();
    };
  }, [check]);

  const value = useMemo<ApiHealthContextValue>(
    () => ({ ...state, refresh: () => void check() }),
    [state, check],
  );

  return <ApiHealthContext.Provider value={value}>{children}</ApiHealthContext.Provider>;
}

export function useApiHealth(): ApiHealthContextValue {
  const context = useContext(ApiHealthContext);

  if (!context) {
    throw new Error("useApiHealth must be used inside ApiHealthProvider.");
  }

  return context;
}
