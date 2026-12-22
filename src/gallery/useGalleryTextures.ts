import { useTexture } from "@react-three/drei";
import { useEffect, useMemo } from "react";
import { SRGBColorSpace, type Texture } from "three";
import { bracelets } from "../content/bracelets";
import { jobs } from "../content/jobs";
import { legalware } from "../content/legalware";
import { paintings } from "../content/paintings";
import type { Piece } from "./logic/types";
import { contentOf, type PieceContent } from "./pieces";
import type { Theme } from "./theme";
import { labelTexture, type LabelText } from "./textures/label";
import { logoPrintTexture, picturePrintTexture, typePrintTexture } from "./textures/print";
import { wallTextTexture } from "./textures/wallText";
import { WALL_TEXTS } from "./wallTexts";
import { printAspect } from "./works/FramedPrint";

/** Every file the room shows, by key. drei's loader reports their progress to the loading bar. */
const URLS: Record<string, string> = {
  poster: "/legalware/legalware-poster.webp",
  [`print:${bracelets.id}`]: bracelets.print.src,
  ...Object.fromEntries(paintings.map((p) => [`photo:${p.id}`, `${p.image}-1024.jpg`])),
  // The latest job plays as a video, so its logo isn't printed.
  ...Object.fromEntries(jobs.flatMap((j) => (j.logo && j.id !== legalware.id ? [[`logo:${j.id}`, j.logo.src]] : []))),
};

function labelOf(content: PieceContent): LabelText | null {
  if (content.kind === "painting") {
    const p = content.painting;
    return { title: p.title, details: [`${p.year} · ${p.technique}`, p.size] };
  }
  if (content.kind === "job") return { title: content.job.company, details: [content.job.role, content.job.period] };
  if (content.kind === "project") {
    const p = content.project;
    return { title: p.name, details: [`${p.year} · ${p.medium}`, new URL(p.href).host] };
  }
  return null;
}

export type GalleryTextures = {
  photos: Map<string, Texture>;
  prints: Map<string, Texture>;
  labels: Map<string, Texture>;
  poster: Texture;
  walls: Record<keyof typeof WALL_TEXTS, Texture>;
};

/** Loads the photos, logos, project print and video poster (suspends until they arrive), then draws prints, labels and wall text. */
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
      if (content.kind === "project") {
        const picture = files[`print:${content.project.id}`];
        prints.set(piece.id, picturePrintTexture(picture.image as HTMLImageElement, printAspect(piece)));
        continue;
      }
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
    poster: files.poster,
  };
}
