import { useProgress } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, use, useCallback, useEffect, useRef, useState } from "react";
import { LoadingScreen } from "../LoadingScreen";
import { galleryFontsReady } from "./fonts";
import { GalleryHud } from "./GalleryHud";
import { PiecePanel } from "./PiecePanel";
import { contentOf, findPiece } from "./pieces";
import { Scene } from "./Scene";
import { readTheme } from "./theme";
import "./gallery.css";

type Props = {
  onExit: () => void;
};

function GalleryLoading() {
  const { progress } = useProgress();
  return <LoadingScreen progress={progress} />;
}

/** The 3D room, with its controls and the panel. Loaded only on request. */
export default function Gallery({ onExit }: Props) {
  use(galleryFontsReady());
  const [theme] = useState(readTheme);
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const [isReady, setReady] = useState(false);
  const closePanel = useCallback(() => setFocusedId(null), []);
  const markReady = useCallback(() => setReady(true), []);
  const focused = focusedId ? findPiece(focusedId) : null;
  const stage = useRef<HTMLDivElement>(null);

  // The Enter button is hidden now. Focus the room, so a screen reader reads its label.
  useEffect(() => stage.current?.focus(), []);

  return (
    <div className="gallery">
      <div ref={stage} tabIndex={-1} className="gallery-canvas" role="img" aria-label="A gallery room with four paintings on the far wall and four software projects on the side walls.">
        <Canvas flat dpr={[1, 2]} camera={{ fov: 50, near: 0.1, far: 60 }}>
          <color attach="background" args={[theme.ink]} />
          <Suspense fallback={null}>
            <Scene theme={theme} focusedId={focusedId} onSelect={setFocusedId} onReady={markReady} />
          </Suspense>
        </Canvas>
      </div>
      <GalleryHud onSelect={setFocusedId} onExit={onExit} />
      {focused ? <PiecePanel content={contentOf(focused)} onClose={closePanel} /> : null}
      {isReady ? null : <GalleryLoading />}
    </div>
  );
}
