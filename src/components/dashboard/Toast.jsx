'use client';

import { useEffect } from 'react';
import { Info, X } from 'lucide-react';

export default function Toast({ message, onClose }) {
  useEffect(() => {
    if (!message) return undefined;
    const timer = window.setTimeout(onClose, 3200);
    return () => window.clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-[80] flex w-[min(360px,calc(100vw-2rem))] items-start gap-3 rounded-xl border border-[var(--dash-border)] bg-[var(--dash-surface)] px-4 py-3 shadow-[0_18px_48px_rgba(0,0,0,0.22)]"
    >
      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--dash-blue-soft)] text-[var(--dash-blue)]">
        <Info size={14} aria-hidden="true" />
      </span>
      <p className="min-w-0 flex-1 text-[12px] leading-5 text-[var(--dash-text)]">{message}</p>
      <button
        type="button"
        onClick={onClose}
        className="dash-focus -mr-1 -mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[var(--dash-text-soft)] hover:bg-[var(--dash-surface-alt)] hover:text-[var(--dash-text)]"
        aria-label="Dismiss notification"
      >
        <X size={14} aria-hidden="true" />
      </button>
    </div>
  );
}
