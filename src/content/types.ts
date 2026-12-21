/** A color token from src/styles/tokens.css, used as a poster ground. */
export type Tone = "ink" | "ember" | "ochre" | "ridge";

export type Project = {
  id: string;
  title: string;
  role: string;
  /** One sentence, shown on the poster's plaque and in the list. */
  summary: string;
  built: string[];
  decisions: string[];
  stack: string[];
  /** Null until Mauro writes it; the page then leaves the section out. */
  hardest: string | null;
  tone: Tone;
};

export type Painting = {
  id: string;
  title: string;
  year: number;
  technique: string;
  /** As written on the plaque, for example "24 × 18 in". */
  size: string;
  /** Path without the width suffix, for example "/paintings/low-tide". */
  image: string;
  /** What the picture shows, for people who can't see it. Draft; Mauro approves. */
  alt: string;
};
