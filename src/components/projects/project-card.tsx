"use client";

import type { LucideIcon } from "lucide-react";
import {
  ArrowUpRight,
  Cpu,
  ExternalLink,
  Network,
  Scale,
  Workflow,
} from "lucide-react";

import { ProjectDiagram } from "@/components/projects/project-diagram";
import { GithubIcon } from "@/components/ui/brand-icons";
import { TechPill } from "@/components/ui/tech-pill";
import type { Project, ProjectGlyph } from "@/lib/types";
import { cn } from "@/lib/utils";

const glyphIcons: Record<ProjectGlyph, LucideIcon> = {
  flow: Workflow,
  ledger: Scale,
  kernel: Cpu,
  raft: Network,
};

const categoryLabels = {
  industry: "Industry & Full-Stack",
  college: "College & Systems",
} as const;

interface ProjectCardProps {
  project: Project;
  index: number;
  featured: boolean;
  onOpen: () => void;
}

export function ProjectCard({ project, index, featured, onOpen }: ProjectCardProps) {
  const Icon = glyphIcons[project.glyph];
  const visibleStack = project.stack.slice(0, featured ? 5 : 4);
  const hiddenStackCount = project.stack.length - visibleStack.length;

  const header = (
    <div className="flex items-start justify-between gap-4">
      <div className="flex items-center gap-2.5">
        <span className="grid h-8 w-8 place-items-center rounded-lg border border-line bg-white/[0.025] text-accent">
          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-dim">
          {categoryLabels[project.category]}
        </span>
      </div>
      <span className="shrink-0 font-mono text-[10px] tabular-nums tracking-[0.08em] text-dim">
        {String(index + 1).padStart(2, "0")} / {project.year}
      </span>
    </div>
  );

  const stack = (
    <div className="mt-5 flex flex-wrap gap-1.5">
      {visibleStack.map((item) => (
        <TechPill key={item}>{item}</TechPill>
      ))}
      {hiddenStackCount > 0 ? (
        <span className="inline-flex items-center rounded-md border border-line px-2 py-1 font-mono text-[10px] text-dim">
          +{hiddenStackCount}
        </span>
      ) : null}
    </div>
  );

  const actions = (
    <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-5">
      <div className="flex items-center gap-1.5">
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex h-8 items-center gap-1.5 rounded-md border border-line bg-white/[0.02] px-2.5 font-mono text-[9px] uppercase tracking-[0.1em] text-muted transition-colors hover:border-line-strong hover:text-fg"
          aria-label={`${project.title} source code on GitHub`}
        >
          <GithubIcon className="h-3 w-3" aria-hidden="true" />
          Code
        </a>
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex h-8 items-center gap-1.5 rounded-md border border-line bg-white/[0.02] px-2.5 font-mono text-[9px] uppercase tracking-[0.1em] text-muted transition-colors hover:border-line-strong hover:text-fg"
          aria-label={`${project.title} — Demo: ${project.demoLabel}`}
        >
          <ExternalLink className="h-3 w-3" aria-hidden="true" />
          Demo
        </a>
      </div>

      <button
        type="button"
        onClick={onOpen}
        className="group/notes inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-accent transition-colors hover:text-accent-bright"
      >
        System design
        <ArrowUpRight
          className="h-3 w-3 transition-transform duration-200 group-hover/notes:-translate-y-0.5 group-hover/notes:translate-x-0.5"
          aria-hidden="true"
        />
      </button>
    </div>
  );

  return (
    <article
      data-project-card
      data-project-slug={project.slug}
      className={cn(
        "bento bento-hover group relative flex flex-col overflow-hidden",
        featured && "md:col-span-2",
      )}
    >
      <span
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden="true"
      />

      {featured ? (
        <div className="grid h-full md:grid-cols-[1.06fr_0.94fr]">
          <div className="flex flex-col p-6 sm:p-7 lg:p-8">
            {header}

            <div className="mt-5">
              <h3 className="text-[26px] font-semibold tracking-[-0.035em] text-fg sm:text-[30px]">
                {project.title}
              </h3>
              <p className="mt-2 text-pretty text-[13.5px] leading-6 text-muted">
                {project.tagline}
              </p>
            </div>

            <div className="mt-5">
              <p className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-dim">
                Problem
              </p>
              <p className="mt-1.5 line-clamp-3 text-[12.5px] leading-6 text-muted">
                {project.problem}
              </p>
            </div>

            <div className="mt-4 border-l border-accent/30 pl-3">
              <p className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-dim">
                Architecture
              </p>
              <p className="mt-1.5 line-clamp-2 text-[12px] leading-5 text-dim">
                {project.architecture}
              </p>
            </div>

            {stack}
            {actions}
          </div>

          <div className="relative flex flex-col justify-between border-t border-line bg-[radial-gradient(circle_at_65%_25%,rgba(16,185,129,0.08),transparent_62%)] p-5 sm:p-6 md:border-l md:border-t-0">
            <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.14em] text-dim">
              <span>Architecture map</span>
              <span>{project.role.split("·")[0]?.trim()}</span>
            </div>

            <div className="my-4">
              <ProjectDiagram glyph={project.glyph} title={project.title} />
            </div>

            <dl className="grid grid-cols-3 gap-2 border-t border-line pt-4">
              {project.metrics.map((metric) => (
                <div key={metric.label}>
                  <dt className="font-mono text-[8px] uppercase tracking-[0.1em] text-dim">
                    {metric.label}
                  </dt>
                  <dd className="mt-1 font-mono text-[12px] tabular-nums text-fg">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      ) : (
        <div className="flex h-full flex-col p-5 sm:p-6">
          <div
            className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full bg-accent/[0.04] blur-3xl"
            aria-hidden="true"
          />
          {header}

          <div className="relative mt-5">
            <h3 className="text-[21px] font-semibold tracking-[-0.03em] text-fg">
              {project.title}
            </h3>
            <p className="mt-1.5 text-[13px] leading-6 text-muted">{project.tagline}</p>
          </div>

          <div className="mt-4">
            <p className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-dim">
              Problem
            </p>
            <p className="mt-1.5 line-clamp-2 text-[12px] leading-5 text-muted">
              {project.problem}
            </p>
          </div>

          <div className="mt-3 border-l border-line pl-3">
            <p className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-dim">
              Architecture
            </p>
            <p className="mt-1 line-clamp-2 text-[11.5px] leading-5 text-dim">
              {project.architecture}
            </p>
          </div>

          <dl className="mt-5 grid grid-cols-3 gap-2 rounded-lg border border-line bg-obsidian/30 px-3 py-2.5">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <dt className="font-mono text-[7.5px] uppercase tracking-[0.08em] text-dim">
                  {metric.label}
                </dt>
                <dd className="mt-0.5 truncate font-mono text-[11px] tabular-nums text-fg">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>

          {stack}
          {actions}
        </div>
      )}
    </article>
  );
}
