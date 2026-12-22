/** What every work needs to light up: whether it's lit now, and how to say the pointer is on it. */
export type HighlightProps = {
  isLit: boolean;
  onHighlight: (id: string | null) => void;
};
