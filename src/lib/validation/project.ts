import { z } from "zod";

const metricSchema = z.object({
  label: z.string().min(1),
  value: z.string().min(1),
});

const decisionSchema = z.object({
  title: z.string().min(1),
  detail: z.string().min(1),
});

const designNotesSchema = z.object({
  overview: z.string().min(1),
  decisions: z.array(decisionSchema).min(1),
  challenges: z.array(z.string().min(1)).min(1),
  tradeoffs: z.string().min(1),
});

export const projectSchema = z.object({
  id: z.string().min(1),
  slug: z
    .string()
    .min(1)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be kebab-case."),
  title: z.string().min(1),
  category: z.enum(["industry", "college"]),
  year: z.string().min(4),
  role: z.string().min(1),
  tagline: z.string().min(1),
  problem: z.string().min(1),
  architecture: z.string().min(1),
  stack: z.array(z.string().min(1)).min(1),
  repoUrl: z.string().url(),
  demoUrl: z.string().url(),
  demoLabel: z.string().min(1),
  featured: z.boolean(),
  order: z.number().int().nonnegative(),
  glyph: z.enum(["flow", "ledger", "kernel", "raft"]),
  metrics: z.array(metricSchema).min(1),
  highlights: z.array(z.string().min(1)).min(1),
  designNotes: designNotesSchema,
});

export const projectListSchema = z.array(projectSchema).min(1);

export type ValidatedProject = z.infer<typeof projectSchema>;
