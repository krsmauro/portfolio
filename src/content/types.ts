/** A company logo, shown as a framed print in the gallery and next to the job in the list. */
export type Logo = {
  src: string;
  /** "paper" for logos in color, "ink" for logos drawn in white. */
  ground: "paper" | "ink";
};

/** A product screenshot. Width and height are the file's pixels, so the page can reserve space. */
export type Shot = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

/** A titled list in a case study, such as "What I did". */
export type Section = {
  heading: string;
  items: string[];
};

export type Job = {
  id: string;
  company: string;
  role: string;
  /** For example "Apr 2024 – Jan 2025". */
  period: string;
  /** How Mauro got there, when an agency placed him, or null. */
  via: string | null;
  /** One or two sentences, shown first. */
  summary: string;
  sections: Section[];
  /** Empty when the CV doesn't say; the page then leaves it out. */
  stack: string[];
  /** Null for freelance work: the print is set in type instead. */
  logo: Logo | null;
  shots: Shot[];
};

/** Work of Mauro's own, outside any job. It hangs as a framed print of something it made. */
export type Project = {
  id: string;
  name: string;
  year: number;
  /** What it is, as a museum label puts it, for example "Web app". */
  medium: string;
  /** One or two sentences, shown first. */
  summary: string;
  sections: Section[];
  stack: string[];
  /** Where it runs. */
  href: string;
  /** A small picture for the list, where a job shows its logo. */
  logo: Logo;
  /** What the project made, matted and framed in the gallery. */
  print: Shot;
  shots: Shot[];
};

/** The panel about Mauro and about how this gallery was built. */
export type About = {
  name: string;
  headline: string;
  lede: string;
  education: string;
  sections: Section[];
  stack: string[];
  links: { label: string; href: string }[];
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
  /** What the picture shows, for people who can't see it. */
  alt: string;
};
