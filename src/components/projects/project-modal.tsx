"use client";

import { useCallback, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import {
  ArrowUpRight,
  Check,
  ExternalLink,
  X,
} from "lucide-react";

import { GithubIcon } from "@/components/ui/brand-icons";
import { TechPill } from "@/components/ui/tech-pill";
import { gsap, useGSAP } from "@/lib/gsap";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";

const categoryLabels = {
  industry: "Industry & Full-stack",
  college: "College & Systems",
} as const;

export function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const isClosingRef = useRef(false);

  const requestClose = useCallback(() => {
    if (isClosingRef.current) return;
    isClosingRef.current = true;

    const overlay = overlayRef.current;
    const panel = panelRef.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion || !overlay || !panel) {
      onClose();
      return;
    }

    const timeline = gsap.timeline({ onComplete: onClose });
    timeline.to(panel, { opacity: 0, y: 12, scale: 0.99, duration: 0.2, ease: "power1.in" }, 0);
    timeline.to(overlay, { opacity: 0, duration: 0.2, ease: "power1.in" }, 0);
  }, [onClose]);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const appShell = document.getElementById("app-shell");
    const originalOverflow = document.body.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    // Move focus into the dialog before making the shell inert/aria-hidden.
    closeButtonRef.current?.focus({ preventScroll: true });
    appShell?.setAttribute("inert", "");
    appShell?.setAttribute("aria-hidden", "true");

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        requestClose();
        return;
      }

      if (event.key !== "Tab") return;

      const panel = panelRef.current;
      if (!panel) return;

      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) {
        event.preventDefault();
        panel.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
      document.body.style.paddingRight = originalPaddingRight;
      appShell?.removeAttribute("inert");
      appShell?.removeAttribute("aria-hidden");
      previouslyFocused?.focus({ preventScroll: true });
    };
  }, [requestClose]);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(overlayRef.current, {
          opacity: 0,
          duration: 0.25,
          ease: "power1.out",
        });
        gsap.from(panelRef.current, {
          opacity: 0,
          y: 24,
          scale: 0.985,
          duration: 0.42,
          ease: "power3.out",
        });
        gsap.from("[data-modal-stagger]", {
          opacity: 0,
          y: 10,
          duration: 0.4,
          stagger: 0.025,
          delay: 0.08,
          ease: "power2.out",
          clearProps: "transform",
        });
      });

      return () => media.revert();
    },
    { scope: panelRef },
  );

  return createPortal(
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6"
      role="presentation"
    >
      <div
        data-modal-backdrop
        className="absolute inset-0 bg-obsidian/80 backdrop-blur-md"
        onClick={requestClose}
        aria-hidden="true"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        aria-describedby="project-modal-tagline"
        tabIndex={-1}
        className="relative z-10 flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl border border-line-strong bg-surface shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)] outline-none sm:rounded-2xl"
      >
        <div className="mx-auto mt-2 h-1 w-10 rounded-full bg-line-strong sm:hidden" aria-hidden="true" />

        <div className="flex items-start justify-between gap-4 border-b border-line p-5 sm:p-6">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[9px] uppercase tracking-[0.14em] text-dim">
              <span className="text-accent">{categoryLabels[project.category]}</span>
              <span aria-hidden="true">/</span>
              <span>{project.year}</span>
              <span aria-hidden="true">/</span>
              <span className="truncate">{project.role}</span>
            </div>
            <h2
              id="project-modal-title"
              className="mt-2 text-[26px] font-semibold leading-tight tracking-[-0.04em] text-fg"
            >
              {project.title}
            </h2>
            <p
              id="project-modal-tagline"
              className="mt-1.5 text-[13px] leading-6 text-muted"
            >
              {project.tagline}
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={requestClose}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line text-muted transition-colors hover:border-line-strong hover:bg-white/[0.04] hover:text-fg"
            aria-label="Close project details"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto overscroll-contain p-5 sm:p-7">
          <dl
            data-modal-stagger
            className="grid grid-cols-3 gap-2 overflow-hidden rounded-xl border border-line bg-line"
          >
            {project.metrics.map((metric) => (
              <div key={metric.label} className="bg-obsidian/50 px-3 py-3 sm:px-4">
                <dt className="font-mono text-[8px] uppercase tracking-[0.12em] text-dim">
                  {metric.label}
                </dt>
                <dd className="mt-1 font-mono text-[12px] tabular-nums text-fg sm:text-[13px]">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-7 space-y-7">
            <section data-modal-stagger>
              <h3 className="font-mono text-[9px] uppercase tracking-[0.18em] text-accent">
                Problem
              </h3>
              <p className="mt-2.5 text-[13.5px] leading-7 text-muted">{project.problem}</p>
            </section>

            <section data-modal-stagger>
              <h3 className="font-mono text-[9px] uppercase tracking-[0.18em] text-accent">
                Architecture
              </h3>
              <p className="mt-2.5 text-[13.5px] leading-7 text-muted">
                {project.architecture}
              </p>
            </section>

            <section data-modal-stagger>
              <h3 className="font-mono text-[9px] uppercase tracking-[0.18em] text-accent">
                Engineering highlights
              </h3>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {project.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex gap-2.5 rounded-lg border border-line bg-obsidian/25 p-3 text-[12px] leading-5 text-muted"
                  >
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    {highlight}
                  </li>
                ))}
              </ul>
            </section>

            <section
              data-modal-stagger
              className="rounded-xl border border-line bg-obsidian/40 p-4 sm:p-5"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-mono text-[9px] uppercase tracking-[0.18em] text-fg">
                  System design notes
                </h3>
                <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-dim">
                  Deeper dive
                </span>
              </div>

              <div className="mt-5 space-y-5">
                <div>
                  <h4 className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-dim">
                    Overview
                  </h4>
                  <p className="mt-1.5 text-[12.5px] leading-6 text-muted">
                    {project.designNotes.overview}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-dim">
                    Key decisions
                  </h4>
                  <div className="mt-2.5 space-y-2.5">
                    {project.designNotes.decisions.map((decision, index) => (
                      <div
                        key={decision.title}
                        className="rounded-lg border border-line bg-surface p-3.5"
                      >
                        <div className="flex gap-2.5">
                          <span className="font-mono text-[9px] text-accent">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <div>
                            <p className="text-[12.5px] font-medium text-fg">
                              {decision.title}
                            </p>
                            <p className="mt-1 text-[12px] leading-6 text-muted">
                              {decision.detail}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-dim">
                    Hard parts
                  </h4>
                  <ul className="mt-2 space-y-2">
                    {project.designNotes.challenges.map((challenge) => (
                      <li
                        key={challenge}
                        className="flex gap-2.5 text-[12px] leading-6 text-muted"
                      >
                        <span
                          className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent/70"
                          aria-hidden="true"
                        />
                        {challenge}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-dim">
                    Tradeoffs
                  </h4>
                  <p className="mt-1.5 text-[12.5px] leading-6 text-muted">
                    {project.designNotes.tradeoffs}
                  </p>
                </div>
              </div>
            </section>

            <section data-modal-stagger>
              <h3 className="font-mono text-[9px] uppercase tracking-[0.18em] text-accent">
                Stack
              </h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.stack.map((item) => (
                  <TechPill key={item}>{item}</TechPill>
                ))}
              </div>
            </section>

            <div
              data-modal-stagger
              className="flex flex-col gap-2 border-t border-line pt-5 sm:flex-row"
            >
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer noopener"
                className={cn(
                  "inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-line bg-white/[0.03] px-4 text-[12.5px] font-medium text-fg transition-colors hover:border-line-strong hover:bg-white/[0.06]",
                )}
              >
                <GithubIcon className="h-4 w-4" aria-hidden="true" />
                View source
              </a>
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-accent px-4 text-[12.5px] font-medium text-[#04130d] transition-colors hover:bg-accent-bright"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                {project.demoLabel}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
