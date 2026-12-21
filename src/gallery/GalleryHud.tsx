import { useRef } from "react";
import { contentOf, galleryPieces, titleOf } from "./pieces";

type Props = {
  onSelect: (id: string) => void;
  onExit: () => void;
};

/**
 * Buttons over the 3D view: back to the list, and a menu of every work, so
 * keyboard and screen reader users can reach each one without walking.
 */
export function GalleryHud({ onSelect, onExit }: Props) {
  const menu = useRef<HTMLDetailsElement>(null);
  const summary = useRef<HTMLElement>(null);

  function choose(id: string) {
    if (menu.current) menu.current.open = false;
    // The panel gives focus back to what had it. The chosen button is hidden
    // once the menu closes, so hand focus to the menu's own button first.
    summary.current?.focus();
    onSelect(id);
  }

  return (
    <>
      <nav className="hud" aria-label="Gallery">
        <button type="button" className="hud-button" onClick={onExit}>
          ← List view
        </button>
        <details className="hud-menu" ref={menu}>
          <summary ref={summary} className="hud-button">Works</summary>
          <ul>
            {galleryPieces.map((piece) => (
              <li key={piece.id}>
                <button type="button" onClick={() => choose(piece.id)}>
                  {titleOf(contentOf(piece))}
                </button>
              </li>
            ))}
          </ul>
        </details>
      </nav>
      <p className="hud-hint">
        <span className="hint-keys">Walk with WASD or the arrow keys, or click the floor. Click a work to read about it.</span>
        <span className="hint-touch">Tap the floor to walk. Tap a work to read about it.</span>
      </p>
    </>
  );
}
