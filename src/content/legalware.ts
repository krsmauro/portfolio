import type { Job } from "./types";

// DRAFT for review. Mauro approves every line before this goes to recruiters.
// Sources: Mauro's CV (Profile.pdf, the Rops.io and Remoti entries), the
// feature list on legalware.ai (Mauro: "I wrote most of it, not only the FE"),
// and Mauro's own account of the analytics dashboards (2026-12-21).
// Screenshots, video and logo: public material from legalware.ai, with
// fictional demo data.
export const legalware: Job = {
  id: "legalware",
  company: "Legalware",
  role: "Senior full-stack engineer at Rops.io",
  period: "Jan 2025 – now",
  via: "Placed at Rops.io through Remoti in 2025; hired by Rops.io in January 2026. Sole engineer since spring 2026.",
  summary:
    "Legalware, by Rops.io, sits on top of Filevine and gives US law firms one live view of every case. 70+ firms use it. I wrote most of it, back end and front end.",
  sections: [
    {
      heading: "What I built in the product",
      items: [
        "The projects board: a live kanban of every Filevine case by phase, with filters and a record of every phase change.",
        "Custom kanban boards with drag-and-drop, custom fields, comments and optimistic updates.",
        "Saved smart views, phase performance against each firm's goals, and a user audit of who did what in Filevine.",
        "A firm-wide calendar of deadlines and events, colored by urgency.",
        "Automations that run on Filevine events: phase tracking, numbering new matters, sorting email attachments into folders, and mapping intake forms to project fields.",
        "LOIS usage analytics: which AI jobs ran, on which matters, and which documents failed to index.",
        "Phase-history and time-in-phase charts in React and D3, CSV export, and in-app support tickets.",
        "A resumable bulk data-extraction service for large datasets, and a data explorer with virtualization and infinite scroll.",
      ],
    },
    {
      heading: "Custom analytics dashboards",
      items: [
        "I built the first custom dashboards by hand.",
        "Then I built the infrastructure and a Claude skill that let our data analyst process a law firm's data with Claude and upload a complete custom dashboard for that firm.",
        "The analyst made some good ones, and I made 7 of them the default for the whole app.",
        "Then I used the same setup, agents plus a professional analyst, to rebuild my first dashboards, better.",
      ],
    },
    {
      heading: "Engineering",
      items: [
        "Built CI/CD from zero: 5 GitHub Actions workflows, a preview for each pull request, Playwright end-to-end tests and rollback tags.",
        "Migrated the front end from Next.js to Vite and TanStack in about two weeks, with no loss of test coverage.",
        "Turned a one-off report into a config-driven pipeline (Pub/Sub fan-out, Cloud Storage NDJSON streaming, stale-while-revalidate caching) that now runs 7 report types, and fixed out-of-memory and timeout failures on the largest tenants.",
        "Moved phase tracking for the largest accounts off a data model that had hit its size limit, with a re-runnable three-step production migration and no impact on other tenants.",
        "Grew automated tests from ~230 to 1,400+ and cut maintainability issues from ~780 to 16 in three weeks.",
        "Hardened security: credentials in Secret Manager, app attestation, an admin audit log, keyless least-privilege deploys, tighter tenant access control, and 30+ dependency advisories patched.",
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
