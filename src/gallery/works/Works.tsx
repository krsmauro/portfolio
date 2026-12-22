import type { ThreeEvent } from "@react-three/fiber";
import { useEffect, useMemo } from "react";
import { paintings } from "../../content/paintings";
import { ArtSpot } from "../lighting/ArtSpot";
import { spotFor } from "../logic/spot";
import type { Piece } from "../logic/types";
import { galleryPieces } from "../pieces";
import type { Theme } from "../theme";
import { useGalleryTextures } from "../useGalleryTextures";
import { usePointerCursor } from "../usePointerCursor";
import { WALL_TEXTS } from "../wallTexts";
import { ROOM } from "../logic/room";
import { FramedPrint } from "./FramedPrint";
import type { HighlightProps } from "./highlight";
import { bentPlaneGeometry } from "./geometry";
import { PaintingWork } from "./PaintingWork";
import { ScreenWork } from "./ScreenWork";
import { WallText } from "./WallText";

type Props = {
  theme: Theme;
  onSelect: (id: string) => void;
  /** The work under the pointer, or whose menu item has focus. */
  highlightId: string | null;
  onHighlight: (id: string | null) => void;
};

const impasto = new Set(paintings.filter((p) => p.technique.includes("compound")).map((p) => p.id));

function need<T>(value: T | undefined, what: string): T {
  if (value === undefined) throw new Error(`Missing texture: ${what}`);
  return value;
}

const HIT_OFF_WALL = 0.006;

/** The about text by the door is wall vinyl: a spotlight shows it, and an invisible sheet over it takes the click. */
function AboutHitArea({ piece, onSelect, isLit, onHighlight }: HighlightProps & { piece: Piece; onSelect: (id: string) => void }) {
  const cursor = usePointerCursor((isOver) => onHighlight(isOver ? piece.id : null));
  const geometry = useMemo(() => bentPlaneGeometry(piece.width, piece.height, ROOM.radius - HIT_OFF_WALL), [piece]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  function handleClick(event: ThreeEvent<MouseEvent>) {
    event.stopPropagation();
    onSelect(piece.id);
  }
  const spot = useMemo(() => spotFor(piece.center, piece.rotationY), [piece]);
  return (
    <>
      <group position={piece.center} rotation-y={piece.rotationY}>
        <mesh geometry={geometry} position-z={HIT_OFF_WALL} onClick={handleClick} {...cursor}>
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      </group>
      <ArtSpot from={spot.from} to={spot.to} radius={piece.width / 2} intensity={22} isLit={isLit} />
    </>
  );
}

/** Everything on the walls: paintings, framed logos, the screen and the wall text. */
export function Works({ theme, onSelect, highlightId, onHighlight }: Props) {
  const textures = useGalleryTextures(galleryPieces, theme);
  const lit = (id: string): HighlightProps => ({ isLit: highlightId === id, onHighlight });
  return (
    <>
      {Object.entries(WALL_TEXTS).map(([key, spec]) => (
        <WallText
          key={key}
          texture={textures.walls[key as keyof typeof WALL_TEXTS]}
          width={spec.size.width}
          height={spec.size.height}
          position={spec.position}
          rotationY={spec.rotationY}
        />
      ))}
      {galleryPieces.map((piece) => {
        if (piece.kind === "about") return <AboutHitArea key={piece.id} piece={piece} onSelect={onSelect} {...lit(piece.id)} />;
        const label = need(textures.labels.get(piece.id), `label ${piece.id}`);
        if (piece.kind === "painting") {
          const photo = need(textures.photos.get(piece.id), `photo ${piece.id}`);
          return <PaintingWork key={piece.id} piece={piece} photo={photo} label={label} isImpasto={impasto.has(piece.id)} onSelect={onSelect} {...lit(piece.id)} />;
        }
        if (piece.kind === "screen") {
          return <ScreenWork key={piece.id} piece={piece} poster={textures.poster} label={label} onSelect={onSelect} {...lit(piece.id)} />;
        }
        const print = need(textures.prints.get(piece.id), `print ${piece.id}`);
        return <FramedPrint key={piece.id} piece={piece} print={print} label={label} onSelect={onSelect} {...lit(piece.id)} />;
      })}
    </>
  );
}
