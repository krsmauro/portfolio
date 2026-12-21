/** Phones and small screens get smaller shadow maps, reflections and pixel ratio. */
export function isLowPower(): boolean {
  return window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 900;
}
