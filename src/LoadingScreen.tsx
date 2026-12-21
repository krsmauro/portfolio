type Props = {
  /** From 0 to 100, or null when the amount isn't known yet. */
  progress: number | null;
  /** Opens the list view instead of waiting. */
  onSkip: () => void;
};

/** Covers the screen while the gallery's code, fonts and pictures download. */
export function LoadingScreen({ progress, onSkip }: Props) {
  const percent = progress === null ? null : Math.round(progress);
  return (
    <div className="gallery-message" role="status" aria-live="polite">
      <p className="kicker">Mauro Kraus · Engineer and painter</p>
      <p className="loading-title">Opening the gallery</p>
      <div className="loading-bar" aria-hidden="true">
        <span style={{ transform: `scaleX(${(percent ?? 0) / 100})` }} />
      </div>
      <p>{percent === null ? "Loading…" : `Hanging the work… ${percent}%`}</p>
      <button type="button" className="link-button" onClick={onSkip}>
        Skip to the list view
      </button>
    </div>
  );
}
