"use client";

import { useRef } from "react";
import {
  ArrowUpRight,
  Clock,
  Code2,
  Mail,
  MapPin,
} from "lucide-react";

import { ContactForm } from "@/components/contact/contact-form";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { SectionHeading } from "@/components/ui/section-heading";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { siteConfig } from "@/lib/site";

const socials = [
  { label: "GitHub", href: siteConfig.links.github, icon: GithubIcon },
  { label: "LinkedIn", href: siteConfig.links.linkedin, icon: LinkedinIcon },
  { label: "LeetCode", href: siteConfig.links.leetcode, icon: Code2 },
];

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useScrollReveal(sectionRef);

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-label="Contact"
      className="section-pad relative scroll-mt-24 overflow-hidden border-t border-line/70"
    >
      <div
        className="pointer-events-none absolute -bottom-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-accent/[0.05] blur-[120px]"
        aria-hidden="true"
      />

      <div className="container-shell relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div data-reveal>
              <SectionHeading
                index="04"
                eyebrow="Contact"
                title={
                  <>
                    Let&apos;s build something that{" "}
                    <span className="text-gradient-accent">ships.</span>
                  </>
                }
                description="Internship, a product idea, or a hard systems question — the inbox is open. Tell me what you're building, and I'll reply within 48 hours."
              />
            </div>

            <div data-reveal className="bento mt-8 p-5">
              <a
                href={`mailto:${siteConfig.email}`}
                className="group flex items-center justify-between gap-3 border-b border-line pb-3.5"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-line bg-white/[0.025] text-accent">
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[8.5px] uppercase tracking-[0.14em] text-dim">
                      Email
                    </span>
                    <span className="mt-0.5 block truncate text-[12.5px] text-fg transition-colors group-hover:text-accent">
                      {siteConfig.email}
                    </span>
                  </span>
                </span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0 text-dim transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  aria-hidden="true"
                />
              </a>

              <div className="flex items-center justify-between gap-3 border-b border-line py-3.5">
                <span className="flex min-w-0 items-center gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-line bg-white/[0.025] text-accent">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-mono text-[8.5px] uppercase tracking-[0.14em] text-dim">
                      Based in
                    </span>
                    <span className="mt-0.5 block text-[12.5px] text-fg">
                      {siteConfig.location}
                    </span>
                  </span>
                </span>
                <span className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-dim">
                  IST
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 pt-3.5">
                <span className="flex min-w-0 items-center gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-line bg-white/[0.025] text-accent">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-mono text-[8.5px] uppercase tracking-[0.14em] text-dim">
                      Response time
                    </span>
                    <span className="mt-0.5 block text-[12.5px] text-fg">
                      Within 48 hours
                    </span>
                  </span>
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              </div>

              <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-accent/20 bg-accent-soft p-3">
                <span className="relative mt-1 flex h-2 w-2 shrink-0" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                <p className="text-[12px] leading-5 text-accent-bright">
                  {siteConfig.availability}
                  <span className="block font-mono text-[8.5px] uppercase tracking-[0.1em] text-accent/70">
                    {siteConfig.availabilityNote}
                  </span>
                </p>
              </div>
            </div>

            <div data-reveal className="mt-3 grid grid-cols-3 gap-2">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-line bg-white/[0.02] text-[11px] font-medium text-muted transition-colors hover:border-line-strong hover:bg-white/[0.04] hover:text-fg"
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    {social.label}
                  </a>
                );
              })}
            </div>
          </div>

          <div data-reveal className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
