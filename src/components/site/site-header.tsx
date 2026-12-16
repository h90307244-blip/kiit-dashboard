"use client";

import { useEffect, useRef, useState } from "react";
import { Download, Menu, X } from "lucide-react";

import { HealthPill } from "@/components/site/health-pill";
import { buttonStyles } from "@/components/ui/button";
import { gsap, useGSAP } from "@/lib/gsap";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const headerRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  useGSAP(
    () => {
      if (!menuOpen) return;

      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-mobile-menu]", {
          opacity: 0,
          y: -8,
          duration: 0.24,
          ease: "power2.out",
        });
        gsap.from("[data-mobile-link]", {
          opacity: 0,
          y: 6,
          duration: 0.22,
          stagger: 0.035,
          delay: 0.04,
          ease: "power2.out",
        });
      });

      return () => media.revert();
    },
    { scope: headerRef, dependencies: [menuOpen] },
  );

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-line bg-obsidian/75 backdrop-blur-xl"
    >
      <div className="container-shell flex h-16 items-center justify-between gap-3">
        <a
          href="#top"
          className="group flex items-center gap-3 rounded-lg focus-visible:outline-offset-4"
        >
          <span className="relative grid h-9 w-9 place-items-center rounded-lg border border-line bg-surface font-mono text-[11px] font-semibold tracking-[0.08em] text-fg transition-colors group-hover:border-line-strong">
            {siteConfig.initials}
            <span
              className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full border-2 border-obsidian bg-accent"
              aria-hidden="true"
            />
          </span>
          <span className="hidden leading-tight sm:block">
            <span className="block text-[13px] font-semibold tracking-[-0.01em]">
              {siteConfig.name}
            </span>
            <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-dim">
              B.Tech CSE · {siteConfig.graduation}
            </span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
          {siteConfig.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-[12.5px] font-medium text-muted transition-colors hover:bg-white/[0.045] hover:text-fg"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <HealthPill className="hidden sm:inline-flex" />

          <a
            href={siteConfig.resumeUrl}
            download
            className={buttonStyles({
              variant: "secondary",
              size: "sm",
              className: "h-8 px-3",
            })}
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden md:inline">Resume</span>
            <span className="md:hidden">CV</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className={cn(
              "grid h-8 w-8 place-items-center rounded-lg border border-line text-muted transition-colors hover:border-line-strong hover:text-fg lg:hidden",
              menuOpen && "border-line-strong bg-white/[0.04] text-fg",
            )}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div
          id="mobile-menu"
          data-mobile-menu
          className="border-t border-line bg-obsidian/95 px-5 pb-5 pt-3 backdrop-blur-xl lg:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {siteConfig.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                data-mobile-link
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between border-b border-line/70 py-3 text-sm font-medium text-muted transition-colors hover:text-fg"
              >
                {item.label}
                <span className="font-mono text-[10px] text-dim">{item.href}</span>
              </a>
            ))}
            <a
              href={siteConfig.resumeUrl}
              download
              data-mobile-link
              onClick={() => setMenuOpen(false)}
              className="mt-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-accent"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download resume
            </a>
            <div className="mt-4">
              <HealthPill />
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
