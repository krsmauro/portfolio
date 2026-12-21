import { legalware } from "./legalware";
import type { Job } from "./types";

// DRAFT for review. Written only from Mauro's CV (Profile.pdf). Where the CV
// names no stack, the stack is empty on purpose and the page leaves it out.
// The logo on each print is where the work happened; an agency that placed
// Mauro there is named in "via". Logos are trademarks of their owners.

/** Newest first, as in a CV. The gallery hangs them oldest first. */
export const jobs: Job[] = [
  legalware,
  {
    id: "the-home-depot",
    company: "The Home Depot",
    role: "Senior full-stack developer",
    period: "Apr 2024 – Jan 2025",
    via: "Placed through Adecco",
    summary: "Internal web applications for transportation and billing across the company.",
    sections: [
      {
        heading: "What I did",
        items: [
          "Built and debugged client- and server-side code for the web applications behind transportation and billing.",
          "Designed and wrote automated front-end and back-end tests to protect each release.",
          "Enforced coding standards through code review and standards checks across projects.",
          "Planned and delivered with an agile team, turning requirements from other departments into shipped features.",
        ],
      },
    ],
    stack: [],
    logo: { src: "/logos/the-home-depot.svg", ground: "paper" },
    shots: [],
  },
  {
    id: "evolve-mep",
    company: "eVolve MEP",
    role: "Senior frontend developer",
    period: "Mar 2022 – Dec 2023",
    via: null,
    summary: "The front end of a platform that streamlines the flow of information for industrial manufacturers.",
    sections: [
      {
        heading: "What I did",
        items: [
          "Built and debugged the front end of the platform.",
          "Wrote automated tests and ran quality checks on each release.",
          "Applied and reviewed front-end best practices across the codebase.",
          "Took part in planning each stage of the project.",
        ],
      },
    ],
    stack: [],
    logo: { src: "/logos/evolve-mep.png", ground: "ink" },
    shots: [],
  },
  {
    id: "teleperformance",
    company: "Teleperformance",
    role: "Senior frontend developer and sprint lead",
    period: "Oct 2021 – Mar 2022",
    via: null,
    summary: "Front-end engineer and sprint lead on two projects at the same time.",
    sections: [
      {
        heading: "What I did",
        items: [
          "Planned, assigned, tracked and reviewed each sprint's tasks across both projects, and led the Scrum ceremonies.",
          "Coordinated engineering with other departments and cleared technical and administrative blockers.",
          "Ran quality assurance on the product and the code, and assigned people to fix what it found.",
        ],
      },
    ],
    stack: [],
    logo: { src: "/logos/teleperformance.svg", ground: "paper" },
    shots: [],
  },
  {
    id: "freelance",
    company: "Freelance",
    role: "Web developer",
    period: "Aug 2019 – Oct 2021",
    via: null,
    summary: "Web performance, SEO and e-commerce work for clients.",
    sections: [
      {
        heading: "What I did",
        items: [
          "Grew organic search traffic by 30%+ for 15+ clients through performance and SEO work.",
          "Optimized existing websites for user experience and search performance.",
          "Changed e-commerce code to add or modify features of online stores.",
          "Used analytics data to tune marketing across platforms.",
        ],
      },
    ],
    stack: [],
    logo: null,
    shots: [],
  },
  {
    id: "brinks",
    company: "Brink's",
    role: "Accounts receivable analyst",
    period: "Feb 2018 – Aug 2019",
    via: null,
    summary: "Before software: collections for a portfolio of 400+ corporate client accounts.",
    sections: [
      {
        heading: "What I did",
        items: [
          "Owned collections end to end: found why each invoice went unpaid, fixed the cause and recovered the money.",
          "Resolved $200K+ in overdue balances by collecting them or correcting billing errors, in Oracle and Salesforce.",
          "Wrote PowerShell scripts that pulled data straight from Oracle databases for follow-up and reporting.",
          "Negotiated payment arrangements with customers for disputed or late payments.",
        ],
      },
    ],
    stack: [],
    logo: { src: "/logos/brinks.png", ground: "paper" },
    shots: [],
  },
];
