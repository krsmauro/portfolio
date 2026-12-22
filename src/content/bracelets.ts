import type { Project } from "./types";

// Mauro's own tool, live at bracelets.maurokraus.com; its code is private.
// The print is the tool's own image export of the pattern it opens with. The
// screenshots are of the tool, with a pattern made for them.
export const bracelets: Project = {
  id: "bracelets",
  name: "Bracelet patterns",
  year: 2026,
  medium: "Web app",
  summary:
    "A tool for designing friendship bracelets knot by knot, with a preview drawn the way the knots really look. I built it because the free tool I used broke on big designs, and its preview looked nothing like the bracelet.",
  sections: [
    {
      heading: "What I built",
      items: [
        "A pattern engine in plain TypeScript that follows every string through every knot, with tests for each rule.",
        "A knot diagram and a bracelet preview drawn on canvas, fast enough for a 30-string, 200-row design.",
        "How long to cut each string, in centimeters or inches, and the straight-edge technique in one click.",
        "Painting knots by dragging, keyboard editing, undo and redo, and saving to a file or an image.",
      ],
    },
  ],
  stack: ["TypeScript", "React", "Canvas 2D", "Vite", "Vitest", "Docker", "Firebase Hosting", "GitHub Actions"],
  href: "https://bracelets.maurokraus.com",
  logo: { src: "/bracelets/bracelet.webp", ground: "paper" },
  print: {
    src: "/bracelets/pattern-sheet.webp",
    alt: "The tool's printout of a chevron bracelet: the bracelet on top, and below it the knot diagram, eight strings by eight rows, with an arrow on each knot.",
    width: 748,
    height: 906,
  },
  shots: [
    {
      src: "/bracelets/editor.webp",
      alt: "The editor with a 16-string diamond pattern: the bracelet preview on top, the knot diagram below, and the colors on the left.",
      width: 1568,
      height: 750,
    },
    {
      src: "/bracelets/string-lengths.webp",
      alt: "String lengths for the same pattern: settings for your own knotting, and how long to cut each string.",
      width: 1568,
      height: 750,
    },
  ],
};
