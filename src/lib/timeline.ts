export type MilestoneType = "hackathon" | "club" | "academic" | "open-source";

export interface Milestone {
  id: string;
  year: string;
  title: string;
  organisation: string;
  type: MilestoneType;
  description: string;
  tags: string[];
}

export const milestones: Milestone[] = [
  {
    id: "sih",
    year: "2026",
    title: "Runner-up · Smart India Hackathon",
    organisation: "Ministry of Education, Government of India",
    type: "hackathon",
    description:
      "Led a six-person team building a low-bandwidth tele-ICU triage tool. Owned the API contract and offline sync layer; placed second among 120 national finalist teams.",
    tags: ["FastAPI", "PostgreSQL", "Offline-first"],
  },
  {
    id: "gdc",
    year: "2025",
    title: "Technical Lead · Google Developer Club",
    organisation: "Campus chapter",
    type: "club",
    description:
      "Designed and ran a 12-week backend engineering track for 180+ students, with nine shipped capstones. Also started a fortnightly systems reading group covering databases and consensus.",
    tags: ["Node.js", "PostgreSQL", "Mentoring"],
  },
  {
    id: "hacktoberfest",
    year: "2025",
    title: "Open-source contributor · Hacktoberfest",
    organisation: "Developer tooling projects",
    type: "open-source",
    description:
      "Merged eight pull requests across CLI tooling and documentation repos. Most useful contribution: a reproducible bug report and fix for a Windows path-handling edge case.",
    tags: ["TypeScript", "Git", "Developer tooling"],
  },
  {
    id: "raftkv-course",
    year: "2025",
    title: "RaftKV · Distributed systems capstone",
    organisation: "B.Tech CSE curriculum",
    type: "academic",
    description:
      "Built Raft from the extended paper rather than using a consensus library. Graded 10/10; the test harness was later reused as a reference for the next batch's lab.",
    tags: ["Go", "Raft", "Chaos testing"],
  },
  {
    id: "cp",
    year: "2024",
    title: "Competitive programming · Core member",
    organisation: "Coding Club",
    type: "club",
    description:
      "Solved 600+ problems across Codeforces and AtCoder, with a focus on graphs and dynamic programming. Coached first-year students through their first 100 problems.",
    tags: ["C++", "Algorithms", "Graph theory"],
  },
];
