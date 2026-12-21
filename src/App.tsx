import { lazy, Suspense, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { GalleryErrorBoundary } from "./GalleryErrorBoundary";
import { hasWebGL } from "./lib/hasWebGL";
import { ListView } from "./list/ListView";
import { LoadingScreen } from "./LoadingScreen";

const loadGallery = () => import("./gallery/Gallery");
const Gallery = lazy(loadGallery);

/** Starts downloading the 3D code when the visitor shows intent. */
function prefetchGallery() {
  // A failed prefetch needs no handling here: React.lazy tries again on click
  // and the error boundary reports it then.
  loadGallery().catch(() => undefined);
}

export function App() {
  const [canEnterGallery] = useState(hasWebGL);
  const [isGalleryOpen, setGalleryOpen] = useState(false);
  const enterButtonRef = useRef<HTMLButtonElement>(null);

  function exitGallery() {
    flushSync(() => setGalleryOpen(false));
    enterButtonRef.current?.focus();
  }

  return (
    <>
      <ListView
        isHidden={isGalleryOpen}
        canEnterGallery={canEnterGallery}
        onEnterGallery={() => setGalleryOpen(true)}
        onPrefetchGallery={prefetchGallery}
        enterButtonRef={enterButtonRef}
      />
      {isGalleryOpen ? (
        <GalleryErrorBoundary onExit={exitGallery}>
          <Suspense fallback={<LoadingScreen progress={null} />}>
            <Gallery onExit={exitGallery} />
          </Suspense>
        </GalleryErrorBoundary>
      ) : null}
    </>
  );
}
