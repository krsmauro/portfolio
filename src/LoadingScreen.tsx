type Props = {
  /** From 0 to 100, or null when the amount isn't known yet. */
  progress: number | null;
};

/** Covers the screen while the gallery's code, fonts and paintings download. */
export function LoadingScreen({ progress }: Props) {
  const percent = progress === null ? null : Math.round(progress);
  return (
    <div className="gallery-message" role="status" aria-live="polite">
      <p className="kicker">Opening the gallery</p>
      <div className="loading-bar" aria-hidden="true">
        <span style={{ transform: `scaleX(${(percent ?? 0) / 100})` }} />
      </div>
      <p>{percent === null ? "Loading…" : `Hanging the paintings… ${percent}%`}</p>
    </div>
  );
}
