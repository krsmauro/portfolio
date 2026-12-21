import { useEffect } from "react";
import { Artwork } from "./Artwork";
import { CameraRig } from "./CameraRig";
import { Figure } from "./Figure";
import { WORLD } from "./logic/room";
import { standingSpot } from "./logic/standingSpot";
import { findPiece, galleryPieces } from "./pieces";
import { Room } from "./Room";
import type { Theme } from "./theme";
import { useGalleryTextures } from "./useGalleryTextures";
import { useWalker } from "./useWalker";

type Props = {
  theme: Theme;
  focusedId: string | null;
  onSelect: (id: string) => void;
  /** Called once everything has loaded and the room is drawn. */
  onReady: () => void;
};

export function Scene({ theme, focusedId, onSelect, onReady }: Props) {
  const textures = useGalleryTextures(galleryPieces, theme);
  const focused = focusedId ? findPiece(focusedId) : null;
  const { walker, walkTo, placeAt } = useWalker(WORLD, focused !== null);

  // The figure is hidden while a work is open, so it moves in front of the
  // work at once. When the panel closes, the camera ends up behind it, looking
  // at the work. The heading that faces a work equals its rotationY.
  useEffect(() => {
    if (focused) placeAt(standingSpot(focused), focused.rotationY);
  }, [focused, placeAt]);

  useEffect(() => onReady(), [onReady]);

  return (
    <>
      <ambientLight intensity={1.2} />
      <hemisphereLight args={[theme.plaster, theme.floor, 0.9]} />
      <Room theme={theme} titleTexture={textures.title} onFloorClick={walkTo} />
      {galleryPieces.map((piece) => {
        const picture = textures.art.get(piece.id);
        const plaque = textures.plaques.get(piece.id);
        if (!picture || !plaque) throw new Error(`No textures for ${piece.id}`);
        return (
          <Artwork
            key={piece.id}
            piece={piece}
            picture={picture}
            plaque={plaque}
            frameColor={theme.ink}
            onSelect={onSelect}
          />
        );
      })}
      <Figure walker={walker} theme={theme} isHidden={focused !== null} />
      <CameraRig walker={walker} focused={focused} />
    </>
  );
}
