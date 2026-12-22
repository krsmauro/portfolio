import type { About } from "./types";

// DRAFT for review. Facts from Mauro's CV; the gallery lines describe this repo.
export const about: About = {
  name: "Mauro Kraus",
  headline: "Front-end engineer and painter, Bogotá",
  lede: "I build web products end to end. Since spring 2026 I've been the only engineer on Legalware, by Rops.io, used by 70+ US law firms. I also paint, and this site shows both kinds of work.",
  education: "Bachelor's degree in economics, Universidad de Manizales (2017–2024).",
  sections: [
    {
      heading: "How this gallery is built",
      items: [
        "A 3D room in React Three Fiber, with keyboard and tap-to-walk controls.",
        "GSAP runs the motion: the M drawing itself while the room loads, the curtain that lifts off it, the camera's sweep round the room and its flights to each work, panels and the Works menu opening in steps, spotlights that brighten under the pointer, the wipe between gallery and list, and the list's entries rising in as you scroll.",
        "The wooden mannequin and its walk are code: two-bone leg IK on a hand-tuned gait, no downloaded model.",
        "Lit like a real gallery: a round skylight, track spotlights on every work, soft shadows and a reflective wood floor.",
        "A plain HTML list of the same content, for browsers without WebGL.",
        "Deploys from GitHub Actions to Firebase Hosting, with no stored keys.",
      ],
    },
    {
      heading: "Decisions",
      items: [
        "Walls, collisions, the gait and the leg IK are small tested functions instead of a physics engine.",
        "Every texture, logo and video is served from this site; nothing loads from another server at runtime.",
        "Packages install and run only in Docker, and new versions wait 7 days before use.",
      ],
    },
  ],
  stack: ["Vite", "React", "TypeScript", "React Three Fiber", "drei", "GSAP", "Vitest", "Docker", "Firebase Hosting", "GitHub Actions"],
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/maurizio-kraus/" },
    { label: "GitHub", href: "https://github.com/krsmauro" },
  ],
};
