import { useRef } from "react";
import { about } from "../content/about";
import { Links } from "../list/Links";
import { useHudIntro } from "./motion/useHudIntro";
import { useMenuMotion } from "./motion/useMenuMotion";
import { contentOf, findPiece, menuOrder, titleOf } from "./pieces";
import "./hud.css";

type Props = {
  /** True once the room is drawn: the HUD then comes in. */
  isReady: boolean;
  onSelect: (id: string) => void;
  /** Lights up a work in the room while its menu item has the pointer or focus. */
  onHighlight: (id: string | null) => void;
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
export function GalleryHud({ isReady, onSelect, onHighlight, onExit }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const details = useRef<HTMLDetailsElement>(null);
  const summary = useRef<HTMLElement>(null);
  useHudIntro(root, isReady);
  const toggleMenu = useMenuMotion(details);

  function choose(id: string) {
    if (details.current) details.current.open = false;
    // The panel gives focus back to what had it. The chosen button is hidden
    // once the menu closes, so hand focus to the menu's own button first.
    summary.current?.focus();
    onHighlight(null);
    onSelect(id);
  }

  return (
    <div ref={root} className="hud-layer">
      <header className="hud-identity">
        <h1>{about.name}</h1>
        <p>{about.headline}</p>
        <Links links={about.links} />
      </header>
      <nav className="hud" aria-label="Gallery">
        <details className="hud-menu" ref={details}>
          <summary ref={summary} className="hud-button" onClick={toggleMenu}>
            Works
          </summary>
          <ul>
            {menu.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => choose(item.id)}
                  onPointerEnter={() => onHighlight(item.id)}
                  onPointerLeave={() => onHighlight(null)}
                  onFocus={() => onHighlight(item.id)}
                  onBlur={() => onHighlight(null)}
                >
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
    </div>
  );
}
