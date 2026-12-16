import {
  Boxes,
  Cloud,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Server,
  Terminal,
  type LucideIcon,
} from "lucide-react";

export interface StackGroup {
  title: string;
  caption: string;
  icon: LucideIcon;
  items: string[];
}

export const stackGroups: StackGroup[] = [
  {
    title: "Frontend",
    caption: "Interfaces that stay fast",
    icon: Layers,
    items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "GSAP"],
  },
  {
    title: "Backend & data",
    caption: "APIs with real invariants",
    icon: Server,
    items: ["Node.js", "FastAPI", "PostgreSQL", "Prisma", "Redis"],
  },
  {
    title: "Systems",
    caption: "Down to the scheduler",
    icon: Cpu,
    items: ["C", "Go", "RISC-V", "Linux", "gRPC"],
  },
  {
    title: "Tools & ops",
    caption: "Ship, observe, repeat",
    icon: Terminal,
    items: ["Docker", "Git", "GitHub Actions", "Vercel", "Prometheus"],
  },
];

export const supportingStack = [
  { label: "Databases", icon: Database },
  { label: "Distributed systems", icon: Boxes },
  { label: "Cloud & CI", icon: Cloud },
  { label: "Version control", icon: GitBranch },
] as const;
