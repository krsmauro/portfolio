import { useRef } from "react";
import { MONOGRAM } from "./lib/monogram";
import { useLoadingMotion } from "./useLoadingMotion";

type Props = {
  /** From 0 to 100, or null when the amount isn't known yet. */
  progress: number | null;
  /** Opens the list view instead of waiting. */
  onSkip: () => void;
  /** True once the room is ready: the screen lifts off it like a curtain. */
  isLeaving?: boolean;
  /** Called when the curtain is up. */
  onGone?: () => void;
};

/** Covers the screen while the gallery's code, fonts and pictures download. */
export function LoadingScreen({ progress, onSkip, isLeaving = false, onGone }: Props) {
  const percent = progress === null ? null : Math.round(progress);
  const parts = {
    root: useRef<HTMLDivElement>(null),
    mark: useRef<SVGPathElement>(null),
    number: useRef<HTMLSpanElement>(null),
    bar: useRef<HTMLSpanElement>(null),
  };
  useLoadingMotion(parts, percent, isLeaving, onGone);

  return (
    <div ref={parts.root} className="gallery-message" role="status" aria-live="polite">
      <svg className="loading-mark" viewBox="0 0 64 64" aria-hidden="true">
        <path ref={parts.mark} d={MONOGRAM} />
      </svg>
      <p className="kicker">Mauro Kraus · Engineer and painter</p>
      <p className="loading-title">Opening the gallery</p>
      <div className="loading-bar" aria-hidden="true">
        <span ref={parts.bar} />
      </div>
      {/* GSAP writes the number as it counts up to the real progress. */}
      <p>{percent === null ? "Loading…" : <>Hanging the work… <span ref={parts.number} />%</>}</p>
      <button type="button" className="link-button" onClick={onSkip}>
        Skip to the list view
      </button>
    </div>
  );
}
