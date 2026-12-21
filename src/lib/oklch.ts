// Lightness may be a number or a percentage: the production CSS build rewrites 0.955 as 95.5%.
const OKLCH = /^oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)\s*\)$/;

function toByte(linear: number): number {
  const x = Math.min(1, Math.max(0, linear));
  const srgb = x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055;
  return Math.round(srgb * 255);
}

/**
 * Converts a CSS color like "oklch(0.23 0.035 262)" or "oklch(23% .035 262)" to "#141d2d".
 * The tokens in CSS stay the one source of color; WebGL and canvas need hex.
 * Colors outside sRGB are clipped. Throws on any other syntax.
 */
export function oklchToHex(css: string): string {
  const match = OKLCH.exec(css.trim());
  if (!match) throw new Error(`Not an oklch() color: "${css}"`);
  const [, rawLightness, percent, rawChroma, rawHue] = match;
  const lightness = Number(rawLightness) / (percent ? 100 : 1);
  const chroma = Number(rawChroma);
  const hueDeg = Number(rawHue);
  const hue = (hueDeg * Math.PI) / 180;
  const a = chroma * Math.cos(hue);
  const b = chroma * Math.sin(hue);

  const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;

  const red = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
  const green = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
  const blue = -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s;
  return `#${[red, green, blue].map((c) => toByte(c).toString(16).padStart(2, "0")).join("")}`;
}
