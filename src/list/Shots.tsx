import type { Shot } from "../content/types";

type Props = {
  shots: Shot[];
  /** Says where the screenshots come from, under them. */
  credit: string;
};

/** Product screenshots. They load only when scrolled near, and reserve their space first. */
export function Shots({ shots, credit }: Props) {
  return (
    <figure className="shots">
      {shots.map((shot) => (
        <a key={shot.src} href={shot.src} target="_blank" rel="noreferrer">
          <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" decoding="async" />
        </a>
      ))}
      <figcaption>{credit}</figcaption>
    </figure>
  );
}
