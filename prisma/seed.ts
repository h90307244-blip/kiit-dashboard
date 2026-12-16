import { readFile } from "node:fs/promises";
import path from "node:path";
import { PrismaClient, ProjectCategory } from "@prisma/client";

import { projectListSchema } from "../src/lib/validation/project";

const prisma = new PrismaClient();

async function main() {
  const raw = await readFile(
    path.join(process.cwd(), "data", "projects.json"),
    "utf8",
  );
  const projects = projectListSchema.parse(JSON.parse(raw));

  for (const project of projects) {
    const data = {
      slug: project.slug,
      title: project.title,
      category:
        project.category === "industry"
          ? ProjectCategory.INDUSTRY
          : ProjectCategory.COLLEGE,
      year: project.year,
      role: project.role,
      tagline: project.tagline,
      problem: project.problem,
      architecture: project.architecture,
      stack: project.stack,
      repoUrl: project.repoUrl,
      demoUrl: project.demoUrl,
      demoLabel: project.demoLabel,
      featured: project.featured,
      order: project.order,
      glyph: project.glyph,
      metrics: project.metrics,
      highlights: project.highlights,
      designNotes: project.designNotes,
    };

    await prisma.project.upsert({
      where: { slug: project.slug },
      create: data,
      update: data,
    });

    console.log(`✓ seeded ${project.title}`);
  }

  console.log(`\nSeeded ${projects.length} projects.`);
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
