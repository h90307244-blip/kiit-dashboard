"use client";

import { useMemo, useRef, useState } from "react";

import { ProjectCard } from "@/components/projects/project-card";
import { ProjectModal } from "@/components/projects/project-modal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Flip, ScrollTrigger, gsap, useGSAP } from "@/lib/gsap";
import type { Project, ProjectCategory, ProjectsPayload } from "@/lib/types";
import { cn } from "@/lib/utils";

interface ProjectsSectionProps {
  projects: Project[];
  meta: ProjectsPayload["meta"];
}

export function ProjectsSection({ projects, meta }: ProjectsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const flipStateRef = useRef<ReturnType<typeof Flip.getState> | null>(null);

  const [category, setCategory] = useState<ProjectCategory>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const visibleProjects = useMemo(
    () =>
      category === "all"
        ? projects
        : projects.filter((project) => project.category === category),
    [category, projects],
  );

  function handleFilter(next: ProjectCategory) {
    if (next === category) return;

    const cards = gridRef.current?.querySelectorAll("[data-project-card]");
    if (cards && cards.length > 0) {
      flipStateRef.current = Flip.getState(Array.from(cards));
    }

    setCategory(next);
  }

  useGSAP(
    () => {
      if (!flipStateRef.current) return;

      const state = flipStateRef.current;
      flipStateRef.current = null;

      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        Flip.from(state, {
          duration: 0.55,
          ease: "power3.inOut",
          absolute: true,
          nested: true,
          scale: true,
          onEnter: (elements) =>
            gsap.fromTo(
              elements,
              { opacity: 0, y: 16 },
              {
                opacity: 1,
                y: 0,
                duration: 0.45,
                ease: "power2.out",
                stagger: 0.05,
                clearProps: "transform",
              },
            ),
          onLeave: (elements) =>
            gsap.to(elements, {
              opacity: 0,
              y: -10,
              duration: 0.2,
              ease: "power1.in",
            }),
        });

        ScrollTrigger.refresh();
      });

      return () => media.revert();
    },
    { scope: gridRef, dependencies: [category] },
  );

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-projects-head]", {
          opacity: 0,
          y: 16,
          duration: 0.55,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        });

        const cards = gsap.utils.toArray<HTMLElement>(
          "[data-project-card]",
          gridRef.current ?? undefined,
        );

        cards.forEach((card, index) => {
          ScrollTrigger.create({
            trigger: card,
            start: "top 90%",
            once: true,
            onEnter: () => {
              gsap.fromTo(
                card,
                { opacity: 0, y: 20 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.5,
                  delay: Math.min(index * 0.06, 0.18),
                  ease: "power2.out",
                  clearProps: "transform",
                },
              );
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
      id="projects"
      aria-label="Selected projects"
      className="section-pad relative scroll-mt-24 border-t border-line/70"
    >
      <div className="container-shell">
        <div data-projects-head>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              index="01"
              eyebrow="Selected work"
              title={
                <>
                  Built end-to-end.{" "}
                  <span className="text-muted">Measured under load.</span>
                </>
              }
              description="Four flagship builds across product engineering and core systems. Open any card for the decisions, tradeoffs and failure modes behind the demo."
            />

            <div className="flex shrink-0 items-center gap-4 font-mono text-[9px] uppercase tracking-[0.14em] text-dim">
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                {String(projects.length).padStart(2, "0")} projects
              </span>
              <span className="h-3 w-px bg-line" aria-hidden="true" />
              <span>02 disciplines</span>
            </div>
          </div>
        </div>

        <div className="mt-9 flex flex-col gap-3 border-y border-line py-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-1.5"
          >
            {meta.categories.map((item) => {
              const active = category === item.value;

              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => handleFilter(item.value)}
                  aria-pressed={active}
                  className={cn(
                    "inline-flex h-8 items-center gap-2 rounded-md border px-3 font-mono text-[9.5px] uppercase tracking-[0.1em] transition-colors",
                    active
                      ? "border-accent/30 bg-accent-soft text-accent-bright"
                      : "border-transparent text-muted hover:border-line hover:bg-white/[0.03] hover:text-fg",
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "font-mono text-[8.5px] tabular-nums",
                      active ? "text-accent/80" : "text-dim",
                    )}
                  >
                    {String(item.count).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-dim">
            Click a card for system design notes
          </p>
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {visibleProjects.length} {category === "all" ? "" : category} projects.
        </p>

        <div ref={gridRef} className="mt-5 grid gap-4 md:grid-cols-2">
          {visibleProjects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={index}
              featured={project.featured}
              onOpen={() => setSelectedProject(project)}
            />
          ))}
        </div>

        {visibleProjects.length === 0 ? (
          <div className="bento mt-5 flex min-h-48 items-center justify-center p-8 text-center">
            <p className="text-sm text-muted">
              No projects in this category yet. Check back soon.
            </p>
          </div>
        ) : null}
      </div>

      {selectedProject ? (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      ) : null}
    </section>
  );
}
