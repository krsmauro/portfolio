import type { ThreeEvent } from "@react-three/fiber";
import { useMemo } from "react";
import { paintings } from "../../content/paintings";
import { ArtSpot } from "../lighting/ArtSpot";
import { spotFor } from "../logic/spot";
import type { Piece } from "../logic/types";
import { galleryPieces } from "../pieces";
import type { Theme } from "../theme";
import { useGalleryTextures } from "../useGalleryTextures";
import { usePointerCursor } from "../usePointerCursor";
import { WALL_TEXTS } from "../wallTexts";
import { FeaturedWall } from "./FeaturedWall";
import { FramedPrint } from "./FramedPrint";
import { PaintingWork } from "./PaintingWork";
import { WallText } from "./WallText";

type Props = {
  theme: Theme;
  onSelect: (id: string) => void;
};

const impasto = new Set(paintings.filter((p) => p.technique.includes("compound")).map((p) => p.id));

function need<T>(value: T | undefined, what: string): T {
  if (value === undefined) throw new Error(`Missing texture: ${what}`);
  return value;
}

/** The about text by the door is wall vinyl: a spotlight shows it, and an invisible board over it takes the click. */
function AboutHitArea({ piece, onSelect }: { piece: Piece; onSelect: (id: string) => void }) {
  const cursor = usePointerCursor();
  function handleClick(event: ThreeEvent<MouseEvent>) {
    event.stopPropagation();
    onSelect(piece.id);
  }
  const spot = useMemo(() => spotFor(piece.center, piece.rotationY), [piece]);
  return (
    <>
      <mesh position={piece.center} rotation-y={piece.rotationY} onClick={handleClick} {...cursor}>
        <planeGeometry args={[piece.width, piece.height]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      <ArtSpot from={spot.from} to={spot.to} radius={piece.width / 2} intensity={22} />
    </>
  );
}

/** Everything on the walls: paintings, framed logos, the featured screen and the wall text. */
export function Works({ theme, onSelect }: Props) {
  const textures = useGalleryTextures(galleryPieces, theme);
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
        if (piece.kind === "about") return <AboutHitArea key={piece.id} piece={piece} onSelect={onSelect} />;
        const label = need(textures.labels.get(piece.id), `label ${piece.id}`);
        if (piece.kind === "painting") {
          const photo = need(textures.photos.get(piece.id), `photo ${piece.id}`);
          return <PaintingWork key={piece.id} piece={piece} photo={photo} label={label} isImpasto={impasto.has(piece.id)} onSelect={onSelect} />;
        }
        if (piece.kind === "featured") {
          return <FeaturedWall key={piece.id} piece={piece} poster={textures.poster} logo={textures.logo} shots={textures.shots} label={label} onSelect={onSelect} />;
        }
        const print = need(textures.prints.get(piece.id), `print ${piece.id}`);
        return <FramedPrint key={piece.id} piece={piece} print={print} label={label} onSelect={onSelect} />;
      })}
    </>
  );
}
