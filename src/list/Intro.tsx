import type { Ref } from "react";

type Props = {
  canEnterGallery: boolean;
  onEnterGallery: () => void;
  /** Called on hover or focus of the button, to start downloading the 3D code early. */
  onPrefetchGallery: () => void;
  enterButtonRef: Ref<HTMLButtonElement>;
};

export function Intro({ canEnterGallery, onEnterGallery, onPrefetchGallery, enterButtonRef }: Props) {
  return (
    <header className="intro">
      <p className="kicker">Engineer and painter · Bogotá</p>
      <h1 className="name">
        Mauro
        <br />
        Kraus
      </h1>
      <div className="intro-aside">
        <p className="lede">
          I build web products end to end. Since spring 2026 I've been the only engineer on Rops.io, a platform
          used by 70+ US law firms. I also paint, and this gallery hangs both kinds of work in one room.
        </p>
        <div className="actions">
          {canEnterGallery ? (
            <button
              ref={enterButtonRef}
              type="button"
              className="button"
              onClick={onEnterGallery}
              onPointerEnter={onPrefetchGallery}
              onFocus={onPrefetchGallery}
            >
              Enter the gallery
            </button>
          ) : (
            <p className="note">This browser can't show the 3D gallery, so everything is listed below.</p>
          )}
          <a href="#work">Or read the list</a>
        </div>
      </div>
    </header>
  );
}
