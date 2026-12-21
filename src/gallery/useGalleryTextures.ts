import { useTexture } from "@react-three/drei";
import { useEffect, useMemo } from "react";
import { SRGBColorSpace, type Texture } from "three";
import { jobs } from "../content/jobs";
import { legalware } from "../content/legalware";
import { paintings } from "../content/paintings";
import type { Piece } from "./logic/types";
import { contentOf, type PieceContent } from "./pieces";
import type { Theme } from "./theme";
import { labelTexture, type LabelText } from "./textures/label";
import { logoPrintTexture, typePrintTexture } from "./textures/print";
import { wallTextTexture } from "./textures/wallText";
import { WALL_TEXTS } from "./wallTexts";
import { printAspect } from "./works/FramedPrint";

/** Every file the room shows, by key. drei's loader reports their progress to the loading bar. */
const URLS: Record<string, string> = {
  poster: "/legalware/legalware-poster.webp",
  "shot:left": legalware.shots[0].src,
  "shot:right": legalware.shots[1].src,
  ...Object.fromEntries(paintings.map((p) => [`photo:${p.id}`, `${p.image}-1024.jpg`])),
  ...Object.fromEntries(jobs.flatMap((j) => (j.logo ? [[`logo:${j.id}`, j.logo.src]] : []))),
};

function labelOf(content: PieceContent): LabelText | null {
  if (content.kind === "painting") {
    const p = content.painting;
    return { title: p.title, details: [`${p.year} · ${p.technique}`, p.size] };
  }
  if (content.kind === "job") return { title: content.job.company, details: [content.job.role, content.job.period] };
  return null;
}

export type GalleryTextures = {
  photos: Map<string, Texture>;
  prints: Map<string, Texture>;
  labels: Map<string, Texture>;
  logo: Texture;
  shots: [Texture, Texture];
  poster: Texture;
  walls: Record<keyof typeof WALL_TEXTS, Texture>;
};

/** Loads the photos, logos and screenshots (suspends until they arrive), then draws prints, labels and wall text. */
export function useGalleryTextures(pieces: Piece[], theme: Theme): GalleryTextures {
  const files = useTexture(URLS) as Record<string, Texture>;
  for (const texture of Object.values(files)) texture.colorSpace = SRGBColorSpace;

  const drawn = useMemo(() => {
    const prints = new Map<string, Texture>();
    const labels = new Map<string, Texture>();
    for (const piece of pieces) {
      const content = contentOf(piece);
      const label = labelOf(content);
      if (label) labels.set(piece.id, labelTexture(label, theme));
      if (piece.kind !== "job" || content.kind !== "job") continue;
      const { job } = content;
      const logo = files[`logo:${job.id}`];
      prints.set(
        piece.id,
        job.logo && logo
          ? logoPrintTexture(logo.image as HTMLImageElement, job.logo.ground, printAspect(piece), theme)
          : typePrintTexture(job.company, job.role, printAspect(piece), theme),
      );
    }
    const walls = {
      title: wallTextTexture(WALL_TEXTS.title.lines, WALL_TEXTS.title.size, WALL_TEXTS.title.align, theme),
      paintings: wallTextTexture(WALL_TEXTS.paintings.lines, WALL_TEXTS.paintings.size, WALL_TEXTS.paintings.align, theme),
      about: wallTextTexture(WALL_TEXTS.about.lines, WALL_TEXTS.about.size, WALL_TEXTS.about.align, theme),
    };
    return { prints, labels, walls };
  }, [pieces, theme, files]);

  useEffect(
    () => () => {
      for (const texture of [...drawn.prints.values(), ...drawn.labels.values(), ...Object.values(drawn.walls)]) texture.dispose();
    },
    [drawn],
  );

  return {
    ...drawn,
    photos: new Map(paintings.map((p) => [p.id, files[`photo:${p.id}`]])),
    logo: files[`logo:${legalware.id}`],
    shots: [files["shot:left"], files["shot:right"]],
    poster: files.poster,
  };
}
