import { useTexture } from "@react-three/drei";
import { useEffect, useMemo } from "react";
import { SRGBColorSpace, type Texture } from "three";
import { paintings } from "../content/paintings";
import type { Piece } from "./logic/types";
import { contentOf, type PieceContent } from "./pieces";
import type { Theme } from "./theme";
import { plaqueTexture, type PlaqueText } from "./textures/plaque";
import { posterTexture } from "./textures/poster";
import { titleWallTexture } from "./textures/titleWall";

const PAINTING_URLS = paintings.map((p) => `${p.image}-1024.jpg`);

function plaqueTextOf(content: PieceContent): PlaqueText {
  if (content.kind === "project") {
    return { title: content.project.title, details: [content.project.role], hint: "Click or tap to read" };
  }
  const p = content.painting;
  return { title: p.title, details: [`${p.year} · ${p.technique}`, p.size], hint: "Click or tap to look closer" };
}

export type GalleryTextures = {
  art: Map<string, Texture>;
  plaques: Map<string, Texture>;
  title: Texture;
};

/**
 * Loads the painting photos (suspends until they arrive) and draws the
 * posters, plaques and title wall. Drawn textures are freed on unmount.
 */
export function useGalleryTextures(pieces: Piece[], theme: Theme): GalleryTextures {
  const photos = useTexture(PAINTING_URLS, (loaded) => {
    for (const texture of [loaded].flat()) texture.colorSpace = SRGBColorSpace;
  });

  const drawn = useMemo(() => {
    const posters = new Map<string, Texture>();
    const plaques = new Map<string, Texture>();
    for (const piece of pieces) {
      const content = contentOf(piece);
      plaques.set(piece.id, plaqueTexture(plaqueTextOf(content), theme));
      if (content.kind === "project") posters.set(piece.id, posterTexture(content.project, content.number, theme));
    }
    return { posters, plaques, title: titleWallTexture(theme) };
  }, [pieces, theme]);

  useEffect(
    () => () => {
      for (const texture of [...drawn.posters.values(), ...drawn.plaques.values(), drawn.title]) texture.dispose();
    },
    [drawn],
  );

  const art = new Map<string, Texture>(drawn.posters);
  paintings.forEach((p, i) => art.set(p.id, photos[i]));
  return { art, plaques: drawn.plaques, title: drawn.title };
}
