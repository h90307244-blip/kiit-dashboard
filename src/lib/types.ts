export const PROJECT_CATEGORIES = ["all", "industry", "college"] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];
export type StoredProjectCategory = Exclude<ProjectCategory, "all">;
export type ProjectGlyph = "flow" | "ledger" | "kernel" | "raft";

export const PROJECT_CATEGORY_LABELS: Record<ProjectCategory, string> = {
  all: "All",
  industry: "Industry & Full-Stack",
  college: "College & Systems",
};

export const PROJECT_CATEGORY_SHORT_LABELS: Record<StoredProjectCategory, string> = {
  industry: "Industry",
  college: "Systems",
};

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectDecision {
  title: string;
  detail: string;
}

export interface ProjectDesignNotes {
  overview: string;
  decisions: ProjectDecision[];
  challenges: string[];
  tradeoffs: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: StoredProjectCategory;
  year: string;
  role: string;
  tagline: string;
  problem: string;
  architecture: string;
  stack: string[];
  repoUrl: string;
  demoUrl: string;
  demoLabel: string;
  featured: boolean;
  order: number;
  glyph: ProjectGlyph;
  metrics: ProjectMetric[];
  highlights: string[];
  designNotes: ProjectDesignNotes;
}

export interface ProjectCategoryMeta {
  value: ProjectCategory;
  label: string;
  count: number;
}

export interface ProjectsPayload {
  projects: Project[];
  meta: {
    total: number;
    category: ProjectCategory;
    categories: ProjectCategoryMeta[];
  };
}

export const INQUIRY_TYPE_VALUES = [
  "internship",
  "collaboration",
  "campus",
  "general",
] as const;

export type InquiryType = (typeof INQUIRY_TYPE_VALUES)[number];

export const INQUIRY_TYPE_LABELS: Record<InquiryType, string> = {
  internship: "Internship / new grad role",
  collaboration: "Project collaboration",
  campus: "Campus / club initiative",
  general: "General question",
};

export interface ContactInput {
  name: string;
  email: string;
  inquiryType: InquiryType;
  message: string;
  website?: string;
}

export interface ContactRecord {
  id: string;
  name: string;
  email: string;
  inquiryType: InquiryType;
  message: string;
  ipHash: string | null;
  userAgent: string | null;
  createdAt: string;
}

export interface ApiSuccess<T> {
  ok: true;
  data: T;
  meta?: Record<string, unknown>;
}

export interface ApiFailure {
  ok: false;
  error: {
    code: string;
    message: string;
    fields?: Record<string, string>;
  };
}
