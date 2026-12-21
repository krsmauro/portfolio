import type { Painting } from "../content/types";
import { PaintingImage } from "../list/PaintingImage";

type Props = {
  painting: Painting;
  titleId: string;
};

export function PaintingPanelBody({ painting, titleId }: Props) {
  return (
    <>
      <p className="kicker">Painting</p>
      <h2 id={titleId}>{painting.title}</h2>
      <p>
        {painting.year} · {painting.technique} · {painting.size}
      </p>
      <PaintingImage painting={painting} sizes="(min-width: 900px) 360px, 90vw" />
    </>
  );
}
