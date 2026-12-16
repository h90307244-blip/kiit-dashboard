import type {
  PrismaClient,
  Project as PrismaProject,
} from "@prisma/client";

import projectsJson from "../../../data/projects.json";
import type { Project } from "@/lib/types";
import { getPrisma } from "@/lib/db/prisma";
import { projectListSchema, projectSchema } from "@/lib/validation/project";

export interface ProjectRepository {
  findAll(): Promise<Project[]>;
}

class JsonProjectRepository implements ProjectRepository {
  async findAll(): Promise<Project[]> {
    const projects = projectListSchema.parse(projectsJson);
    return [...projects].sort((a, b) => a.order - b.order);
  }
}

function mapPrismaProject(row: PrismaProject): Project {
  return projectSchema.parse({
    ...row,
    category: row.category.toLowerCase(),
    metrics: row.metrics,
    designNotes: row.designNotes,
  });
}

class PrismaProjectRepository implements ProjectRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async findAll(): Promise<Project[]> {
    const rows = await this.prisma.project.findMany({
      orderBy: { order: "asc" },
    });

    return rows.map(mapPrismaProject);
  }
}

export async function getProjectRepository(): Promise<ProjectRepository> {
  const prisma = await getPrisma();
  return prisma ? new PrismaProjectRepository(prisma) : new JsonProjectRepository();
}
