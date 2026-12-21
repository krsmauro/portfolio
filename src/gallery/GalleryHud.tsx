import { useRef } from "react";
import { about } from "../content/about";
import { Links } from "../list/Links";
import { contentOf, findPiece, menuOrder, titleOf } from "./pieces";
import "./hud.css";

type Props = {
  onSelect: (id: string) => void;
  onExit: () => void;
};

const menu = menuOrder.flatMap((id) => {
  const piece = findPiece(id);
  return piece ? [{ id, title: titleOf(contentOf(piece)) }] : [];
});

/**
 * Over the 3D view: who this is, a menu of every work (so keyboard and screen
 * reader users reach each one without walking) and the way to the list view.
 */
export function GalleryHud({ onSelect, onExit }: Props) {
  const details = useRef<HTMLDetailsElement>(null);
  const summary = useRef<HTMLElement>(null);

  function choose(id: string) {
    if (details.current) details.current.open = false;
    // The panel gives focus back to what had it. The chosen button is hidden
    // once the menu closes, so hand focus to the menu's own button first.
    summary.current?.focus();
    onSelect(id);
  }

  return (
    <>
      <header className="hud-identity">
        <h1>{about.name}</h1>
        <p>{about.headline}</p>
        <Links links={about.links} />
      </header>
      <nav className="hud" aria-label="Gallery">
        <details className="hud-menu" ref={details}>
          <summary ref={summary} className="hud-button">
            Works
          </summary>
          <ul>
            {menu.map((item) => (
              <li key={item.id}>
                <button type="button" onClick={() => choose(item.id)}>
                  {item.title}
                </button>
              </li>
            ))}
          </ul>
        </details>
        <button type="button" className="hud-button" onClick={onExit}>
          List view
        </button>
      </nav>
      <p className="hud-hint">
        <span className="hint-keys">Walk with WASD or the arrow keys, or click the floor. Click a work to read about it.</span>
        <span className="hint-touch">Tap the floor to walk. Tap a work to read about it.</span>
      </p>
    </>
  );
}
