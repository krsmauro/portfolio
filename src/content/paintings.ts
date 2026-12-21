import type { Painting } from "./types";

// The four launch paintings, as set in studio's design (2026-12-18).
// Images: cropped from photos in studio/brainstorms/art/current, sRGB,
// no camera or location data. Files exist at 512 and 1024 px wide.
export const paintings: Painting[] = [
  {
    id: "storm-under-gold",
    title: "Storm Under Gold",
    year: 2024,
    technique: "Acrylic on canvas",
    size: "24 × 18 in",
    image: "/paintings/storm-under-gold",
    alt: "Dark blue waves breaking into white foam under a band of gold.",
  },
  {
    id: "embers-at-nightfall",
    title: "Embers at Nightfall",
    year: 2024,
    technique: "Acrylic on canvas",
    size: "24 × 18 in",
    image: "/paintings/embers-at-nightfall",
    alt: "A yellow and orange sky that burns down into deep red and navy.",
  },
  {
    id: "low-tide",
    title: "Low Tide",
    year: 2025,
    technique: "Joint compound and pigments on canvas",
    size: "24 × 18 in",
    image: "/paintings/low-tide",
    alt: "Blue water meeting golden sand along a diagonal shoreline, in thick ridged texture.",
  },
  {
    id: "five-ridges-at-dusk",
    title: "Five Ridges at Dusk",
    year: 2025,
    technique: "Joint compound and pigments on canvas",
    size: "24 × 18 in",
    image: "/paintings/five-ridges-at-dusk",
    alt: "Blue-grey mountain ridges in layers under a pink and orange sunset sky.",
  },
];
