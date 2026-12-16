import { ArrowUp, Mail } from "lucide-react";

import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { siteConfig } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-ink/40">
      <div className="container-shell py-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm">
            <a href="#top" className="inline-flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-surface font-mono text-[11px] font-semibold text-fg">
                {siteConfig.initials}
              </span>
              <span>
                <span className="block text-[13px] font-semibold text-fg">
                  {siteConfig.name}
                </span>
                <span className="block font-mono text-[9px] uppercase tracking-[0.14em] text-dim">
                  {siteConfig.role}
                </span>
              </span>
            </a>
            <p className="mt-4 text-[12px] leading-6 text-muted">{siteConfig.shortBio}</p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <p className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-dim">
                Explore
              </p>
              <ul className="mt-3 space-y-2">
                {siteConfig.nav.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="text-[12px] text-muted transition-colors hover:text-fg"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-dim">
                Elsewhere
              </p>
              <ul className="mt-3 space-y-2">
                <li>
                  <a
                    href={siteConfig.links.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 text-[12px] text-muted transition-colors hover:text-fg"
                  >
                    <GithubIcon className="h-3 w-3" aria-hidden="true" />
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.links.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 text-[12px] text-muted transition-colors hover:text-fg"
                  >
                    <LinkedinIcon className="h-3 w-3" aria-hidden="true" />
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="inline-flex items-center gap-2 text-[12px] text-muted transition-colors hover:text-fg"
                  >
                    <Mail className="h-3 w-3" aria-hidden="true" />
                    Email
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-dim">
                Status
              </p>
              <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent-soft px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.1em] text-accent-bright">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                Open to internships
              </p>
              <a
                href="#top"
                className="mt-4 inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-muted transition-colors hover:text-accent"
              >
                Back to top
                <ArrowUp className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-dim">
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-dim">
            Next.js · GSAP · Prisma · PostgreSQL
          </p>
        </div>
      </div>
    </footer>
  );
}
