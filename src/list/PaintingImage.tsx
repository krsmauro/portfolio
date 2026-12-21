import type { Painting } from "../content/types";

type Props = {
  painting: Painting;
  /** The CSS sizes attribute: how wide the image shows at each screen width. */
  sizes: string;
};

/** A painting photo, 3:4, in two widths so phones download the small one. */
export function PaintingImage({ painting, sizes }: Props) {
  return (
    <img
      src={`${painting.image}-512.jpg`}
      srcSet={`${painting.image}-512.jpg 512w, ${painting.image}-1024.jpg 1024w`}
      sizes={sizes}
      width={1024}
      height={1365}
      alt={painting.alt}
      loading="lazy"
      decoding="async"
    />
  );
}
