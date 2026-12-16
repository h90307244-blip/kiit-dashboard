import {
  PROJECT_CATEGORIES,
  PROJECT_CATEGORY_LABELS,
  type Project,
  type ProjectCategory,
  type ProjectCategoryMeta,
  type ProjectsPayload,
} from "@/lib/types";
import { getProjectRepository } from "@/lib/repositories/project-repository";

function countFor(projects: Project[], category: ProjectCategory): number {
  return category === "all"
    ? projects.length
    : projects.filter((project) => project.category === category).length;
}

export async function getProjects(category: ProjectCategory = "all"): Promise<ProjectsPayload> {
  const repository = await getProjectRepository();
  const allProjects = await repository.findAll();

  const projects =
    category === "all"
      ? allProjects
      : allProjects.filter((project) => project.category === category);

  const categories: ProjectCategoryMeta[] = PROJECT_CATEGORIES.map((value) => ({
    value,
    label: PROJECT_CATEGORY_LABELS[value],
    count: countFor(allProjects, value),
  }));

  return {
    projects,
    meta: {
      total: projects.length,
      category,
      categories,
    },
  };
}
