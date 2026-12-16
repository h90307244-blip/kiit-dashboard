"use client";

import { useRef } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  GraduationCap,
  MapPin,
} from "lucide-react";

import { BackendStatusTile } from "@/components/hero/backend-status-tile";
import { buttonStyles } from "@/components/ui/button";
import { gsap, useGSAP } from "@/lib/gsap";
import { siteConfig } from "@/lib/site";

const focusAreas = ["Distributed systems", "Databases", "Applied ML"];

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-hero-tile]", {
          opacity: 0,
          y: 20,
          duration: 0.5,
          stagger: 0.07,
          ease: "power2.out",
          clearProps: "transform",
        });

        gsap.from("[data-hero-item]", {
          opacity: 0,
          y: 14,
          duration: 0.5,
          delay: 0.12,
          stagger: 0.05,
          ease: "power2.out",
          clearProps: "transform",
        });
      });

      return () => media.revert();
    },
    { scope: heroRef },
  );

  return (
    <section
      ref={heroRef}
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-hidden pb-14 pt-12 sm:pb-16 sm:pt-16 lg:pb-20 lg:pt-20"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-grid bg-grid-fade opacity-70"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-32 -top-44 h-[420px] w-[420px] rounded-full bg-accent/[0.07] blur-[110px]"
        aria-hidden="true"
      />

      <div className="container-shell relative">
        <div className="mb-4 flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.18em] text-dim">
          <span className="flex items-center gap-2">
            <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
            Portfolio / 2026
          </span>
          <span className="hidden items-center gap-1.5 sm:flex">
            <MapPin className="h-3 w-3" aria-hidden="true" />
            {siteConfig.location}
          </span>
        </div>

        <div className="grid items-stretch gap-4 lg:grid-cols-12 lg:gap-5">
          <article
            data-hero-tile
            className="bento relative flex min-h-[520px] flex-col overflow-hidden p-6 sm:p-8 lg:col-span-7 lg:p-10"
          >
            <div
              className="pointer-events-none absolute right-0 top-0 h-48 w-48 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.13),transparent_70%)]"
              aria-hidden="true"
            />

            <div className="relative flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                {siteConfig.role}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/[0.025] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-dim">
                <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
                {siteConfig.graduation}
              </span>
            </div>

            <div className="relative mt-10 max-w-2xl">
              <p
                data-hero-item
                className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-accent-bright"
              >
                <span className="h-px w-8 bg-accent/60" aria-hidden="true" />
                {siteConfig.name}
              </p>

              <h1
                id="hero-title"
                data-hero-item
                className="mt-5 text-balance text-[clamp(2.5rem,5.4vw,4.15rem)] font-semibold leading-[0.99] tracking-[-0.055em] text-fg"
              >
                I build software that{" "}
                <span className="text-gradient-accent">holds up</span> under load.
              </h1>

              <p
                data-hero-item
                className="mt-6 max-w-xl text-pretty text-[14.5px] leading-7 text-muted sm:text-[15px]"
              >
                {siteConfig.bio}
              </p>

              <ul
                data-hero-item
                className="mt-6 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-[0.1em] text-dim"
              >
                {siteConfig.heroPoints.map((point) => (
                  <li key={point} className="flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-accent/70" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>

              <div data-hero-item className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a href="#projects" className={buttonStyles({ size: "lg" })}>
                  View projects
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="/calculator"
                  className={buttonStyles({ variant: "secondary", size: "lg" })}
                >
                  Open calculator
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#contact"
                  className={buttonStyles({ variant: "ghost", size: "lg", className: "justify-start sm:justify-center" })}
                >
                  Get in touch
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <dl
              data-hero-item
              className="relative mt-auto grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4"
            >
              {siteConfig.stats.map((stat) => (
                <div key={stat.label} className="bg-obsidian/40 px-4 py-4">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-dim">
                    {stat.label}
                  </dt>
                  <dd className="mt-1.5 font-mono text-xl tracking-[-0.04em] text-fg">
                    {stat.value}
                    <span className="text-[11px] text-dim">{stat.suffix}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </article>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:gap-5">
            <article
              data-hero-tile
              className="bento bento-hover relative flex flex-col overflow-hidden p-6"
            >
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-accent/[0.06] blur-3xl"
                aria-hidden="true"
              />

              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  Academic base
                </span>
                <span className="grid h-8 w-8 place-items-center rounded-lg border border-line bg-white/[0.025] text-accent">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              <div className="mt-5">
                <span className="inline-flex rounded-md border border-accent/25 bg-accent-soft px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-accent-bright">
                  B.Tech · CSE
                </span>
                <h2 className="mt-3 text-[21px] font-semibold leading-tight tracking-[-0.025em] text-fg">
                  Computer Science & Engineering
                </h2>
                <p className="mt-2 text-[12.5px] leading-5 text-muted">
                  {siteConfig.university} · {siteConfig.graduation}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-md border border-line bg-white/[0.02] px-2 py-1 text-[10.5px] text-dim"
                  >
                    {area}
                  </span>
                ))}
              </div>

              <div className="mt-auto border-t border-line pt-4">
                <div className="flex items-start gap-2.5">
                  <span className="relative mt-1 flex h-2 w-2 shrink-0" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                  </span>
                  <div>
                    <p className="text-[12.5px] font-medium leading-5 text-fg">
                      {siteConfig.availability}
                    </p>
                    <p className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-dim">
                      {siteConfig.availabilityNote}
                    </p>
                  </div>
                </div>
                <a
                  href="#campus"
                  className="mt-3 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted transition-colors hover:text-accent"
                >
                  Campus timeline
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </article>

            <BackendStatusTile />
          </div>
        </div>
      </div>
    </section>
  );
}
