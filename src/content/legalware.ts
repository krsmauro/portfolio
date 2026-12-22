import type { Job } from "./types";

// DRAFT for review. Mauro approves every line before this goes to recruiters.
// This text follows Mauro's answers of 2026-12-21: the same pattern as the
// other jobs, one summary sentence and one "What I did" list. Sources: his CV
// (Profile.pdf, the Rops.io and Remoti entries) and his account of the
// analytics dashboards. Screenshots, video and logo: public material from
// legalware.ai, with fictional demo data.
export const legalware: Job = {
  id: "legalware",
  company: "Legalware",
  role: "Senior full-stack engineer at Rops.io",
  period: "Jan 2025 – now",
  via: "Placed through Remoti in 2025",
  summary: "Legalware, by Rops.io, sits on top of Filevine and gives US law firms one live view of every case.",
  sections: [
    {
      heading: "What I did",
      items: [
        "Wrote most of the product, back end and front end; sole engineer since spring 2026.",
        "Built the projects board and analytics views in React and D3: kanban boards with drag-and-drop and optimistic updates, and phase-history charts.",
        "Migrated the front end from Next.js to Vite and TanStack in about two weeks, with no loss of test coverage.",
        "Built the first custom analytics dashboards by hand, then the infrastructure and a Claude skill that let our data analyst build one for any firm; 7 became the app's defaults.",
      ],
    },
  ],
  stack: [
    "TypeScript",
    "React",
    "D3",
    "Vite",
    "TanStack",
    "Node.js",
    "PostgreSQL",
    "Firestore",
    "Google Cloud",
    "Firebase",
    "GitHub Actions",
    "Playwright",
    "Claude",
  ],
  logo: { src: "/logos/legalware.svg", ground: "paper" },
  shots: [
    {
      src: "/legalware/analytics-at-a-glance.webp",
      alt: "A custom analytics dashboard: marketing return, settlements, negotiations and one case followed from first call to fee.",
      width: 1200,
      height: 1083,
    },
    {
      src: "/legalware/projects-kanban.webp",
      alt: "The projects board: cases in columns by phase, each card with days in phase, its owner and overdue tasks.",
      width: 1698,
      height: 1096,
    },
    {
      src: "/legalware/calendar.webp",
      alt: "A month calendar of deadlines and events across the firm, colored by type.",
      width: 1698,
      height: 1096,
    },
    {
      src: "/legalware/lois-usage.webp",
      alt: "LOIS usage analytics: AI jobs run, documents analyzed and active users, in one chart.",
      width: 2804,
      height: 1422,
    },
    {
      src: "/legalware/automations.webp",
      alt: "The automations page, with pre-built automations that can be turned on and custom ones.",
      width: 1698,
      height: 1096,
    },
  ],
};
