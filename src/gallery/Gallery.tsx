import { PerformanceMonitor, useProgress } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, use, useCallback, useEffect, useRef, useState } from "react";
import { AgXToneMapping } from "three";
import { LoadingScreen } from "../LoadingScreen";
import { galleryFontsReady } from "./fonts";
import { GalleryHud } from "./GalleryHud";
import { isLowPower } from "./isLowPower";
import { PiecePanel } from "./PiecePanel";
import { contentOf, findPiece } from "./pieces";
import { Scene } from "./Scene";
import { readTheme } from "./theme";
import "./gallery.css";

type Props = {
  /** Leaves the room for the list view. */
  onExit: () => void;
};

// Kept outside the component: R3F applies these again whenever the object changes.
const GL = { toneMapping: AgXToneMapping, toneMappingExposure: 1.05 };
const CAMERA = { fov: 50, near: 0.05, far: 60 };

function GalleryLoading({ onSkip }: { onSkip: () => void }) {
  const { progress } = useProgress();
  return <LoadingScreen progress={progress} onSkip={onSkip} />;
}

/** The 3D room, with its controls and the panel. Its code loads after the first paint. */
export default function Gallery({ onExit }: Props) {
  use(galleryFontsReady());
  const [theme] = useState(readTheme);
  const [lowPower] = useState(isLowPower);
  const maxDpr = lowPower ? 1.5 : 2;
  const [dpr, setDpr] = useState(maxDpr);
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const [isReady, setReady] = useState(false);
  const closePanel = useCallback(() => setFocusedId(null), []);
  const markReady = useCallback(() => setReady(true), []);
  const focused = focusedId ? findPiece(focusedId) : null;
  const stage = useRef<HTMLDivElement>(null);

  // Focus the room, so a screen reader reads its label first.
  useEffect(() => stage.current?.focus(), []);

  return (
    <div className="gallery">
      <div
        ref={stage}
        tabIndex={-1}
        className="gallery-canvas"
        role="img"
        aria-label="A gallery room. Paintings hang on the left wall, framed logos of six jobs on the right, and a video of Legalware plays on the far wall. Every work is also in the Works menu."
      >
        <Canvas shadows="percentage" dpr={dpr} gl={GL} camera={CAMERA}>
          <color attach="background" args={[theme.ink]} />
          <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(maxDpr)} />
          <Suspense fallback={null}>
            <Scene theme={theme} focusedId={focusedId} isLowPower={lowPower} onSelect={setFocusedId} onReady={markReady} />
          </Suspense>
        </Canvas>
      </div>
      <GalleryHud onSelect={setFocusedId} onExit={onExit} />
      {focused ? <PiecePanel content={contentOf(focused)} onClose={closePanel} /> : null}
      {isReady ? null : <GalleryLoading onSkip={onExit} />}
    </div>
  );
}
