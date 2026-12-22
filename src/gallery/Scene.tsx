import { useEffect } from "react";
import { CameraRig } from "./CameraRig";
import { Mannequin } from "./figure/Mannequin";
import { Lighting } from "./lighting/Lighting";
import { WORLD } from "./logic/room";
import { standingSpot } from "./logic/standingSpot";
import { findPiece } from "./pieces";
import { Bench } from "./room/Bench";
import { Ceiling } from "./room/Ceiling";
import { Doorway } from "./room/Doorway";
import { Floor } from "./room/Floor";
import { useSurfaceTextures } from "./room/useSurfaceTextures";
import { Walls } from "./room/Walls";
import type { Theme } from "./theme";
import { useWalker } from "./useWalker";
import { Works } from "./works/Works";

type Props = {
  theme: Theme;
  focusedId: string | null;
  isLowPower: boolean;
  onSelect: (id: string) => void;
  highlightId: string | null;
  onHighlight: (id: string | null) => void;
  /** Called once everything has loaded and the room is drawn. */
  onReady: () => void;
};

export function Scene({ theme, focusedId, isLowPower, onSelect, highlightId, onHighlight, onReady }: Props) {
  const surfaces = useSurfaceTextures();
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
      <Lighting isLowPower={isLowPower} />
      <Floor textures={surfaces} isLowPower={isLowPower} onFloorClick={walkTo} />
      <Walls textures={surfaces} color={theme.wall} />
      <Ceiling color={theme.plaster} />
      <Doorway />
      <Bench textures={surfaces} />
      <Works theme={theme} onSelect={onSelect} highlightId={highlightId} onHighlight={onHighlight} />
      <Mannequin walker={walker} textures={surfaces} isHidden={focused !== null} />
      <CameraRig walker={walker} focused={focused} />
    </>
  );
}
