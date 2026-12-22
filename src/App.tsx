import { lazy, Suspense, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { GalleryErrorBoundary } from "./GalleryErrorBoundary";
import { hasWebGL } from "./lib/hasWebGL";
import { LoadingScreen } from "./LoadingScreen";
import { useViewWipe } from "./useViewWipe";

const Gallery = lazy(() => import("./gallery/Gallery"));
// Its own file, fetched alongside the gallery's: the loading screen then shows sooner.
const ListView = lazy(() => import("./list/ListView").then((module) => ({ default: module.ListView })));

/**
 * Opens straight into the 3D gallery when the browser can draw it. The list
 * holds the same content as plain HTML: the fallback, and a view of its own.
 */
export function App() {
  const [canShowGallery] = useState(hasWebGL);
  const [isGalleryOpen, setGalleryOpen] = useState(canShowGallery);
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const { ref: wipeRef, wipe } = useViewWipe();

  function showList() {
    wipe(() => {
      flushSync(() => setGalleryOpen(false));
      window.scrollTo(0, 0);
      openButtonRef.current?.focus();
    });
  }

  return (
    <>
      <Suspense fallback={null}>
        <ListView
          isHidden={isGalleryOpen}
          canShowGallery={canShowGallery}
          onOpenGallery={() => wipe(() => setGalleryOpen(true))}
          openButtonRef={openButtonRef}
        />
      </Suspense>
      {isGalleryOpen ? (
        <GalleryErrorBoundary onExit={showList}>
          <Suspense fallback={<LoadingScreen progress={null} onSkip={showList} />}>
            <Gallery onExit={showList} />
          </Suspense>
        </GalleryErrorBoundary>
      ) : null}
      <div ref={wipeRef} className="view-wipe" aria-hidden="true" />
    </>
  );
}
