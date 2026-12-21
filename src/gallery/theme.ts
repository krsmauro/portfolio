import { oklchToHex } from "../lib/oklch";

const NAMES = ["plaster", "wall", "ink", "ink-soft", "ember", "ochre", "ridge", "rule", "floor"] as const;

export type Theme = Record<(typeof NAMES)[number], string>;

/**
 * Reads the color tokens from tokens.css and converts them to hex, which
 * WebGL and canvas need. CSS stays the one place where colors are defined.
 */
export function readTheme(): Theme {
  const style = getComputedStyle(document.documentElement);
  const entries = NAMES.map((name) => [name, oklchToHex(style.getPropertyValue(`--${name}`))]);
  return Object.fromEntries(entries) as Theme;
}
