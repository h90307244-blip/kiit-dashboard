/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT ME FIRST
 *  Everything identity-related lives here (and in data/projects.json).
 *  The values below are polished placeholders — swap them for yours.
 * ─────────────────────────────────────────────────────────────
 */
export const siteConfig = {
  name: "Aarav Sharma",
  firstName: "Aarav",
  initials: "AS",
  role: "B.Tech Computer Science & Engineering",
  university: "National Institute of Technology",
  graduation: "Class of 2027",
  location: "Bengaluru, India",
  email: "aarav.sharma@example.com",
  availability: "Open to Software Engineering Internships",
  availabilityNote: "Summer 2027 · remote or relocation",
  headline: "I build software that holds up under load.",
  bio: "B.Tech CSE student working across full-stack product engineering and core systems. I care about clear interfaces, honest benchmarks, and shipping software that behaves the same on a demo day as it does under real traffic.",
  shortBio:
    "Full-stack engineer with a systems bias. Currently building placement infrastructure and reading the Raft paper for fun.",
  resumeUrl: "/resume.pdf",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://aaravsharma.dev",
  links: {
    github: "https://github.com/aarav-sharma",
    linkedin: "https://linkedin.com/in/aarav-sharma",
    leetcode: "https://leetcode.com/aarav-sharma",
  },
  nav: [
    { label: "Projects", href: "#projects" },
    { label: "Campus & Hackathons", href: "#campus" },
    { label: "Stack", href: "#stack" },
    { label: "Calculator", href: "/calculator" },
    { label: "Contact", href: "#contact" },
  ],
  stats: [
    { label: "CGPA", value: "8.9", suffix: "/10" },
    { label: "Shipped builds", value: "12", suffix: "+" },
    { label: "Hackathons", value: "04", suffix: "" },
    { label: "Systems labs", value: "02", suffix: "" },
  ],
  heroPoints: [
    "Full-stack product engineering",
    "Distributed systems & databases",
    "Performance under real load",
  ],
} as const;

export type SiteConfig = typeof siteConfig;
