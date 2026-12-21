import type { Ref } from "react";
import { about } from "../content/about";
import { Links } from "./Links";

type Props = {
  canShowGallery: boolean;
  onOpenGallery: () => void;
  openButtonRef: Ref<HTMLButtonElement>;
};

export function Intro({ canShowGallery, onOpenGallery, openButtonRef }: Props) {
  return (
    <header className="intro">
      <p className="kicker">{about.headline}</p>
      <h1 className="name">
        Mauro
        <br />
        Kraus
      </h1>
      <div className="intro-aside">
        <p className="lede">{about.lede}</p>
        <div className="actions">
          {canShowGallery ? (
            <button ref={openButtonRef} type="button" className="button" onClick={onOpenGallery}>
              Open the 3D gallery
            </button>
          ) : (
            <p className="note">This browser can't show the 3D gallery, so everything is listed below.</p>
          )}
          <Links links={about.links} />
        </div>
      </div>
    </header>
  );
}
