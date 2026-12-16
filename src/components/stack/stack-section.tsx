"use client";

import { useRef } from "react";

import { SectionHeading } from "@/components/ui/section-heading";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { stackGroups, supportingStack } from "@/lib/stack";

export function StackSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useScrollReveal(sectionRef);

  return (
    <section
      ref={sectionRef}
      id="stack"
      aria-label="Engineering stack"
      className="section-pad relative scroll-mt-24 border-t border-line/70"
    >
      <div className="container-shell">
        <div data-reveal>
          <SectionHeading
            index="03"
            eyebrow="Engineering stack"
            title={
              <>
                Tools I reach for.{" "}
                <span className="text-muted">Fundamentals I trust.</span>
              </>
            }
            description="A working stack, not a logo wall. These are the tools behind the projects above — chosen for debuggability, boring reliability and fast feedback loops."
          />
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stackGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <article
                key={group.title}
                data-reveal
                className="bento bento-hover group relative overflow-hidden p-5"
              >
                <div
                  className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-accent/[0.04] blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />

                <div className="relative flex items-center justify-between">
                  <span className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-white/[0.025] text-accent">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[9px] text-dim">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="relative mt-5 text-[16px] font-semibold tracking-[-0.02em] text-fg">
                  {group.title}
                </h3>
                <p className="relative mt-1 text-[11.5px] text-dim">{group.caption}</p>

                <ul className="relative mt-4">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center justify-between border-b border-line/60 py-2 text-[12px] text-muted last:border-b-0"
                    >
                      {item}
                      <span
                        className="h-1 w-1 rounded-full bg-accent/50"
                        aria-hidden="true"
                      />
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <div
          data-reveal
          className="bento mt-4 flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
        >
          <div>
            <p className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-dim">
              Also in the toolbox
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {supportingStack.map((item) => {
                const Icon = item.icon;
                return (
                  <span
                    key={item.label}
                    className="inline-flex items-center gap-1.5 rounded-md border border-line bg-white/[0.02] px-2.5 py-1.5 text-[11px] text-muted"
                  >
                    <Icon className="h-3 w-3 text-accent/80" aria-hidden="true" />
                    {item.label}
                  </span>
                );
              })}
            </div>
          </div>

          <div className="border-t border-line pt-4 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
            <p className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-dim">
              Currently exploring
            </p>
            <p className="mt-2 font-mono text-[11px] tracking-[0.04em] text-muted">
              Rust · Kubernetes · distributed tracing
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
