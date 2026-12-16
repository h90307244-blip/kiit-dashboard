"use client";

import { useRef } from "react";
import type { LucideIcon } from "lucide-react";
import {
  ArrowUpRight,
  BookOpen,
  GitPullRequest,
  Trophy,
  Users,
} from "lucide-react";

import { SectionHeading } from "@/components/ui/section-heading";
import { buttonStyles } from "@/components/ui/button";
import { gsap, useGSAP } from "@/lib/gsap";
import { siteConfig } from "@/lib/site";
import { milestones, type MilestoneType } from "@/lib/timeline";

const milestoneMeta: Record<
  MilestoneType,
  { label: string; icon: LucideIcon }
> = {
  hackathon: { label: "Hackathon", icon: Trophy },
  club: { label: "Campus & club", icon: Users },
  academic: { label: "Academic build", icon: BookOpen },
  "open-source": { label: "Open source", icon: GitPullRequest },
};

export function CampusTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-campus-head]", {
          opacity: 0,
          y: 18,
          duration: 0.55,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        });

        if (lineRef.current && listRef.current) {
          gsap.fromTo(
            lineRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              transformOrigin: "top center",
              ease: "none",
              scrollTrigger: {
                trigger: listRef.current,
                start: "top 72%",
                end: "bottom 72%",
                scrub: 0.5,
              },
            },
          );
        }

        const items = gsap.utils.toArray<HTMLElement>("[data-milestone]", listRef.current ?? undefined);

        items.forEach((item) => {
          gsap.from(item, {
            opacity: 0,
            y: 20,
            duration: 0.5,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: item,
              start: "top 87%",
              once: true,
            },
          });
        });
      });

      return () => media.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="campus"
      aria-label="Campus, hackathons and technical milestones"
      className="section-pad relative scroll-mt-24 border-t border-line/70"
    >
      <div className="container-shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <div data-campus-head className="lg:sticky lg:top-28">
              <SectionHeading
                index="02"
                eyebrow="Campus & Hackathons"
                title={
                  <>
                    Beyond the <span className="text-gradient-accent">classroom.</span>
                  </>
                }
                description="Hackathon finals, a developer club I helped run, open-source patches and the academic builds that made me a better engineer."
              />

              <div className="bento mt-8 hidden overflow-hidden p-5 lg:block">
                <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.14em] text-dim">
                  <span>Current signal</span>
                  <span className="flex items-center gap-1.5 text-accent">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                    Active
                  </span>
                </div>
                <p className="mt-4 text-[13px] leading-6 text-muted">
                  Leading backend for a campus placement platform, mentoring juniors through
                  their first production APIs, and rewriting my Raft harness to replay every
                  failure deterministically.
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                  <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-dim">
                    5 milestones · 2024–26
                  </span>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.1em] text-accent transition-colors hover:text-accent-bright"
                  >
                    Compare notes
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <a
                href={siteConfig.resumeUrl}
                download
                className={buttonStyles({
                  variant: "secondary",
                  size: "sm",
                  className: "mt-4 hidden lg:inline-flex",
                })}
              >
                Download full resume
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="relative">
              <span
                className="absolute bottom-2 left-[7px] top-2 w-px bg-line"
                aria-hidden="true"
              />
              <span
                ref={lineRef}
                className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-gradient-to-b from-accent via-accent/40 to-transparent"
                aria-hidden="true"
              />

              <ol ref={listRef} className="space-y-9">
                {milestones.map((milestone) => {
                  const meta = milestoneMeta[milestone.type];
                  const Icon = meta.icon;

                  return (
                    <li
                      key={milestone.id}
                      data-milestone
                      className="group relative pl-9 sm:pl-10"
                    >
                      <span
                        className="absolute left-0 top-1.5 grid h-4 w-4 place-items-center rounded-full border border-accent/40 bg-obsidian transition-colors group-hover:border-accent"
                        aria-hidden="true"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      </span>

                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[9px] uppercase tracking-[0.13em]">
                        <span className="text-accent">{milestone.year}</span>
                        <span className="h-1 w-1 rounded-full bg-dim" aria-hidden="true" />
                        <span className="inline-flex items-center gap-1.5 text-dim">
                          <Icon className="h-3 w-3" aria-hidden="true" />
                          {meta.label}
                        </span>
                      </div>

                      <h3 className="mt-2 text-[18px] font-semibold leading-snug tracking-[-0.02em] text-fg sm:text-[19px]">
                        {milestone.title}
                      </h3>
                      <p className="mt-0.5 text-[12px] text-dim">
                        {milestone.organisation}
                      </p>
                      <p className="mt-2.5 max-w-2xl text-[13px] leading-6 text-muted">
                        {milestone.description}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {milestone.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded border border-line bg-white/[0.02] px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.08em] text-dim"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
