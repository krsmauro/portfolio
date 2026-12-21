export const DISPLAY_FONT = '"Bricolage Grotesque Variable"';
export const BODY_FONT = '"Source Serif 4 Variable"';

let ready: Promise<unknown> | null = null;

/**
 * Posters and plaques are drawn on a canvas with the page's fonts, so the
 * fonts must be loaded first. One shared promise, so React's use() can wait on it.
 */
export function galleryFontsReady(): Promise<unknown> {
  ready ??= Promise.all([
    document.fonts.load(`800 100px ${DISPLAY_FONT}`),
    document.fonts.load(`400 40px ${BODY_FONT}`),
  ]);
  return ready;
}
