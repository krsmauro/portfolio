import type { Project } from "./types";

// DRAFT. Mauro must approve every line before this goes to recruiters.
// Written only from facts in Mauro's CV (Profile.pdf). Where the CV says
// nothing (most "hardest" fields, some stacks), the field is empty on
// purpose: the page hides it until Mauro fills it in.
export const projects: Project[] = [
  {
    id: "this-gallery",
    title: "This gallery",
    role: "Design and code, alone",
    summary: "A room you can walk through, with my software and my paintings on the walls.",
    built: [
      "A 3D gallery in React Three Fiber, with a third-person figure, keyboard and tap-to-walk controls, and camera moves in GSAP.",
      "A plain HTML list of the same work, which loads first and works without WebGL.",
      "Deploys from GitHub Actions to Firebase Hosting, with no stored keys.",
    ],
    decisions: [
      "The 3D scene loads only when a visitor asks for it, so the list stays fast.",
      "Walls and collisions are small tested functions instead of a physics engine.",
      "Packages install and run only in Docker, and new versions wait 7 days before use.",
    ],
    stack: ["Vite", "React", "TypeScript", "React Three Fiber", "GSAP", "Vitest", "Docker", "Firebase Hosting", "GitHub Actions"],
    hardest: null,
    tone: "ink",
  },
  {
    id: "rops",
    title: "Rops.io front end",
    role: "Senior full-stack engineer; sole engineer since spring 2026",
    summary: "The web app of an analytics and automation SaaS used by 70+ US law firms.",
    built: [
      "Moved the front end from Next.js on Vercel to Vite and TanStack on Firebase Hosting in about two weeks, with no loss of test coverage.",
      "Phase-history and time-in-phase charts in React and D3, and saved views with filters.",
      "Custom kanban boards with drag-and-drop, custom fields, comments and optimistic updates.",
      "A data explorer with virtualization and infinite scroll.",
      "CI/CD from zero: 5 GitHub Actions workflows, a preview for each pull request, Playwright end-to-end tests and rollback tags.",
    ],
    decisions: [
      "Optimistic updates on the kanban boards.",
      "Virtualization and infinite scroll for large datasets in the data explorer.",
      "A preview environment for every pull request, with Playwright tests.",
    ],
    stack: ["React", "TypeScript", "D3", "Vite", "TanStack", "Firebase Hosting", "GitHub Actions", "Playwright"],
    hardest: "Changing the framework under a live product used by 70+ law-firm tenants, without losing test coverage.",
    tone: "ember",
  },
  {
    id: "speech-to-sheets",
    title: "speech-to-sheets",
    role: "Built it",
    summary: "A Slack bot that turns text, voice notes and receipt photos into Google Sheets rows.",
    built: ["A Slack bot that reads text, voice notes and receipt photos, and writes each one as a row in Google Sheets."],
    decisions: [],
    stack: ["Slack", "Google Sheets"],
    hardest: null,
    tone: "ochre",
  },
  {
    id: "rag-eval-lab",
    title: "RAG evaluation lab",
    role: "Open source, in progress",
    summary: "Tests whether a change to a retrieval system really improved it.",
    built: [
      "Hybrid search over PostgreSQL and pgvector.",
      "A pull-request gate built on document-clustered bootstrap statistics.",
    ],
    decisions: ["A change passes only if the statistics show a real improvement, not noise."],
    stack: ["PostgreSQL", "pgvector"],
    hardest: null,
    tone: "ridge",
  },
];
