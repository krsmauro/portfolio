import type { Painting } from "../content/types";
import { PaintingImage } from "./PaintingImage";

type Props = {
  painting: Painting;
};

/** One painting with a museum-style label: title, year, technique, size. */
export function PaintingEntry({ painting }: Props) {
  return (
    <li>
      <figure className="painting">
        <PaintingImage painting={painting} sizes="(min-width: 1024px) 25vw, 50vw" />
        <figcaption>
          <strong>{painting.title}</strong>
          <span>
            {painting.year} · {painting.technique}
          </span>
          <span>{painting.size}</span>
        </figcaption>
      </figure>
    </li>
  );
}
